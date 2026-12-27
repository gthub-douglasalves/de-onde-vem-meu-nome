// De onde vem meu nome? (versão web: roda inteira no navegador, sem servidor)

// ---------------------------------------------------------------------------
// Configuração
// ---------------------------------------------------------------------------

const NOME_INICIAL = "Douglas";     // nome que aparece quando o site abre
const TEMPO_LIMITE = 10000;         // milissegundos de espera por cada fonte de dados
const SUGESTOES = ["Maria", "José", "Ana", "João", "Antônio", "Francisca", "Pedro", "Júlia", "Helena", "Miguel"];

const URL_IBGE_2022 = "https://servicodados.ibge.gov.br/api/v3/nomes/2022/nome/";
const URL_IBGE_2010 = "https://servicodados.ibge.gov.br/api/v2/censos/nomes/";    // plano B
const URL_MUNDO = "https://api.nationalize.io/?name=";

// ---------------------------------------------------------------------------
// Texto: normalização e formatação
// ---------------------------------------------------------------------------

const semAcento = texto => texto.normalize("NFD").replace(/\p{Mn}/gu, "");
const chave = nome => semAcento(nome).toLowerCase().replace(/[^a-z]/g, "");      // "José " -> "jose"
const numero = valor => String(Math.trunc(Number(valor))).replace(/\B(?=(\d{3})+$)/g, ".");
const decimal = (valor, casas = 1) => Number(valor).toFixed(casas).replace(".", ",");
const maiuscula = nome => nome.charAt(0).toUpperCase() + nome.slice(1).toLowerCase();
const e = texto => String(texto).replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// ---------------------------------------------------------------------------
// Dicionário de origens (nomes.js) e países (paises.js)
// ---------------------------------------------------------------------------

const BASE = new Map(), VARIANTES = new Map();
for (const linha of BASE_DE_NOMES.split("\n").map(l => l.trim())) {
  if (!linha || linha.startsWith("#")) continue;
  const campos = linha.split("|").map(c => c.trim());
  if (campos.length < 6) { console.warn("Linha incompleta em nomes.js:", linha); continue; }
  const [nomes, grafia, bandeira, pais, origem] = campos;
  const chaves = nomes.split(",").map(chave).filter(Boolean);
  BASE.set(chaves[0], { grafia, bandeira, pais, origem, significado: campos.slice(5).join(" | ") });
  for (const v of chaves.slice(1)) if (!VARIANTES.has(v)) VARIANTES.set(v, chaves[0]);
}
const PAISES = new Map(PAISES_TEXTO.split(";").map(p => p.trim()).filter(Boolean).map(p => p.split("=")));

// Devolve [ficha, nomePrincipal]. nomePrincipal só vem quando k é uma variante.
function buscarOrigem(k) {
  if (BASE.has(k)) return [BASE.get(k), null];
  if (VARIANTES.has(k)) { const f = BASE.get(VARIANTES.get(k)); return [f, f.grafia]; }
  return [null, null];
}

// ---------------------------------------------------------------------------
// Consultas às fontes de dados (IBGE e nationalize.io)
// ---------------------------------------------------------------------------

for (const lista of [DADOS_IBGE, DADOS_MUNDO.nomes]) Object.setPrototypeOf(lista, null);   // só nomes de verdade contam

// Fica true quando a página está num lugar que proíbe consultas externas.
let consultaProibida = false;
document.addEventListener("securitypolicyviolation", ev => {
  if (ev.effectiveDirective === "connect-src") consultaProibida = true;
});

class ErroDeConsulta extends Error {
  constructor(motivo, status) { super(motivo); this.motivo = motivo; this.status = status; }
}

async function baixarJson(url) {
  const controle = new AbortController();
  const relogio = setTimeout(() => controle.abort(), TEMPO_LIMITE);
  try {
    const resposta = await fetch(url, { signal: controle.signal });
    if (!resposta.ok) throw new ErroDeConsulta("http", resposta.status);
    return await resposta.json();
  } catch (erro) {
    if (erro instanceof ErroDeConsulta) throw erro;
    await new Promise(r => setTimeout(r));      // dá tempo de o aviso de bloqueio chegar
    throw new ErroDeConsulta(consultaProibida ? "proibida" : "rede");
  } finally { clearTimeout(relogio); }
}

const rotuloDecada = ano => ano <= 1930 ? "até 1939" : ano >= 2020 ? "2020 a 2022" : `anos ${ano}`;

function lerCenso2022(dados) {
  if (!dados || !dados.frequencia) return { situacao: "nao_encontrado" };
  const decadas = (dados.decadas || []).flatMap(item => Object.entries(item))
    .filter(([ano]) => /^\d+$/.test(ano)).map(([ano, qtd]) => [Number(ano), Number(qtd) || 0])
    .sort((a, b) => a[0] - b[0]);
  return {
    situacao: "ok", censo: 2022, total: Number(dados.frequencia), posicao: dados.rank, percentual: dados.percent,
    homens: Number(dados.homens) || 0, mulheres: Number(dados.mulheres) || 0, idade: dados.idade,
    decadas: decadas.map(([ano, qtd]) => [rotuloDecada(ano), qtd]),
  };
}

// Linha de dados-ibge.js -> mesmo formato da resposta do IBGE.
function abrirGuardado(linha) {
  if (!linha) return null;
  const [frequencia, rank, percent, homens, mulheres, idade, qtds] = linha;
  return { frequencia, rank, percent, homens, mulheres, idade, decadas: (qtds || []).flatMap((q, i) => q === null ? [] : [{ [1930 + i * 10]: q }]) };
}

async function consultarIbge(k) {
  // Os números do Censo não mudam: os nomes do dicionário já vêm em dados-ibge.js.
  if (k in DADOS_IBGE) return lerCenso2022(abrirGuardado(DADOS_IBGE[k]));
  try {
    return lerCenso2022(await baixarJson(URL_IBGE_2022 + encodeURIComponent(k)));
  } catch (erro) {
    if (erro.status === 404) return { situacao: "nao_encontrado" };
    if (erro.motivo === "proibida") return { situacao: "erro", motivo: "proibida" };
    return consultarIbge2010(k);
  }
}

async function consultarIbge2010(k) {
  let dados;
  try { dados = await baixarJson(URL_IBGE_2010 + encodeURIComponent(k)); }
  catch (erro) { return { situacao: "erro", motivo: erro.motivo }; }
  const decadas = [];
  for (const faixa of (Array.isArray(dados) && dados[0]?.res) || []) {
    const ano = String(faixa.periodo || "").match(/\d{4}/);
    if (ano) decadas.push([`${faixa.periodo.startsWith("[") ? "anos" : "antes de"} ${ano[0]}`, Number(faixa.frequencia) || 0]);
  }
  const total = decadas.reduce((s, [, qtd]) => s + qtd, 0);
  if (!total) return { situacao: "nao_encontrado" };
  return { situacao: "ok", censo: 2010, total, homens: 0, mulheres: 0, decadas };
}

function lerMundo(paises, quando) {
  const lista = (paises || []).filter(p => p.country_id && p.probability)
    .map(p => [String(p.country_id).toUpperCase(), Number(p.probability)]).sort((a, b) => b[1] - a[1]);
  return lista.length ? { situacao: "ok", paises: lista, quando } : { situacao: "nao_encontrado" };
}

// O nationalize.io dá poucas consultas grátis por dia a cada visitante. Por isso, os nomes sugeridos
// já vêm em dados-mundo.js, e o que for consultado ao vivo fica 30 dias guardado no navegador.
async function consultarMundo(k) {
  if (k in DADOS_MUNDO.nomes) return lerMundo(DADOS_MUNDO.nomes[k], DADOS_MUNDO.consulta);
  const gaveta = `mundo:${k}`;
  try {
    const g = JSON.parse(localStorage.getItem(gaveta));
    if (g && Date.now() - g.quando < 30 * 864e5) return lerMundo(g.paises);
  } catch { /* navegador sem armazenamento: consulta ao vivo */ }
  let paises;
  try {
    paises = (await baixarJson(URL_MUNDO + encodeURIComponent(k))).country;
  } catch (erro) {
    return erro.status === 429 ? { situacao: "limite" } : { situacao: "erro", motivo: erro.motivo };
  }
  try { localStorage.setItem(gaveta, JSON.stringify({ quando: Date.now(), paises })); } catch { /* idem */ }
  return lerMundo(paises);
}

// Guarda as respostas boas para não gastar consultas repetidas.
const memoria = new Map();
async function comMemoria(funcao, k) {
  const marca = `${funcao.name}:${k}`;
  if (memoria.has(marca)) return memoria.get(marca);
  const resultado = await funcao(k);
  if (["ok", "nao_encontrado"].includes(resultado.situacao)) memoria.set(marca, resultado);
  return resultado;
}

// ---------------------------------------------------------------------------
// Blocos da página
// ---------------------------------------------------------------------------

const imgBandeira = (codigo, pais) =>
  `<img src="bandeiras/${encodeURIComponent(codigo.toLowerCase())}.svg" alt="Bandeira: ${e(pais)}" title="Bandeira: ${e(pais)}">`;

// itens = [[rotuloEmHtml, valor, textoDoValor]]. A maior barra fica em destaque.
function listaDeBarras(itens, coluna = "6.4em") {
  const maior = Math.max(0, ...itens.map(i => i[1])) || 1;
  const larguraValor = Math.max(6, ...itens.map(i => i[2].length));     // igual em todas as linhas, para as barras serem comparáveis
  return `<ul class="linhas" style="--coluna:${coluna};--valor:${larguraValor}">` + itens.map(([rotulo, valor, texto]) => {
    const largura = valor ? Math.max(valor / maior * 100, 1.5) : 0;
    return `<li${valor === maior ? ' class="auge"' : ""}><span class="rotulo">${rotulo}</span>` +
      `<span class="trilho"><i style="width:${largura.toFixed(1)}%"></i></span><span class="valor">${e(texto)}</span></li>`;
  }).join("") + "</ul>";
}

const cartao = (titulo, corpo) => `<h3>${titulo}</h3>${corpo}`;
const aviso = texto => `<p class="aviso">${e(texto)}</p>`;
const avisoDeErro = (motivo, fonte) => motivo === "proibida"
  ? `Esta prévia não pode consultar ${fonte} ao vivo, e este nome não está entre os que já vêm guardados. No site publicado a consulta funciona.`
  : `Não consegui falar com ${fonte} agora. Confira a internet e tente de novo.`;

function blocoVerbete(exibido, k, soPrimeiroNome) {
  const [ficha, principal] = buscarOrigem(k), notas = [];
  let bandeira = '<span class="globo" title="Origem ainda não cadastrada">🌍</span>',
    origem = "Origem ainda não cadastrada",
    significado = "Este nome ainda não está no dicionário do site, mas os números abaixo valem para ele.";
  if (ficha) {
    bandeira = imgBandeira(ficha.bandeira, ficha.pais);
    origem = `Origem ${e(ficha.origem)} · ${e(ficha.pais)}`;
    significado = e(ficha.significado);
    if (principal) notas.push(`${e(exibido)} tem a mesma raiz de ${e(principal)}.`);
  }
  if (soPrimeiroNome) notas.push("Considerei só o primeiro nome, que é como o IBGE faz a contagem.");
  return `<section class="verbete"><div class="nome-linha"><h2>${e(exibido)}</h2>${bandeira}</div>` +
    `<p class="origem">${origem}</p><p class="significado">${significado}</p>` +
    notas.map(n => `<p class="nota">${n}</p>`).join("") + "</section>";
}

const TITULO_BRASIL = "Quantas pessoas têm esse nome", TITULO_MUNDO = "Onde o nome é mais popular no mundo";

function blocoBrasil(b) {
  if (b.situacao === "nao_encontrado") return cartao(TITULO_BRASIL, aviso(
    "O IBGE não encontrou esse nome. Nomes com menos de 20 pessoas no país não são divulgados."));
  if (b.situacao !== "ok") return cartao(TITULO_BRASIL, aviso(avisoDeErro(b.motivo, "o IBGE")));
  const fatos = [];
  if (b.posicao) fatos.push(`<b>${numero(b.posicao)}º</b> nome mais comum do país`);
  if (b.percentual) fatos.push(`<b>${b.percentual < 0.005 ? "menos de 0,01" : decimal(b.percentual, 2)}%</b> da população`);
  if (b.idade) fatos.push(`Idade mediana de <b>${numero(Math.round(b.idade))} anos</b>`);
  let sexo = "";
  const soma = b.homens + b.mulheres;
  if (soma) {
    const h = b.homens / soma * 100;
    sexo = `<div class="sexo" aria-hidden="true"><i style="width:${h.toFixed(1)}%"></i></div>` +
      `<p class="legenda"><b class="h">Homens</b> ${decimal(h)}% · <b class="m">Mulheres</b> ${decimal(100 - h)}%</p>`;
  }
  return cartao(TITULO_BRASIL, `<p class="numero">${numero(b.total)}</p><p class="unidade">pessoas no Brasil</p>` +
    `<ul class="fatos">${fatos.map(f => `<li>${f}</li>`).join("")}</ul>${sexo}` +
    `<p class="fonte">Fonte: IBGE, Censo ${b.censo}. Conta só o primeiro nome.</p>`);
}

function blocoMundo(m) {
  if (m.situacao === "nao_encontrado") return cartao(TITULO_MUNDO, aviso("Ainda não há dados suficientes desse nome em outros países."));
  if (m.situacao === "limite") return cartao(TITULO_MUNDO, aviso(
    "O limite gratuito de consultas de hoje acabou. Tente este nome de novo amanhã."));
  if (m.situacao !== "ok") return cartao(TITULO_MUNDO, aviso(avisoDeErro(m.motivo, "o nationalize.io")));
  const nomeDo = cod => PAISES.get(cod) || cod, [codigo, chance] = m.paises[0];
  return cartao(TITULO_MUNDO, `<div class="pais-topo">${imgBandeira(codigo, nomeDo(codigo))}<div>` +
    `<p class="pais-nome">${e(nomeDo(codigo))}</p><p class="unidade">${decimal(chance * 100)}% das pessoas com esse nome</p></div></div>` +
    listaDeBarras(m.paises.map(([cod, parte]) =>
      [`${imgBandeira(cod, nomeDo(cod))}<span>${e(nomeDo(cod))}</span>`, parte, `${decimal(parte * 100)}%`]), "9.6em") +
    `<p class="fonte">Fonte: nationalize.io${m.quando ? `, consulta de ${e(m.quando)}` : ""}. É uma estimativa de onde vivem as pessoas com esse nome.</p>`);
}

function blocoDecadas(b, exibido) {
  if (b.situacao !== "ok" || !b.decadas.length) return "";
  const auge = b.decadas.reduce((a, d) => d[1] > a[1] ? d : a)[0];
  const quando = auge.startsWith("anos") ? `nos ${auge}` : auge.startsWith("2020") ? `de ${auge}` : auge;
  return `<article class="cartao largo"><h3>Em que época nasceram</h3>` +
    `<p class="unidade">Pessoas chamadas ${e(exibido)} no Brasil, pela década de nascimento. O auge foi <b>${e(quando)}</b>.</p>` +
    listaDeBarras(b.decadas.map(([rotulo, qtd]) => [`<span>${e(rotulo)}</span>`, qtd, numero(qtd)])) +
    `<p class="fonte">Fonte: IBGE, Censo ${b.censo}.</p></article>`;
}

// ---------------------------------------------------------------------------
// Busca
// ---------------------------------------------------------------------------

const campo = document.getElementById("nome"), resultado = document.getElementById("resultado");
let pedidoAtual = 0;

async function mostrar(digitado) {
  const pedido = ++pedidoAtual;
  digitado = digitado.trim().slice(0, 60);
  campo.value = digitado;
  const palavras = digitado.split(/\s+/).filter(Boolean), primeiro = palavras[0] || "", k = chave(primeiro);
  if (!k) {
    resultado.innerHTML = `<section class="verbete">${aviso("Digite um nome usando letras, por exemplo: Douglas.")}</section>`;
    return;
  }
  const [ficha, principal] = buscarOrigem(k);
  const exibido = ficha && !principal ? ficha.grafia : maiuscula(primeiro);
  resultado.innerHTML = blocoVerbete(exibido, k, palavras.length > 1) +
    `<div class="grade"><article class="cartao" id="brasil">${cartao(TITULO_BRASIL, aviso("Consultando o IBGE…"))}</article>` +
    `<article class="cartao" id="mundo">${cartao(TITULO_MUNDO, aviso("Consultando o nationalize.io…"))}</article></div><div id="decadas"></div>`;

  const por = (id, html) => { if (pedido === pedidoAtual) document.getElementById(id).innerHTML = html; };
  await Promise.all([
    comMemoria(consultarIbge, k).then(b => { por("brasil", blocoBrasil(b)); por("decadas", blocoDecadas(b, exibido)); }),
    comMemoria(consultarMundo, k).then(m => por("mundo", blocoMundo(m))),
  ]);
}

// Cada nome tem o seu endereço (…/#maria), então dá para mandar o link e usar o botão Voltar.
function pesquisar(digitado) {
  const k = chave(digitado.trim().split(/\s+/)[0] || "");
  if (k) history.pushState({ nome: digitado }, "", `#${k}`);
  mostrar(digitado);
}

function nomeDoEndereco() {
  const pergunta = new URLSearchParams(location.search).get("nome");
  let k = location.hash.slice(1);
  try { k = decodeURIComponent(k); } catch { /* endereço malformado: usa como veio */ }
  if (!k) return history.state?.nome || pergunta || NOME_INICIAL;
  return history.state?.nome || BASE.get(chave(k))?.grafia || maiuscula(k);
}

document.getElementById("busca").addEventListener("submit", ev => { ev.preventDefault(); pesquisar(campo.value); campo.blur(); });
const sugestoes = document.getElementById("sugestoes");
sugestoes.insertAdjacentHTML("beforeend", SUGESTOES.map(s => `<a href="#${chave(s)}">${e(s)}</a>`).join(""));
sugestoes.addEventListener("click", ev => {
  if (ev.target.matches("a") && !ev.metaKey && !ev.ctrlKey) { ev.preventDefault(); pesquisar(ev.target.textContent); }
});
addEventListener("popstate", () => mostrar(nomeDoEndereco()));      // Voltar, Avançar e troca do # no endereço
document.getElementById("tamanho").textContent =
  `Origens e significados vêm de um dicionário próprio com ${BASE.size} nomes e ${VARIANTES.size} variantes. Bandeiras: flagcdn.com.`;
mostrar(nomeDoEndereco());
