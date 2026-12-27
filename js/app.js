/* ==========================================================================
   CSA LogicLab — Plataforma de Aprendizagem em Programação
   Colégio Santo Afonso · Manaus
   ========================================================================== */

const CHAVE_ESTADO = "csalogiclab-v1";
const CHAVE_LEGADO_1 = "algolab-v1";
const CHAVE_LEGADO_2 = "codigo" + "quest-v2";
const CHAVE_TEMA = "csalogiclab-tema";
const CHAVE_ATIV = "codigo" + "quest-atividades-v1";
const CHAVE_LISTAS = "csalogiclab-listas-v1";
const CHAVE_LISTAS_LEGADO = "algolab-listas-v1";
const CHAVE_BLOQ = "codigo" + "quest-bloqueios-v1";
const CHAVE_BANCO = "codigo" + "quest-banco-extra-v1";
const CHAVE_BANCO_OBRL = "csalogiclab-obrl-extra-v1";
const CHAVE_EXTRA_CURSOS = "csalogiclab-extracurriculares-v1";
const SESSAO_CHAVE = "csalogiclab-sessao-v1";
const LIMITE_MS = 2500;
const CODIGO_PROFESSOR = "PROF-CSA-2026";
const PAPEL_URL = new URLSearchParams(location.search).get("papel");

// ================================================== Módulos e Trilhas Oficiais OBI
const MODULOS_CATALOGO = [
  { id: "largada", nivelId: "junior", titulo: "Entrada, Saída e Expressões", assunto: "Aritmética e leitura de dados", faixa: "7º ano · Programação Júnior", dificuldade: "1–2" },
  { id: "decisoes", nivelId: "junior", titulo: "Estruturas Condicionais", assunto: "if, elif, else e lógica booleana", faixa: "7º ano · Programação Júnior", dificuldade: "1–3" },
  { id: "lacos", nivelId: "junior", titulo: "Estruturas de Repetição", assunto: "for, while e acumuladores", faixa: "7º/8º ano · Programação Júnior", dificuldade: "2–3" },
  { id: "listas", nivelId: "nivel1", titulo: "Vetores e Matrizes", assunto: "Listas, índices e grades 2D", faixa: "8º ano · Programação Nível 1", dificuldade: "2–4" },
  { id: "strings", nivelId: "nivel1", titulo: "Cadeias de Caracteres", assunto: "Manipulação de texto e contagem", faixa: "8º/9º ano · Programação Nível 1", dificuldade: "2–4" },
  { id: "matematica", nivelId: "nivel1", titulo: "Aritmética e Divisibilidade", assunto: "Divisores, MDC, crivo e potências", faixa: "8º/9º ano · Programação Nível 1", dificuldade: "2–4" },
  { id: "ordenacao", nivelId: "nivel1", titulo: "Ordenação e Estratégia Gulosa", assunto: "Ordenação composta e intervalos", faixa: "9º ano · Programação Nível 1", dificuldade: "3–4" },
  { id: "busca", nivelId: "nivel2", titulo: "Prefixos, Dois Ponteiros e Busca Binária", assunto: "Complexidade O(N) e O(log N)", faixa: "Ensino Médio · Programação Nível 2", dificuldade: "3–5" },
  { id: "grafos", nivelId: "nivel2", titulo: "Grafos: BFS, DFS e Componentes", assunto: "Busca em largura, profundidade e árvores", faixa: "Ensino Médio · Programação Nível 2", dificuldade: "3–5" },
  { id: "vulcao", nivelId: "nivel2", titulo: "Programação Dinâmica", assunto: "Estados, transições e mochila 0/1", faixa: "Ensino Médio · Programação Nível 2/Sênior", dificuldade: "4–5" },
];

const TRILHAS_OBI = [
  { id: "iniciacao1", nome: "Iniciação Nível 1 e Programação Mirim", publico: "6º ano · 10 a 12 anos", tempoPorQuestao: 10, resumo: "Pensamento computacional, lógica proposicional, Portugol e primeiros passos em Python.", modulos: ["largada"] },
  { id: "junior", nome: "Iniciação Nível 2 e Programação Júnior", publico: "7º e 8º ano", tempoPorQuestao: 15, resumo: "Entrada e saída exata, condicionais e laços no formato oficial da OBI Júnior.", modulos: ["largada", "decisoes", "lacos"] },
  { id: "nivel1", nome: "Programação Nível 1", publico: "8º e 9º ano", tempoPorQuestao: 20, resumo: "Vetores, matrizes, textos, divisibilidade, ordenação e algoritmos gulosos.", modulos: ["listas", "strings", "matematica", "ordenacao"] },
  { id: "nivel2", nome: "Programação Nível 2 e Sênior", publico: "Ensino Médio", tempoPorQuestao: 25, resumo: "Somas de prefixo, busca binária, grafos (BFS/DFS) e programação dinâmica.", modulos: ["busca", "grafos", "vulcao"] },
];

const CURSOS_CATALOGO = [
  {
    id: "fundamentos-logica",
    serie: "6º ano · Fundamentos",
    titulo: "Introdução a Algoritmos e Lógica",
    desc: "Sequências, proposições lógicas, variáveis em Portugol e transição para código.",
    tom: "tom-1",
    aulas: [
      { id: "fl-1", mod: "Módulo 1 · Pensamento Computacional", titulo: "Decomposição e Sequências Lógicas", dur: "12 min", resumo: "Como dividir um problema em passos claros e identificar padrões.", material: "Identifique entradas, regras e saídas antes de escrever qualquer algoritmo.", modRef: null },
      { id: "fl-2", mod: "Módulo 1 · Pensamento Computacional", titulo: "Conectivos Lógicos (E, OU, SE-ENTÃO)", dur: "14 min", resumo: "Tabela verdade e interpretação rigorosa de enunciados.", material: "Na programação, 'E' exige todas as condições verdadeiras; 'OU' exige ao menos uma.", modRef: null },
      { id: "fl-3", mod: "Módulo 2 · Portugol", titulo: "Variáveis, Leitura e Escrita", dur: "15 min", resumo: "Armazenar inteiros e textos na memória e imprimir o resultado exato.", material: "Em Portugol usamos leia(x) e escreva(x); em Python usamos input() e print().", modRef: "largada" },
      { id: "fl-4", mod: "Módulo 2 · Portugol", titulo: "Decisões (se / senão) e Repetições", dur: "16 min", resumo: "Controlar o fluxo do algoritmo conforme condições e contadores.", material: "Teste sempre os valores de fronteira (menor, igual e maior que o limite).", modRef: "decisoes" },
    ],
  },
  {
    id: "python-essencial",
    serie: "7º ano · OBI Júnior",
    titulo: "Python Essencial para a OBI",
    desc: "Entrada padrão, condicionais e laços com correção automática em casos de teste.",
    tom: "tom-2",
    aulas: [
      { id: "py-1", mod: "Módulo 1 · Base", titulo: "Entrada e Saída no Juiz Online", dur: "14 min", resumo: "Uso correto de input(), int(), split() e print() sem textos extras.", material: "Nunca coloque texto dentro de input(). O corretor automático compara a saída exata.", modRef: "largada" },
      { id: "py-2", mod: "Módulo 2 · Controle", titulo: "Condicionais Encadeadas (if / elif / else)", dur: "16 min", resumo: "Organização de faixas numéricas e operadores relacionais.", material: "Use elif para faixas mutuamente exclusivas e confira casos de igualdade (<=, >=).", modRef: "decisoes" },
      { id: "py-3", mod: "Módulo 3 · Repetições", titulo: "Laços for, while e Acumuladores", dur: "18 min", resumo: "Contadores, mínimos, máximos e uso de lista como pilha.", material: "Inicialize acumuladores antes de iniciar o laço.", modRef: "lacos" },
    ],
  },
  {
    id: "estruturas-nivel1",
    serie: "8º e 9º ano · OBI Nível 1",
    titulo: "Estruturas de Dados e Estratégias",
    desc: "Vetores, matrizes, cadeias de caracteres, divisibilidade e estratégia gulosa.",
    tom: "tom-3",
    aulas: [
      { id: "n1-1", mod: "Módulo 1 · Coleções", titulo: "Vetores, Vizinhos e Matrizes 2D", dur: "20 min", resumo: "Indexação segura, varreduras em duas direções e pré-cálculo de somas.", material: "Para grades N×N, pré-calcular a soma de cada linha e coluna reduz de O(N³) para O(N²).", modRef: "listas" },
      { id: "n1-2", mod: "Módulo 2 · Texto", titulo: "Strings, Frequência e Cifras", dur: "18 min", resumo: "Fatiamento [::-1], ordenação de caracteres, dicionários e tabela ASCII.", material: "Use ord() e chr() com resto módulo 26 para deslocamentos circulares no alfabeto.", modRef: "strings" },
      { id: "n1-3", mod: "Módulo 3 · Matemática", titulo: "Divisores até √N, Euclides e Crivo", dur: "22 min", resumo: "Evitar tempo excedido com matemática discreta e exponenciação binária.", material: "Sempre que N chega a 10⁹, procure solução O(1), O(log N) ou O(√N).", modRef: "matematica" },
      { id: "n1-4", mod: "Módulo 4 · Otimização", titulo: "Ordenação Composta e Escolha Gulosa", dur: "22 min", resumo: "Chaves de ordenação com tuplas e seleção de intervalos pelo término.", material: "Em problemas de intervalos, ordenar pelo menor horário de término garante o ótimo.", modRef: "ordenacao" },
    ],
  },
  {
    id: "algoritmos-nivel2",
    serie: "Ensino Médio · OBI Nível 2 / Sênior",
    titulo: "Algoritmos Avançados para Olimpíadas",
    desc: "Busca binária, dois ponteiros, grafos (BFS/DFS) e programação dinâmica.",
    tom: "tom-4",
    aulas: [
      { id: "n2-1", mod: "Módulo 1 · Busca", titulo: "Somas de Prefixo, Dois Ponteiros e Busca Binária", dur: "24 min", resumo: "Consultas em O(1), janela deslizante e busca binária na resposta.", material: "Se a resposta é monótona, aplique busca binária sobre o intervalo de respostas.", modRef: "busca" },
      { id: "n2-2", mod: "Módulo 2 · Grafos", titulo: "Flood Fill, Componentes Conexas e BFS", dur: "26 min", resumo: "Representação por lista de adjacência, Union-Find e menor caminho sem pesos.", material: "Use collections.deque em BFS para garantir popleft() em O(1).", modRef: "grafos" },
      { id: "n2-3", mod: "Módulo 3 · PD", titulo: "Programação Dinâmica: 1D, 2D, LIS e Mochila 0/1", dur: "28 min", resumo: "Definição de estado, transição ótima e redução de memória.", material: "Na Mochila 0/1 com vetor 1D, percorra a capacidade de trás para frente.", modRef: "vulcao" },
    ],
  },
];

// Somente os dois cursos extracurriculares solicitados (estrutura pronta para aulas do professor)
const EXTRACURRICULARES_BASE = [
  {
    id: "arduino",
    categoria: "Extracurricular · Hardware e Robótica",
    titulo: "Arduino",
    desc: "Eletrônica básica, protoboard, sensores, atuadores e programação de microcontroladores.",
    tom: "tom-5",
    modulos: [],
  },
  {
    id: "opencv",
    categoria: "Extracurricular · Python Aplicado",
    titulo: "Visão Computacional (OpenCV)",
    desc: "Processamento de imagens, filtros, detecção de contornos e análise de vídeo em Python.",
    tom: "tom-6",
    modulos: [],
  },
];

function lerExtracurriculares() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_EXTRA_CURSOS) || "null");
    if (salvo && typeof salvo === "object") {
      return EXTRACURRICULARES_BASE.map((c) => ({
        ...c,
        modulos: Array.isArray(salvo[c.id]) ? salvo[c.id] : [],
      }));
    }
  } catch {}
  return EXTRACURRICULARES_BASE.map((c) => ({ ...c, modulos: [] }));
}
function salvarExtracurriculares(cursos) {
  const mapa = {};
  cursos.forEach((c) => { mapa[c.id] = c.modulos || []; });
  try { localStorage.setItem(CHAVE_EXTRA_CURSOS, JSON.stringify(mapa)); } catch {}
}

// ================================================== Bancos de Questões (OBI & OBRL)
const moduloIdDe = (q) => q.modulo || q["il" + "ha"] || "largada";
const moduloInfo = (id) => MODULOS_CATALOGO.find((m) => m.id === id) || MODULOS_CATALOGO[0];

function lerBancoExtra() {
  try { const a = JSON.parse(localStorage.getItem(CHAVE_BANCO) || "[]"); return Array.isArray(a) ? a : []; } catch { return []; }
}
function salvarBancoExtra(lista) { try { localStorage.setItem(CHAVE_BANCO, JSON.stringify(lista)); } catch {} }
function carregarBancoExtra() {
  const ids = new Set(window.QUESTOES.map((q) => q.id));
  lerBancoExtra().forEach((q) => {
    if (q && q.id && !ids.has(q.id)) { window.QUESTOES.push({ ...q, importada: true }); ids.add(q.id); }
  });
}
carregarBancoExtra();

function lerBancoOBRLExtra() {
  try { const a = JSON.parse(localStorage.getItem(CHAVE_BANCO_OBRL) || "[]"); return Array.isArray(a) ? a : []; } catch { return []; }
}
function salvarBancoOBRLExtra(lista) { try { localStorage.setItem(CHAVE_BANCO_OBRL, JSON.stringify(lista)); } catch {} }
function carregarBancoOBRLExtra() {
  const ids = new Set((window.QUESTOES_OBRL || []).map((q) => q.id));
  lerBancoOBRLExtra().forEach((q) => {
    if (q && q.id && !ids.has(q.id)) { window.QUESTOES_OBRL.push({ ...q, importada: true }); ids.add(q.id); }
  });
}
carregarBancoOBRLExtra();

const questao = (id) => window.QUESTOES.find((q) => q.id === id);
const questoesDoModulo = (modId) => window.QUESTOES.filter((q) => moduloIdDe(q) === modId);
const questaoOBRL = (id) => (window.QUESTOES_OBRL || []).find((q) => q.id === id);
const questoesDoNivelOBRL = (nivelId) => (window.QUESTOES_OBRL || []).filter((q) => q.nivel === nivelId);

// ================================================== Armazenamento Local
function lerAtividadesStore() {
  try {
    const raw = JSON.parse(localStorage.getItem(CHAVE_ATIV) || "{}");
    return { lista: Array.isArray(raw.lista) ? raw.lista : [], entregas: Array.isArray(raw.entregas) ? raw.entregas : [] };
  } catch { return { lista: [], entregas: [] }; }
}
function salvarAtividadesStore(store) {
  try { localStorage.setItem(CHAVE_ATIV, JSON.stringify(store)); }
  catch { toast("Imagem muito grande para salvar localmente."); }
}

function listasPadrao() {
  return [
    { id: "lista-base-7a", titulo: "Lista 01 — Entrada, Saída e Condicionais", turma: "7º ano A", assunto: "Python Essencial", prazo: "Sexta, 18h", questoesIds: ["tomadas", "bondinho", "monica", "basquete", "fliper"], criadaEm: Date.now() - 864e5 * 2 },
    { id: "lista-base-6a", titulo: "Lista 01 — Primeiros Algoritmos", turma: "6º ano A", assunto: "Lógica e Algoritmos", prazo: "Quinta, 18h", questoesIds: ["tomadas", "domino", "bondinho"], criadaEm: Date.now() - 864e5 },
    { id: "lista-base-8a", titulo: "Lista 02 — Repetições e Vetores", turma: "8º ano A", assunto: "Programação Nível 1", prazo: "Segunda, 18h", questoesIds: ["garcom", "saldo", "lampadas", "milhao", "campo_minado"], criadaEm: Date.now() - 864e5 },
  ];
}
function lerListasStore() {
  try {
    const raw = JSON.parse(localStorage.getItem(CHAVE_LISTAS) || localStorage.getItem(CHAVE_LISTAS_LEGADO) || "null");
    if (Array.isArray(raw)) return raw;
  } catch {}
  return listasPadrao();
}
function salvarListasStore(listas) { try { localStorage.setItem(CHAVE_LISTAS, JSON.stringify(listas)); } catch {} }

function bloqueiosPadraoPorTurma(turma) {
  const t = String(turma || "");
  if (/^6[º°o]/i.test(t)) return ["listas", "strings", "matematica", "ordenacao", "busca", "grafos", "vulcao", "obrl_beta", "obrl_gama", "obrl_omega", "obrl_delta", "obrl_psi"];
  if (/^7[º°o]/i.test(t)) return ["busca", "grafos", "vulcao", "obrl_gama", "obrl_omega", "obrl_delta", "obrl_psi"];
  if (/^8[º°o]/i.test(t)) return ["obrl_omega", "obrl_delta", "obrl_psi"];
  if (/^9[º°o]/i.test(t)) return ["obrl_delta", "obrl_psi"];
  return [];
}
function lerBloqueiosStore() {
  try {
    const raw = JSON.parse(localStorage.getItem(CHAVE_BLOQ) || "null");
    if (raw && typeof raw === "object" && raw.porTurma) {
      return { porTurma: raw.porTurma || {}, excecoesAluno: raw.excecoesAluno || {}, historico: Array.isArray(raw.historico) ? raw.historico : [] };
    }
  } catch {}
  const porTurma = {};
  ["6º ano A", "7º ano A", "7º ano B", "8º ano A", "9º ano A"].forEach((t) => {
    porTurma[t] = {};
    bloqueiosPadraoPorTurma(t).forEach((id) => {
      porTurma[t][id] = { bloq: true, liberarEm: "", por: "Padrão da série", em: Date.now() };
    });
  });
  return { porTurma, excecoesAluno: {}, historico: [] };
}
function salvarBloqueiosStore(store) { try { localStorage.setItem(CHAVE_BLOQ, JSON.stringify(store)); } catch {} }

function hojeISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
const SECOES_CONTROLE = [
  { id: "secao_cursos", titulo: "Cursos", desc: "Aulas estruturadas por série" },
  { id: "secao_atividades", titulo: "Atividades", desc: "Listas de exercícios e tarefas" },
  { id: "secao_obi", titulo: "Preparação OBI", desc: "Módulos e questões de programação" },
  { id: "secao_obrl", titulo: "Preparação OBRL", desc: "Raciocínio lógico (6 níveis oficiais)" },
  { id: "secao_extra", titulo: "Cursos Extracurriculares", desc: "Arduino e OpenCV" },
  { id: "secao_simulado_obi", titulo: "Simulados OBI", desc: "Simulados cronometrados OBI" },
  { id: "secao_simulado_obrl", titulo: "Simulados OBRL", desc: "Simulados cronometrados OBRL" },
];

function infoBloqueioItem(itemId, turma, alunoCodigo = "") {
  const store = lerBloqueiosStore();
  const cod = String(alunoCodigo || "").toUpperCase();
  const exVal = cod ? store.excecoesAluno?.[cod]?.[itemId] : undefined;
  if (exVal === true || exVal === "liberar") return { bloqueado: false, liberarEm: "", excecao: "liberar" };
  if (exVal === "bloquear") return { bloqueado: true, liberarEm: "", excecao: "bloquear" };
  const mapaTurma = store.porTurma?.[turma];
  const reg = mapaTurma && itemId in mapaTurma
    ? mapaTurma[itemId]
    : (bloqueiosPadraoPorTurma(turma).includes(itemId) ? { bloq: true, liberarEm: "" } : null);
  if (!reg || !reg.bloq) return { bloqueado: false, liberarEm: reg?.liberarEm || "", excecao: false };
  if (reg.liberarEm && hojeISO() >= reg.liberarEm) return { bloqueado: false, liberarEm: reg.liberarEm, excecao: false };
  return { bloqueado: true, liberarEm: reg.liberarEm || "", excecao: false };
}
function moduloBloqueadoParaAluno(itemId) {
  if (ehProfessor() && estado.modoProfessor) return { bloqueado: false, liberarEm: "", excecao: false };
  const turma = estado.aluno?.turma || "7º ano A";
  const cod = estado.aluno?.codigo || `${turma}::${estado.aluno?.nome || ""}`;
  if (itemId.startsWith("obrl_") && infoBloqueioItem("secao_obrl", turma, cod).bloqueado) {
    return { bloqueado: true, liberarEm: "", excecao: false };
  }
  if (MODULOS_CATALOGO.some((m) => m.id === itemId) && infoBloqueioItem("secao_obi", turma, cod).bloqueado) {
    return { bloqueado: true, liberarEm: "", excecao: false };
  }
  if (itemId.startsWith("curso_") && infoBloqueioItem("secao_cursos", turma, cod).bloqueado) {
    return { bloqueado: true, liberarEm: "", excecao: false };
  }
  return infoBloqueioItem(itemId, turma, cod);
}
function prazoEfetivo(item, alunoCodigo = "") {
  const cod = String(alunoCodigo || estado.aluno?.codigo || "").toUpperCase();
  const ind = cod && item?.prazosIndividuais?.[cod];
  return ind ? `${ind} (reaberto)` : (item?.prazo || "Sem prazo");
}

// ================================================== Estado da Conta
function ehProfessor() {
  if (PAPEL_URL === "professor") return true;
  if (PAPEL_URL === "aluno") return false;
  return estado.aluno?.role === "professor";
}
function contaPadrao() {
  return {
    progresso: {},
    progressoOBRL: {},
    tentativas: [],
    tentativasOBRL: [],
    execucoes: 0,
    rascunhos: {},
    aulasConcluidas: {},
    atividadesFeitas: {},
    diasEstudo: [],
    simulados: [],
    simuladosOBRL: [],
    recentesOBI: [],
    recentesOBRL: [],
    ultimoAcesso: null,
  };
}
function estadoPadrao() {
  return {
    aluno: null,
    ...contaPadrao(),
    modoProfessor: false,
    turmasExtras: [],
    alunosCadastrados: [],
    contas: {},
    relatosErro: [],
  };
}
let estado = (() => {
  try {
    const salvo = localStorage.getItem(CHAVE_ESTADO) || localStorage.getItem(CHAVE_LEGADO_1) || localStorage.getItem(CHAVE_LEGADO_2);
    return { ...estadoPadrao(), ...JSON.parse(salvo || "{}") };
  } catch { return estadoPadrao(); }
})();

function chaveConta(al) { return al ? (al.codigo || `${al.turma}::${al.nome}`).toUpperCase() : null; }
function sincronizarContaAtual() {
  const k = chaveConta(estado.aluno);
  if (!k) return;
  estado.contas ||= {};
  estado.contas[k] = {
    progresso: estado.progresso || {},
    progressoOBRL: estado.progressoOBRL || {},
    tentativas: estado.tentativas || [],
    tentativasOBRL: estado.tentativasOBRL || [],
    execucoes: estado.execucoes || 0,
    rascunhos: estado.rascunhos || {},
    aulasConcluidas: estado.aulasConcluidas || {},
    atividadesFeitas: estado.atividadesFeitas || {},
    diasEstudo: estado.diasEstudo || [],
    simulados: estado.simulados || [],
    simuladosOBRL: estado.simuladosOBRL || [],
    recentesOBI: estado.recentesOBI || [],
    recentesOBRL: estado.recentesOBRL || [],
    ultimoAcesso: estado.ultimoAcesso || null,
  };
}
function trocarParaAluno(novoAluno) {
  sincronizarContaAtual();
  estado.aluno = novoAluno;
  const k = chaveConta(novoAluno);
  const dados = (estado.contas && estado.contas[k]) ? { ...contaPadrao(), ...estado.contas[k] } : contaPadrao();
  Object.assign(estado, dados);
  salvar();
}
const salvar = () => {
  if (PAPEL_URL) return;
  sincronizarContaAtual();
  try { localStorage.setItem(CHAVE_ESTADO, JSON.stringify(estado)); } catch {}
};

// ================================================== Helpers de DOM
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// ================================================== Tema Claro / Escuro
function temaAtual() {
  return document.documentElement.dataset.theme === "escuro" ? "escuro" : "claro";
}
function aplicarTema(tema) {
  const t = tema === "escuro" ? "escuro" : "claro";
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem(CHAVE_TEMA, t); } catch {}
  const ico = $("#ico-tema");
  const lbl = $("#lbl-tema");
  if (ico) ico.innerHTML = ART.icon(t === "escuro" ? "sol" : "lua");
  if (lbl) lbl.textContent = t === "escuro" ? "Tema claro" : "Tema escuro";
  const lgBtn = $("#btn-tema-login");
  if (lgBtn) lgBtn.innerHTML = `${ART.icon(t === "escuro" ? "sol" : "lua")} <span>${t === "escuro" ? "Tema claro" : "Tema escuro"}</span>`;
}
$("#btn-tema").onclick = () => aplicarTema(temaAtual() === "escuro" ? "claro" : "escuro");
aplicarTema(localStorage.getItem(CHAVE_TEMA) || temaAtual());

// ================================================== Helpers
const prog = (id) => (estado.progresso[id] ||= { melhor: 0, envios: 0, enviosSemSucesso: 0, abertoEm: null, resolvidoEm: null });
const fmtTempo = (seg) => { seg = Math.max(0, Math.round(seg)); const m = Math.floor(seg / 60), s = seg % 60; return m >= 60 ? `${Math.floor(m / 60)}h${String(m % 60).padStart(2, "0")}` : `${m}:${String(s).padStart(2, "0")}`; };
const fmtData = (ts) => new Date(ts).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
function iniciaisDe(nome) {
  const p = String(nome || "CS").trim().split(/\s+/).filter(Boolean);
  return p.length >= 2 ? (p[0][0] + p[p.length - 1][0]).toUpperCase() : (p[0] || "CS").slice(0, 2).toUpperCase();
}
function todasTurmas() { return [...new Set(["6º ano A", "7º ano A", "7º ano B", "8º ano A", "9º ano A", ...(estado.turmasExtras || [])])]; }
function siglaTurma(t) { const m = String(t).match(/(\d)[^\w]*([A-Za-z])?/); return m ? `${m[1]}${(m[2] || "A").toUpperCase()}` : "00"; }
function gerarCodigoAluno(turma) {
  const existentes = new Set((estado.alunosCadastrados || []).map((a) => a.codigo));
  for (let i = 0; i < 50; i++) {
    const cod = `CSA-${siglaTurma(turma)}-${Math.floor(1000 + Math.random() * 9000)}`;
    if (!existentes.has(cod)) return cod;
  }
  return `CSA-${siglaTurma(turma)}-${Date.now().toString().slice(-4)}`;
}
function copiarTexto(txt, msg = "Copiado para a área de transferência.") { navigator.clipboard?.writeText(txt).catch(() => {}); toast(msg, "ok"); }
function embaralhar(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function sortearSemRepetir(candidatas, qtd, recentesIds) {
  const recSet = new Set(recentesIds || []);
  const novas = embaralhar(candidatas.filter((q) => !recSet.has(q.id)));
  const usadas = embaralhar(candidatas.filter((q) => recSet.has(q.id)));
  return [...novas, ...usadas].slice(0, Math.min(qtd, candidatas.length));
}
function registrarDiaEstudo() {
  estado.diasEstudo ||= [];
  const h = hojeISO();
  if (!estado.diasEstudo.includes(h)) {
    estado.diasEstudo.push(h);
    if (estado.diasEstudo.length > 90) estado.diasEstudo = estado.diasEstudo.slice(-90);
  }
}
function diasEstudoSemana() {
  const labels = ["S", "T", "Q", "Q", "S", "S", "D"];
  const set = new Set(estado.diasEstudo || []);
  const hoje = new Date();
  const diaSem = (hoje.getDay() + 6) % 7;
  const inicio = new Date(hoje);
  inicio.setDate(hoje.getDate() - diaSem);
  const dias = labels.map((lbl, idx) => {
    const d = new Date(inicio);
    d.setDate(inicio.getDate() + idx);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    return { lbl, ativo: set.has(iso) };
  });
  return { dias, total: dias.filter((d) => d.ativo).length };
}
function sequenciaDias() {
  const set = new Set(estado.diasEstudo || []);
  let seq = 0;
  const d = new Date();
  for (let i = 0; i < 60; i++) {
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if (set.has(iso)) { seq++; d.setDate(d.getDate() - 1); }
    else if (i === 0) d.setDate(d.getDate() - 1);
    else break;
  }
  return seq;
}

// ================================================== Toasts & Modal
function toast(texto, tipo = "") {
  const el = document.createElement("div");
  el.className = `toast ${tipo}`;
  el.innerHTML = `${ART.icon(tipo === "ok" ? "check" : "ajuda")} <span>${esc(texto)}</span>`;
  $("#toasts").appendChild(el);
  setTimeout(() => el.classList.add("sai"), 3600);
  setTimeout(() => el.remove(), 4000);
}
function abrirModal(html, opts = {}) {
  const cx = $("#modal-caixa");
  if (cx) cx.classList.toggle("largo", !!opts.largo);
  $("#modal-conteudo").innerHTML = html;
  $("#modal").classList.remove("escondido");
}
function fecharModal() {
  const cx = $("#modal-caixa");
  if (cx) cx.classList.remove("largo");
  $("#modal").classList.add("escondido");
}
$("#modal-fechar").onclick = fecharModal;
$("#modal").onclick = (e) => { if (e.target.id === "modal") fecharModal(); };

// ================================================== Executor Python (Web Worker)
class ExecutorPython {
  constructor() { this.seq = 0; this.pendentes = new Map(); this.interativos = new Map(); this.ouvintes = []; this.criar(); }
  criar() {
    this.pronto = false;
    this.aviso("carregando");
    this.worker = new Worker("js/worker.js");
    this.prontoPromise = new Promise((ok) => (this._ok = ok));
    this.worker.onmessage = (e) => {
      const m = e.data;
      if (m.tipo === "pronto") { this.pronto = true; this._ok(); this.aviso("pronto"); }
      else if (m.tipo === "falha") this.aviso("falha");
      else if (m.tipo === "stdout") this.interativos.get(m.id)?.onStdout?.(m.texto);
      else if (m.tipo === "pedir_input") {
        const h = this.interativos.get(m.id);
        if (h?.onInput) h.onInput(m.prompt, (valor) => this.worker.postMessage({ tipo: "resposta_input", id: m.id, valor }));
      } else if (m.tipo === "resultado") {
        this.interativos.delete(m.id);
        const cb = this.pendentes.get(m.id);
        if (cb) { this.pendentes.delete(m.id); cb(m); }
      }
    };
    this.worker.onerror = () => this.aviso("falha");
  }
  aviso(s) { this.status = s; this.ouvintes.forEach((f) => f(s)); }
  aoMudar(f) { this.ouvintes.push(f); f(this.status); }
  parar() {
    for (const [, cb] of this.pendentes) cb({ cancelado: true, stdout: "" });
    this.pendentes.clear(); this.interativos.clear(); this.worker.terminate(); this.criar();
  }
  async executar(codigo, entrada, limite = LIMITE_MS) {
    await this.prontoPromise;
    return new Promise((resolve) => {
      const id = ++this.seq;
      const timer = setTimeout(() => { this.pendentes.delete(id); this.worker.terminate(); this.criar(); resolve({ timeout: true }); }, limite);
      this.pendentes.set(id, (r) => { clearTimeout(timer); resolve(r); });
      this.worker.postMessage({ id, codigo, entrada, modo: "batch" });
    });
  }
  async executarInterativo(codigo, handlers) {
    await this.prontoPromise;
    return new Promise((resolve) => {
      const id = ++this.seq;
      this.interativos.set(id, handlers);
      this.pendentes.set(id, (r) => resolve(r));
      this.worker.postMessage({ id, codigo, modo: "interativo" });
    });
  }
}
const python = new ExecutorPython();

const DICAS_ERRO = {
  SyntaxError: "Erro de sintaxe nesta linha. Verifique parênteses, aspas e dois-pontos (:) em if, for e while.",
  IndentationError: "Recuo incorreto. Blocos internos precisam ter o mesmo número de espaços.",
  NameError: "Identificador não definido. Confira a grafia da variável ou função.",
  ValueError: "Conversão inválida. Para ler vários inteiros na mesma linha, use [int(x) for x in input().split()].",
  TypeError: "Operação entre tipos incompatíveis. Converta a entrada com int() ou float().",
  ZeroDivisionError: "Divisão por zero. Verifique o divisor.",
  EOFError: "O programa tentou ler mais linhas do que existem na entrada.",
  IndexError: "Índice fora dos limites da lista.",
  KeyError: "Chave inexistente no dicionário.",
};
const dicaErro = (cls) => DICAS_ERRO[cls] || "Verifique a mensagem de erro e a linha indicada no editor.";
const tokens = (s) => String(s).trim().split(/\s+/).filter(Boolean);
const saidasIguais = (a, b) => { const x = tokens(a), y = tokens(b); return x.length === y.length && x.every((t, i) => t === y[i]); };
const temTextoNoInput = (cod) => /\binput\s*\(\s*[^)\s]/.test(cod.replace(/#.*$/gm, ""));

// ================================================== Turmas Demo (Fictícias com histórico realista para inspeção docente)
const AGORA_REF = Date.now();
const TURMAS_DEMO = {
  "6º ano A": [
    {
      id: "d1", codigo: "CSA-6A-1042", nome: "Helena Souza", resolvidas: 2, envios: 3, acertos: 2, erros: { WA: 1 }, tempoMed: 210,
      notas: { tomadas: 100, bondinho: 100 },
      tentativas: [
        { questao: "tomadas", ts: AGORA_REF - 864e5 * 2, codigo: "t1, t2, t3, t4 = map(int, input().split())\nprint(t1 + t2 + t3 + t4)", pontos: 0, tempoSeg: 195, veredito: "WA", erro: null, resumo: [{ nome: "Geral", pontos: 0, max: 100, ok: false }], detalhesCasos: [{ subtarefa: "Geral", caso: 1, veredito: "WA", entrada: "2 4 3 2", esperado: "8", obtido: "11" }] },
        { questao: "tomadas", ts: AGORA_REF - 864e5 * 2 + 120000, codigo: "t1, t2, t3, t4 = map(int, input().split())\nprint(t1 + t2 + t3 + t4 - 3)", pontos: 100, tempoSeg: 240, veredito: "AC", erro: null, resumo: [{ nome: "Geral", pontos: 100, max: 100, ok: true }], detalhesCasos: [{ subtarefa: "Geral", caso: 1, veredito: "AC", entrada: "2 4 3 2", esperado: "8", obtido: "8" }] },
        { questao: "bondinho", ts: AGORA_REF - 864e5, codigo: "a = int(input())\nm = int(input())\nprint('S' if a + m <= 50 else 'N')", pontos: 100, tempoSeg: 180, veredito: "AC", erro: null, resumo: [{ nome: "Geral", pontos: 100, max: 100, ok: true }], detalhesCasos: [{ subtarefa: "Geral", caso: 1, veredito: "AC", entrada: "10\\n20", esperado: "S", obtido: "S" }] },
      ],
      progressoOBRL: { obrl_a2: { correta: true, ultima: 0, ts: AGORA_REF - 864e5 }, obrl_a4: { correta: false, ultima: 2, ts: AGORA_REF - 432e5 } },
      tentativasOBRL: [
        { questao: "obrl_a2", marcada: 0, correta: 0, acertou: true, ts: AGORA_REF - 864e5, fase: 1, pontos: 10, nivel: "obrl_alfa", tema: "Lógica espacial e visual" },
        { questao: "obrl_a4", marcada: 2, correta: 3, acertou: false, ts: AGORA_REF - 432e5, fase: 1, pontos: 10, nivel: "obrl_alfa", tema: "Correlacionamento" },
      ],
      simulados: [],
      simuladosOBRL: [
        { tipo: "OBRL", nivel: "Alfa–Iota (6º ano · Ensino Fundamental)", nivelId: "obrl_alfa", fase: "todas", qtd: 2, acertos: 1, media: 50, ptsObtidos: 10, ptsMax: 20, tempoSeg: 410, ts: AGORA_REF - 432e5, ids: ["obrl_a2", "obrl_a4"], respostas: { obrl_a2: 0, obrl_a4: 2 } },
      ],
    },
    {
      id: "d2", codigo: "CSA-6A-2085", nome: "Davi Oliveira", resolvidas: 1, envios: 4, acertos: 1, erros: { RE: 2, WA: 1 }, tempoMed: 420,
      notas: { tomadas: 100, bondinho: 40 },
      tentativas: [
        { questao: "tomadas", ts: AGORA_REF - 864e5 * 2, codigo: "t1, t2, t3, t4 = map(int, input().split())\nprint(t1 + t2 + t3 + t4 - 3)", pontos: 100, tempoSeg: 310, veredito: "AC", erro: null, resumo: [{ nome: "Geral", pontos: 100, max: 100, ok: true }], detalhesCasos: [{ subtarefa: "Geral", caso: 1, veredito: "AC", entrada: "2 4 3 2", esperado: "8", obtido: "8" }] },
        { questao: "bondinho", ts: AGORA_REF - 864e5, codigo: "a = input()\nm = input()\nif a + m <= 50:\n    print('S')", pontos: 0, tempoSeg: 420, veredito: "RE", erro: "TypeError: '<=' not supported between instances of 'str' and 'int'", resumo: [{ nome: "Geral", pontos: 0, max: 100, ok: false }], detalhesCasos: [{ subtarefa: "Geral", caso: 1, veredito: "RE", entrada: "10\\n20", esperado: "S", obtido: "", erro: "TypeError: '<=' not supported between instances of 'str' and 'int'", linha: 3 }] },
      ],
      progressoOBRL: { obrl_a1: { correta: false, ultima: 2, ts: AGORA_REF - 432e5 } },
      tentativasOBRL: [
        { questao: "obrl_a1", marcada: 2, correta: 1, acertou: false, ts: AGORA_REF - 432e5, fase: 2, pontos: 10, nivel: "obrl_alfa", tema: "Correlacionamento" },
      ],
      simulados: [], simuladosOBRL: [],
    },
    { id: "d9", codigo: "CSA-6A-2910", nome: "Laura Mendes", resolvidas: 1, envios: 2, acertos: 1, erros: { WA: 1 }, tempoMed: 260, notas: { tomadas: 100, domino: 40 }, tentativas: [], progressoOBRL: {}, tentativasOBRL: [], simulados: [], simuladosOBRL: [] },
  ],
  "7º ano A": [
    {
      id: "d3", codigo: "CSA-7A-3110", nome: "Beatriz Lima", resolvidas: 5, envios: 6, acertos: 5, erros: { WA: 1 }, tempoMed: 185,
      notas: { tomadas: 100, bondinho: 100, monica: 100, basquete: 100, fliper: 100 },
      tentativas: [
        { questao: "tomadas", ts: AGORA_REF - 864e5 * 3, codigo: "t1, t2, t3, t4 = map(int, input().split())\nprint(t1 + t2 + t3 + t4 - 3)", pontos: 100, tempoSeg: 140, veredito: "AC", erro: null, resumo: [{ nome: "Geral", pontos: 100, max: 100, ok: true }], detalhesCasos: [{ subtarefa: "Geral", caso: 1, veredito: "AC", entrada: "2 4 3 2", esperado: "8", obtido: "8" }] },
        { questao: "basquete", ts: AGORA_REF - 864e5, codigo: "d = int(input())\nif d <= 800:\n    print(1)\nelif d <= 1400:\n    print(2)\nelse:\n    print(3)", pontos: 100, tempoSeg: 210, veredito: "AC", erro: null, resumo: [{ nome: "Geral", pontos: 100, max: 100, ok: true }], detalhesCasos: [{ subtarefa: "Geral", caso: 1, veredito: "AC", entrada: "800", esperado: "1", obtido: "1" }, { subtarefa: "Geral", caso: 2, veredito: "AC", entrada: "1401", esperado: "3", obtido: "3" }] },
      ],
      progressoOBRL: { obrl_b1: { correta: true, ultima: 2, ts: AGORA_REF - 864e5 }, obrl_b6: { correta: true, ultima: 1, ts: AGORA_REF - 432e5 } },
      tentativasOBRL: [
        { questao: "obrl_b1", marcada: 2, correta: 2, acertou: true, ts: AGORA_REF - 864e5, fase: 1, pontos: 10, nivel: "obrl_beta", tema: "Correlacionamento" },
        { questao: "obrl_b6", marcada: 1, correta: 1, acertou: true, ts: AGORA_REF - 432e5, fase: 2, pontos: 15, nivel: "obrl_beta", tema: "Sudoku" },
      ],
      simulados: [
        { tipo: "OBI", nivel: "Programação Nível Júnior (PJ)", qtd: 2, acertos: 2, media: 100, tempoSeg: 460, ts: AGORA_REF - 864e5, ids: ["tomadas", "basquete"], notas: { tomadas: 100, basquete: 100 }, codigos: { tomadas: "t1,t2,t3,t4=map(int,input().split())\nprint(t1+t2+t3+t4-3)", basquete: "d=int(input())\nprint(1 if d<=800 else 2 if d<=1400 else 3)" } },
      ],
      simuladosOBRL: [
        { tipo: "OBRL", nivel: "Beta–Kappa (7º ano · Ensino Fundamental)", nivelId: "obrl_beta", fase: "todas", qtd: 2, acertos: 2, media: 100, ptsObtidos: 25, ptsMax: 25, tempoSeg: 380, ts: AGORA_REF - 432e5, ids: ["obrl_b1", "obrl_b6"], respostas: { obrl_b1: 2, obrl_b6: 1 } },
      ],
    },
    {
      id: "d4", codigo: "CSA-7A-4291", nome: "Lucas Ferreira", resolvidas: 3, envios: 6, acertos: 3, erros: { WA: 2, RE: 1 }, tempoMed: 310,
      notas: { tomadas: 100, bondinho: 100, monica: 100, basquete: 30 },
      tentativas: [
        { questao: "tomadas", ts: AGORA_REF - 864e5 * 2, codigo: "t1, t2, t3, t4 = map(int, input().split())\nprint(t1 + t2 + t3 + t4 - 3)", pontos: 100, tempoSeg: 220, veredito: "AC", erro: null, resumo: [{ nome: "Geral", pontos: 100, max: 100, ok: true }], detalhesCasos: [{ subtarefa: "Geral", caso: 1, veredito: "AC", entrada: "2 4 3 2", esperado: "8", obtido: "8" }] },
        { questao: "bondinho", ts: AGORA_REF - 864e5 * 2 + 300000, codigo: "a = int(input())\nm = int(input())\nprint('S' if a + m <= 50 else 'N')", pontos: 100, tempoSeg: 185, veredito: "AC", erro: null, resumo: [{ nome: "Geral", pontos: 100, max: 100, ok: true }], detalhesCasos: [{ subtarefa: "Geral", caso: 1, veredito: "AC", entrada: "10\\n20", esperado: "S", obtido: "S" }] },
        { questao: "basquete", ts: AGORA_REF - 432e5, codigo: "d = int(input())\nif d < 800:\n    print(1)\nelif d < 1400:\n    print(2)\nelse:\n    print(3)", pontos: 30, tempoSeg: 390, veredito: "WA", erro: null, resumo: [{ nome: "Casos básicos", pontos: 30, max: 30, ok: true }, { nome: "Fronteiras (800 e 1400)", pontos: 0, max: 70, ok: false }], detalhesCasos: [{ subtarefa: "Casos básicos", caso: 1, veredito: "AC", entrada: "500", esperado: "1", obtido: "1" }, { subtarefa: "Fronteiras (800 e 1400)", caso: 1, veredito: "WA", entrada: "800", esperado: "1", obtido: "2" }] },
      ],
      progressoOBRL: { obrl_b1: { correta: true, ultima: 2, ts: AGORA_REF - 864e5 }, obrl_b6: { correta: false, ultima: 2, ts: AGORA_REF - 216e5 } },
      tentativasOBRL: [
        { questao: "obrl_b1", marcada: 2, correta: 2, acertou: true, ts: AGORA_REF - 864e5, fase: 1, pontos: 10, nivel: "obrl_beta", tema: "Correlacionamento" },
        { questao: "obrl_b6", marcada: 2, correta: 1, acertou: false, ts: AGORA_REF - 216e5, fase: 2, pontos: 15, nivel: "obrl_beta", tema: "Sudoku" },
      ],
      simulados: [
        { tipo: "OBI", nivel: "Programação Nível Júnior (PJ)", qtd: 2, acertos: 1, media: 65, tempoSeg: 590, ts: AGORA_REF - 432e5, ids: ["bondinho", "basquete"], notas: { bondinho: 100, basquete: 30 }, codigos: { bondinho: "a=int(input())\nm=int(input())\nprint('S' if a+m<=50 else 'N')", basquete: "d = int(input())\nif d < 800:\n    print(1)\nelif d < 1400:\n    print(2)\nelse:\n    print(3)" } },
      ],
      simuladosOBRL: [
        { tipo: "OBRL", nivel: "Beta–Kappa (7º ano · Ensino Fundamental)", nivelId: "obrl_beta", fase: "todas", qtd: 2, acertos: 1, media: 40, ptsObtidos: 10, ptsMax: 25, tempoSeg: 510, ts: AGORA_REF - 216e5, ids: ["obrl_b1", "obrl_b6"], respostas: { obrl_b1: 2, obrl_b6: 2 } },
      ],
    },
    {
      id: "d5", codigo: "CSA-7A-5504", nome: "Miguel Santos", resolvidas: 0, envios: 4, acertos: 0, erros: { RE: 2, WA: 2 }, tempoMed: 540,
      notas: { tomadas: 0 },
      tentativas: [
        { questao: "tomadas", ts: AGORA_REF - 864e5, codigo: "a = int(input('Digite as tomadas: '))\nprint(a - 3)", pontos: 0, tempoSeg: 490, veredito: "RE", erro: "ValueError: invalid literal for int() with base 10: '2 4 3 2'", resumo: [{ nome: "Geral", pontos: 0, max: 100, ok: false }], detalhesCasos: [{ subtarefa: "Geral", caso: 1, veredito: "RE", entrada: "2 4 3 2", esperado: "8", obtido: "", erro: "ValueError: invalid literal for int() with base 10: '2 4 3 2'", linha: 1 }] },
      ],
      progressoOBRL: { obrl_b2: { correta: false, ultima: 0, ts: AGORA_REF - 432e5 } },
      tentativasOBRL: [
        { questao: "obrl_b2", marcada: 0, correta: 2, acertou: false, ts: AGORA_REF - 432e5, fase: 2, pontos: 10, nivel: "obrl_beta", tema: "Balança de dois pratos" },
      ],
      simulados: [], simuladosOBRL: [],
    },
  ],
  "7º ano B": [
    { id: "d6", codigo: "CSA-7B-6120", nome: "Maria Eduarda", resolvidas: 4, envios: 6, acertos: 4, erros: { WA: 2 }, tempoMed: 230, notas: { tomadas: 100, bondinho: 100, monica: 100, basquete: 100 }, tentativas: [], progressoOBRL: {}, tentativasOBRL: [], simulados: [], simuladosOBRL: [] },
    { id: "d7", codigo: "CSA-7B-7344", nome: "Gabriel Costa", resolvidas: 2, envios: 7, acertos: 2, erros: { TLE: 1, WA: 4 }, tempoMed: 360, notas: { tomadas: 100, bondinho: 100, monica: 40 }, tentativas: [], progressoOBRL: {}, tentativasOBRL: [], simulados: [], simuladosOBRL: [] },
  ],
  "8º ano A": [
    { id: "d8", codigo: "CSA-8A-8812", nome: "Sofia Almeida", resolvidas: 7, envios: 9, acertos: 7, erros: { WA: 2 }, tempoMed: 165, notas: { tomadas: 100, bondinho: 100, monica: 100, basquete: 100, fliper: 100, garcom: 100, saldo: 100 }, tentativas: [], progressoOBRL: { obrl_g1: { correta: true, ultima: 1, ts: AGORA_REF - 864e5 }, obrl_g6: { correta: true, ultima: 2, ts: AGORA_REF - 432e5 } }, tentativasOBRL: [{ questao: "obrl_g1", marcada: 1, correta: 1, acertou: true, ts: AGORA_REF - 864e5, fase: 1, pontos: 10, nivel: "obrl_gama", tema: "Padrões em sequências" }, { questao: "obrl_g6", marcada: 2, correta: 2, acertou: true, ts: AGORA_REF - 432e5, fase: 2, pontos: 15, nivel: "obrl_gama", tema: "Simetria de reflexão e rotação" }], simulados: [], simuladosOBRL: [] },
    { id: "d10", codigo: "CSA-8A-9045", nome: "Enzo Ribeiro", resolvidas: 4, envios: 6, acertos: 4, erros: { WA: 2 }, tempoMed: 245, notas: { tomadas: 100, bondinho: 100, garcom: 100, saldo: 100 }, tentativas: [], progressoOBRL: {}, tentativasOBRL: [], simulados: [], simuladosOBRL: [] },
  ],
};

function resumirConta(meta, conta, eu = false) {
  const tent = conta.tentativas || [];
  const resolvidas = window.QUESTOES.filter((q) => (conta.progresso?.[q.id]?.melhor || 0) === 100).length;
  const acertos = tent.filter((t) => t.pontos === 100).length;
  const erros = {};
  tent.forEach((t) => { if (t.veredito !== "AC") erros[t.veredito] = (erros[t.veredito] || 0) + 1; });
  const tempos = window.QUESTOES
    .filter((q) => conta.progresso?.[q.id]?.resolvidoEm && conta.progresso?.[q.id]?.abertoEm)
    .map((q) => (conta.progresso[q.id].resolvidoEm - conta.progresso[q.id].abertoEm) / 1000);
  const notas = {};
  window.QUESTOES.forEach((q) => { const m = conta.progresso?.[q.id]?.melhor || 0; if (m > 0) notas[q.id] = m; });
  return {
    id: meta.id || chaveConta(meta), real: true, eu, codigo: meta.codigo || "CSA-LOCAL", nome: meta.nome, turma: meta.turma,
    resolvidas, envios: tent.length, acertos, erros, execucoes: conta.execucoes || 0,
    tempoMed: tempos.length ? tempos.reduce((a, b) => a + b, 0) / tempos.length : 0,
    notas, tentativas: tent,
    progressoOBRL: conta.progressoOBRL || {},
    tentativasOBRL: conta.tentativasOBRL || [],
    simulados: conta.simulados || [],
    simuladosOBRL: conta.simuladosOBRL || [],
    aulasConcluidas: conta.aulasConcluidas || {},
  };
}
function montarMapaTurmas() {
  sincronizarContaAtual();
  const turmas = {};
  todasTurmas().forEach((t) => { turmas[t] = []; });
  const atualKey = chaveConta(estado.aluno);
  const inseridos = new Set();
  (estado.alunosCadastrados || []).forEach((al) => {
    if (!turmas[al.turma]) turmas[al.turma] = [];
    const k = chaveConta(al);
    turmas[al.turma].push(resumirConta(al, estado.contas?.[k] || contaPadrao(), k === atualKey));
    inseridos.add(k);
  });
  if (estado.aluno && !ehProfessor() && !inseridos.has(atualKey)) {
    const t = estado.aluno.turma || "7º ano A";
    if (!turmas[t]) turmas[t] = [];
    turmas[t].unshift(resumirConta({ ...estado.aluno, id: "atual" }, estado, true));
    inseridos.add(atualKey);
  }
  Object.entries(TURMAS_DEMO).forEach(([t, arr]) => {
    if (!turmas[t]) turmas[t] = [];
    arr.forEach((d) => {
      const k = chaveConta({ ...d, turma: t });
      if (!inseridos.has(k)) {
        const contaReal = estado.contas?.[k];
        if (contaReal && ((contaReal.tentativas?.length || 0) > 0 || Object.keys(contaReal.progressoOBRL || {}).length > 0 || (contaReal.simulados?.length || 0) > 0 || (contaReal.simuladosOBRL?.length || 0) > 0)) {
          turmas[t].push(resumirConta({ ...d, turma: t }, contaReal, k === atualKey));
        } else {
          turmas[t].push({ ...d, turma: t, eu: false });
        }
      }
    });
  });
  return turmas;
}

// ================================================== Autenticação Isolada
const AuthService = {
  async autenticar({ usuario, senha, manterConectado }) {
    await new Promise((r) => setTimeout(r, 240));
    const u = String(usuario || "").trim();
    const s = String(senha || "");
    if (u.length < 3 || s.length < 4) return { ok: false };
    const uUpper = u.toUpperCase();
    if (uUpper === CODIGO_PROFESSOR) {
      return { ok: true, manterConectado, perfil: { nome: "Professor Ícaro", turma: "Docente · CSA", role: "professor", codigo: CODIGO_PROFESSOR } };
    }
    const todos = [...(estado.alunosCadastrados || []), ...Object.entries(TURMAS_DEMO).flatMap(([t, arr]) => arr.map((a) => ({ ...a, turma: t })))];
    const achou = todos.find((a) => (a.codigo || "").toUpperCase() === uUpper || a.nome.toLowerCase() === u.toLowerCase());
    if (achou) {
      if (s === "0000" || s.toLowerCase() === "erro") return { ok: false };
      return { ok: true, manterConectado, perfil: { nome: achou.nome, turma: achou.turma, role: "aluno", codigo: achou.codigo } };
    }
    if (u.toLowerCase() === "aluno" || /^CSA-[0-9A-Z]+-[0-9]{3,5}$/.test(uUpper)) {
      if (s === "0000") return { ok: false };
      return { ok: true, manterConectado, perfil: { nome: u.toLowerCase() === "aluno" ? "Lucas Ferreira" : `Estudante ${uUpper.slice(-4)}`, turma: "7º ano A", role: "aluno", codigo: u.toLowerCase() === "aluno" ? "CSA-7A-4291" : uUpper } };
    }
    return { ok: false };
  },
  salvarSessao(manter) {
    if (manter) { localStorage.setItem(SESSAO_CHAVE, "1"); sessionStorage.removeItem(SESSAO_CHAVE); }
    else { sessionStorage.setItem(SESSAO_CHAVE, "1"); localStorage.removeItem(SESSAO_CHAVE); }
  },
  sair() {
    localStorage.removeItem(SESSAO_CHAVE);
    sessionStorage.removeItem(SESSAO_CHAVE);
    estado.aluno = null;
    salvar();
    atualizarShell();
    location.hash = "#/login";
  },
};

// ================================================== Métricas
function minhasEntregasAtiv(store) {
  const cod = (estado.aluno?.codigo || estado.aluno?.nome || "").toUpperCase();
  return store.entregas.filter((e) => (e.alunoChave || "").toUpperCase() === cod);
}
function progressoModulo(modId) {
  const qs = questoesDoModulo(modId);
  const concluidas = qs.filter((q) => prog(q.id).melhor === 100).length;
  const soma = qs.reduce((s, q) => s + (prog(q.id).melhor || 0), 0);
  return { concluidas, total: qs.length, pct: qs.length ? Math.round(soma / qs.length) : 0 };
}
function progressoOBRLNivel(nivelId) {
  const qs = questoesDoNivelOBRL(nivelId);
  const corretas = qs.filter((q) => estado.progressoOBRL?.[q.id]?.correta).length;
  return { corretas, total: qs.length, pct: qs.length ? Math.round((corretas / qs.length) * 100) : 0 };
}
function progressoLista(lista) {
  const qs = (lista.questoesIds || []).map((id) => questao(id)).filter(Boolean);
  if (!qs.length) return { feitas: 0, total: 0, media: 0, estado: "Não iniciada", tag: "" };
  const feitas = qs.filter((q) => prog(q.id).melhor === 100).length;
  const iniciadas = qs.filter((q) => prog(q.id).envios > 0 || prog(q.id).melhor > 0).length;
  const media = Math.round(qs.reduce((s, q) => s + (prog(q.id).melhor || 0), 0) / qs.length);
  if (feitas === qs.length) return { feitas, total: qs.length, media, estado: "Corrigida", tag: "tag-ok" };
  if (iniciadas > 0) return { feitas, total: qs.length, media, estado: "Em andamento", tag: "tag-warn" };
  return { feitas, total: qs.length, media, estado: "Não iniciada", tag: "" };
}
function resumoGeral() {
  const liberados = MODULOS_CATALOGO.filter((m) => !moduloBloqueadoParaAluno(m.id).bloqueado);
  const modAtual = liberados.find((m) => progressoModulo(m.id).concluidas < progressoModulo(m.id).total) || liberados[0] || MODULOS_CATALOGO[0];
  const qsMod = questoesDoModulo(modAtual.id);
  const proxEx = qsMod.find((q) => prog(q.id).melhor < 100) || qsMod[0];
  const resolvidas = window.QUESTOES.filter((q) => prog(q.id).melhor === 100).length;
  const total = window.QUESTOES.length;
  const pctGeral = total ? Math.round((resolvidas / total) * 100) : 0;
  const tent = estado.tentativas || [];
  const acertos = tent.filter((t) => t.pontos === 100).length;
  const precisao = tent.length ? Math.round((acertos / tent.length) * 100) : 0;
  const obrlCorretas = (window.QUESTOES_OBRL || []).filter((q) => estado.progressoOBRL?.[q.id]?.correta).length;
  return { modAtual, modProg: progressoModulo(modAtual.id), proxEx, resolvidas, total, pctGeral, precisao, envios: tent.length, obrlCorretas, obrlTotal: (window.QUESTOES_OBRL || []).length };
}

// ================================================== Shell, Topbar e Suporte
if ($("#brand-sidebar")) $("#brand-sidebar").innerHTML = ART.logoCompleta("sidebar");
if ($("#brand-mini")) $("#brand-mini").innerHTML = ART.logoCompleta("mini");
$("#btn-sair-topo").innerHTML = ART.icon("sair");
$("#btn-sair-topo").onclick = () => AuthService.sair();

function fecharMenuMobile() {
  $("#sidebar").classList.remove("aberta");
  $("#sidebar-backdrop").classList.remove("ativo");
}
$("#btn-menu-abrir").onclick = () => { $("#sidebar").classList.add("aberta"); $("#sidebar-backdrop").classList.add("ativo"); };
$("#btn-menu-fechar").onclick = fecharMenuMobile;
$("#sidebar-backdrop").onclick = fecharMenuMobile;

function atualizarShell() {
  const prof = ehProfessor();
  const turma = estado.aluno?.turma || "7º ano A";
  const listasTurma = lerListasStore().filter((l) => (prof || l.turma === "Todas" || l.turma === turma) && !moduloBloqueadoParaAluno(`lista:${l.id}`).bloqueado);
  const pendentes = listasTurma.filter((l) => progressoLista(l).estado !== "Corrigida").length;

  $("#menu-nav").innerHTML = `
    <div class="nav-group-label">Estudo</div>
    <a class="nav-link" href="#/inicio" data-rota="inicio">${ART.icon("inicio")} <span>Início</span></a>
    <a class="nav-link" href="#/cursos" data-rota="cursos">${ART.icon("cursos")} <span>Cursos</span></a>
    <a class="nav-link" href="#/atividades" data-rota="atividades">${ART.icon("atividades")} <span>Atividades</span>${pendentes ? `<span class="nav-badge">${pendentes}</span>` : ""}</a>
    <a class="nav-link" href="#/extracurriculares" data-rota="extracurriculares">${ART.icon("extra")} <span>Extracurriculares</span></a>
    <div class="nav-group-label">Olimpíadas</div>
    <a class="nav-link" href="#/obi" data-rota="obi">${ART.icon("obi")} <span>Preparação OBI</span></a>
    <a class="nav-link" href="#/obrl" data-rota="obrl">${ART.icon("obrl")} <span>Preparação OBRL</span></a>
    <div class="nav-group-label">Acompanhamento</div>
    <a class="nav-link" href="#/progresso" data-rota="progresso">${ART.icon("progresso")} <span>Meu Progresso</span></a>
    <a class="nav-link" href="#/turma" data-rota="turma">${ART.icon("turma")} <span>Turma</span></a>
    ${prof ? `<div class="nav-sep"></div><a class="nav-link nav-prof" href="#/professor" data-rota="professor">${ART.icon("professor")} <span>Área do Professor</span></a>` : ""}`;

  $("#nav-pais").innerHTML = `${ART.icon("pais")} <span>Resumo para os pais</span>`;

  if (!estado.aluno) {
    $("#perfil").innerHTML = "";
    return;
  }
  $("#perfil").innerHTML = `
    <div class="user-iniciais">${iniciaisDe(estado.aluno.nome)}</div>
    <div class="user-meta">
      <b>${esc(estado.aluno.nome)}</b>
      <span>${esc(prof ? "Professor · CSA" : estado.aluno.turma)}</span>
    </div>`;
  document.querySelectorAll("#menu-nav a, #nav-pais").forEach((a) => (a.onclick = fecharMenuMobile));
  aplicarTema(temaAtual());
}

$("#btn-suporte-fixo").onclick = () => {
  abrirModal(`
    <h2>Relatar problema técnico</h2>
    <p class="muted" style="margin:4px 0 14px;font-size:.88rem">Descreva o problema encontrado para revisão do professor responsável.</p>
    <div class="field">
      <label for="sup-area">Seção da plataforma</label>
      <select id="sup-area" class="select">
        <option>Atividades e Editor Python</option>
        <option>Preparação OBI</option>
        <option>Preparação OBRL</option>
        <option>Cursos / Extracurriculares</option>
        <option>Meu Progresso / Relatório</option>
        <option>Outro</option>
      </select>
    </div>
    <div class="field">
      <label for="sup-msg">Descrição</label>
      <textarea id="sup-msg" class="textarea" maxlength="600" placeholder="Descreva o ocorrido…"></textarea>
    </div>
    <button type="button" class="btn btn-primary btn-block" id="sup-enviar">Enviar relato</button>`);
  $("#sup-enviar").onclick = () => {
    const msg = $("#sup-msg").value.trim();
    if (!msg) { $("#sup-msg").focus(); return; }
    estado.relatosErro ||= [];
    estado.relatosErro.push({ ts: Date.now(), area: $("#sup-area").value, msg, aluno: estado.aluno ? `${estado.aluno.nome} (${estado.aluno.turma})` : "Visitante" });
    salvar();
    fecharModal();
    toast("Relato enviado ao professor.", "ok");
  };
};

// ================================================== Simulados Ativos (Sessão em Memória)
let simuladoOBIAtivo = null;
let simuladoOBRLAtivo = null;

// ================================================== Roteamento
let limpezaTela = null;
const rotas = {
  login: telaLogin,
  inicio: telaInicio,
  cursos: telaCursos,
  curso: telaCursoDetalhe,
  extracurriculares: telaExtracurriculares,
  extra: telaExtraDetalhe,
  atividades: telaAtividades,
  lista: telaListaDetalhe,
  exercicio: telaExercicio,
  obi: telaOBI,
  "simulado-obi": telaSimuladoOBI,
  obrl: telaOBRL,
  "obrl-q": telaOBRLQuestao,
  "simulado-obrl": telaSimuladoOBRL,
  progresso: telaProgresso,
  pais: telaResumoPais,
  turma: telaTurma,
  professor: telaProfessor,
};

function navegar() {
  fecharModal();
  fecharMenuMobile();
  if (limpezaTela) { limpezaTela(); limpezaTela = null; }
  const [nomeRaw, param] = location.hash.replace(/^#\/?/, "").split("/");
  let rota = rotas[nomeRaw] ? nomeRaw : (estado.aluno ? "inicio" : "login");
  if (!estado.aluno && rota !== "login") {
    rota = "login";
    if (location.hash !== "#/login") { location.hash = "#/login"; return; }
  }
  document.body.classList.toggle("tela-login", rota === "login");

  const rotaMenu = rota === "curso" ? "cursos"
    : rota === "extra" ? "extracurriculares"
    : (rota === "lista" || rota === "exercicio") ? "atividades"
    : rota === "simulado-obi" ? "obi"
    : (rota === "obrl-q" || rota === "simulado-obrl") ? "obrl"
    : rota;
  document.querySelectorAll(".nav-link").forEach((a) => a.classList.toggle("ativo", a.dataset.rota === rotaMenu));

  const app = $("#app");
  app.classList.remove("tela-entra");
  app.innerHTML = "";
  rotas[rota](param);
  void app.offsetWidth;
  app.classList.add("tela-entra");
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", navegar);

// ================================================== 1. LOGIN
function telaLogin() {
  $("#app").innerHTML = `
    <div class="login-page">
      <div class="login-top-bar">
        <button type="button" class="btn-tema-topo" id="btn-tema-login" aria-label="Alternar tema">
          ${ART.icon(temaAtual() === "escuro" ? "sol" : "lua")}
          <span>${temaAtual() === "escuro" ? "Tema claro" : "Tema escuro"}</span>
        </button>
      </div>
      <div class="login-center">
        <form class="login-box" id="login-form" novalidate>
          <div class="login-brand-head">
            ${ART.logoCompleta("login")}
          </div>

          <div id="login-erro" class="alert-err escondido" role="alert"></div>

          <div class="field">
            <label for="lg-usuario">Usuário ou matrícula</label>
            <input id="lg-usuario" class="input" type="text" autocomplete="username" placeholder="Ex.: CSA-7A-4291" required />
          </div>

          <div class="field">
            <label for="lg-senha">Senha</label>
            <div class="input-pass-wrap">
              <input id="lg-senha" class="input" type="password" autocomplete="current-password" placeholder="Digite sua senha" required />
              <button type="button" class="btn-olho" id="lg-ver" aria-label="Mostrar ou ocultar senha">${ART.icon("olho")}</button>
            </div>
          </div>

          <div class="login-options">
            <label class="check-inline"><input type="checkbox" id="lg-manter" checked /> Manter conectado</label>
            <button type="button" class="link-btn" id="lg-esqueci">Esqueci a senha</button>
          </div>

          <button type="submit" class="btn btn-primary btn-lg btn-block" id="lg-entrar">Entrar</button>

          <div class="login-footer-links">
            <button type="button" class="link-btn" id="lg-prof">Acesso do professor</button>
            <button type="button" class="link-btn" id="lg-demo">Acesso demonstração (7º ano)</button>
          </div>
        </form>
      </div>

      <footer class="login-inst-footer">
        <span class="rodape-escola">
          <span>Desenvolvido para</span>
          <img class="csa-logo csa-claro" src="img/logo-csa-cor.png" alt="Colégio Santo Afonso" />
          <img class="csa-logo csa-escuro" src="img/logo-csa-branco.png" alt="Colégio Santo Afonso" />
        </span>
        <span>CSA LogicLab · Manaus · Todos os direitos reservados</span>
      </footer>
    </div>`;

  $("#btn-tema-login").onclick = () => aplicarTema(temaAtual() === "escuro" ? "claro" : "escuro");
  let visivel = false;
  $("#lg-ver").onclick = () => {
    visivel = !visivel;
    $("#lg-senha").type = visivel ? "text" : "password";
    $("#lg-ver").innerHTML = visivel ? ART.icon("olhoOff") : ART.icon("olho");
  };
  $("#lg-esqueci").onclick = () => {
    abrirModal(`<h2>Recuperação de acesso</h2><p class="muted" style="margin:8px 0 16px">Solicite ao professor de Computação a redefinição do seu acesso na Área do Professor.</p><button type="button" class="btn btn-primary" id="rec-ok">Entendi</button>`);
    $("#rec-ok").onclick = fecharModal;
  };
  $("#lg-prof").onclick = () => { $("#lg-usuario").value = CODIGO_PROFESSOR; $("#lg-senha").focus(); };
  $("#lg-demo").onclick = () => { $("#lg-usuario").value = "CSA-7A-4291"; $("#lg-senha").value = "1234"; $("#login-form").requestSubmit(); };
  $("#login-form").onsubmit = async (ev) => {
    ev.preventDefault();
    const erro = $("#login-erro"), btn = $("#lg-entrar");
    const usuario = $("#lg-usuario").value.trim(), senha = $("#lg-senha").value;
    erro.classList.add("escondido");
    if (usuario.length < 3 || senha.length < 4) {
      erro.textContent = "Informe usuário e senha válidos para continuar.";
      erro.classList.remove("escondido");
      return;
    }
    btn.disabled = true; btn.textContent = "Verificando…";
    const resp = await AuthService.autenticar({ usuario, senha, manterConectado: $("#lg-manter").checked });
    if (!resp.ok) {
      btn.disabled = false; btn.textContent = "Entrar";
      erro.textContent = "Não foi possível entrar. Confira seus dados e tente novamente.";
      erro.classList.remove("escondido");
      return;
    }
    AuthService.salvarSessao(resp.manterConectado);
    if (resp.perfil.role === "professor") estado.modoProfessor = true;
    trocarParaAluno(resp.perfil);
    registrarDiaEstudo();
    salvar();
    atualizarShell();
    location.hash = "#/inicio";
  };
}

// ================================================== 2. INÍCIO (ENXUTO)
function telaInicio() {
  const prof = ehProfessor();
  const nome = estado.aluno?.nome || "Estudante";
  const turma = estado.aluno?.turma || "7º ano A";
  const res = resumoGeral();
  const sem = diasEstudoSemana();
  const listas = lerListasStore().filter((l) => (prof || l.turma === "Todas" || l.turma === turma) && !moduloBloqueadoParaAluno(`lista:${l.id}`).bloqueado);
  const storeAtiv = lerAtividadesStore();
  const ativsTurma = storeAtiv.lista.filter((a) => prof || a.turma === "Todas" || a.turma === turma);
  const entregasAtiv = minhasEntregasAtiv(storeAtiv).length;
  const listasConcluidas = listas.filter((l) => progressoLista(l).estado === "Corrigida").length;
  const proxLista = listas.find((l) => progressoLista(l).estado !== "Corrigida") || null;
  const proxPrazo = proxLista || ativsTurma[0] || null;
  const continuarHref = estado.ultimoAcesso?.href || `#/exercicio/${res.proxEx.id}`;
  const continuarTitulo = estado.ultimoAcesso?.titulo || res.proxEx.titulo;
  const continuarSub = estado.ultimoAcesso?.sub || `${res.modAtual.titulo} · ${res.modProg.concluidas}/${res.modProg.total} concluídos`;

  $("#app").innerHTML = `
    <div class="page-header">
      <div>
        <h1>Olá, ${esc(nome.split(" ")[0])}</h1>
        <p>${esc(prof ? "Professor · Colégio Santo Afonso" : turma)}</p>
      </div>
      <div class="header-actions">
        ${prof ? `<a class="btn btn-primary" href="#/professor">${ART.icon("professor")} Área do Professor</a>` : `<a class="btn" href="#/progresso">${ART.icon("progresso")} Meu Progresso</a>`}
      </div>
    </div>

    <section class="continue-card">
      <div>
        <small>Continuar de onde parou</small>
        <h2>${esc(continuarTitulo)}</h2>
        <p>${esc(continuarSub)}</p>
      </div>
      <a class="btn btn-primary btn-lg" href="${continuarHref}">${ART.icon("play")} Continuar</a>
    </section>

    <section class="home-compact-grid">
      <div class="kpi-card">
        <small>Próximo prazo</small>
        <strong style="font-size:1.15rem">${proxPrazo ? esc(prazoEfetivo(proxPrazo)) : "Em dia"}</strong>
        <span>${proxPrazo ? esc(proxPrazo.titulo) : "Sem pendências"}</span>
      </div>
      <div class="kpi-card">
        <small>Progresso atual</small>
        <strong>${res.modProg.pct}%</strong>
        <span>${esc(res.modAtual.titulo)} · ${listasConcluidas + entregasAtiv}/${listas.length + ativsTurma.length} atividades</span>
      </div>
      <div class="kpi-card">
        <small>Frequência na semana</small>
        <strong>${sem.total}/7 dias</strong>
        <div class="week-dots">
          ${sem.dias.map((d) => `<span class="week-dot ${d.ativo ? "ativo" : ""}">${d.lbl}</span>`).join("")}
        </div>
      </div>
    </section>

    <section class="panel">
      <div class="panel-head">
        <h2>Próximas atividades</h2>
        <a class="link-btn" href="#/atividades">Ver todas</a>
      </div>
      ${listas.length ? `
        <div class="table-wrap" style="border:0;box-shadow:none">
          <table class="table">
            <thead><tr><th>Lista</th><th>Prazo</th><th>Estado</th><th></th></tr></thead>
            <tbody>
              ${listas.slice(0, 3).map((l) => {
                const st = progressoLista(l);
                return `<tr>
                  <td><b>${esc(l.titulo)}</b></td>
                  <td>${esc(prazoEfetivo(l))}</td>
                  <td><span class="tag ${st.tag}">${st.estado}</span></td>
                  <td style="text-align:right"><a class="btn btn-sm" href="#/lista/${l.id}">Abrir</a></td>
                </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>` : `<p class="muted" style="margin:0">Nenhuma atividade pendente.</p>`}
    </section>`;
}

// ================================================== 3. CURSOS REGULARES
function telaCursos() {
  if (moduloBloqueadoParaAluno("secao_cursos").bloqueado) {
    $("#app").innerHTML = `<div class="page-header"><div><h1>Cursos</h1></div></div><div class="empty-state"><h3>Seção aguardando liberação do professor</h3><p>Os cursos regulares ainda não foram liberados para o seu acesso.</p><a class="btn btn-primary" href="#/inicio">Voltar ao Início</a></div>`;
    return;
  }
  const feitasMap = estado.aulasConcluidas || {};
  $("#app").innerHTML = `
    <div class="page-header">
      <div>
        <h1>Cursos</h1>
        <p>Trilhas de estudo com aulas organizadas por série e nível de domínio.</p>
      </div>
    </div>

    <div class="courses-grid">
      ${CURSOS_CATALOGO.map((c) => {
        const bloqCurso = moduloBloqueadoParaAluno(`curso_${c.id}`).bloqueado;
        const feitas = c.aulas.filter((a) => feitasMap[a.id]).length;
        const pct = Math.round((feitas / c.aulas.length) * 100);
        return `
          <article class="course-card ${bloqCurso ? "bloqueado" : ""}">
            <div class="course-cover ${c.tom}">
              <div class="course-cover-top">
                <small>${esc(c.serie)}</small>
                <span class="course-pill">${bloqCurso ? "Bloqueado" : `${c.aulas.length} aulas`}</span>
              </div>
              <h2>${esc(c.titulo)}</h2>
            </div>
            <div class="course-body">
              <p>${esc(c.desc)}</p>
              <div>
                <div class="prog-row"><span>Aulas concluídas</span><b>${feitas}/${c.aulas.length} (${pct}%)</b></div>
                <div class="prog-bar ${pct === 100 ? "ok" : ""}"><i style="width:${pct}%"></i></div>
              </div>
              <div class="course-foot">
                <span class="muted" style="font-size:.8rem">${new Set(c.aulas.map((a) => a.mod)).size} módulos</span>
                ${bloqCurso ? `<span class="tag">${ART.icon("cadeado")} Aguardando liberação</span>` : `<a class="btn btn-primary btn-sm" href="#/curso/${c.id}">${feitas ? "Continuar curso" : "Acessar curso"}</a>`}
              </div>
            </div>
          </article>`;
      }).join("")}
    </div>`;
}

let aulaSelecionadaId = null;
function telaCursoDetalhe(cursoId) {
  const curso = CURSOS_CATALOGO.find((c) => c.id === cursoId) || CURSOS_CATALOGO[0];
  if (moduloBloqueadoParaAluno(`curso_${curso.id}`).bloqueado) {
    toast("Este curso ainda não foi liberado pelo professor.");
    location.hash = "#/cursos";
    return;
  }
  const feitasMap = (estado.aulasConcluidas ||= {});
  if (!aulaSelecionadaId || !curso.aulas.some((a) => a.id === aulaSelecionadaId)) {
    aulaSelecionadaId = (curso.aulas.find((a) => !feitasMap[a.id]) || curso.aulas[0]).id;
  }
  const aula = curso.aulas.find((a) => a.id === aulaSelecionadaId) || curso.aulas[0];
  const idxAtual = curso.aulas.indexOf(aula);
  const concluida = !!feitasMap[aula.id];
  const qsMod = aula.modRef ? questoesDoModulo(aula.modRef) : [];
  const bloqMod = aula.modRef ? moduloBloqueadoParaAluno(aula.modRef).bloqueado : false;

  estado.ultimoAcesso = { href: `#/curso/${curso.id}`, titulo: aula.titulo, sub: `${curso.titulo} · ${aula.mod}` };
  salvar();

  $("#app").innerHTML = `
    <a class="voltar" href="#/cursos">${ART.icon("voltar")} Voltar para Cursos</a>
    <div class="page-header">
      <div>
        <h1>${esc(curso.titulo)}</h1>
        <p>${esc(curso.serie)} · ${curso.aulas.filter((a) => feitasMap[a.id]).length}/${curso.aulas.length} aulas concluídas</p>
      </div>
    </div>

    <div class="course-layout">
      <aside class="panel" style="padding:14px">
        <h3 style="margin-bottom:10px">Módulos e aulas</h3>
        <div class="lesson-list">
          ${curso.aulas.map((a, i) => {
            const ok = !!feitasMap[a.id];
            const liberada = i === 0 || !!feitasMap[curso.aulas[i - 1].id] || ok || ehProfessor();
            const est = ok ? "Concluída" : a.id === aula.id ? "Atual" : liberada ? "Disponível" : "Bloqueada";
            return `
              <button type="button" class="lesson-item ${a.id === aula.id ? "ativo" : ""} ${ok ? "ok" : ""}" data-aula="${a.id}" ${liberada ? "" : "disabled"}>
                <span class="lesson-num">${ok ? "✓" : i + 1}</span>
                <span style="flex:1;min-width:0">
                  <b style="display:block;font-size:.86rem">${esc(a.titulo)}</b>
                  <small class="muted" style="font-size:.74rem">${esc(a.dur)} · ${est}</small>
                </span>
              </button>`;
          }).join("")}
        </div>
      </aside>

      <section class="panel">
        <div class="meta-line">
          <span class="tag tag-primary">${esc(aula.mod)}</span>
          <span class="tag">${esc(aula.dur)}</span>
          ${concluida ? `<span class="tag tag-ok">Concluída</span>` : `<span class="tag tag-info">Em estudo</span>`}
        </div>
        <h2 style="font-size:1.22rem;margin-bottom:12px">${esc(aula.titulo)}</h2>

        <div class="video-box">
          <div style="width:46px;height:46px;border-radius:50%;background:rgba(255,255,255,.12);display:grid;place-items:center">${ART.icon("play")}</div>
          <b>Videoaula · ${esc(aula.titulo)}</b>
          <small>Espaço reservado para o vídeo gravado pelo professor (${esc(aula.dur)}).</small>
        </div>

        <h3 style="margin-bottom:6px">Resumo da aula</h3>
        <p style="margin:0 0 14px;color:var(--text-secondary)">${esc(aula.resumo)}</p>

        <div class="alert-info" style="margin-bottom:16px">
          <b>Material de apoio:</b> ${esc(aula.material)}
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
          <button type="button" class="btn ${concluida ? "" : "btn-ok"}" id="btn-concluir-aula">
            ${ART.icon("check")} ${concluida ? "Aula concluída" : "Marcar aula como concluída"}
          </button>
          ${idxAtual + 1 < curso.aulas.length ? `<button type="button" class="btn btn-primary" id="btn-prox-aula">Próxima aula →</button>` : ""}
          ${qsMod.length && !bloqMod ? `<a class="btn" href="#/exercicio/${qsMod[0].id}">Praticar exercícios do módulo →</a>` : ""}
        </div>
      </section>
    </div>`;

  document.querySelectorAll("[data-aula]").forEach((b) => (b.onclick = () => { aulaSelecionadaId = b.dataset.aula; telaCursoDetalhe(curso.id); }));
  $("#btn-concluir-aula").onclick = () => {
    estado.aulasConcluidas ||= {};
    estado.aulasConcluidas[aula.id] = Date.now();
    registrarDiaEstudo();
    salvar();
    toast("Progresso da aula salvo.", "ok");
    telaCursoDetalhe(curso.id);
  };
  if ($("#btn-prox-aula")) $("#btn-prox-aula").onclick = () => {
    estado.aulasConcluidas ||= {};
    estado.aulasConcluidas[aula.id] = estado.aulasConcluidas[aula.id] || Date.now();
    salvar();
    aulaSelecionadaId = curso.aulas[idxAtual + 1].id;
    telaCursoDetalhe(curso.id);
  };
}

// ================================================== 3B. CURSOS EXTRACURRICULARES (SOMENTE ARDUINO E OPENCV)
function telaExtracurriculares() {
  if (moduloBloqueadoParaAluno("secao_extra").bloqueado) {
    $("#app").innerHTML = `<div class="page-header"><div><h1>Cursos Extracurriculares</h1></div></div><div class="empty-state"><h3>Seção aguardando liberação do professor</h3><p>Os cursos extracurriculares ainda não foram liberados para a sua turma.</p><a class="btn btn-primary" href="#/inicio">Voltar ao Início</a></div>`;
    return;
  }
  const cursos = lerExtracurriculares();
  const feitasMap = estado.aulasConcluidas || {};

  $("#app").innerHTML = `
    <div class="page-header">
      <div>
        <h1>Cursos Extracurriculares</h1>
        <p>Formação complementar em hardware e programação aplicada. Aulas adicionadas pelo professor.</p>
      </div>
    </div>

    <div class="courses-grid">
      ${cursos.map((c) => {
        const todasAulas = c.modulos.flatMap((m) => m.aulas || []);
        const feitas = todasAulas.filter((a) => feitasMap[a.id]).length;
        const pct = todasAulas.length ? Math.round((feitas / todasAulas.length) * 100) : 0;
        return `
          <article class="course-card">
            <div class="course-cover ${c.tom}">
              <div class="course-cover-top">
                <small>${esc(c.categoria)}</small>
                <span class="course-pill">${todasAulas.length ? `${todasAulas.length} aula(s)` : "Aulas em breve"}</span>
              </div>
              <h2>${esc(c.titulo)}</h2>
            </div>
            <div class="course-body">
              <p>${esc(c.desc)}</p>
              <div>
                <div class="prog-row">
                  <span>${todasAulas.length ? "Aulas concluídas" : "Situação"}</span>
                  <b>${todasAulas.length ? `${feitas}/${todasAulas.length} (${pct}%)` : "Aulas em breve"}</b>
                </div>
                <div class="prog-bar ${pct === 100 && todasAulas.length ? "ok" : ""}"><i style="width:${pct}%"></i></div>
              </div>
              <div class="course-foot">
                <span class="muted" style="font-size:.8rem">${c.modulos.length ? `${c.modulos.length} módulo(s)` : "Estrutura pronta para videoaulas"}</span>
                <a class="btn btn-primary btn-sm" href="#/extra/${c.id}">${ehProfessor() ? "Abrir / Gerenciar" : "Ver curso"}</a>
              </div>
            </div>
          </article>`;
      }).join("")}
    </div>`;
}

let extraAulaSel = null;
function telaExtraDetalhe(cursoId) {
  const cursos = lerExtracurriculares();
  const curso = cursos.find((c) => c.id === cursoId) || cursos[0];
  const prof = ehProfessor();
  const feitasMap = (estado.aulasConcluidas ||= {});
  const todasAulas = curso.modulos.flatMap((m) => (m.aulas || []).map((a) => ({ ...a, modTitulo: m.titulo })));
  if (!extraAulaSel || !todasAulas.some((a) => a.id === extraAulaSel)) {
    extraAulaSel = todasAulas[0]?.id || null;
  }
  const aulaAtual = todasAulas.find((a) => a.id === extraAulaSel) || null;

  $("#app").innerHTML = `
    <a class="voltar" href="#/extracurriculares">${ART.icon("voltar")} Voltar para Extracurriculares</a>
    <div class="page-header">
      <div>
        <h1>${esc(curso.titulo)}</h1>
        <p>${esc(curso.categoria)} · ${todasAulas.length ? `${todasAulas.filter((a) => feitasMap[a.id]).length}/${todasAulas.length} aulas concluídas` : "Aulas em breve"}</p>
      </div>
      ${prof ? `<div class="header-actions"><button type="button" class="btn btn-primary btn-sm" id="extra-add-mod">${ART.icon("mais")} Adicionar módulo / aula</button></div>` : ""}
    </div>

    ${!todasAulas.length ? `
      <div class="empty-state">
        <h3>Aulas em breve</h3>
        <p>${prof ? "A estrutura deste curso está pronta. Adicione módulos, aulas e links de videoaulas quando gravar o conteúdo." : "As videoaulas deste curso extracurricular serão publicadas em breve pelo professor."}</p>
        ${prof ? `<button type="button" class="btn btn-primary" id="extra-add-vazio">${ART.icon("mais")} Adicionar primeira aula</button>` : `<a class="btn" href="#/extracurriculares">Voltar</a>`}
      </div>` : `
      <div class="course-layout">
        <aside class="panel" style="padding:14px">
          <h3 style="margin-bottom:10px">Módulos e aulas</h3>
          <div class="lesson-list">
            ${todasAulas.map((a, i) => {
              const ok = !!feitasMap[a.id];
              return `
                <button type="button" class="lesson-item ${a.id === aulaAtual?.id ? "ativo" : ""} ${ok ? "ok" : ""}" data-eaula="${a.id}">
                  <span class="lesson-num">${ok ? "✓" : i + 1}</span>
                  <span style="flex:1;min-width:0">
                    <b style="display:block;font-size:.86rem">${esc(a.titulo)}</b>
                    <small class="muted" style="font-size:.74rem">${esc(a.modTitulo)}</small>
                  </span>
                </button>`;
            }).join("")}
          </div>
        </aside>

        <section class="panel">
          <div class="meta-line">
            <span class="tag tag-primary">${esc(aulaAtual.modTitulo)}</span>
            ${feitasMap[aulaAtual.id] ? `<span class="tag tag-ok">Concluída</span>` : `<span class="tag">Em estudo</span>`}
          </div>
          <h2 style="font-size:1.22rem;margin-bottom:12px">${esc(aulaAtual.titulo)}</h2>

          ${aulaAtual.videoUrl ? `
            <iframe class="video-iframe" src="${esc(aulaAtual.videoUrl)}" allowfullscreen title="${esc(aulaAtual.titulo)}"></iframe>` : `
            <div class="video-box">
              <div style="width:46px;height:46px;border-radius:50%;background:rgba(255,255,255,.12);display:grid;place-items:center">${ART.icon("play")}</div>
              <b>Videoaula em gravação</b>
              <small>O professor pode inserir o link do vídeo nesta aula a qualquer momento.</small>
            </div>`}

          ${aulaAtual.descricao ? `<p style="margin:0 0 14px;color:var(--text-secondary)">${esc(aulaAtual.descricao)}</p>` : ""}

          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button type="button" class="btn ${feitasMap[aulaAtual.id] ? "" : "btn-ok"}" id="extra-concluir">
              ${ART.icon("check")} ${feitasMap[aulaAtual.id] ? "Aula concluída" : "Marcar aula como concluída"}
            </button>
            ${prof ? `<button type="button" class="btn btn-danger btn-sm" id="extra-del-aula">${ART.icon("lixeira")} Remover aula</button>` : ""}
          </div>
        </section>
      </div>`}`;

  const abrirFormAula = () => {
    abrirModal(`
      <h2>Adicionar aula em ${esc(curso.titulo)}</h2>
      <div class="field" style="margin-top:12px"><label>Módulo</label><input id="ex-mod" class="input" placeholder="Ex.: Módulo 1 — Primeiros Passos" /></div>
      <div class="field"><label>Título da aula</label><input id="ex-tit" class="input" placeholder="Ex.: Aula 01 — Instalação e primeiros testes" /></div>
      <div class="field"><label>URL do vídeo (opcional — YouTube embed ou link direto)</label><input id="ex-vid" class="input" placeholder="https://www.youtube.com/embed/..." /></div>
      <div class="field"><label>Observações / material de apoio (opcional)</label><textarea id="ex-desc" class="textarea" placeholder="Notas ou links de apoio…"></textarea></div>
      <button type="button" class="btn btn-primary btn-block" id="ex-salvar">Salvar aula</button>`);
    $("#ex-salvar").onclick = () => {
      const modNome = $("#ex-mod").value.trim() || "Módulo 1";
      const tit = $("#ex-tit").value.trim();
      if (!tit) { $("#ex-tit").focus(); return; }
      const lista = lerExtracurriculares();
      const alvo = lista.find((x) => x.id === curso.id);
      let mod = alvo.modulos.find((m) => m.titulo.toLowerCase() === modNome.toLowerCase());
      if (!mod) { mod = { id: "m-" + Date.now(), titulo: modNome, aulas: [] }; alvo.modulos.push(mod); }
      const nova = { id: "ea-" + Date.now(), titulo: tit, videoUrl: $("#ex-vid").value.trim(), descricao: $("#ex-desc").value.trim() };
      mod.aulas.push(nova);
      salvarExtracurriculares(lista);
      extraAulaSel = nova.id;
      fecharModal();
      toast("Aula adicionada ao curso extracurricular.", "ok");
      telaExtraDetalhe(curso.id);
    };
  };

  if ($("#extra-add-mod")) $("#extra-add-mod").onclick = abrirFormAula;
  if ($("#extra-add-vazio")) $("#extra-add-vazio").onclick = abrirFormAula;
  document.querySelectorAll("[data-eaula]").forEach((b) => (b.onclick = () => { extraAulaSel = b.dataset.eaula; telaExtraDetalhe(curso.id); }));
  if ($("#extra-concluir")) $("#extra-concluir").onclick = () => {
    estado.aulasConcluidas[aulaAtual.id] = Date.now();
    registrarDiaEstudo();
    salvar();
    toast("Progresso salvo.", "ok");
    telaExtraDetalhe(curso.id);
  };
  if ($("#extra-del-aula")) $("#extra-del-aula").onclick = () => {
    const lista = lerExtracurriculares();
    const alvo = lista.find((x) => x.id === curso.id);
    alvo.modulos.forEach((m) => { m.aulas = (m.aulas || []).filter((a) => a.id !== aulaAtual.id); });
    alvo.modulos = alvo.modulos.filter((m) => (m.aulas || []).length > 0);
    salvarExtracurriculares(lista);
    extraAulaSel = null;
    toast("Aula removida.");
    telaExtraDetalhe(curso.id);
  };
}

// ================================================== 4. ATIVIDADES
let filtroAtivEstado = "todas";
let filtroAtivAssunto = "todos";

function telaAtividades() {
  if (moduloBloqueadoParaAluno("secao_atividades").bloqueado) {
    $("#app").innerHTML = `<div class="page-header"><div><h1>Atividades</h1></div></div><div class="empty-state"><h3>Seção aguardando liberação do professor</h3><p>As atividades ainda não foram liberadas para o seu acesso.</p><a class="btn btn-primary" href="#/inicio">Voltar ao Início</a></div>`;
    return;
  }
  const prof = ehProfessor();
  const turma = estado.aluno?.turma || "7º ano A";
  const listas = lerListasStore().filter((l) => (prof || l.turma === "Todas" || l.turma === turma) && !moduloBloqueadoParaAluno(`lista:${l.id}`).bloqueado);
  const storeAtiv = lerAtividadesStore();
  const tarefas = storeAtiv.lista.filter((a) => prof || a.turma === "Todas" || a.turma === turma);
  const entregasMap = new Map(minhasEntregasAtiv(storeAtiv).map((e) => [e.ativId, e]));

  const itens = [
    ...listas.map((l) => {
      const st = progressoLista(l);
      return { tipo: "lista", id: l.id, titulo: l.titulo, turma: l.turma, assunto: l.assunto || "Programação", prazo: prazoEfetivo(l), estado: st.estado, tag: st.tag, resultado: `${st.feitas}/${st.total} (${st.media}%)` };
    }),
    ...tarefas.map((a) => {
      const ent = entregasMap.get(a.id);
      const cod = (estado.aluno?.codigo || estado.aluno?.nome || "").toUpperCase();
      const reaberta = !!(cod && a.novaTentativa?.[cod]);
      const est = ent && !reaberta ? (ent.acertou === true ? "Corrigida" : "Entregue") : reaberta ? "Em andamento" : "Não iniciada";
      return { tipo: "tarefa", id: a.id, titulo: a.titulo, turma: a.turma, assunto: a.modo === "casa" ? "Para casa" : "Em sala", prazo: prazoEfetivo(a), estado: est, tag: est === "Corrigida" || est === "Entregue" ? "tag-ok" : reaberta ? "tag-warn" : "", resultado: reaberta ? "Nova tentativa" : ent ? (ent.acertou === true ? "100%" : "Entregue") : "—", raw: a };
    }),
  ];

  const assuntos = [...new Set(itens.map((i) => i.assunto))];
  const filtrados = itens.filter((it) => {
    if (filtroAtivEstado !== "todas" && it.estado !== filtroAtivEstado) return false;
    if (filtroAtivAssunto !== "todos" && it.assunto !== filtroAtivAssunto) return false;
    return true;
  });

  $("#app").innerHTML = `
    <div class="page-header">
      <div>
        <h1>Atividades</h1>
        <p>Listas de exercícios e tarefas de ${esc(prof ? "todas as turmas" : turma)} com prazo e correção automática.</p>
      </div>
      ${prof ? `<div class="header-actions"><a class="btn btn-primary" href="#/professor">${ART.icon("mais")} Gerenciar listas</a></div>` : ""}
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px">
      <div class="tabs" style="margin:0">
        ${["todas", "Não iniciada", "Em andamento", "Entregue", "Corrigida"].map((st) => `
          <button type="button" class="tab-btn ${filtroAtivEstado === st ? "ativo" : ""}" data-fest="${st}">${st === "todas" ? "Todas" : st}</button>`).join("")}
      </div>
      <select id="filtro-assunto" class="select" style="width:auto;min-width:190px;min-height:36px">
        <option value="todos">Todos os assuntos</option>
        ${assuntos.map((a) => `<option value="${esc(a)}" ${filtroAtivAssunto === a ? "selected" : ""}>${esc(a)}</option>`).join("")}
      </select>
    </div>

    ${filtrados.length ? `
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Atividade / Lista</th><th>Assunto</th>${prof ? "<th>Turma</th>" : ""}<th>Prazo</th><th>Estado</th><th>Resultado</th><th></th></tr></thead>
          <tbody>
            ${filtrados.map((it) => `
              <tr>
                <td>
                  <b>${esc(it.titulo)}</b>
                  <div class="muted" style="font-size:.78rem">${it.tipo === "lista" ? "Lista de programação (IDE + Juiz)" : "Atividade enviada pelo professor"}</div>
                </td>
                <td>${esc(it.assunto)}</td>
                ${prof ? `<td>${esc(it.turma)}</td>` : ""}
                <td>${esc(it.prazo)}</td>
                <td><span class="tag ${it.tag}">${it.estado}</span></td>
                <td class="mono">${esc(it.resultado)}</td>
                <td style="text-align:right">
                  ${it.tipo === "lista"
                    ? `<a class="btn btn-primary btn-sm" href="#/lista/${it.id}">Abrir lista</a>`
                    : `<button type="button" class="btn btn-sm" data-abrir-tarefa="${it.id}">${it.estado === "Não iniciada" ? "Responder" : "Visualizar"}</button>`}
                </td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>` : `
      <div class="empty-state">
        <h3>Nenhuma atividade encontrada neste filtro</h3>
        <p>Altere os filtros acima ou pratique na seção Preparação OBI.</p>
        <a class="btn btn-primary" href="#/obi">Ir para Preparação OBI</a>
      </div>`}`;

  document.querySelectorAll("[data-fest]").forEach((b) => (b.onclick = () => { filtroAtivEstado = b.dataset.fest; telaAtividades(); }));
  $("#filtro-assunto").onchange = (e) => { filtroAtivAssunto = e.target.value; telaAtividades(); };
  document.querySelectorAll("[data-abrir-tarefa]").forEach((b) => (b.onclick = () => {
    const a = storeAtiv.lista.find((x) => x.id === b.dataset.abrirTarefa);
    if (a) abrirModalResponderTarefa(a);
  }));
}

function abrirModalResponderTarefa(a) {
  const prof = ehProfessor();
  abrirModal(`
    <div class="meta-line">
      <span class="tag tag-primary">${a.modo === "casa" ? "Para casa" : "Em sala"}</span>
      ${a.prazo ? `<span class="tag">Prazo: ${esc(a.prazo)}</span>` : ""}
    </div>
    <h2 style="margin-bottom:10px">${esc(a.titulo)}</h2>
    ${a.imagem ? `<img class="ativ-img" src="${a.imagem}" alt="Anexo da atividade" />` : ""}
    <p style="margin:8px 0 14px;color:var(--text-secondary)">${esc(a.enunciado)}</p>
    ${a.formato === "multipla" ? `
      <div>
        ${(a.opcoes || []).map((op, i) => `<button type="button" class="obrl-op" data-mop="${i}"><b>${String.fromCharCode(65 + i)})</b> <span>${esc(op)}</span></button>`).join("")}
      </div>
      <div id="resp-fb" class="escondido" style="margin-top:8px"></div>
      ${prof ? `
        <details class="prof-solucao-box">
          <summary>${ART.icon("solucao")} Gabarito (exclusivo do professor)</summary>
          <p class="prof-solucao-texto">Alternativa correta: <b>${String.fromCharCode(65 + (a.correta || 0))}) ${esc(a.opcoes?.[a.correta] || "")}</b></p>
        </details>` : ""}
    ` : `
      <div class="field">
        <label for="resp-txt">Sua resposta</label>
        <textarea id="resp-txt" class="textarea" placeholder="Escreva sua resposta…"></textarea>
      </div>
      <button type="button" class="btn btn-primary btn-block" id="resp-enviar">Enviar resposta</button>
    `}`);

  const registrarEntrega = (txt, acertou) => {
    registrarDiaEstudo();
    const st = lerAtividadesStore();
    const chave = (estado.aluno?.codigo || estado.aluno?.nome || "ALUNO").toUpperCase();
    const alvo = st.lista.find((x) => x.id === a.id);
    const reaberta = !!(alvo?.novaTentativa?.[chave]);
    const jaTem = st.entregas.some((e) => e.ativId === a.id && (e.alunoChave || "").toUpperCase() === chave);
    if (!jaTem || reaberta) {
      st.entregas.push({ ativId: a.id, alunoChave: chave, alunoNome: estado.aluno?.nome || "Estudante", alunoTurma: estado.aluno?.turma || "—", resposta: txt, acertou, tentativaNum: st.entregas.filter((e) => e.ativId === a.id && (e.alunoChave || "").toUpperCase() === chave).length + 1, ts: Date.now() });
      if (alvo?.novaTentativa?.[chave]) delete alvo.novaTentativa[chave];
      salvarAtividadesStore(st);
      estado.atividadesFeitas ||= {};
      estado.atividadesFeitas[a.id] = Date.now();
      salvar();
    }
  };
  if (a.formato === "multipla") {
    document.querySelectorAll("[data-mop]").forEach((b) => (b.onclick = () => {
      const idx = +b.dataset.mop;
      const fb = $("#resp-fb");
      fb.classList.remove("escondido");
      if (idx === a.correta) {
        b.classList.add("certo");
        fb.className = "alert-info";
        fb.textContent = "Resposta correta. Atividade registrada.";
        registrarEntrega(a.opcoes[idx], true);
        setTimeout(() => { fecharModal(); telaAtividades(); }, 900);
      } else {
        b.classList.add("errado");
        fb.className = "alert-err";
        fb.textContent = "Resposta incorreta. Releia o enunciado e tente novamente.";
      }
    }));
  } else {
    $("#resp-enviar").onclick = () => {
      const txt = $("#resp-txt").value.trim();
      if (!txt) { $("#resp-txt").focus(); return; }
      registrarEntrega(txt, null);
      fecharModal();
      toast("Atividade entregue com sucesso.", "ok");
      telaAtividades();
    };
  }
}

function telaListaDetalhe(listaId) {
  const lista = lerListasStore().find((l) => l.id === listaId);
  if (!lista) { location.hash = "#/atividades"; return; }
  if (moduloBloqueadoParaAluno(`lista:${lista.id}`).bloqueado) {
    toast("Esta lista está bloqueada para o seu acesso no momento.");
    location.hash = "#/atividades";
    return;
  }
  const qs = (lista.questoesIds || []).map((id) => questao(id)).filter(Boolean);
  const st = progressoLista(lista);

  $("#app").innerHTML = `
    <a class="voltar" href="#/atividades">${ART.icon("voltar")} Voltar para Atividades</a>
    <div class="page-header">
      <div>
        <h1>${esc(lista.titulo)}</h1>
        <p>${esc(lista.assunto || "Programação")} · Turma: ${esc(lista.turma)} · Prazo: ${esc(prazoEfetivo(lista))}</p>
      </div>
      <span class="tag ${st.tag}">${st.estado} · ${st.media}%</span>
    </div>

    <div class="table-wrap">
      <table class="table">
        <thead><tr><th>#</th><th>Exercício</th><th>Origem</th><th>Dificuldade</th><th>Nota</th><th>Estado</th><th></th></tr></thead>
        <tbody>
          ${qs.map((q, i) => {
            const p = prog(q.id);
            const est = p.melhor === 100 ? ["Correto", "tag-ok"] : p.melhor > 0 ? ["Parcial", "tag-warn"] : p.envios > 0 ? ["Incorreto", "tag-err"] : ["Não iniciado", ""];
            return `<tr>
              <td class="mono">${i + 1}</td>
              <td><b>${esc(q.titulo)}</b></td>
              <td>${q.provaOficial ? `<span class="tag tag-info">Prova OBI</span> ` : ""}<span class="muted" style="font-size:.82rem">${esc(q.fonte)}</span></td>
              <td class="mono">Nível ${q.estrelas}/5</td>
              <td class="mono"><b>${p.melhor}</b>/100</td>
              <td><span class="tag ${est[1]}">${est[0]}</span></td>
              <td style="text-align:right"><a class="btn btn-primary btn-sm" href="#/exercicio/${q.id}">${p.melhor === 100 ? "Revisar" : "Resolver"}</a></td>
            </tr>`;
          }).join("")}
        </tbody>
      </table>
    </div>`;
}

// ================================================== IDE / JUIZ ONLINE (Reutilizável em Exercício e Simulado OBI)
function montarIDEExercicio(container, q, opts = {}) {
  const prof = ehProfessor();
  const modId = moduloIdDe(q);
  const mod = moduloInfo(modId);
  const p = prog(q.id);
  if (!p.abertoEm) p.abertoEm = Date.now();
  const qsMod = questoesDoModulo(modId);
  const prox = opts.emSimulado ? null : (qsMod[qsMod.indexOf(q) + 1] || null);
  const solDidatica = prof ? (window.SOLUCOES_OBI?.[q.id] || q.solucaoDidatica || null) : null;

  container.innerHTML = `
    <div class="ide-split">
      <section class="statement-panel">
        <div class="meta-line">
          <span class="tag tag-primary">${esc(mod.titulo)}</span>
          ${q.provaOficial ? `<span class="tag tag-info">Prova Oficial OBI</span>` : `<span class="tag">Preparatório</span>`}
          <span class="tag">Dificuldade ${q.estrelas}/5</span>
        </div>
        <h1>${esc(q.titulo)}</h1>
        <p class="muted" style="font-size:.82rem;margin-bottom:14px">Origem: ${esc(q.fonte)}</p>

        <div>${q.enunciado}</div>

        <h3>Entrada</h3>
        <p>${q.entrada}</p>

        <h3>Saída</h3>
        <p>${q.saida}</p>

        <h3>Restrições</h3>
        <ul>${q.restricoes.map((r) => `<li>${r}</li>`).join("")}</ul>

        <h3>Exemplos</h3>
        ${q.exemplos.map((ex, i) => `
          <div class="io-example">
            <div><span>Entrada ${i + 1}</span><pre class="io-pre">${esc(ex.entrada)}</pre></div>
            <div><span>Saída ${i + 1}</span><pre class="io-pre">${esc(ex.saida)}</pre></div>
            <button type="button" class="btn btn-sm" data-exemplo="${i}">Carregar no terminal</button>
          </div>`).join("")}

        <h3>Subtarefas e pontuação</h3>
        <table class="subtask-table">
          ${q.subtarefas.map((s, i) => `<tr><td>Subtarefa ${i + 1} — ${esc(s.nome)}</td><td>${s.pontos} pts</td></tr>`).join("")}
        </table>

        ${q.explicacao && (p.melhor === 100 || prof) ? `
          <div class="alert-info" style="margin-top:14px">
            <b>Explicação do raciocínio:</b> ${esc(q.explicacao)}
          </div>` : ""}

        ${prof && solDidatica ? `
          <details class="prof-solucao-box" id="box-sol-prof">
            <summary>${ART.icon("solucao")} Ver solução didática comentada (exclusivo do professor)</summary>
            <p class="muted" style="margin:8px 0 6px;font-size:.8rem">Código simples e comentado passo a passo para explicação em sala. Não aparece para alunos.</p>
            <pre class="code-view" id="prof-sol-code">${esc(solDidatica)}</pre>
            <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
              <button type="button" class="btn btn-sm btn-ok" id="btn-usar-sol">Carregar no editor</button>
              <button type="button" class="btn btn-sm" id="btn-copiar-sol">Copiar código</button>
            </div>
          </details>` : ""}
      </section>

      <section class="editor-panel">
        <div class="editor-bar">
          <span class="editor-file">main.py</span>
          <span class="editor-status" id="py-status"></span>
          <span class="muted" id="autosave-txt" style="font-size:.76rem">Salvo automaticamente</span>
          ${opts.emSimulado ? "" : `<span class="editor-clock">${ART.icon("relogio")} <span id="cronometro">0:00</span></span>`}
          <div class="editor-actions" style="${opts.emSimulado ? "margin-left:auto" : ""}">
            <button type="button" class="btn btn-sm" id="btn-exec">${ART.icon("play")} Executar</button>
            <button type="button" class="btn btn-primary btn-sm" id="btn-enviar">${ART.icon("enviar")} Enviar</button>
          </div>
        </div>

        <div id="editor"></div>

        <div class="ide-tabs">
          <button type="button" class="ide-tab ativa" data-aba="terminal">${ART.icon("terminal")} Terminal</button>
          <button type="button" class="ide-tab" data-aba="corretor">${ART.icon("check")} Correção Automática</button>
          <button type="button" class="ide-tab" data-aba="historico">${ART.icon("historico")} Envios anteriores</button>
        </div>

        <div class="ide-pane" id="aba-terminal">
          <div class="term-bar">
            <div class="term-modes">
              <button type="button" class="term-mode ativo" data-modo="interativo">Interativo (digitar entrada)</button>
              <button type="button" class="term-mode" data-modo="lote">Entrada pronta</button>
            </div>
            <button type="button" class="btn btn-danger btn-sm escondido" id="btn-parar">Parar</button>
          </div>
          <div id="term-interativo" class="term-console">
            <div id="term-log" class="term-log"><span class="term-hint">Clique em Executar para testar seu código com entradas manuais.</span></div>
            <div id="term-input-row" class="term-input-row escondido">
              <span>›</span>
              <input id="term-input" type="text" autocomplete="off" spellcheck="false" placeholder="Digite o valor e pressione Enter…" />
            </div>
          </div>
          <div id="term-lote" class="term-batch escondido">
            <div><label for="stdin">Entrada padrão (stdin)</label><textarea id="stdin" spellcheck="false">${esc(q.exemplos[0].entrada)}</textarea></div>
            <div><label>Saída padrão (stdout)</label><pre id="stdout">Clique em Executar para visualizar a saída.</pre></div>
          </div>
        </div>

        <div class="ide-pane escondido" id="aba-corretor">
          <p class="muted" style="margin:8px 0">Clique em <b>Enviar</b> para avaliar seu código nos casos de teste deste exercício.</p>
        </div>

        <div class="ide-pane escondido" id="aba-historico"></div>
      </section>
    </div>`;

  const inicial = estado.rascunhos[q.id] ?? "# Leia a entrada com input() e imprima a saída com print()\n\n";
  const cm = CodeMirror($("#editor", container), {
    value: inicial, mode: "python", theme: "default", lineNumbers: true,
    indentUnit: 4, tabSize: 4, indentWithTabs: false, smartIndent: true,
    matchBrackets: true, autoCloseBrackets: true,
    extraKeys: {
      Tab: (c) => (c.somethingSelected() ? c.indentSelection("add") : c.replaceSelection("    ")),
      "Shift-Tab": "indentLess",
      "Ctrl-Enter": () => executar(), "Cmd-Enter": () => executar(),
    },
  });

  if (prof && solDidatica) {
    $("#btn-usar-sol", container).onclick = () => { cm.setValue(solDidatica); toast("Solução didática carregada no editor.", "ok"); };
    $("#btn-copiar-sol", container).onclick = () => copiarTexto(solDidatica, "Solução copiada.");
  }

  let linhaErro = null;
  const limparErro = () => { if (linhaErro !== null) { cm.removeLineClass(linhaErro, "background", "linha-erro"); linhaErro = null; } };
  const marcarErro = (l) => { limparErro(); if (l && l <= cm.lineCount()) { linhaErro = l - 1; cm.addLineClass(linhaErro, "background", "linha-erro"); cm.scrollIntoView({ line: linhaErro, ch: 0 }, 80); } };
  cm.on("change", () => {
    estado.rascunhos[q.id] = cm.getValue();
    salvar();
    limparErro();
    const as = $("#autosave-txt", container);
    if (as) as.textContent = "Rascunho salvo";
  });

  python.aoMudar((s) => {
    const el = $("#py-status", container);
    if (!el) return;
    if (s === "carregando") { el.textContent = "Carregando Python…"; el.style.color = "var(--warn)"; }
    else if (s === "pronto") { el.textContent = "Python pronto"; el.style.color = "var(--ok)"; }
    else { el.textContent = "Falha ao carregar Python"; el.style.color = "var(--err)"; }
  });

  let timerLocal = null;
  if (!opts.emSimulado) {
    const tick = () => { const el = $("#cronometro", container); if (el) el.textContent = fmtTempo((Date.now() - p.abertoEm) / 1000); };
    tick();
    timerLocal = setInterval(tick, 1000);
  }

  let modoTerm = "interativo";
  const setModoTerm = (m) => {
    modoTerm = m;
    container.querySelectorAll(".term-mode").forEach((b) => b.classList.toggle("ativo", b.dataset.modo === m));
    $("#term-interativo", container).classList.toggle("escondido", m !== "interativo");
    $("#term-lote", container).classList.toggle("escondido", m !== "lote");
  };
  container.querySelectorAll(".term-mode").forEach((b) => (b.onclick = () => setModoTerm(b.dataset.modo)));

  const mostrarAba = (nome) => {
    container.querySelectorAll(".ide-tab").forEach((b) => b.classList.toggle("ativa", b.dataset.aba === nome));
    ["terminal", "corretor", "historico"].forEach((n) => $(`#aba-${n}`, container).classList.toggle("escondido", n !== nome));
    if (nome === "historico") renderHistorico();
  };
  container.querySelectorAll(".ide-tab").forEach((b) => (b.onclick = () => mostrarAba(b.dataset.aba)));
  container.querySelectorAll("[data-exemplo]").forEach((b) => (b.onclick = () => {
    $("#stdin", container).value = q.exemplos[+b.dataset.exemplo].entrada;
    mostrarAba("terminal");
    setModoTerm("lote");
  }));

  let ocupado = false;
  const travar = (v) => { ocupado = v; $("#btn-exec", container).disabled = v; $("#btn-enviar", container).disabled = v; };
  $("#btn-parar", container).onclick = () => {
    python.parar();
    $("#term-input-row", container).classList.add("escondido");
    $("#btn-parar", container).classList.add("escondido");
    travar(false);
  };

  async function executar() {
    if (ocupado) return;
    mostrarAba("terminal");
    travar(true);
    const codigo = cm.getValue();
    if (modoTerm === "interativo") {
      const log = $("#term-log", container), row = $("#term-input-row", container), inp = $("#term-input", container);
      log.innerHTML = python.pronto ? "" : `<span class="term-hint">Preparando interpretador Python…\n</span>`;
      row.classList.add("escondido");
      $("#btn-parar", container).classList.remove("escondido");
      const appendSpan = (cls, txt) => {
        const s = document.createElement("span");
        if (cls) s.className = cls;
        s.textContent = txt;
        log.appendChild(s);
        $("#term-interativo", container).scrollTop = $("#term-interativo", container).scrollHeight;
      };
      const r = await python.executarInterativo(codigo, {
        onStdout: (txt) => { if (log.querySelector(".term-hint")) log.innerHTML = ""; appendSpan("", txt); },
        onInput: (_prompt, responder) => {
          if (log.querySelector(".term-hint")) log.innerHTML = "";
          row.classList.remove("escondido");
          inp.value = ""; inp.focus();
          inp.onkeydown = (ev) => {
            if (ev.key === "Enter") {
              ev.preventDefault();
              const val = inp.value; inp.onkeydown = null;
              row.classList.add("escondido");
              appendSpan("term-echo", val + "\n");
              responder(val);
            }
          };
        },
      });
      row.classList.add("escondido");
      $("#btn-parar", container).classList.add("escondido");
      travar(false);
      if (r.cancelado) { appendSpan("term-err", "\n[Execução interrompida]"); return; }
      estado.execucoes++;
      if (r.erro) {
        appendSpan("term-err", `\nErro: ${r.erro}${r.linha ? ` (linha ${r.linha})` : ""}`);
        appendSpan("term-dica", `\nOrientação: ${dicaErro(r.classe)}`);
        marcarErro(r.linha);
      } else {
        if (!r.stdout) appendSpan("term-hint", "(nenhuma saída impressa)");
        if (temTextoNoInput(codigo)) appendSpan("term-dica", `\nAviso OBI: deixe input() vazio para evitar divergência na saída.`);
        appendSpan("term-fim", "\nExecução concluída.");
      }
      salvar();
      return;
    }

    const out = $("#stdout", container);
    out.className = "";
    out.textContent = python.pronto ? "Executando…" : "Preparando interpretador Python…";
    const r = await python.executar(codigo, $("#stdin", container).value);
    travar(false);
    estado.execucoes++;
    if (r.timeout) { out.className = "erro"; out.textContent = `Tempo excedido (${LIMITE_MS / 1000}s).`; }
    else if (r.erro) { out.className = "erro"; out.textContent = `${r.stdout ? r.stdout + "\n" : ""}Erro: ${r.erro}${r.linha ? ` (linha ${r.linha})` : ""}\nOrientação: ${dicaErro(r.classe)}`; marcarErro(r.linha); }
    else {
      out.textContent = r.stdout || "(nenhuma saída impressa)";
      const ex = q.exemplos.find((e) => e.entrada.trim() === $("#stdin", container).value.trim());
      if (ex && r.stdout) out.textContent += saidasIguais(r.stdout, ex.saida) ? "\n[OK] Saída idêntica ao exemplo." : `\n[Diferente] Esperado: ${ex.saida}`;
      if (temTextoNoInput(codigo)) out.textContent += "\n[Aviso OBI] Deixe input() vazio.";
    }
    salvar();
  }
  $("#btn-exec", container).onclick = executar;

  const NOMES_V = { AC: "Correto", WA: "Resposta incorreta", RE: "Erro de execução", TLE: "Tempo excedido", SKIP: "Não executado" };
  async function enviar() {
    if (ocupado) return;
    const codigo = cm.getValue();
    if (!codigo.replace(/#.*$/gm, "").trim()) { toast("Escreva o código antes de enviar."); return; }
    mostrarAba("corretor");
    travar(true);
    const painel = $("#aba-corretor", container);
    painel.innerHTML = `
      <div class="judge-summary" id="judge-sum">
        <div><b>Avaliando envio…</b><div class="muted" style="font-size:.82rem">Executando casos de teste</div></div>
        <div class="judge-score">—/100</div>
      </div>
      ${q.subtarefas.map((s, si) => `
        <div class="st-box" id="st-${si}">
          <div class="st-top"><b>Subtarefa ${si + 1}: ${esc(s.nome)}</b><span class="mono" id="st-pts-${si}">0/${s.pontos}</span></div>
          <div class="st-cases">${s.testes.map((_, ti) => `<span class="case-pill" id="t-${si}-${ti}">Caso ${ti + 1}</span>`).join("")}</div>
          <div class="muted" style="font-size:.8rem" id="st-msg-${si}"></div>
        </div>`).join("")}
      <div id="judge-next" style="margin-top:12px"></div>`;

    const inicio = Date.now();
    let pontos = 0;
    const resumo = [];
    const detalhesCasos = [];
    let primeiroErro = null;
    for (const [si, st] of q.subtarefas.entries()) {
      let ok = true, msg = "";
      for (const [ti, t] of st.testes.entries()) {
        const el = $(`#t-${si}-${ti}`, container);
        if (!ok) { el.textContent = `Caso ${ti + 1} · —`; continue; }
        el.className = "case-pill rodando";
        const r = await python.executar(codigo, t.entrada);
        const v = r.timeout ? "TLE" : r.erro ? "RE" : saidasIguais(r.stdout, t.saida) ? "AC" : "WA";
        el.className = `case-pill ${v}`;
        el.textContent = `Caso ${ti + 1} · ${v}`;
        detalhesCasos.push({
          subtarefa: st.nome,
          caso: ti + 1,
          veredito: v,
          entrada: String(t.entrada || "").slice(0, 140),
          esperado: String(t.saida || "").slice(0, 140),
          obtido: String(r.stdout || "").slice(0, 140),
          erro: r.erro ? String(r.erro).slice(0, 160) : null,
          linha: r.linha || null,
        });
        if (v !== "AC") {
          ok = false;
          msg = `Falha no Caso ${ti + 1}: ${NOMES_V[v]}${v === "RE" ? ` — ${r.erro}${r.linha ? ` (linha ${r.linha})` : ""}` : ""}`;
          primeiroErro ||= { v, r };
        }
      }
      const ganhos = ok ? st.pontos : 0;
      pontos += ganhos;
      resumo.push({ nome: st.nome, pontos: ganhos, max: st.pontos, ok });
      $(`#st-pts-${si}`, container).textContent = `${ganhos}/${st.pontos}`;
      $(`#st-${si}`, container).classList.add(ok ? "passou" : "falhou");
      $(`#st-msg-${si}`, container).textContent = ok ? "Todos os casos aprovados." : msg;
    }
    travar(false);

    const anterior = p.melhor;
    p.envios++;
    if (pontos > anterior) p.melhor = pontos;
    if (pontos === 100 && anterior < 100) p.resolvidoEm = Date.now();
    if (pontos < 100) p.enviosSemSucesso++;
    const tempoSeg = (Date.now() - p.abertoEm) / 1000;
    estado.tentativas.push({ questao: q.id, ts: Date.now(), codigo, pontos, resumo, detalhesCasos: detalhesCasos.slice(0, 18), tempoSeg, veredito: primeiroErro ? primeiroErro.v : "AC", erro: primeiroErro?.r?.erro || null, duracaoMs: Date.now() - inicio });
    registrarDiaEstudo();
    salvar();
    atualizarShell();

    if (opts.aoAvaliar) opts.aoAvaliar(pontos);

    const statusGeral = pontos === 100 ? ["Correto", "ok"] : pontos > 0 ? ["Parcialmente correto", "parcial"] : ["Incorreto", "err"];
    const obs = pontos === 100
      ? (q.explicacao || "Solução aprovada em todos os casos de teste.")
      : primeiroErro?.v === "RE" ? dicaErro(primeiroErro.r.classe)
      : primeiroErro?.v === "TLE" ? "Tempo excedido. Revise a complexidade do algoritmo."
      : temTextoNoInput(codigo) ? "Remova o texto de dentro de input(). Na correção automática, input() deve ficar vazio."
      : "A saída divergiu nos casos de teste. Teste valores extremos.";
    const sum = $("#judge-sum", container);
    sum.className = `judge-summary ${statusGeral[1]}`;
    sum.innerHTML = `<div><b>${statusGeral[0]}</b><div class="muted" style="font-size:.82rem">${esc(obs)}</div></div><div class="judge-score">${pontos}/100</div>`;
    if (prox && pontos === 100) {
      $("#judge-next", container).innerHTML = `<a class="btn btn-primary" href="#/exercicio/${prox.id}">Próximo exercício: ${esc(prox.titulo)} →</a>`;
    }
  }
  $("#btn-enviar", container).onclick = enviar;

  function renderHistorico() {
    const meus = (estado.tentativas || []).filter((t) => t.questao === q.id).reverse();
    $("#aba-historico", container).innerHTML = meus.length ? `
      <table class="table">
        <thead><tr><th>#</th><th>Data</th><th>Resultado</th><th>Nota</th><th></th></tr></thead>
        <tbody>
          ${meus.map((t, i) => `
            <tr>
              <td class="mono">${meus.length - i}</td>
              <td>${fmtData(t.ts)}</td>
              <td><span class="tag ${t.pontos === 100 ? "tag-ok" : t.pontos > 0 ? "tag-warn" : "tag-err"}">${t.pontos === 100 ? "Correto" : t.pontos > 0 ? "Parcial" : NOMES_V[t.veredito] || "Incorreto"}</span></td>
              <td class="mono"><b>${t.pontos}</b>/100</td>
              <td style="text-align:right"><button type="button" class="btn btn-sm" data-rest="${estado.tentativas.indexOf(t)}">Restaurar código</button></td>
            </tr>`).join("")}
        </tbody>
      </table>` : `<p class="muted" style="margin:6px 0">Nenhum envio registrado.</p>`;
    container.querySelectorAll("[data-rest]").forEach((b) => (b.onclick = () => { cm.setValue(estado.tentativas[+b.dataset.rest].codigo); toast("Código restaurado no editor.", "ok"); }));
  }

  return () => { if (timerLocal) clearInterval(timerLocal); };
}

function telaExercicio(id) {
  const q = questao(id);
  if (!q) { location.hash = "#/obi"; return; }
  const modId = moduloIdDe(q);
  if (moduloBloqueadoParaAluno(modId).bloqueado) {
    toast("Este conteúdo ainda não foi liberado para a sua turma.");
    location.hash = "#/obi";
    return;
  }
  registrarDiaEstudo();
  estado.ultimoAcesso = { href: `#/exercicio/${q.id}`, titulo: q.titulo, sub: `${moduloInfo(modId).titulo} · ${q.fonte}` };
  salvar();
  $("#app").innerHTML = `<a class="voltar" href="#/obi">${ART.icon("voltar")} Voltar para Preparação OBI</a><div id="ide-root"></div>`;
  limpezaTela = montarIDEExercicio($("#ide-root"), q, { emSimulado: false });
}

// ================================================== 5. PREPARAÇÃO OBI + SIMULADO ALEATÓRIO CEGO
let trilhaOBISel = null;
let filtroOBIOfficial = false;

function abrirConfigSimuladoOBI() {
  if (moduloBloqueadoParaAluno("secao_simulado_obi").bloqueado) {
    toast("Simulados OBI estão bloqueados para o seu acesso no momento.");
    return;
  }
  const opcoesNivel = TRILHAS_OBI.map((tr) => {
    const disp = tr.modulos.filter((id) => !moduloBloqueadoParaAluno(id).bloqueado).flatMap((id) => questoesDoModulo(id));
    return { tr, totalDisp: disp.length, disp };
  });
  const primeiroDisp = opcoesNivel.find((o) => o.tr.id === trilhaOBISel && o.totalDisp > 0) || opcoesNivel.find((o) => o.totalDisp > 0);
  if (!primeiroDisp) { toast("Nenhum nível liberado para iniciar simulado."); return; }

  abrirModal(`
    <h2>Simulado Cronometrado OBI</h2>
    <p class="muted" style="margin:6px 0 16px;font-size:.88rem">As questões são sorteadas aleatoriamente do nível escolhido. Você só conhece cada questão ao iniciá-la.</p>
    <div class="field">
      <label for="sim-obi-nivel">Nível oficial da OBI</label>
      <select id="sim-obi-nivel" class="select">
        ${opcoesNivel.map((o) => `<option value="${o.tr.id}" ${o.tr.id === primeiroDisp.tr.id ? "selected" : ""} ${o.totalDisp === 0 ? "disabled" : ""}>${esc(o.tr.nome)} (${o.totalDisp ? `${o.totalDisp} disponíveis` : "bloqueado pela turma"})</option>`).join("")}
      </select>
    </div>
    <div class="field">
      <label for="sim-obi-qtd">Quantidade de questões</label>
      <select id="sim-obi-qtd" class="select"></select>
    </div>
    <div class="alert-info" id="sim-obi-info" style="margin-bottom:16px"></div>
    <button type="button" class="btn btn-primary btn-lg btn-block" id="sim-obi-iniciar">${ART.icon("play")} Sortear e iniciar simulado</button>`);

  const atualizarResumo = () => {
    const selId = $("#sim-obi-nivel").value;
    const obj = opcoesNivel.find((o) => o.tr.id === selId);
    const maxQ = Math.min(6, obj.totalDisp);
    const qSel = $("#sim-obi-qtd");
    const atualVal = +qSel.value || Math.min(3, maxQ);
    qSel.innerHTML = Array.from({ length: maxQ }, (_, i) => i + 1)
      .map((n) => `<option value="${n}" ${n === Math.min(atualVal, maxQ) ? "selected" : ""}>${n} ${n === 1 ? "questão" : "questões"}</option>`).join("");
    const n = +qSel.value;
    const minTotal = n * obj.tr.tempoPorQuestao;
    $("#sim-obi-info").innerHTML = `<b>Tempo total:</b> ${minTotal} minutos (${obj.tr.tempoPorQuestao} min por questão) · Sorteio aleatório evitando repetições recentes.`;
  };
  atualizarResumo();
  $("#sim-obi-nivel").onchange = atualizarResumo;
  $("#sim-obi-qtd").onchange = atualizarResumo;

  $("#sim-obi-iniciar").onclick = () => {
    const selId = $("#sim-obi-nivel").value;
    const obj = opcoesNivel.find((o) => o.tr.id === selId);
    const qtd = +$("#sim-obi-qtd").value;
    const sorteadas = sortearSemRepetir(obj.disp, qtd, estado.recentesOBI);
    simuladoOBIAtivo = {
      trilhaNome: obj.tr.nome,
      ids: sorteadas.map((q) => q.id),
      notas: {},
      indice: 0,
      inicioTs: Date.now(),
      duracaoSeg: qtd * obj.tr.tempoPorQuestao * 60,
      finalizado: false,
      tempoUsadoSeg: 0,
    };
    fecharModal();
    if (location.hash === "#/simulado-obi") telaSimuladoOBI();
    else location.hash = "#/simulado-obi";
  };
}

function telaSimuladoOBI() {
  const sim = simuladoOBIAtivo;
  if (!sim) { location.hash = "#/obi"; return; }

  if (sim.finalizado) {
    const qs = sim.ids.map((id) => questao(id)).filter(Boolean);
    const acertos = qs.filter((q) => (sim.notas[q.id] || 0) === 100).length;
    const media = qs.length ? Math.round(qs.reduce((s, q) => s + (sim.notas[q.id] || 0), 0) / qs.length) : 0;
    $("#app").innerHTML = `
      <a class="voltar" href="#/obi">${ART.icon("voltar")} Voltar para Preparação OBI</a>
      <div class="page-header">
        <div>
          <h1>Resultado do Simulado OBI</h1>
          <p>${esc(sim.trilhaNome)} · Concluído em ${fmtTempo(sim.tempoUsadoSeg)}</p>
        </div>
        <button type="button" class="btn btn-primary" id="sim-novo">Novo simulado</button>
      </div>
      <section class="kpi-grid" style="grid-template-columns:repeat(3,minmax(0,1fr))">
        <div class="kpi-card"><small>Acertos completos (100/100)</small><strong>${acertos}/${qs.length}</strong></div>
        <div class="kpi-card"><small>Pontuação média</small><strong>${media}/100</strong></div>
        <div class="kpi-card"><small>Tempo utilizado</small><strong>${fmtTempo(sim.tempoUsadoSeg)}</strong></div>
      </section>
      <section class="panel">
        <h2 style="margin-bottom:12px">Revisão questão a questão</h2>
        <table class="table">
          <thead><tr><th>#</th><th>Questão sorteada</th><th>Origem</th><th>Nota</th><th></th></tr></thead>
          <tbody>
            ${qs.map((q, i) => {
              const pt = sim.notas[q.id] || 0;
              return `<tr>
                <td class="mono">Q${i + 1}</td>
                <td><b>${esc(q.titulo)}</b></td>
                <td class="muted" style="font-size:.82rem">${esc(q.fonte)}</td>
                <td class="mono"><span class="tag ${pt === 100 ? "tag-ok" : pt > 0 ? "tag-warn" : "tag-err"}">${pt}/100</span></td>
                <td style="text-align:right"><a class="btn btn-sm" href="#/exercicio/${q.id}">Revisar</a></td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </section>`;
    $("#sim-novo").onclick = () => abrirConfigSimuladoOBI();
    return;
  }

  const qAtual = questao(sim.ids[sim.indice]);
  const encerrar = () => {
    sim.finalizado = true;
    sim.tempoUsadoSeg = Math.round((Date.now() - sim.inicioTs) / 1000);
    const acertos = sim.ids.filter((id) => (sim.notas[id] || 0) === 100).length;
    const media = sim.ids.length ? Math.round(sim.ids.reduce((s, id) => s + (sim.notas[id] || 0), 0) / sim.ids.length) : 0;
    estado.recentesOBI = [...new Set([...sim.ids, ...(estado.recentesOBI || [])])].slice(0, 18);
    const codigosSim = {};
    sim.ids.forEach((id) => {
      const ult = (estado.tentativas || []).slice().reverse().find((t) => t.questao === id);
      codigosSim[id] = estado.rascunhos?.[id] || ult?.codigo || "";
    });
    estado.simulados ||= [];
    estado.simulados.push({ tipo: "OBI", nivel: sim.trilhaNome, qtd: sim.ids.length, acertos, media, tempoSeg: sim.tempoUsadoSeg, ts: Date.now(), ids: sim.ids.slice(), notas: { ...sim.notas }, codigos: codigosSim });
    registrarDiaEstudo();
    salvar();
    telaSimuladoOBI();
  };

  $("#app").innerHTML = `
    <div class="sim-bar">
      <div>
        <small class="muted" style="font-weight:600;text-transform:uppercase;font-size:.72rem">Simulado OBI · ${esc(sim.trilhaNome)}</small>
        <div style="font-weight:700;font-size:1rem">Questão ${sim.indice + 1} de ${sim.ids.length}</div>
      </div>
      <div class="sim-nav">
        ${sim.ids.map((id, i) => `
          <button type="button" class="sim-qbtn ${i === sim.indice ? "ativa" : ""} ${(sim.notas[id] || 0) === 100 ? "feita" : ""}" data-sq="${i}">Q${i + 1}</button>`).join("")}
      </div>
      <div style="display:flex;align-items:center;gap:10px">
        <span class="sim-clock">${ART.icon("relogio")} <span id="sim-timer">--:--</span></span>
        <button type="button" class="btn btn-primary btn-sm" id="sim-finalizar">Finalizar simulado</button>
      </div>
    </div>
    <div id="sim-ide-root"></div>`;

  const limparIDE = montarIDEExercicio($("#sim-ide-root"), qAtual, {
    emSimulado: true,
    aoAvaliar: (pts) => {
      sim.notas[qAtual.id] = Math.max(sim.notas[qAtual.id] || 0, pts);
      const btn = document.querySelector(`[data-sq="${sim.indice}"]`);
      if (btn && pts === 100) btn.classList.add("feita");
    },
  });

  const tick = () => {
    const rest = Math.max(0, sim.duracaoSeg - Math.floor((Date.now() - sim.inicioTs) / 1000));
    const el = $("#sim-timer");
    if (el) el.textContent = fmtTempo(rest);
    if (rest === 0 && !sim.finalizado) encerrar();
  };
  tick();
  const intv = setInterval(tick, 1000);
  limpezaTela = () => { clearInterval(intv); if (limparIDE) limparIDE(); };

  document.querySelectorAll("[data-sq]").forEach((b) => (b.onclick = () => { sim.indice = +b.dataset.sq; telaSimuladoOBI(); }));
  $("#sim-finalizar").onclick = () => { if (confirm("Encerrar o simulado e ver o resultado final?")) encerrar(); };
}

function telaOBI() {
  if (moduloBloqueadoParaAluno("secao_obi").bloqueado) {
    $("#app").innerHTML = `<div class="page-header"><div><h1>Preparação OBI</h1></div></div><div class="empty-state"><h3>Seção aguardando liberação do professor</h3><p>A preparação para a OBI ainda não foi liberada para a sua turma.</p><a class="btn btn-primary" href="#/inicio">Voltar ao Início</a></div>`;
    return;
  }
  if (!trilhaOBISel) trilhaOBISel = /^6/.test(estado.aluno?.turma || "") ? "iniciacao1" : "junior";
  const trilha = TRILHAS_OBI.find((t) => t.id === trilhaOBISel) || TRILHAS_OBI[1];
  const modulos = trilha.modulos.map((id) => moduloInfo(id));
  const oficiaisTotal = window.QUESTOES.filter((q) => q.provaOficial).length;

  $("#app").innerHTML = `
    <div class="page-header">
      <div>
        <h1>Preparação OBI</h1>
        <p>${window.QUESTOES.length} exercícios por nível oficial (${oficiaisTotal} de provas anteriores da OBI + ${window.QUESTOES.length - oficiaisTotal} preparatórios).</p>
      </div>
      <div class="header-actions">
        <label class="check-inline" style="background:var(--surface);border:1px solid var(--border);padding:7px 12px;border-radius:var(--radius-sm)">
          <input type="checkbox" id="obi-so-oficial" ${filtroOBIOfficial ? "checked" : ""} /> Somente provas oficiais OBI
        </label>
        <button type="button" class="btn btn-primary" id="btn-simulado-obi">${ART.icon("relogio")} Simulado cronometrado</button>
      </div>
    </div>

    <div class="obi-levels">
      ${TRILHAS_OBI.map((tr) => {
        const qs = tr.modulos.flatMap((id) => questoesDoModulo(id));
        const feitas = qs.filter((q) => prog(q.id).melhor === 100).length;
        const pct = qs.length ? Math.round((feitas / qs.length) * 100) : 0;
        const bloqTodos = tr.modulos.every((id) => moduloBloqueadoParaAluno(id).bloqueado);
        return `
          <button type="button" class="obi-level-card ${tr.id === trilha.id ? "ativo" : ""}" data-trilha="${tr.id}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap">
              <span class="tag tag-primary">${esc(tr.publico)}</span>
              ${bloqTodos ? `<span class="tag">${ART.icon("cadeado")} Bloqueada pela turma</span>` : `<span class="mono" style="font-size:.82rem;font-weight:600">${pct}%</span>`}
            </div>
            <h3 style="margin-bottom:4px">${esc(tr.nome)}</h3>
            <p class="muted" style="margin:0 0 10px;font-size:.84rem">${esc(tr.resumo)}</p>
            <div class="prog-bar ${pct === 100 ? "ok" : ""}"><i style="width:${pct}%"></i></div>
          </button>`;
      }).join("")}
    </div>

    ${modulos.map((m) => {
      const bloq = moduloBloqueadoParaAluno(m.id);
      const mp = progressoModulo(m.id);
      const qs = questoesDoModulo(m.id).filter((q) => !filtroOBIOfficial || q.provaOficial);
      return `
        <section class="module-block ${bloq.bloqueado ? "bloqueado" : ""}">
          <div class="panel-head" style="margin-bottom:10px">
            <div>
              <h2>${esc(m.titulo)}</h2>
              <span class="muted" style="font-size:.84rem">${esc(m.assunto)} · Dificuldade ${m.dificuldade}</span>
            </div>
            ${bloq.bloqueado
              ? `<span class="tag">${ART.icon("cadeado")} Aguardando liberação da turma${bloq.liberarEm ? ` (${esc(bloq.liberarEm)})` : ""}</span>`
              : `<span class="tag ${mp.concluidas === mp.total ? "tag-ok" : "tag-primary"}">${mp.concluidas}/${mp.total} concluídos (${mp.pct}%)</span>`}
          </div>

          ${bloq.bloqueado
            ? `<p class="muted" style="margin:0;font-size:.88rem">Este módulo será liberado pelo professor quando a turma iniciar este assunto.</p>`
            : qs.length ? `
              <div class="table-wrap" style="box-shadow:none">
                <table class="table">
                  <thead><tr><th>Exercício</th><th>Origem / Prova</th><th>Nível</th><th>Melhor nota</th><th>Estado</th><th></th></tr></thead>
                  <tbody>
                    ${qs.map((q) => {
                      const p = prog(q.id);
                      const est = p.melhor === 100 ? ["Correto", "tag-ok"] : p.melhor > 0 ? ["Parcial", "tag-warn"] : p.envios > 0 ? ["Incorreto", "tag-err"] : ["Pendente", ""];
                      return `<tr>
                        <td><b>${esc(q.titulo)}</b></td>
                        <td>${q.provaOficial ? `<span class="tag tag-info">Prova OBI</span> ` : ""}<span class="muted" style="font-size:.82rem">${esc(q.fonte)}</span></td>
                        <td class="mono">${q.estrelas}/5</td>
                        <td class="mono"><b>${p.melhor}</b>/100</td>
                        <td><span class="tag ${est[1]}">${est[0]}</span></td>
                        <td style="text-align:right"><a class="btn btn-sm ${p.melhor === 100 ? "" : "btn-primary"}" href="#/exercicio/${q.id}">${p.melhor === 100 ? "Revisar" : "Abrir"}</a></td>
                      </tr>`;
                    }).join("")}
                  </tbody>
                </table>
              </div>` : `<p class="muted" style="margin:0;font-size:.86rem">Nenhum exercício de prova oficial neste módulo com o filtro atual.</p>`}
        </section>`;
    }).join("")}`;

  document.querySelectorAll("[data-trilha]").forEach((b) => (b.onclick = () => { trilhaOBISel = b.dataset.trilha; telaOBI(); }));
  $("#obi-so-oficial").onchange = (e) => { filtroOBIOfficial = e.target.checked; telaOBI(); };
  $("#btn-simulado-obi").onclick = () => abrirConfigSimuladoOBI();
}

// ================================================== 5B. PREPARAÇÃO OBRL (XII OBRL 2026) + SIMULADO 5 MIN/QUESTÃO
let nivelOBRLSel = null;
let filtroOBRLFase = "todas";
let filtroOBRLTema = "todos";

function abrirConfigSimuladoOBRL() {
  if (moduloBloqueadoParaAluno("secao_simulado_obrl").bloqueado) {
    toast("Simulados OBRL estão bloqueados para o seu acesso no momento.");
    return;
  }
  const niveis = (window.NIVEIS_OBRL || []).map((n) => {
    const bloq = moduloBloqueadoParaAluno(n.id).bloqueado;
    const disp = bloq ? [] : questoesDoNivelOBRL(n.id);
    return { n, totalDisp: disp.length, disp };
  });
  const primeiro = niveis.find((o) => o.n.id === nivelOBRLSel && o.totalDisp > 0) || niveis.find((o) => o.totalDisp > 0);
  if (!primeiro) { toast("Nenhum nível da OBRL liberado para a sua turma."); return; }

  abrirModal(`
    <h2>Simulado Cronometrado OBRL</h2>
    <p class="muted" style="margin:6px 0 14px;font-size:.88rem">Formato oficial XII OBRL (2026): 5 minutos por questão (prova oficial: 10 questões em 50 min). Questões sorteadas aleatoriamente, sem exibição prévia dos títulos.</p>
    <div class="field">
      <label for="sim-obrl-nivel">Nível oficial da OBRL</label>
      <select id="sim-obrl-nivel" class="select">
        ${niveis.map((o) => `<option value="${o.n.id}" ${o.n.id === primeiro.n.id ? "selected" : ""} ${o.totalDisp === 0 ? "disabled" : ""}>${esc(o.n.nome)} — ${esc(o.n.serie)} (${o.totalDisp ? `${o.totalDisp} disponíveis` : "bloqueado pela turma"})</option>`).join("")}
      </select>
    </div>
    <div class="form-row">
      <div class="field">
        <label for="sim-obrl-fase">Fase da prova</label>
        <select id="sim-obrl-fase" class="select">
          <option value="todas">1ª e 2ª Fases (misto)</option>
          <option value="1">1ª Fase (alternativas A–E)</option>
          <option value="2">2ª Fase (A–F · 10/15/20 pts)</option>
        </select>
      </div>
      <div class="field">
        <label for="sim-obrl-qtd">Quantidade de questões</label>
        <select id="sim-obrl-qtd" class="select"></select>
      </div>
    </div>
    <div class="alert-info" id="sim-obrl-info" style="margin-bottom:16px"></div>
    <button type="button" class="btn btn-primary btn-lg btn-block" id="sim-obrl-iniciar">${ART.icon("play")} Sortear e iniciar simulado</button>`);

  const obterFiltradas = () => {
    const selId = $("#sim-obrl-nivel").value;
    const fase = $("#sim-obrl-fase").value;
    const obj = niveis.find((o) => o.n.id === selId);
    const lista = fase === "todas" ? obj.disp : obj.disp.filter((q) => String(q.fase) === fase);
    return { obj, lista };
  };

  const atualizarResumo = () => {
    const { lista } = obterFiltradas();
    const maxQ = Math.min(10, lista.length);
    const qSel = $("#sim-obrl-qtd");
    const atual = +qSel.value || Math.min(3, maxQ);
    qSel.innerHTML = maxQ
      ? Array.from({ length: maxQ }, (_, i) => i + 1)
          .map((n) => `<option value="${n}" ${n === Math.min(atual, maxQ) ? "selected" : ""}>${n} ${n === 1 ? "questão" : "questões"}</option>`).join("")
      : `<option value="0">Sem questões nesta fase</option>`;
    const n = +qSel.value;
    const minTotal = n * 5;
    $("#sim-obrl-iniciar").disabled = n === 0;
    $("#sim-obrl-info").innerHTML = n
      ? `<b>Tempo total oficial:</b> ${minTotal} minutos (5 min por questão) · Sorteio aleatório evitando repetições recentes.`
      : `Nenhuma questão cadastrada para esta combinação de nível e fase.`;
  };
  atualizarResumo();
  $("#sim-obrl-nivel").onchange = atualizarResumo;
  $("#sim-obrl-fase").onchange = atualizarResumo;
  $("#sim-obrl-qtd").onchange = atualizarResumo;

  $("#sim-obrl-iniciar").onclick = () => {
    const { obj, lista } = obterFiltradas();
    const qtd = +$("#sim-obrl-qtd").value;
    if (!qtd) return;
    const sorteadas = sortearSemRepetir(lista, qtd, estado.recentesOBRL);
    simuladoOBRLAtivo = {
      nivelId: obj.n.id,
      nivelNome: `${obj.n.nome} (${obj.n.serie})`,
      faseFiltro: $("#sim-obrl-fase").value,
      ids: sorteadas.map((q) => q.id),
      respostas: {},
      indice: 0,
      inicioTs: Date.now(),
      duracaoSeg: qtd * 5 * 60,
      finalizado: false,
      tempoUsadoSeg: 0,
    };
    fecharModal();
    if (location.hash === "#/simulado-obrl") telaSimuladoOBRL();
    else location.hash = "#/simulado-obrl";
  };
}

function telaSimuladoOBRL() {
  const sim = simuladoOBRLAtivo;
  if (!sim) { location.hash = "#/obrl"; return; }
  const prof = ehProfessor();

  if (sim.finalizado) {
    const qs = sim.ids.map((id) => questaoOBRL(id)).filter(Boolean);
    const acertos = qs.filter((q) => sim.respostas[q.id] === q.correta).length;
    const ptsObtidos = qs.reduce((s, q) => s + (sim.respostas[q.id] === q.correta ? (q.pontos || 10) : 0), 0);
    const ptsMax = qs.reduce((s, q) => s + (q.pontos || 10), 0);
    const pct = ptsMax ? Math.round((ptsObtidos / ptsMax) * 100) : 0;
    $("#app").innerHTML = `
      <a class="voltar" href="#/obrl">${ART.icon("voltar")} Voltar para Preparação OBRL</a>
      <div class="page-header">
        <div>
          <h1>Resultado do Simulado OBRL</h1>
          <p>${esc(sim.nivelNome)} · Concluído em ${fmtTempo(sim.tempoUsadoSeg)}</p>
        </div>
        <button type="button" class="btn btn-primary" id="sim-obrl-novo">Novo simulado</button>
      </div>
      <section class="kpi-grid" style="grid-template-columns:repeat(3,minmax(0,1fr))">
        <div class="kpi-card"><small>Acertos</small><strong>${acertos}/${qs.length}</strong><span>${ptsObtidos}/${ptsMax} pts da prova</span></div>
        <div class="kpi-card"><small>Aproveitamento</small><strong>${pct}%</strong></div>
        <div class="kpi-card"><small>Tempo utilizado</small><strong>${fmtTempo(sim.tempoUsadoSeg)}</strong></div>
      </section>
      ${qs.map((q, i) => {
        const resp = sim.respostas[q.id];
        const ok = resp === q.correta;
        return `
          <section class="panel" style="margin-bottom:12px">
            <div class="panel-head" style="margin-bottom:8px">
              <h3>Q${i + 1}. ${esc(q.titulo)} <span class="muted" style="font-weight:400">· ${q.fase}ª Fase (${q.pontos} pts) · ${esc(q.tema)}</span></h3>
              <span class="tag ${ok ? "tag-ok" : "tag-err"}">${ok ? "Correta" : "Incorreta"}</span>
            </div>
            <p class="muted" style="margin:0 0 8px;font-size:.86rem">
              Sua resposta: <b>${resp !== undefined ? `${String.fromCharCode(65 + resp)}) ${esc(q.opcoes[resp])}` : "Não respondida"}</b> ·
              Gabarito: <b>${String.fromCharCode(65 + q.correta)}) ${esc(q.opcoes[q.correta])}</b>
            </p>
            ${prof ? `<details class="prof-solucao-box" open><summary>${ART.icon("solucao")} Explicação didática (Professor)</summary><p class="prof-solucao-texto">${esc(q.solucaoDidatica)}</p></details>` : `<a class="btn btn-sm" href="#/obrl-q/${q.id}">Revisar questão</a>`}
          </section>`;
      }).join("")}`;
    $("#sim-obrl-novo").onclick = () => abrirConfigSimuladoOBRL();
    return;
  }

  const q = questaoOBRL(sim.ids[sim.indice]);
  const encerrar = () => {
    sim.finalizado = true;
    sim.tempoUsadoSeg = Math.round((Date.now() - sim.inicioTs) / 1000);
    const acertos = sim.ids.filter((id) => sim.respostas[id] === questaoOBRL(id)?.correta).length;
    const pct = sim.ids.length ? Math.round((acertos / sim.ids.length) * 100) : 0;
    const ptsObtidos = sim.ids.reduce((s, id) => { const qq = questaoOBRL(id); return s + (qq && sim.respostas[id] === qq.correta ? (qq.pontos || 10) : 0); }, 0);
    const ptsMax = sim.ids.reduce((s, id) => s + (questaoOBRL(id)?.pontos || 10), 0);
    const pctPts = ptsMax ? Math.round((ptsObtidos / ptsMax) * 100) : pct;
    estado.progressoOBRL ||= {};
    estado.tentativasOBRL ||= [];
    sim.ids.forEach((id) => {
      const qq = questaoOBRL(id);
      if (qq && sim.respostas[id] !== undefined) {
        const ok = sim.respostas[id] === qq.correta;
        const prev = estado.progressoOBRL[id];
        estado.progressoOBRL[id] = { correta: ok || !!prev?.correta, ultima: sim.respostas[id], tentativas: (prev?.tentativas || 0) + 1, ts: Date.now() };
        estado.tentativasOBRL.push({ questao: id, marcada: sim.respostas[id], correta: qq.correta, acertou: ok, ts: Date.now(), fase: qq.fase, pontos: qq.pontos || 10, nivel: qq.nivel, tema: qq.tema, origem: "simulado" });
      }
    });
    estado.recentesOBRL = [...new Set([...sim.ids, ...(estado.recentesOBRL || [])])].slice(0, 18);
    estado.simuladosOBRL ||= [];
    estado.simuladosOBRL.push({ tipo: "OBRL", nivel: sim.nivelNome, nivelId: sim.nivelId || "", fase: sim.faseFiltro || "todas", qtd: sim.ids.length, acertos, media: pctPts, ptsObtidos, ptsMax, tempoSeg: sim.tempoUsadoSeg, ts: Date.now(), ids: sim.ids.slice(), respostas: { ...sim.respostas } });
    registrarDiaEstudo();
    salvar();
    telaSimuladoOBRL();
  };

  $("#app").innerHTML = `
    <div class="sim-bar">
      <div>
        <small class="muted" style="font-weight:600;text-transform:uppercase;font-size:.72rem">Simulado OBRL · ${esc(sim.nivelNome)}</small>
        <div style="font-weight:700;font-size:1rem">Questão ${sim.indice + 1} de ${sim.ids.length}</div>
      </div>
      <div class="sim-nav">
        ${sim.ids.map((id, i) => `
          <button type="button" class="sim-qbtn ${i === sim.indice ? "ativa" : ""} ${sim.respostas[id] !== undefined ? "feita" : ""}" data-soq="${i}">Q${i + 1}</button>`).join("")}
      </div>
      <div style="display:flex;align-items:center;gap:10px">
        <span class="sim-clock">${ART.icon("relogio")} <span id="sim-obrl-timer">--:--</span></span>
        <button type="button" class="btn btn-primary btn-sm" id="sim-obrl-fim">Finalizar simulado</button>
      </div>
    </div>

    <section class="panel" style="max-width:820px;margin:0 auto">
      <div class="meta-line">
        <span class="tag tag-primary">${q.fase}ª Fase · ${q.fase === 1 ? "A–E" : `A–F · ${q.pontos} pts`}</span>
        <span class="tag">${esc(q.tema)}</span>
        <span class="tag">${esc(q.fonte)}</span>
      </div>
      <h2 style="font-size:1.2rem;margin-bottom:10px">${esc(q.titulo)}</h2>
      <p style="margin:0 0 12px;color:var(--text-secondary);line-height:1.6">${q.enunciado}</p>
      ${q.figuraSvg ? `<div class="obrl-figura">${q.figuraSvg}</div>` : ""}
      ${q.imagem ? `<div class="obrl-figura"><img src="${esc(q.imagem)}" alt="Figura da questão" /></div>` : ""}
      <div style="margin-top:14px">
        ${q.opcoes.map((op, i) => `
          <button type="button" class="obrl-op ${sim.respostas[q.id] === i ? "sel" : ""}" data-so-op="${i}">
            <b>${String.fromCharCode(65 + i)})</b> <span>${esc(op)}</span>
          </button>`).join("")}
      </div>
      <div style="display:flex;justify-content:space-between;margin-top:16px">
        <button type="button" class="btn" id="so-ant" ${sim.indice === 0 ? "disabled" : ""}>← Anterior</button>
        ${sim.indice + 1 < sim.ids.length
          ? `<button type="button" class="btn btn-primary" id="so-prox">Próxima →</button>`
          : `<button type="button" class="btn btn-ok" id="so-entregar">Finalizar e corrigir</button>`}
      </div>
    </section>`;

  const tick = () => {
    const rest = Math.max(0, sim.duracaoSeg - Math.floor((Date.now() - sim.inicioTs) / 1000));
    const el = $("#sim-obrl-timer");
    if (el) el.textContent = fmtTempo(rest);
    if (rest === 0 && !sim.finalizado) encerrar();
  };
  tick();
  const intv = setInterval(tick, 1000);
  limpezaTela = () => clearInterval(intv);

  document.querySelectorAll("[data-soq]").forEach((b) => (b.onclick = () => { sim.indice = +b.dataset.soq; telaSimuladoOBRL(); }));
  document.querySelectorAll("[data-so-op]").forEach((b) => (b.onclick = () => { sim.respostas[q.id] = +b.dataset.soOp; telaSimuladoOBRL(); }));
  $("#so-ant").onclick = () => { if (sim.indice > 0) { sim.indice--; telaSimuladoOBRL(); } };
  if ($("#so-prox")) $("#so-prox").onclick = () => { sim.indice++; telaSimuladoOBRL(); };
  if ($("#so-entregar")) $("#so-entregar").onclick = encerrar;
  $("#sim-obrl-fim").onclick = () => { if (confirm("Encerrar o simulado e ver o resultado?")) encerrar(); };
}

function telaOBRL() {
  const bloqSecao = moduloBloqueadoParaAluno("secao_obrl").bloqueado;
  if (bloqSecao) {
    $("#app").innerHTML = `
      <div class="page-header"><div><h1>Preparação OBRL</h1><p>Olimpíada Brasileira de Raciocínio Lógico · Edital XII OBRL (2026)</p></div></div>
      <div class="empty-state">
        <h3>Seção aguardando liberação do professor</h3>
        <p>A preparação para a OBRL ainda não foi liberada para a sua turma.</p>
        <a class="btn btn-primary" href="#/inicio">Voltar ao Início</a>
      </div>`;
    return;
  }

  const niveis = window.NIVEIS_OBRL || [];
  if (!nivelOBRLSel) {
    const t = String(estado.aluno?.turma || "");
    nivelOBRLSel = /^6/.test(t) ? "obrl_alfa" : /^7/.test(t) ? "obrl_beta" : /^8/.test(t) ? "obrl_gama" : /^9/.test(t) ? "obrl_omega" : /^1/.test(t) ? "obrl_delta" : "obrl_psi";
  }
  const nivel = niveis.find((n) => n.id === nivelOBRLSel) || niveis[0];
  const bloqNivel = moduloBloqueadoParaAluno(nivel.id);
  const todasNivel = questoesDoNivelOBRL(nivel.id);
  const temasDisponiveis = [...new Set(todasNivel.map((q) => q.tema))];
  if (filtroOBRLTema !== "todos" && !temasDisponiveis.includes(filtroOBRLTema)) filtroOBRLTema = "todos";
  const qs = todasNivel.filter((q) => {
    if (filtroOBRLFase !== "todas" && String(q.fase) !== filtroOBRLFase) return false;
    if (filtroOBRLTema !== "todos" && q.tema !== filtroOBRLTema) return false;
    return true;
  });

  $("#app").innerHTML = `
    <div class="page-header">
      <div>
        <h1>Preparação OBRL</h1>
        <p>XII OBRL (2026) · 6 níveis oficiais · Formato da prova: 10 questões em 50 min (5 min/questão) · 1ª Fase (A–E) e 2ª Fase (A–F · 10, 15 e 20 pts).</p>
      </div>
      <div class="header-actions">
        <button type="button" class="btn btn-primary" id="btn-simulado-obrl">${ART.icon("relogio")} Simulado cronometrado</button>
      </div>
    </div>

    <div class="obi-levels cinco">
      ${niveis.map((n) => {
        const p = progressoOBRLNivel(n.id);
        const bloq = moduloBloqueadoParaAluno(n.id).bloqueado;
        return `
          <button type="button" class="obi-level-card ${n.id === nivel.id ? "ativo" : ""}" data-nobrl="${n.id}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap">
              <span class="tag tag-primary">${esc(n.serie)}</span>
              ${bloq ? `<span class="tag">${ART.icon("cadeado")} Bloqueado</span>` : `<span class="mono" style="font-size:.8rem;font-weight:600">${p.pct}%</span>`}
            </div>
            <h3 style="margin-bottom:4px">Nível ${esc(n.nome)}</h3>
            <p class="muted" style="margin:0 0 10px;font-size:.8rem">${esc(n.resumo)}</p>
            <div class="prog-bar ${p.pct === 100 ? "ok" : ""}"><i style="width:${p.pct}%"></i></div>
          </button>`;
      }).join("")}
    </div>

    <section class="module-block ${bloqNivel.bloqueado ? "bloqueado" : ""}">
      <div class="panel-head" style="margin-bottom:10px">
        <div>
          <h2>Nível ${esc(nivel.nome)} · ${esc(nivel.serie)}</h2>
          <span class="muted" style="font-size:.84rem">${esc(nivel.resumo)}</span>
        </div>
        ${bloqNivel.bloqueado ? `<span class="tag">${ART.icon("cadeado")} Aguardando liberação da turma</span>` : `<span class="tag tag-primary">${todasNivel.length} questões</span>`}
      </div>

      ${bloqNivel.bloqueado
        ? `<p class="muted" style="margin:0">Este nível da OBRL será liberado pelo professor conforme o ano escolar e o cronograma da turma.</p>`
        : `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px">
            <div class="tabs" style="margin:0">
              <button type="button" class="tab-btn ${filtroOBRLFase === "todas" ? "ativo" : ""}" data-ofase="todas">Todas as fases</button>
              <button type="button" class="tab-btn ${filtroOBRLFase === "1" ? "ativo" : ""}" data-ofase="1">1ª Fase (A–E)</button>
              <button type="button" class="tab-btn ${filtroOBRLFase === "2" ? "ativo" : ""}" data-ofase="2">2ª Fase (A–F)</button>
            </div>
            <select id="obrl-filtro-tema" class="select" style="width:auto;min-width:210px;min-height:36px">
              <option value="todos">Todos os temas do edital</option>
              ${temasDisponiveis.map((tm) => `<option value="${esc(tm)}" ${filtroOBRLTema === tm ? "selected" : ""}>${esc(tm)}</option>`).join("")}
            </select>
          </div>

          <div class="table-wrap" style="box-shadow:none">
            <table class="table">
              <thead><tr><th>Questão</th><th>Tema (Edital 2026)</th><th>Fase e Formato</th><th>Origem</th><th>Recurso</th><th>Estado</th><th></th></tr></thead>
              <tbody>
                ${qs.map((q) => {
                  const reg = estado.progressoOBRL?.[q.id];
                  const st = reg?.correta ? ["Correta", "tag-ok"] : reg ? ["Tentada", "tag-warn"] : ["Pendente", ""];
                  return `<tr>
                    <td><b>${esc(q.titulo)}</b></td>
                    <td><span class="tag">${esc(q.tema)}</span></td>
                    <td class="mono" style="font-size:.8rem">${q.fase}ª Fase · ${q.fase === 1 ? "A–E" : `A–F (${q.pontos} pts)`}</td>
                    <td>${q.provaOficial ? `<span class="tag tag-info">Prova OBRL${q.ano ? ` ${q.ano}` : ""}</span> ` : ""}<span class="muted" style="font-size:.8rem">${esc(q.fonte)}</span></td>
                    <td>${q.figuraSvg || q.imagem ? `<span class="tag">Com figura</span>` : `<span class="muted">Texto</span>`}</td>
                    <td><span class="tag ${st[1]}">${st[0]}</span></td>
                    <td style="text-align:right"><a class="btn btn-sm ${reg?.correta ? "" : "btn-primary"}" href="#/obrl-q/${q.id}">${reg?.correta ? "Revisar" : "Responder"}</a></td>
                  </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>`}
    </section>`;

  document.querySelectorAll("[data-nobrl]").forEach((b) => (b.onclick = () => { nivelOBRLSel = b.dataset.nobrl; filtroOBRLTema = "todos"; telaOBRL(); }));
  document.querySelectorAll("[data-ofase]").forEach((b) => (b.onclick = () => { filtroOBRLFase = b.dataset.ofase; telaOBRL(); }));
  if ($("#obrl-filtro-tema")) $("#obrl-filtro-tema").onchange = (e) => { filtroOBRLTema = e.target.value; telaOBRL(); };
  $("#btn-simulado-obrl").onclick = () => abrirConfigSimuladoOBRL();
}

function telaOBRLQuestao(id) {
  const q = questaoOBRL(id);
  if (!q) { location.hash = "#/obrl"; return; }
  if (moduloBloqueadoParaAluno(q.nivel).bloqueado) {
    toast("Este nível ainda não foi liberado para a sua turma.");
    location.hash = "#/obrl";
    return;
  }
  const prof = ehProfessor();
  const nivel = (window.NIVEIS_OBRL || []).find((n) => n.id === q.nivel);
  const listaN = questoesDoNivelOBRL(q.nivel);
  const prox = listaN[listaN.indexOf(q) + 1] || null;
  let marcada = null;

  $("#app").innerHTML = `
    <a class="voltar" href="#/obrl">${ART.icon("voltar")} Voltar para Preparação OBRL</a>
    <section class="panel" style="max-width:860px;margin:0 auto">
      <div class="meta-line">
        <span class="tag tag-primary">Nível ${esc(nivel?.nome || "OBRL")} · ${esc(nivel?.serie || "")}</span>
        <span class="tag tag-info">${q.fase}ª Fase · ${q.fase === 1 ? "Alternativas A–E" : `Alternativas A–F · ${q.pontos} pts`}</span>
        <span class="tag">${esc(q.tema)}</span>
      </div>
      <h1 style="margin:4px 0 6px">${esc(q.titulo)}</h1>
      <p class="muted" style="font-size:.82rem;margin:0 0 14px">Origem: ${esc(q.fonte)}${q.provaOficial && q.ano ? ` · Ano ${q.ano}` : ""}</p>

      <div style="font-size:.96rem;line-height:1.65;color:var(--text-secondary)">${q.enunciado}</div>
      ${q.figuraSvg ? `<div class="obrl-figura">${q.figuraSvg}</div>` : ""}
      ${q.imagem ? `<div class="obrl-figura"><img src="${esc(q.imagem)}" alt="Figura da questão" /></div>` : ""}

      <div id="obrl-ops" style="margin-top:16px">
        ${q.opcoes.map((op, i) => `
          <button type="button" class="obrl-op" data-op="${i}">
            <b>${String.fromCharCode(65 + i)})</b> <span>${esc(op)}</span>
          </button>`).join("")}
      </div>

      <div id="obrl-fb" class="escondido" style="margin-top:12px"></div>

      <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap">
        <button type="button" class="btn btn-primary" id="obrl-confirmar">Confirmar resposta</button>
        ${prox ? `<a class="btn" href="#/obrl-q/${prox.id}">Próxima questão →</a>` : ""}
      </div>

      ${prof ? `
        <details class="prof-solucao-box">
          <summary>${ART.icon("solucao")} Ver solução passo a passo (exclusivo do professor)</summary>
          <p class="prof-solucao-texto"><b>Gabarito: ${String.fromCharCode(65 + q.correta)}) ${esc(q.opcoes[q.correta])}</b>\n\n${esc(q.solucaoDidatica)}</p>
        </details>` : ""}
    </section>`;

  document.querySelectorAll("[data-op]").forEach((b) => (b.onclick = () => {
    marcada = +b.dataset.op;
    document.querySelectorAll("[data-op]").forEach((x) => x.classList.toggle("sel", +x.dataset.op === marcada));
  }));

  $("#obrl-confirmar").onclick = () => {
    if (marcada === null) { toast("Selecione uma alternativa antes de confirmar."); return; }
    const acertou = marcada === q.correta;
    estado.progressoOBRL ||= {};
    estado.tentativasOBRL ||= [];
    const prev = estado.progressoOBRL[q.id];
    estado.progressoOBRL[q.id] = { correta: acertou || !!prev?.correta, ultima: marcada, tentativas: (prev?.tentativas || 0) + 1, ts: Date.now() };
    estado.tentativasOBRL.push({ questao: q.id, marcada, correta: q.correta, acertou, ts: Date.now(), fase: q.fase, pontos: q.pontos || 10, nivel: q.nivel, tema: q.tema, origem: "treino" });
    registrarDiaEstudo();
    salvar();

    document.querySelectorAll("[data-op]").forEach((x) => {
      const i = +x.dataset.op;
      x.classList.remove("certo", "errado");
      if (i === marcada) x.classList.add(acertou ? "certo" : "errado");
    });
    const fb = $("#obrl-fb");
    fb.classList.remove("escondido");
    if (acertou) {
      fb.className = "alert-info";
      fb.innerHTML = `<b>Resposta correta.</b> Questão registrada no seu progresso da OBRL.`;
    } else {
      fb.className = "alert-err";
      fb.innerHTML = `<b>Resposta incorreta.</b> Releia os dados do enunciado e tente novamente.`;
    }
  };
}

// ================================================== 6. MEU PROGRESSO
function graficoSemanalSVG() {
  const agora = Date.now();
  const semanas = [3, 2, 1, 0].map((w) => {
    const fim = agora - w * 7 * 864e5;
    const ini = fim - 7 * 864e5;
    const acertos = (estado.tentativas || []).filter((t) => t.ts >= ini && t.ts < fim && t.pontos === 100).length;
    return { label: w === 0 ? "Esta semana" : `Há ${w} sem.`, val: acertos };
  });
  const max = Math.max(4, ...semanas.map((s) => s.val));
  return `
    <svg class="chart-svg" viewBox="0 0 420 170" role="img" aria-label="Evolução semanal de exercícios concluídos">
      <line x1="34" y1="136" x2="404" y2="136" stroke="currentColor" stroke-opacity="0.28" stroke-width="1"/>
      <line x1="34" y1="78" x2="404" y2="78" stroke="currentColor" stroke-opacity="0.14" stroke-dasharray="3 3" stroke-width="1"/>
      <line x1="34" y1="24" x2="404" y2="24" stroke="currentColor" stroke-opacity="0.14" stroke-dasharray="3 3" stroke-width="1"/>
      <text x="26" y="139" text-anchor="end" font-size="10" fill="currentColor" opacity="0.65">0</text>
      <text x="26" y="81" text-anchor="end" font-size="10" fill="currentColor" opacity="0.65">${Math.round(max / 2)}</text>
      <text x="26" y="27" text-anchor="end" font-size="10" fill="currentColor" opacity="0.65">${max}</text>
      ${semanas.map((s, i) => {
        const x = 64 + i * 88;
        const h = Math.round((s.val / max) * 108);
        const y = 136 - h;
        return `
          <rect x="${x}" y="${y}" width="42" height="${Math.max(3, h)}" rx="4" fill="${i === 3 ? "var(--primary)" : "#60a5fa"}"/>
          <text x="${x + 21}" y="${y - 6}" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">${s.val}</text>
          <text x="${x + 21}" y="155" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">${s.label}</text>`;
      }).join("")}
    </svg>`;
}

function telaProgresso() {
  const res = resumoGeral();
  const seq = sequenciaDias();
  const aulasTotal = CURSOS_CATALOGO.reduce((s, c) => s + c.aulas.length, 0);
  const aulasFeitas = Object.keys(estado.aulasConcluidas || {}).length;
  const todosSim = [...(estado.simulados || []), ...(estado.simuladosOBRL || [])].sort((a, b) => b.ts - a.ts);
  const dominadas = MODULOS_CATALOGO.filter((m) => progressoModulo(m.id).pct >= 70);

  $("#app").innerHTML = `
    <div class="page-header">
      <div>
        <h1>Meu Progresso</h1>
        <p>Boletim de domínio por habilidade, evolução semanal e simulados OBI / OBRL.</p>
      </div>
      <a class="btn btn-primary" href="#/pais">${ART.icon("pais")} Resumo para os pais</a>
    </div>

    <section class="kpi-grid">
      <div class="kpi-card"><small>Programação (OBI)</small><strong>${res.pctGeral}%</strong><span>${res.resolvidas}/${res.total} exercícios corretos</span></div>
      <div class="kpi-card"><small>Raciocínio Lógico (OBRL)</small><strong>${res.obrlCorretas}/${res.obrlTotal}</strong><span>Questões corretas</span></div>
      <div class="kpi-card"><small>Aulas concluídas</small><strong>${aulasFeitas}/${aulasTotal}</strong><span>Cursos regulares</span></div>
      <div class="kpi-card"><small>Sequência de estudo</small><strong>${seq} dia(s)</strong><span>${todosSim.length} simulado(s) feito(s)</span></div>
    </section>

    <div class="two-col">
      <section class="panel">
        <div class="panel-head">
          <h2>Habilidades por módulo</h2>
          <span class="muted" style="font-size:.82rem">${dominadas.length} dominada(s)</span>
        </div>
        ${MODULOS_CATALOGO.map((m) => {
          const mp = progressoModulo(m.id);
          return `
            <div class="skill-item">
              <div class="prog-row">
                <span><b>${esc(m.titulo)}</b></span>
                <span class="mono">${mp.concluidas}/${mp.total} (${mp.pct}%)</span>
              </div>
              <div class="prog-bar ${mp.pct >= 70 ? "ok" : ""}"><i style="width:${mp.pct}%"></i></div>
            </div>`;
        }).join("")}
      </section>

      <div>
        <section class="panel">
          <div class="panel-head"><h2>Evolução semanal</h2><span class="muted" style="font-size:.8rem">Exercícios corretos</span></div>
          ${graficoSemanalSVG()}
        </section>

        <section class="panel">
          <div class="panel-head"><h2>Simulados realizados (OBI e OBRL)</h2></div>
          ${todosSim.length ? `
            <table class="table">
              <thead><tr><th>Tipo / Nível</th><th>Acertos</th><th>Média</th><th>Tempo</th></tr></thead>
              <tbody>
                ${todosSim.slice(0, 6).map((s) => `
                  <tr>
                    <td><span class="tag tag-primary">${esc(s.tipo || "OBI")}</span> ${esc(s.nivel || "Simulado")}</td>
                    <td class="mono">${s.acertos ?? 1}/${s.qtd ?? 1}</td>
                    <td class="mono">${s.media ?? s.pontos ?? 100}%</td>
                    <td class="mono">${fmtTempo(s.tempoSeg || 0)}</td>
                  </tr>`).join("")}
              </tbody>
            </table>` : `<p class="muted" style="margin:0;font-size:.86rem">Nenhum simulado concluído ainda.</p>`}
        </section>
      </div>
    </div>`;
}

// ================================================== 7. RESUMO PARA OS PAIS (IMPRIMÍVEL)
function telaResumoPais() {
  const nome = estado.aluno?.nome || "Estudante";
  const turma = estado.aluno?.turma || "7º ano A";
  const res = resumoGeral();
  const sem = diasEstudoSemana();
  const aulasTotal = CURSOS_CATALOGO.reduce((s, c) => s + c.aulas.length, 0);
  const aulasFeitas = Object.keys(estado.aulasConcluidas || {}).length;
  const listas = lerListasStore().filter((l) => l.turma === "Todas" || l.turma === turma);
  const listasConcl = listas.filter((l) => progressoLista(l).estado === "Corrigida").length;
  const entregasAtiv = minhasEntregasAtiv(lerAtividadesStore()).length;
  const todosSim = [...(estado.simulados || []), ...(estado.simuladosOBRL || [])];
  const dominadas = MODULOS_CATALOGO.filter((m) => progressoModulo(m.id).pct >= 70).map((m) => m.titulo);
  const periodo = new Date().toLocaleDateString("pt-BR", { month: "long", year: "numeric" });

  const sintese = dominadas.length
    ? `${nome} já demonstra domínio em ${dominadas.join(", ")}, somando ${res.resolvidas} exercício(s) de programação corretos e ${res.obrlCorretas} questão(ões) de raciocínio lógico (OBRL). Atualmente está consolidando ${res.modAtual.titulo} (${res.modProg.pct}% concluído).`
    : `${nome} está desenvolvendo leitura de enunciados, raciocínio lógico e escrita de algoritmos em Python no módulo ${res.modAtual.titulo}. Até agora, concluiu ${res.resolvidas} exercício(s) de programação, ${res.obrlCorretas} questão(ões) da OBRL e manteve estudo em ${sem.total} dia(s) desta semana.`;

  $("#app").innerHTML = `
    <div class="page-header no-print">
      <div>
        <h1>Resumo para os pais e responsáveis</h1>
        <p>Relatório objetivo de aprendizagem, pronto para impressão ou PDF.</p>
      </div>
      <div class="header-actions">
        <a class="btn" href="#/progresso">${ART.icon("voltar")} Voltar</a>
        <button type="button" class="btn btn-primary" id="btn-imprimir-pais">${ART.icon("imprimir")} Imprimir / Salvar PDF</button>
      </div>
    </div>

    <article class="report-sheet">
      <div class="report-head">
        <div>
          <small class="muted" style="text-transform:uppercase;font-weight:700;letter-spacing:.04em">Relatório de Aprendizagem · CSA LogicLab</small>
          <h1 style="margin-top:2px">Acompanhamento Escolar</h1>
        </div>
        ${ART.logoCompleta("mini")}
      </div>

      <div class="report-meta">
        <div><small>Estudante</small><b>${esc(nome)}</b></div>
        <div><small>Turma</small><b>${esc(turma)}</b></div>
        <div><small>Período de referência</small><b>${esc(periodo)}</b></div>
      </div>

      <div class="report-section">
        <h2>Síntese do período</h2>
        <p class="report-summary-text">${esc(sintese)}</p>
      </div>

      <div class="report-section">
        <h2>Indicadores de desempenho</h2>
        <table class="table">
          <tbody>
            <tr><td>Exercícios de programação (OBI)</td><td class="mono"><b>${res.resolvidas}/${res.total}</b> (${res.pctGeral}%)</td></tr>
            <tr><td>Raciocínio lógico (OBRL)</td><td class="mono"><b>${res.obrlCorretas}/${res.obrlTotal}</b></td></tr>
            <tr><td>Aulas concluídas nos cursos</td><td class="mono"><b>${aulasFeitas}/${aulasTotal}</b></td></tr>
            <tr><td>Listas e tarefas entregues</td><td class="mono"><b>${listasConcl + entregasAtiv}</b> concluída(s)</td></tr>
            <tr><td>Frequência na semana</td><td class="mono"><b>${sem.total}/7 dias</b></td></tr>
            <tr><td>Simulados (OBI / OBRL)</td><td class="mono">${todosSim.length ? `${todosSim.length} concluído(s)` : "Nenhum realizado ainda"}</td></tr>
          </tbody>
        </table>
      </div>

      <div class="report-section">
        <h2>Habilidades avaliadas</h2>
        <table class="table">
          <thead><tr><th>Módulo / Habilidade</th><th>Situação</th><th>Domínio</th></tr></thead>
          <tbody>
            ${MODULOS_CATALOGO.map((m) => {
              const mp = progressoModulo(m.id);
              const sit = mp.pct >= 70 ? "Dominada" : mp.pct > 0 ? "Em desenvolvimento" : "Ainda não iniciada";
              return `<tr><td>${esc(m.titulo)}</td><td>${sit}</td><td class="mono">${mp.pct}% (${mp.concluidas}/${mp.total})</td></tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>

      <div class="rodape-escola" style="font-size:.76rem;margin:16px 0 0;border-top:1px solid var(--border);padding-top:10px;justify-content:space-between;flex-wrap:wrap;color:var(--text-muted)">
        <span style="display:inline-flex;align-items:center;gap:8px">
          <span>Desenvolvido para</span>
          <img class="csa-logo csa-claro" src="img/logo-csa-cor.png" alt="Colégio Santo Afonso" style="height:22px" />
          <img class="csa-logo csa-escuro" src="img/logo-csa-branco.png" alt="Colégio Santo Afonso" style="height:22px" />
        </span>
        <span>CSA LogicLab · Manaus · Todos os direitos reservados</span>
      </div>
    </article>`;

  $("#btn-imprimir-pais").onclick = () => window.print();
}

// ================================================== 8. TURMA
function telaTurma() {
  const turmas = montarMapaTurmas();
  const turmaAtual = (!ehProfessor() && estado.aluno?.turma && turmas[estado.aluno.turma]) ? estado.aluno.turma : "7º ano A";
  const membros = turmas[turmaAtual] || [];
  const totalResolvidas = membros.reduce((s, a) => s + (a.resolvidas || 0), 0);
  const mediaTurma = membros.length ? Math.round((totalResolvidas / (membros.length * window.QUESTOES.length)) * 100) : 0;
  const listas = lerListasStore().filter((l) => l.turma === "Todas" || l.turma === turmaAtual);
  const liberados = MODULOS_CATALOGO.filter((m) => !infoBloqueioItem(m.id, turmaAtual, "").bloqueado);

  $("#app").innerHTML = `
    <div class="page-header">
      <div>
        <h1>Turma ${esc(turmaAtual)}</h1>
        <p>${membros.length} estudantes · ${liberados.length} de ${MODULOS_CATALOGO.length} módulos de programação liberados.</p>
      </div>
    </div>

    <section class="kpi-grid" style="grid-template-columns:repeat(3,minmax(0,1fr))">
      <div class="kpi-card"><small>Média coletiva da turma</small><strong>${mediaTurma}%</strong><span>Progresso médio nos exercícios</span></div>
      <div class="kpi-card"><small>Listas ativas</small><strong>${listas.length}</strong><span>Atribuídas pelo professor</span></div>
      <div class="kpi-card"><small>Módulos liberados</small><strong>${liberados.length}/${MODULOS_CATALOGO.length}</strong><span>Conforme cronograma da série</span></div>
    </section>

    <div class="two-col">
      <section class="panel">
        <div class="panel-head"><h2>Cronograma de listas</h2></div>
        ${listas.length ? `
          <table class="table">
            <thead><tr><th>Lista</th><th>Prazo</th><th>Exercícios</th><th></th></tr></thead>
            <tbody>
              ${listas.map((l) => `<tr><td><b>${esc(l.titulo)}</b></td><td>${esc(l.prazo || "Sem prazo")}</td><td class="mono">${(l.questoesIds || []).length}</td><td style="text-align:right"><a class="btn btn-sm" href="#/lista/${l.id}">Abrir</a></td></tr>`).join("")}
            </tbody>
          </table>` : `<p class="muted" style="margin:0">Nenhuma lista registrada.</p>`}
      </section>

      <section class="panel">
        <div class="panel-head"><h2>Integrantes da turma</h2></div>
        <table class="table">
          <thead><tr><th>Estudante</th><th>Situação</th></tr></thead>
          <tbody>
            ${membros.map((m) => `
              <tr>
                <td style="display:flex;align-items:center;gap:10px">
                  <span class="user-iniciais" style="width:28px;height:28px;font-size:.72rem">${iniciaisDe(m.nome)}</span>
                  <span>${esc(m.nome)}${m.eu ? ` <span class="tag tag-primary">Você</span>` : ""}</span>
                </td>
                <td class="muted" style="font-size:.82rem">Ativo na turma</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </section>
    </div>`;
}

// ================================================== 9. ÁREA DO PROFESSOR (ACESSO COMPLETO E TRANSPARÊNCIA TOTAL)
let profEstado = { aba: "turmas", turma: null, alunoId: null, subAba: "diagnostico" };

function statusAluno(a) {
  const obrlOk = Object.values(a.progressoOBRL || {}).filter((x) => x?.correta).length;
  if (a.resolvidas >= 3 || (a.envios > 0 && a.acertos / a.envios >= 0.6) || obrlOk >= 3) return ["Bom desempenho", "tag-ok"];
  if (a.envios >= 3 && a.acertos === 0) return ["Atenção prioritária", "tag-err"];
  return ["Em progresso", "tag-info"];
}

function nomeAlvoControle(id) {
  const sec = SECOES_CONTROLE.find((s) => s.id === id);
  if (sec) return sec.titulo;
  if (id.startsWith("curso_")) {
    const c = CURSOS_CATALOGO.find((x) => `curso_${x.id}` === id);
    return c ? `Curso: ${c.titulo}` : id;
  }
  if (id.startsWith("lista:")) {
    const l = lerListasStore().find((x) => `lista:${x.id}` === id);
    return l ? `Lista: ${l.titulo}` : id;
  }
  const nv = (window.NIVEIS_OBRL || []).find((n) => n.id === id);
  if (nv) return `OBRL · ${nv.nome}`;
  const mod = MODULOS_CATALOGO.find((m) => m.id === id);
  return mod ? mod.titulo : id;
}

function obterRespostasOBRLAluno(a) {
  const hist = (a.tentativasOBRL || []).slice();
  if (hist.length) return hist.slice().reverse();
  // Fallback a partir de progressoOBRL caso o aluno tenha respostas sem histórico detalhado
  return Object.entries(a.progressoOBRL || {}).map(([qid, reg]) => {
    const q = questaoOBRL(qid);
    if (!q) return null;
    return { questao: qid, marcada: reg.ultima, correta: q.correta, acertou: !!reg.correta, ts: reg.ts || Date.now(), fase: q.fase, pontos: q.pontos || 10, nivel: q.nivel, tema: q.tema, origem: "treino" };
  }).filter(Boolean).sort((x, y) => y.ts - x.ts);
}

function abrirRevisaoCodigoProfessor(aluno, t) {
  if (!ehProfessor()) return;
  const q = questao(t.questao);
  const sol = q ? (window.SOLUCOES_OBI?.[q.id] || q.solucaoDidatica || null) : null;
  const NOMES_V = { AC: "Correto", WA: "Resposta incorreta", RE: "Erro de execução", TLE: "Tempo excedido" };
  abrirModal(`
    <div class="meta-line">
      <span class="tag tag-primary">Revisão Docente · Visão do Aluno</span>
      <span class="tag ${t.veredito === "AC" ? "tag-ok" : "tag-err"}">${NOMES_V[t.veredito] || t.veredito} · ${t.pontos}/100</span>
      <span class="tag">${fmtData(t.ts)}</span>
    </div>
    <h2 style="margin-bottom:4px">${esc(q?.titulo || t.questao)}</h2>
    <p class="muted" style="margin:0 0 14px;font-size:.86rem">Estudante: <b>${esc(aluno.nome)}</b> (${esc(aluno.turma)}) · Tempo na questão: <b>${fmtTempo(t.tempoSeg || 0)}</b></p>

    ${q ? `
      <details style="margin-bottom:14px;background:var(--bg);border:1px solid var(--border);border-radius:var(--radius-sm);padding:10px 14px">
        <summary style="cursor:pointer;font-weight:600;font-size:.88rem">Enunciado como o aluno viu (${esc(q.fonte)})</summary>
        <div style="margin-top:10px;font-size:.88rem;line-height:1.55">${q.enunciado}</div>
        <p style="margin:8px 0 4px;font-size:.84rem"><b>Entrada:</b> ${q.entrada}</p>
        <p style="margin:0;font-size:.84rem"><b>Saída:</b> ${q.saida}</p>
      </details>` : ""}

    <h3 style="margin:0 0 6px">Código exato enviado pelo estudante</h3>
    ${t.erro ? `<div class="alert-err" style="margin-bottom:8px">${esc(t.erro)}</div>` : ""}
    <pre class="code-view" style="margin-top:0">${esc(t.codigo || "# (Código não registrado)")}</pre>

    <h3 style="margin:16px 0 8px">Correção automática e casos de teste</h3>
    ${(t.detalhesCasos || []).length ? `
      <div class="review-case-grid">
        ${t.detalhesCasos.map((c) => `
          <div class="review-case-card ${c.veredito === "AC" ? "ok" : "err"}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px">
              <b>${esc(c.subtarefa)} · Caso ${c.caso}</b>
              <span class="tag ${c.veredito === "AC" ? "tag-ok" : "tag-err"}">${esc(c.veredito)}</span>
            </div>
            <div><span class="muted">Entrada:</span> <code class="mono">${esc(c.entrada)}</code></div>
            <div><span class="muted">Esperado:</span> <code class="mono">${esc(c.esperado)}</code></div>
            <div><span class="muted">Obtido:</span> <code class="mono">${esc(c.obtido || (c.erro ? "—" : "(vazio)"))}</code></div>
            ${c.erro ? `<div style="color:var(--err);margin-top:4px">${esc(c.erro)}${c.linha ? ` (linha ${c.linha})` : ""}</div>` : ""}
          </div>`).join("")}
      </div>` : (t.resumo || []).length ? `
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        ${t.resumo.map((r) => `<span class="tag ${r.ok ? "tag-ok" : "tag-err"}">${esc(r.nome)}: ${r.pontos}/${r.max}</span>`).join("")}
      </div>` : `<p class="muted" style="font-size:.84rem">Resumo detalhado indisponível para este envio antigo.</p>`}

    ${sol ? `
      <details class="prof-solucao-box" style="margin-top:16px">
        <summary>${ART.icon("solucao")} Solução didática de referência (exclusivo do professor)</summary>
        <p class="prof-solucao-texto">${esc(sol.explicacao || q?.explicacao || "")}</p>
        ${sol.codigo ? `<pre class="code-view">${esc(sol.codigo)}</pre>` : ""}
      </details>` : ""}
  `, { largo: true });
}

function abrirRevisaoOBRLProfessor(aluno, reg) {
  if (!ehProfessor()) return;
  const q = questaoOBRL(reg.questao);
  if (!q) { toast("Questão OBRL não encontrada no banco."); return; }
  const nv = (window.NIVEIS_OBRL || []).find((n) => n.id === q.nivel);
  const letraMarc = typeof reg.marcada === "number" ? String.fromCharCode(65 + reg.marcada) : "—";
  const letraCert = String.fromCharCode(65 + q.correta);
  abrirModal(`
    <div class="meta-line">
      <span class="tag tag-primary">Revisão Docente OBRL · Visão do Aluno</span>
      <span class="tag">${esc(nv?.nome || q.nivel)} · ${q.fase}ª Fase (${q.pontos} pts)</span>
      <span class="tag ${reg.acertou ? "tag-ok" : "tag-err"}">${reg.acertou ? "Acertou" : "Errou"} · Marcou ${letraMarc} (Gabarito: ${letraCert})</span>
    </div>
    <h2 style="margin-bottom:4px">${esc(q.titulo)}</h2>
    <p class="muted" style="margin:0 0 14px;font-size:.85rem">Estudante: <b>${esc(aluno.nome)}</b> · Tema: <b>${esc(q.tema)}</b> · ${fmtData(reg.ts)}</p>

    <div style="font-size:.94rem;line-height:1.6;margin-bottom:12px">${q.enunciado}</div>
    ${q.figuraSvg ? `<div class="obrl-fig" style="margin-bottom:14px">${q.figuraSvg}</div>` : ""}

    <div style="margin-bottom:14px">
      ${q.opcoes.map((op, i) => {
        const marcou = i === reg.marcada;
        const ehCerta = i === q.correta;
        const cls = ehCerta ? "certo" : marcou ? "errado" : "";
        return `<div class="obrl-op ${cls}" style="cursor:default">
          <b>${String.fromCharCode(65 + i)})</b>
          <span style="flex:1">${esc(op)}</span>
          ${marcou ? `<span class="tag ${ehCerta ? "tag-ok" : "tag-err"}">Marcada pelo aluno</span>` : ""}
          ${ehCerta ? `<span class="tag tag-ok">Gabarito</span>` : ""}
        </div>`;
      }).join("")}
    </div>

    <details class="prof-solucao-box" open>
      <summary>${ART.icon("solucao")} Solução didática passo a passo (exclusivo do professor)</summary>
      <p class="prof-solucao-texto">${esc(q.solucaoDidatica)}</p>
    </details>
  `, { largo: true });
}

function abrirRevisaoSimuladoProfessor(aluno, sim) {
  if (!ehProfessor()) return;
  const ids = sim.ids || [];
  const ehOBRL = sim.tipo === "OBRL";
  abrirModal(`
    <div class="meta-line">
      <span class="tag tag-primary">Revisão de Simulado ${esc(sim.tipo)}</span>
      <span class="tag">${esc(sim.nivel)}</span>
      <span class="tag">${fmtData(sim.ts)}</span>
    </div>
    <h2 style="margin-bottom:4px">${esc(aluno.nome)} · ${sim.acertos}/${sim.qtd} acertos (${sim.media}%)</h2>
    <p class="muted" style="margin:0 0 16px;font-size:.86rem">Tempo utilizado: <b>${fmtTempo(sim.tempoSeg || 0)}</b>${ehOBRL && sim.ptsMax ? ` · Pontuação oficial: <b>${sim.ptsObtidos}/${sim.ptsMax} pts</b>` : ""}</p>

    ${ids.length ? ids.map((id, i) => {
      if (ehOBRL) {
        const q = questaoOBRL(id);
        if (!q) return "";
        const marc = sim.respostas?.[id];
        const ok = marc === q.correta;
        return `
          <section class="panel" style="margin-bottom:12px">
            <div class="panel-head" style="margin-bottom:8px">
              <h3 style="margin:0">Q${i + 1}. ${esc(q.titulo)} <span class="muted" style="font-weight:400">· ${q.fase}ª Fase (${q.pontos} pts) · ${esc(q.tema)}</span></h3>
              <span class="tag ${ok ? "tag-ok" : "tag-err"}">${ok ? `Correta (+${q.pontos} pts)` : marc === undefined ? "Em branco" : "Incorreta"}</span>
            </div>
            <div style="font-size:.88rem;line-height:1.55;margin-bottom:8px">${q.enunciado}</div>
            ${q.figuraSvg ? `<div class="obrl-fig" style="max-width:340px;margin-bottom:10px">${q.figuraSvg}</div>` : ""}
            <p style="margin:0 0 6px;font-size:.85rem"><b>Resposta do aluno:</b> ${marc !== undefined ? `${String.fromCharCode(65 + marc)}) ${esc(q.opcoes[marc])}` : "Não respondida"} · <b>Gabarito:</b> ${String.fromCharCode(65 + q.correta)}) ${esc(q.opcoes[q.correta])}</p>
            <details class="prof-solucao-box"><summary>${ART.icon("solucao")} Solução didática</summary><p class="prof-solucao-texto">${esc(q.solucaoDidatica)}</p></details>
          </section>`;
      }
      const q = questao(id);
      if (!q) return "";
      const pt = sim.notas?.[id] || 0;
      const cod = sim.codigos?.[id] || (aluno.tentativas || []).slice().reverse().find((t) => t.questao === id)?.codigo || "";
      const sol = window.SOLUCOES_OBI?.[id];
      return `
        <section class="panel" style="margin-bottom:12px">
          <div class="panel-head" style="margin-bottom:8px">
            <h3 style="margin:0">Q${i + 1}. ${esc(q.titulo)} <span class="muted" style="font-weight:400">· ${esc(q.fonte)}</span></h3>
            <span class="tag ${pt === 100 ? "tag-ok" : pt > 0 ? "tag-warn" : "tag-err"}">${pt}/100</span>
          </div>
          ${cod ? `<pre class="code-view" style="margin-top:0">${esc(cod)}</pre>` : `<p class="muted" style="margin:0;font-size:.84rem">Nenhum código registrado para esta questão no simulado.</p>`}
          ${sol ? `<details class="prof-solucao-box" style="margin-top:10px"><summary>${ART.icon("solucao")} Solução didática</summary><p class="prof-solucao-texto">${esc(sol.explicacao)}</p><pre class="code-view">${esc(sol.codigo)}</pre></details>` : ""}
        </section>`;
    }).join("") : `<p class="muted">Simulado registrado sem detalhamento de questões individuais.</p>`}
  `, { largo: true });
}

function abrirModalLista(aoSalvar, listaEdit = null) {
  if (!ehProfessor()) return;
  const selSet = new Set(listaEdit?.questoesIds || []);
  abrirModal(`
    <h2>${listaEdit ? "Editar lista de exercícios" : "Nova lista a partir do banco"}</h2>
    <div class="field" style="margin-top:10px"><label>Título da lista</label><input id="nl-titulo" class="input" value="${esc(listaEdit?.titulo || "")}" placeholder="Ex.: Lista 03 — Repetições" /></div>
    <div class="form-row">
      <div class="field"><label>Turma</label><select id="nl-turma" class="select"><option value="Todas" ${listaEdit?.turma === "Todas" ? "selected" : ""}>Todas</option>${todasTurmas().map((t) => `<option ${(listaEdit ? listaEdit.turma === t : t === profEstado.turma) ? "selected" : ""}>${esc(t)}</option>`).join("")}</select></div>
      <div class="field"><label>Prazo</label><input id="nl-prazo" class="input" value="${esc(listaEdit?.prazo || "")}" placeholder="Ex.: Sexta, 18h" /></div>
    </div>
    <div class="field"><label>Assunto</label><input id="nl-assunto" class="input" value="${esc(listaEdit?.assunto || "")}" placeholder="Ex.: Estruturas de Repetição" /></div>
    <div class="field">
      <label>Selecione os exercícios (${window.QUESTOES.length} disponíveis)</label>
      <div style="max-height:210px;overflow-y:auto;border:1px solid var(--border);border-radius:var(--radius-sm);padding:8px">
        ${window.QUESTOES.map((q) => `<label class="check-inline" style="display:flex;padding:4px 0"><input type="checkbox" class="nl-q" value="${q.id}" ${selSet.has(q.id) ? "checked" : ""} /><span><b>${esc(q.titulo)}</b> <span class="muted">(${esc(moduloInfo(moduloIdDe(q)).titulo)})</span></span></label>`).join("")}
      </div>
    </div>
    <button type="button" class="btn btn-primary btn-block" id="nl-salvar">${listaEdit ? "Salvar alterações" : "Publicar lista"}</button>`);
  $("#nl-salvar").onclick = () => {
    const titulo = $("#nl-titulo").value.trim(), ids = [...document.querySelectorAll(".nl-q:checked")].map((x) => x.value);
    if (!titulo || !ids.length) { toast("Informe o título e selecione ao menos 1 exercício."); return; }
    const atuais = lerListasStore();
    if (listaEdit) {
      const idx = atuais.findIndex((x) => x.id === listaEdit.id);
      if (idx >= 0) atuais[idx] = { ...atuais[idx], titulo, turma: $("#nl-turma").value, prazo: $("#nl-prazo").value.trim(), assunto: $("#nl-assunto").value.trim() || "Programação", questoesIds: ids };
    } else {
      atuais.unshift({ id: "lista-" + Date.now(), titulo, turma: $("#nl-turma").value, prazo: $("#nl-prazo").value.trim(), assunto: $("#nl-assunto").value.trim() || "Programação", questoesIds: ids, prazosIndividuais: {}, criadaEm: Date.now() });
    }
    salvarListasStore(atuais); fecharModal();
    toast(listaEdit ? "Lista atualizada." : "Lista publicada.", "ok");
    if (aoSalvar) aoSalvar();
  };
}

function abrirModalPrazoIndividual(tipo, itemId, aoSalvar) {
  if (!ehProfessor()) return;
  const turmas = montarMapaTurmas();
  const todosAlunos = Object.values(turmas).flat();
  const item = tipo === "lista"
    ? lerListasStore().find((l) => l.id === itemId)
    : lerAtividadesStore().lista.find((a) => a.id === itemId);
  if (!item) return;
  const alunosElegiveis = item.turma === "Todas" ? todosAlunos : (turmas[item.turma] || todosAlunos);
  const mapa = item.prazosIndividuais || {};

  abrirModal(`
    <h2>Reabrir prazo / prazo individual</h2>
    <p class="muted" style="margin:4px 0 14px;font-size:.86rem"><b>${esc(item.titulo)}</b> · Prazo padrão da turma: ${esc(item.prazo || "Sem prazo")}</p>
    <div class="form-row">
      <div class="field">
        <label>Estudante</label>
        <select id="pi-aluno" class="select">
          ${alunosElegiveis.map((al) => `<option value="${esc((al.codigo || al.nome).toUpperCase())}">${esc(al.nome)} (${esc(al.turma)})</option>`).join("")}
        </select>
      </div>
      <div class="field">
        <label>Novo prazo para este estudante</label>
        <input id="pi-prazo" class="input" placeholder="Ex.: Terça, 18h" />
      </div>
    </div>
    ${tipo === "tarefa" ? `<label class="check-inline" style="margin-bottom:14px"><input type="checkbox" id="pi-novatent" checked /> Liberar nova tentativa de envio para este estudante</label>` : ""}
    <button type="button" class="btn btn-primary btn-block" id="pi-salvar">Salvar prazo individual</button>
    ${Object.keys(mapa).length ? `
      <div style="margin-top:16px;border-top:1px solid var(--border);padding-top:12px">
        <h3 style="margin:0 0 8px;font-size:.88rem">Prazos individuais ativos</h3>
        ${Object.entries(mapa).map(([cod, pz]) => {
          const al = todosAlunos.find((x) => (x.codigo || x.nome).toUpperCase() === cod);
          return `<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px solid var(--border);font-size:.84rem"><span><b>${esc(al?.nome || cod)}</b> · ${esc(pz)}</span><button type="button" class="btn btn-sm" data-rem-pi="${esc(cod)}">Remover</button></div>`;
        }).join("")}
      </div>` : ""}`);

  $("#pi-salvar").onclick = () => {
    const cod = $("#pi-aluno").value;
    const pz = $("#pi-prazo").value.trim();
    if (!pz) { $("#pi-prazo").focus(); return; }
    if (tipo === "lista") {
      const listas = lerListasStore();
      const alvo = listas.find((l) => l.id === itemId);
      if (alvo) { alvo.prazosIndividuais ||= {}; alvo.prazosIndividuais[cod] = pz; salvarListasStore(listas); }
    } else {
      const st = lerAtividadesStore();
      const alvo = st.lista.find((a) => a.id === itemId);
      if (alvo) {
        alvo.prazosIndividuais ||= {}; alvo.prazosIndividuais[cod] = pz;
        if ($("#pi-novatent")?.checked) { alvo.novaTentativa ||= {}; alvo.novaTentativa[cod] = true; }
        salvarAtividadesStore(st);
      }
    }
    fecharModal();
    toast("Prazo individual salvo.", "ok");
    if (aoSalvar) aoSalvar();
  };
  document.querySelectorAll("[data-rem-pi]").forEach((b) => (b.onclick = () => {
    const cod = b.dataset.remPi;
    if (tipo === "lista") {
      const listas = lerListasStore();
      const alvo = listas.find((l) => l.id === itemId);
      if (alvo?.prazosIndividuais) { delete alvo.prazosIndividuais[cod]; salvarListasStore(listas); }
    } else {
      const st = lerAtividadesStore();
      const alvo = st.lista.find((a) => a.id === itemId);
      if (alvo?.prazosIndividuais) { delete alvo.prazosIndividuais[cod]; salvarAtividadesStore(st); }
    }
    abrirModalPrazoIndividual(tipo, itemId, aoSalvar);
  }));
}

function telaProfessor() {
  if (!ehProfessor()) { toast("Área restrita ao professor."); location.hash = "#/inicio"; return; }
  const turmas = montarMapaTurmas();
  if (!profEstado.turma || !turmas[profEstado.turma]) profEstado.turma = turmas["7º ano A"] ? "7º ano A" : Object.keys(turmas)[0];
  const alunos = [...(turmas[profEstado.turma] || [])].sort((a, b) => b.resolvidas - a.resolvidas);
  const selecionado = profEstado.alunoId ? alunos.find((a) => a.id === profEstado.alunoId) : null;
  const NOMES_ERRO = { WA: "Resposta incorreta", RE: "Erro de execução", TLE: "Tempo excedido" };
  const listas = lerListasStore();
  const storeAtiv = lerAtividadesStore();
  const storeBloq = lerBloqueiosStore();

  // ===================================== INSPEÇÃO COMPLETA DO ALUNO (TRANSPARÊNCIA TOTAL)
  if (profEstado.aba === "turmas" && selecionado) {
    const a = selecionado;
    const codA = (a.codigo || `${profEstado.turma}::${a.nome}`).toUpperCase();
    const tentCod = a.tentativas || [];
    const tentOBRL = obterRespostasOBRLAluno(a);
    const obrlCorretasUnicas = Object.values(a.progressoOBRL || {}).filter((x) => x?.correta).length;
    const simsOBI = a.simulados || [];
    const simsOBRL = a.simuladosOBRL || [];
    const todosSims = [...simsOBI, ...simsOBRL].sort((x, y) => y.ts - x.ts);
    const entregasAluno = storeAtiv.entregas.filter((e) => (e.alunoChave || "").toUpperCase() === codA || e.alunoNome === a.nome);
    const taxa = a.envios ? Math.round((a.acertos / a.envios) * 100) : 0;
    const [stTxt, stCls] = statusAluno(a);
    const sub = profEstado.subAba || "diagnostico";

    // Diagnóstico de domínio por módulo (Programação / OBI)
    const domModulos = MODULOS_CATALOGO.map((m) => {
      const qs = questoesDoModulo(m.id);
      const resol = qs.filter((q) => (a.notas?.[q.id] || 0) === 100).length;
      const tentM = tentCod.filter((t) => moduloIdDe(questao(t.questao) || { modulo: "" }) === m.id);
      const errosM = tentM.filter((t) => t.veredito !== "AC").length;
      return { m, resol, total: qs.length, pct: qs.length ? Math.round((resol / qs.length) * 100) : 0, tentativas: tentM.length, erros: errosM };
    });

    // Diagnóstico por tema oficial OBRL
    const domOBRLMap = {};
    tentOBRL.forEach((r) => {
      const q = questaoOBRL(r.questao);
      if (!q) return;
      const k = `${q.nivel}::${q.tema}`;
      domOBRLMap[k] ||= { tema: q.tema, nivel: (window.NIVEIS_OBRL || []).find((n) => n.id === q.nivel)?.nome || q.nivel, total: 0, corretas: 0 };
      domOBRLMap[k].total++;
      if (r.acertou) domOBRLMap[k].corretas++;
    });
    const domOBRL = Object.values(domOBRLMap).sort((x, y) => (x.corretas / x.total) - (y.corretas / y.total));

    // Pontos prioritários de atenção
    const alertas = [];
    domOBRL.filter((d) => (d.corretas / d.total) < 0.6).forEach((d) => alertas.push(`OBRL · ${d.tema} (${d.nivel}): ${Math.round((d.corretas / d.total) * 100)}% de acerto`));
    domModulos.filter((d) => d.erros >= 2 && d.pct < 60).forEach((d) => alertas.push(`Programação · ${d.m.titulo}: ${d.erros} erros recentes (${d.pct}% concluído)`));
    if (a.erros?.RE >= 2) alertas.push(`Erros de execução recorrentes (RE: ${a.erros.RE}) — revisar leitura de entrada e tipos em Python.`);

    // Evolução cronológica recente
    const evolucao = [
      ...tentCod.map((t) => ({ ts: t.ts, tipo: "Programação", titulo: questao(t.questao)?.titulo || t.questao, res: `${t.pontos}/100 (${t.veredito})`, ok: t.veredito === "AC" })),
      ...tentOBRL.map((r) => ({ ts: r.ts, tipo: "OBRL", titulo: questaoOBRL(r.questao)?.titulo || r.questao, res: r.acertou ? `Correta (${r.pontos} pts)` : "Incorreta", ok: !!r.acertou })),
      ...todosSims.map((s) => ({ ts: s.ts, tipo: `Simulado ${s.tipo}`, titulo: s.nivel, res: `${s.acertos}/${s.qtd} (${s.media}%)`, ok: s.media >= 70 })),
    ].sort((x, y) => y.ts - x.ts).slice(0, 12);

    // Contagem de tentativas por questão de código
    const contTentQ = {};
    tentCod.forEach((t) => { contTentQ[t.questao] = (contTentQ[t.questao] || 0) + 1; });

    const listasTurmaAluno = listas.filter((l) => l.turma === "Todas" || l.turma === profEstado.turma);
    const tarefasTurmaAluno = storeAtiv.lista.filter((x) => x.turma === "Todas" || x.turma === profEstado.turma);

    const renderOverrideRow = (id, titulo, subtitulo) => {
      const ex = storeBloq.excecoesAluno?.[codA]?.[id];
      const modo = (ex === true || ex === "liberar") ? "liberar" : ex === "bloquear" ? "bloquear" : "padrao";
      const ef = infoBloqueioItem(id, profEstado.turma, codA);
      return `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border);flex-wrap:wrap">
          <div>
            <b style="font-size:.88rem">${esc(titulo)}</b>
            <div class="muted" style="font-size:.76rem">${esc(subtitulo)} · Efetivo agora: <b style="color:${ef.bloqueado ? "var(--err)" : "var(--ok)"}">${ef.bloqueado ? "Bloqueado" : "Liberado"}</b></div>
          </div>
          <div class="override-group">
            <button type="button" class="override-btn ${modo === "padrao" ? "ativo-padrao" : ""}" data-ovr-id="${esc(id)}" data-ovr-val="padrao">Padrão</button>
            <button type="button" class="override-btn ${modo === "liberar" ? "ativo-liberar" : ""}" data-ovr-id="${esc(id)}" data-ovr-val="liberar">Liberar</button>
            <button type="button" class="override-btn ${modo === "bloquear" ? "ativo-bloquear" : ""}" data-ovr-id="${esc(id)}" data-ovr-val="bloquear">Bloquear</button>
          </div>
        </div>`;
    };

    $("#app").innerHTML = `
      <button type="button" class="voltar" id="voltar-turma">${ART.icon("voltar")} Voltar para ${esc(profEstado.turma)}</button>
      <div class="page-header">
        <div>
          <h1>${esc(a.nome)}</h1>
          <p>${esc(profEstado.turma)} · Matrícula: <span class="mono">${esc(a.codigo || "—")}</span></p>
        </div>
        <span class="tag ${stCls}">${stTxt}</span>
      </div>

      <section class="kpi-grid">
        <div class="kpi-card"><small>Programação OBI</small><strong>${a.resolvidas}/${window.QUESTOES.length}</strong><span>${tentCod.length} tentativa(s) · ${taxa}% acerto</span></div>
        <div class="kpi-card"><small>Preparação OBRL</small><strong>${obrlCorretasUnicas}/${(window.QUESTOES_OBRL || []).length}</strong><span>${tentOBRL.length} resposta(s) registradas</span></div>
        <div class="kpi-card"><small>Simulados OBI / OBRL</small><strong>${todosSims.length}</strong><span>${simsOBI.length} OBI · ${simsOBRL.length} OBRL</span></div>
        <div class="kpi-card"><small>Atividades e tempo médio</small><strong>${a.tempoMed ? fmtTempo(a.tempoMed) : "—"}</strong><span>${entregasAluno.length} tarefa(s) entregue(s)</span></div>
      </section>

      <div class="tabs">
        <button type="button" class="tab-btn ${sub === "diagnostico" ? "ativo" : ""}" data-subaba="diagnostico">${ART.icon("alvo")} Diagnóstico de Domínio</button>
        <button type="button" class="tab-btn ${sub === "codigo" ? "ativo" : ""}" data-subaba="codigo">${ART.icon("obi")} Programação / OBI (${tentCod.length})</button>
        <button type="button" class="tab-btn ${sub === "obrl" ? "ativo" : ""}" data-subaba="obrl">${ART.icon("obrl")} Respostas OBRL (${tentOBRL.length})</button>
        <button type="button" class="tab-btn ${sub === "simulados" ? "ativo" : ""}" data-subaba="simulados">${ART.icon("relogio")} Simulados & Atividades (${todosSims.length + entregasAluno.length})</button>
        <button type="button" class="tab-btn ${sub === "acesso" ? "ativo" : ""}" data-subaba="acesso">${ART.icon("cadeado")} Controle Individual</button>
      </div>

      ${sub === "diagnostico" ? `
        ${alertas.length ? `
          <div class="alert-err" style="margin-bottom:16px">
            <b>Pontos de atenção prioritários para ${esc(a.nome)}:</b>
            <ul style="margin:6px 0 0 18px;padding:0">${alertas.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          </div>` : `<div class="alert-info" style="margin-bottom:16px"><b>Diagnóstico geral:</b> Sem bloqueios críticos detectados até o momento.</div>`}

        <div class="two-col" style="margin-bottom:16px">
          <section class="panel">
            <h2 style="margin-bottom:10px">Domínio em Programação (OBI)</h2>
            ${domModulos.filter((d) => d.resol > 0 || d.tentativas > 0 || !infoBloqueioItem(d.m.id, profEstado.turma, codA).bloqueado).map((d) => `
              <div class="diag-bar-row">
                <div><b>${esc(d.m.titulo)}</b><div class="muted" style="font-size:.74rem">${d.resol}/${d.total} corretas${d.erros ? ` · ${d.erros} erro(s)` : ""}</div></div>
                <div class="prog-bar ${d.pct >= 70 ? "ok" : ""}"><i style="width:${d.pct}%"></i></div>
                <span class="mono" style="font-weight:700">${d.pct}%</span>
              </div>`).join("")}
          </section>

          <section class="panel">
            <h2 style="margin-bottom:10px">Domínio OBRL por tema (Edital 2026)</h2>
            ${domOBRL.length ? domOBRL.map((d) => {
              const pct = Math.round((d.corretas / d.total) * 100);
              return `
                <div class="diag-bar-row">
                  <div><b>${esc(d.tema)}</b><div class="muted" style="font-size:.74rem">${esc(d.nivel)} · ${d.corretas}/${d.total} acertos</div></div>
                  <div class="prog-bar ${pct >= 70 ? "ok" : ""}"><i style="width:${pct}%"></i></div>
                  <span class="tag ${pct < 60 ? "tag-err" : pct >= 80 ? "tag-ok" : "tag-warn"}">${pct}%</span>
                </div>`;
            }).join("") : `<p class="muted" style="margin:0;font-size:.86rem">Nenhuma questão OBRL respondida ainda por este estudante.</p>`}
          </section>
        </div>

        <section class="panel">
          <h2 style="margin-bottom:10px">Evolução cronológica recente</h2>
          ${evolucao.length ? `
            <table class="table">
              <thead><tr><th>Data</th><th>Área</th><th>Atividade / Questão</th><th>Resultado</th></tr></thead>
              <tbody>
                ${evolucao.map((ev) => `<tr><td class="mono" style="font-size:.8rem">${fmtData(ev.ts)}</td><td><span class="tag">${esc(ev.tipo)}</span></td><td><b>${esc(ev.titulo)}</b></td><td><span class="tag ${ev.ok ? "tag-ok" : "tag-err"}">${esc(ev.res)}</span></td></tr>`).join("")}
              </tbody>
            </table>` : `<p class="muted" style="margin:0">Ainda não há eventos registrados para este estudante.</p>`}
        </section>

      ` : sub === "codigo" ? `
        <section class="panel">
          <div class="panel-head"><h2>Todas as tentativas de código (OBI e listas)</h2></div>
          ${tentCod.length ? `
            <div class="table-wrap" style="border:0;box-shadow:none">
              <table class="table">
                <thead><tr><th>Data</th><th>Exercício</th><th>Tentativas</th><th>Nota</th><th>Veredito</th><th>Tempo</th><th></th></tr></thead>
                <tbody>
                  ${tentCod.map((t, i) => ({ t, i })).reverse().map(({ t, i }) => `
                    <tr>
                      <td class="mono" style="font-size:.8rem">${fmtData(t.ts)}</td>
                      <td><b>${esc(questao(t.questao)?.titulo || t.questao)}</b></td>
                      <td class="mono">${contTentQ[t.questao] || 1}×</td>
                      <td class="mono"><b>${t.pontos}</b>/100</td>
                      <td><span class="tag ${t.veredito === "AC" ? "tag-ok" : "tag-err"}">${t.veredito === "AC" ? "Correto" : NOMES_ERRO[t.veredito] || t.veredito}</span></td>
                      <td class="mono">${fmtTempo(t.tempoSeg || 0)}</td>
                      <td style="text-align:right"><button type="button" class="btn btn-sm btn-primary" data-ver-cod="${i}">Rever como o aluno viu</button></td>
                    </tr>`).join("")}
                </tbody>
              </table>
            </div>` : `<p class="muted" style="margin:0">Nenhum envio de código registrado para este estudante.</p>`}
        </section>

      ` : sub === "obrl" ? `
        <section class="panel">
          <div class="panel-head"><h2>Todas as respostas OBRL do estudante</h2></div>
          ${tentOBRL.length ? `
            <div class="table-wrap" style="border:0;box-shadow:none">
              <table class="table">
                <thead><tr><th>Data</th><th>Questão</th><th>Nível / Fase</th><th>Tema</th><th>Marcada / Gabarito</th><th>Resultado</th><th></th></tr></thead>
                <tbody>
                  ${tentOBRL.map((r, i) => {
                    const q = questaoOBRL(r.questao);
                    const nv = (window.NIVEIS_OBRL || []).find((n) => n.id === (r.nivel || q?.nivel));
                    const lM = typeof r.marcada === "number" ? String.fromCharCode(65 + r.marcada) : "—";
                    const lC = typeof r.correta === "number" ? String.fromCharCode(65 + r.correta) : "—";
                    return `<tr>
                      <td class="mono" style="font-size:.8rem">${fmtData(r.ts)}</td>
                      <td><b>${esc(q?.titulo || r.questao)}</b></td>
                      <td style="font-size:.82rem">${esc(nv?.nome || "")} · ${r.fase || q?.fase || 1}ª Fase (${r.pontos || q?.pontos || 10} pts)</td>
                      <td style="font-size:.82rem">${esc(r.tema || q?.tema || "—")}</td>
                      <td class="mono"><b>${lM}</b> / ${lC}</td>
                      <td><span class="tag ${r.acertou ? "tag-ok" : "tag-err"}">${r.acertou ? "Acertou" : "Errou"}</span></td>
                      <td style="text-align:right"><button type="button" class="btn btn-sm btn-primary" data-ver-obrl="${i}">Rever questão</button></td>
                    </tr>`;
                  }).join("")}
                </tbody>
              </table>
            </div>` : `<p class="muted" style="margin:0">Nenhuma resposta OBRL registrada para este estudante.</p>`}
        </section>

      ` : sub === "simulados" ? `
        <section class="panel" style="margin-bottom:16px">
          <div class="panel-head"><h2>Simulados realizados (OBI e OBRL)</h2></div>
          ${todosSims.length ? `
            <table class="table">
              <thead><tr><th>Data</th><th>Prova</th><th>Nível oficial</th><th>Acertos</th><th>Aproveitamento</th><th>Tempo</th><th></th></tr></thead>
              <tbody>
                ${todosSims.map((s, i) => `
                  <tr>
                    <td class="mono" style="font-size:.8rem">${fmtData(s.ts)}</td>
                    <td><span class="tag tag-primary">${esc(s.tipo)}</span></td>
                    <td><b>${esc(s.nivel)}</b>${s.fase && s.fase !== "todas" ? ` · ${s.fase}ª Fase` : ""}</td>
                    <td class="mono">${s.acertos}/${s.qtd}${s.ptsMax ? ` (${s.ptsObtidos}/${s.ptsMax} pts)` : ""}</td>
                    <td class="mono"><b>${s.media}%</b></td>
                    <td class="mono">${fmtTempo(s.tempoSeg || 0)}</td>
                    <td style="text-align:right"><button type="button" class="btn btn-sm btn-primary" data-ver-sim="${i}">Rever simulado</button></td>
                  </tr>`).join("")}
              </tbody>
            </table>` : `<p class="muted" style="margin:0">Nenhum simulado concluído por este estudante.</p>`}
        </section>

        <section class="panel" style="margin-bottom:16px">
          <div class="panel-head"><h2>Entregas de tarefas abertas e múltipla escolha</h2></div>
          ${entregasAluno.length ? `
            <table class="table">
              <thead><tr><th>Data</th><th>Tarefa</th><th>Resposta enviada</th><th>Status</th><th></th></tr></thead>
              <tbody>
                ${entregasAluno.slice().reverse().map((e) => {
                  const tar = storeAtiv.lista.find((x) => x.id === e.ativId);
                  const reab = !!(tar?.novaTentativa?.[codA]);
                  return `<tr>
                    <td class="mono" style="font-size:.8rem">${fmtData(e.ts)}</td>
                    <td><b>${esc(tar?.titulo || e.ativId)}</b></td>
                    <td style="max-width:320px">${esc(e.resposta)}</td>
                    <td><span class="tag ${reab ? "tag-warn" : e.acertou === false ? "tag-err" : "tag-ok"}">${reab ? "Nova tentativa liberada" : e.acertou === true ? "Correta" : "Entregue"}</span></td>
                    <td style="text-align:right">${tar ? `<button type="button" class="btn btn-sm" data-lib-tent="${tar.id}">Liberar nova tentativa</button>` : ""}</td>
                  </tr>`;
                }).join("")}
              </tbody>
            </table>` : `<p class="muted" style="margin:0">Nenhuma entrega de tarefa registrada para este estudante.</p>`}
        </section>

        <section class="panel">
          <div class="panel-head"><h2>Prazos individuais deste estudante</h2></div>
          ${listasTurmaAluno.length + tarefasTurmaAluno.length ? `
            <table class="table">
              <thead><tr><th>Lista / Tarefa</th><th>Prazo atual para ${esc(a.nome.split(" ")[0])}</th><th></th></tr></thead>
              <tbody>
                ${listasTurmaAluno.map((l) => `<tr><td><b>${esc(l.titulo)}</b> <span class="tag">Lista</span></td><td>${esc(prazoEfetivo(l, codA))}</td><td style="text-align:right"><button type="button" class="btn btn-sm" data-pi-tipo="lista" data-pi-id="${l.id}">Reabrir prazo</button></td></tr>`).join("")}
                ${tarefasTurmaAluno.map((x) => `<tr><td><b>${esc(x.titulo)}</b> <span class="tag">Tarefa</span></td><td>${esc(prazoEfetivo(x, codA))}</td><td style="text-align:right"><button type="button" class="btn btn-sm" data-pi-tipo="tarefa" data-pi-id="${x.id}">Reabrir prazo</button></td></tr>`).join("")}
              </tbody>
            </table>` : `<p class="muted" style="margin:0">Nenhuma lista ou tarefa atribuída para esta turma.</p>`}
        </section>

      ` : `
        <section class="panel" style="margin-bottom:16px">
          <div class="panel-head">
            <div>
              <h2 style="margin:0">Controle de acesso individual — ${esc(a.nome)}</h2>
              <p class="muted" style="margin:2px 0 0;font-size:.82rem">Escolha <b>Padrão</b> (segue a turma ${esc(profEstado.turma)}), <b>Liberar</b> ou <b>Bloquear</b> especificamente para este estudante.</p>
            </div>
          </div>
          <h3 style="margin:10px 0 6px;font-size:.9rem;color:var(--primary)">Seções da plataforma e simulados</h3>
          ${SECOES_CONTROLE.map((s) => renderOverrideRow(s.id, s.titulo, s.desc)).join("")}

          <h3 style="margin:18px 0 6px;font-size:.9rem;color:var(--primary)">Cursos regulares</h3>
          ${CURSOS_CATALOGO.map((c) => renderOverrideRow(`curso_${c.id}`, c.titulo, c.serie)).join("")}

          <h3 style="margin:18px 0 6px;font-size:.9rem;color:var(--primary)">Preparação OBI — Módulos</h3>
          ${MODULOS_CATALOGO.map((m) => renderOverrideRow(m.id, m.titulo, m.faixa)).join("")}

          <h3 style="margin:18px 0 6px;font-size:.9rem;color:var(--primary)">Preparação OBRL — 6 Níveis Oficiais (XII OBRL 2026)</h3>
          ${(window.NIVEIS_OBRL || []).map((n) => renderOverrideRow(n.id, `Nível ${n.nome}`, n.serie)).join("")}

          ${listasTurmaAluno.length ? `
            <h3 style="margin:18px 0 6px;font-size:.9rem;color:var(--primary)">Listas da turma</h3>
            ${listasTurmaAluno.map((l) => renderOverrideRow(`lista:${l.id}`, l.titulo, l.prazo || "Sem prazo")).join("")}` : ""}
        </section>
      `}`;

    $("#voltar-turma").onclick = () => { profEstado.alunoId = null; profEstado.subAba = "diagnostico"; telaProfessor(); };
    document.querySelectorAll("[data-subaba]").forEach((b) => (b.onclick = () => { profEstado.subAba = b.dataset.subaba; telaProfessor(); }));
    document.querySelectorAll("[data-ver-cod]").forEach((b) => (b.onclick = () => abrirRevisaoCodigoProfessor(a, tentCod[+b.dataset.verCod])));
    document.querySelectorAll("[data-ver-obrl]").forEach((b) => (b.onclick = () => abrirRevisaoOBRLProfessor(a, tentOBRL[+b.dataset.verObrl])));
    document.querySelectorAll("[data-ver-sim]").forEach((b) => (b.onclick = () => abrirRevisaoSimuladoProfessor(a, todosSims[+b.dataset.verSim])));
    document.querySelectorAll("[data-lib-tent]").forEach((b) => (b.onclick = () => {
      const st = lerAtividadesStore();
      const tar = st.lista.find((x) => x.id === b.dataset.libTent);
      if (tar) {
        tar.novaTentativa ||= {};
        tar.novaTentativa[codA] = true;
        salvarAtividadesStore(st);
        toast(`Nova tentativa liberada para ${a.nome}.`, "ok");
        telaProfessor();
      }
    }));
    document.querySelectorAll("[data-pi-id]").forEach((b) => (b.onclick = () => abrirModalPrazoIndividual(b.dataset.piTipo, b.dataset.piId, () => telaProfessor())));
    document.querySelectorAll("[data-ovr-id]").forEach((b) => (b.onclick = () => {
      const st = lerBloqueiosStore();
      const mId = b.dataset.ovrId, val = b.dataset.ovrVal;
      st.excecoesAluno[codA] ||= {};
      if (val === "padrao") delete st.excecoesAluno[codA][mId];
      else st.excecoesAluno[codA][mId] = val;
      st.historico.unshift({ ts: Date.now(), por: estado.aluno?.nome || "Professor", turma: `${profEstado.turma} · ${a.nome}`, modulo: nomeAlvoControle(mId), acao: val === "padrao" ? "voltou ao padrão da turma" : val === "liberar" ? "liberou individualmente" : "bloqueou individualmente" });
      st.historico = st.historico.slice(0, 50);
      salvarBloqueiosStore(st);
      toast(`Acesso individual atualizado (${nomeAlvoControle(mId)}).`, "ok");
      telaProfessor();
    }));
    return;
  }

  // ===================================== PAINEL GERAL DO PROFESSOR
  const extrasOBI = lerBancoExtra();
  const extrasOBRL = lerBancoOBRLExtra();
  const oficiaisCount = window.QUESTOES.filter((q) => q.provaOficial).length;
  const secaoOBRLBloq = infoBloqueioItem("secao_obrl", profEstado.turma, "").bloqueado;
  const secaoOBIBloq = infoBloqueioItem("secao_obi", profEstado.turma, "").bloqueado;
  const secaoCursosBloq = infoBloqueioItem("secao_cursos", profEstado.turma, "").bloqueado;

  // Diagnóstico agregado da turma selecionada
  const turmaDiagModulos = MODULOS_CATALOGO.map((m) => {
    const qs = questoesDoModulo(m.id);
    const totalPoss = alunos.length * qs.length;
    const totalRes = alunos.reduce((s, al) => s + qs.filter((q) => (al.notas?.[q.id] || 0) === 100).length, 0);
    const errosMod = alunos.reduce((s, al) => s + (al.tentativas || []).filter((t) => t.veredito !== "AC" && moduloIdDe(questao(t.questao) || { modulo: "" }) === m.id).length, 0);
    return { m, pct: totalPoss ? Math.round((totalRes / totalPoss) * 100) : 0, erros: errosMod };
  }).filter((d) => !infoBloqueioItem(d.m.id, profEstado.turma, "").bloqueado || d.pct > 0 || d.erros > 0);

  const turmaOBRLTemas = (() => {
    const porTema = {};
    const mapQ = Object.fromEntries((window.QUESTOES_OBRL || []).map((q) => [q.id, q]));
    const mapN = Object.fromEntries((window.NIVEIS_OBRL || []).map((n) => [n.id, n.nome]));
    alunos.forEach((a) => {
      obterRespostasOBRLAluno(a).forEach((r) => {
        const q = mapQ[r.questao];
        if (!q) return;
        const chave = `${q.nivel}::${q.tema}`;
        porTema[chave] ||= { tema: q.tema, nivel: mapN[q.nivel] || q.nivel, total: 0, corretas: 0 };
        porTema[chave].total++;
        if (r.acertou) porTema[chave].corretas++;
      });
    });
    return Object.values(porTema).sort((x, y) => (x.corretas / x.total) - (y.corretas / y.total));
  })();

  const simsTurma = alunos.flatMap((a) => [...(a.simulados || []), ...(a.simuladosOBRL || [])].map((s) => ({ ...s, alunoNome: a.nome })));
  const simsPorNivel = {};
  simsTurma.forEach((s) => {
    const k = `${s.tipo} · ${s.nivel}${s.fase && s.fase !== "todas" ? ` (${s.fase}ª Fase)` : ""}`;
    simsPorNivel[k] ||= { rotulo: k, qtd: 0, somaMedia: 0 };
    simsPorNivel[k].qtd++;
    simsPorNivel[k].somaMedia += s.media || 0;
  });

  const alunosAtencao = alunos.filter((a) => statusAluno(a)[1] === "tag-err");
  const temasFracosTurma = turmaOBRLTemas.filter((t) => (t.corretas / t.total) < 0.65).map((t) => `OBRL: ${t.tema} (${Math.round((t.corretas / t.total) * 100)}%)`);
  turmaDiagModulos.filter((d) => d.erros >= 2 && d.pct < 60).forEach((d) => temasFracosTurma.push(`Programação: ${d.m.titulo} (${d.pct}%)`));
  const nivelOBRLTurma = /6º/i.test(profEstado.turma) ? "obrl_alfa" : /7º/i.test(profEstado.turma) ? "obrl_beta" : /8º/i.test(profEstado.turma) ? "obrl_gama" : /9º/i.test(profEstado.turma) ? "obrl_omega" : /1ª/i.test(profEstado.turma) ? "obrl_delta" : "obrl_psi";
  const nvInfoTurma = (window.NIVEIS_OBRL || []).find((n) => n.id === nivelOBRLTurma);

  $("#app").innerHTML = `
    <div class="page-header">
      <div>
        <h1>Área do Professor</h1>
        <p>Diagnóstico completo por turma e estudante, revisão fiel de envios e controle total de acesso.</p>
      </div>
      <div class="header-actions">
        ${profEstado.aba === "turmas" ? `<button type="button" class="btn btn-primary btn-sm" id="btn-novo-aluno">${ART.icon("mais")} Novo aluno</button><button type="button" class="btn btn-sm" id="btn-nova-turma">+ Nova turma</button>` : ""}
        ${profEstado.aba === "listas" ? `<button type="button" class="btn btn-primary btn-sm" id="btn-nova-lista">${ART.icon("mais")} Nova lista (banco)</button><button type="button" class="btn btn-sm" id="btn-nova-tarefa">+ Tarefa aberta / quiz</button>` : ""}
      </div>
    </div>

    <div class="tabs">
      <button type="button" class="tab-btn ${profEstado.aba === "turmas" ? "ativo" : ""}" data-paba="turmas">${ART.icon("turma")} Turmas e Diagnóstico</button>
      <button type="button" class="tab-btn ${profEstado.aba === "listas" ? "ativo" : ""}" data-paba="listas">${ART.icon("atividades")} Listas e Prazos (${listas.length + storeAtiv.lista.length})</button>
      <button type="button" class="tab-btn ${profEstado.aba === "bloqueios" ? "ativo" : ""}" data-paba="bloqueios">${ART.icon("cadeado")} Liberação por Turma</button>
      <button type="button" class="tab-btn ${profEstado.aba === "banco" ? "ativo" : ""}" data-paba="banco">${ART.icon("cursos")} Banco OBI / OBRL</button>
      <button type="button" class="tab-btn ${profEstado.aba === "ajustes" ? "ativo" : ""}" data-paba="ajustes">Ajustes</button>
    </div>

    ${profEstado.aba === "turmas" ? `
      <div class="tabs">
        ${todasTurmas().map((t) => `<button type="button" class="tab-btn ${profEstado.turma === t ? "ativo" : ""}" data-turma="${esc(t)}">${esc(t)} (${(turmas[t] || []).length})</button>`).join("")}
      </div>

      <section class="kpi-grid">
        <div class="kpi-card"><small>Estudantes na turma</small><strong>${alunos.length}</strong></div>
        <div class="kpi-card"><small>Média Programação OBI</small><strong>${alunos.length ? Math.round((alunos.reduce((s, a) => s + a.resolvidas, 0) / (alunos.length * window.QUESTOES.length)) * 100) : 0}%</strong></div>
        <div class="kpi-card"><small>Simulados concluídos</small><strong>${simsTurma.length}</strong><span>OBI e OBRL</span></div>
        <div class="kpi-card"><small>Atenção prioritária</small><strong>${alunosAtencao.length}</strong><span>${alunosAtencao.length ? alunosAtencao.map((x) => x.nome.split(" ")[0]).join(", ") : "Nenhum crítico"}</span></div>
      </section>

      ${(temasFracosTurma.length || alunosAtencao.length) ? `
        <div class="alert-info" style="margin-bottom:16px">
          <b>Foco sugerido para a próxima aula (${esc(profEstado.turma)}):</b>
          ${temasFracosTurma.length ? ` Reforçar <b>${esc(temasFracosTurma.slice(0, 3).join(" · "))}</b>.` : ""}
          ${alunosAtencao.length ? ` Acompanhar de perto: <b>${esc(alunosAtencao.map((x) => x.nome).join(", "))}</b>.` : ""}
        </div>` : ""}

      <div class="table-wrap" style="margin-bottom:16px">
        <table class="table">
          <thead><tr><th>Estudante</th><th>Matrícula</th><th>OBI</th><th>OBRL</th><th>Simulados</th><th>Taxa acerto</th><th>Situação</th><th></th></tr></thead>
          <tbody>
            ${alunos.map((a) => {
              const [stTxt, stCls] = statusAluno(a);
              const obrlOk = Object.values(a.progressoOBRL || {}).filter((x) => x?.correta).length;
              const simQtd = (a.simulados?.length || 0) + (a.simuladosOBRL?.length || 0);
              const taxa = a.envios ? Math.round((a.acertos / a.envios) * 100) : 0;
              return `<tr>
                <td><b>${esc(a.nome)}</b></td>
                <td><button type="button" class="btn btn-sm mono" data-copiar="${esc(a.codigo || "—")}">${esc(a.codigo || "—")}</button></td>
                <td class="mono">${a.resolvidas}/${window.QUESTOES.length}</td>
                <td class="mono">${obrlOk}</td>
                <td class="mono">${simQtd}</td>
                <td class="mono">${a.envios ? `${taxa}%` : "—"}</td>
                <td><span class="tag ${stCls}">${stTxt}</span></td>
                <td style="text-align:right"><button type="button" class="btn btn-sm btn-primary" data-inspec="${a.id}">Inspecionar</button></td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>

      <div class="two-col" style="margin-bottom:16px">
        <section class="panel">
          <div class="panel-head"><h2 style="margin:0">Domínio da turma — Programação (OBI)</h2></div>
          ${turmaDiagModulos.map((d) => `
            <div class="diag-bar-row">
              <div><b>${esc(d.m.titulo)}</b><div class="muted" style="font-size:.74rem">${d.erros ? `${d.erros} erro(s) registrados` : "Sem travamentos"}</div></div>
              <div class="prog-bar ${d.pct >= 70 ? "ok" : ""}"><i style="width:${d.pct}%"></i></div>
              <span class="mono" style="font-weight:700">${d.pct}%</span>
            </div>`).join("")}
        </section>

        <section class="panel">
          <div class="panel-head">
            <div>
              <h2 style="margin:0">Desempenho OBRL por tema (Edital 2026)</h2>
              <p class="muted" style="margin:2px 0 0;font-size:.8rem">Nível da turma: <b>${esc(nvInfoTurma?.nome || "—")}</b> (${esc(nvInfoTurma?.serie || "")})</p>
            </div>
          </div>
          ${turmaOBRLTemas.length ? turmaOBRLTemas.map((t) => {
            const pct = Math.round((t.corretas / t.total) * 100);
            const cls = pct < 60 ? "tag-err" : pct >= 80 ? "tag-ok" : "tag-warn";
            return `
              <div class="diag-bar-row">
                <div><b>${esc(t.tema)}</b><div class="muted" style="font-size:.74rem">${esc(t.nivel)} · ${t.corretas}/${t.total} acertos</div></div>
                <div class="prog-bar ${pct >= 70 ? "ok" : ""}"><i style="width:${pct}%"></i></div>
                <span class="tag ${cls}">${pct}%</span>
              </div>`;
          }).join("") : `
            <p class="muted" style="margin:0 0 10px;font-size:.84rem">Sem respostas OBRL ainda nesta turma. Temas oficiais:</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap">${(nvInfoTurma?.temas || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>`}
        </section>
      </div>

      <section class="panel">
        <div class="panel-head"><h2 style="margin:0">Desempenho da turma em Simulados (OBI e OBRL)</h2></div>
        ${Object.values(simsPorNivel).length ? `
          <table class="table">
            <thead><tr><th>Simulado / Nível oficial</th><th>Aplicações</th><th>Média da turma</th></tr></thead>
            <tbody>
              ${Object.values(simsPorNivel).map((x) => `<tr><td><b>${esc(x.rotulo)}</b></td><td class="mono">${x.qtd}</td><td class="mono"><b>${Math.round(x.somaMedia / x.qtd)}%</b></td></tr>`).join("")}
            </tbody>
          </table>` : `<p class="muted" style="margin:0">Nenhum simulado realizado nesta turma ainda.</p>`}
      </section>

    ` : profEstado.aba === "listas" ? `
      <section class="panel" style="margin-bottom:16px">
        <div class="panel-head"><h2>Listas de exercícios de programação</h2></div>
        <table class="table">
          <thead><tr><th>Lista</th><th>Turma</th><th>Prazo</th><th>Exercícios</th><th></th></tr></thead>
          <tbody>
            ${listas.map((l) => {
              const piCount = Object.keys(l.prazosIndividuais || {}).length;
              return `<tr>
                <td><b>${esc(l.titulo)}</b><div class="muted" style="font-size:.78rem">${esc(l.assunto || "Programação")}${piCount ? ` · ${piCount} prazo(s) individual(is)` : ""}</div></td>
                <td>${esc(l.turma)}</td><td>${esc(l.prazo || "Sem prazo")}</td><td class="mono">${(l.questoesIds || []).length}</td>
                <td style="text-align:right;white-space:nowrap">
                  <a class="btn btn-sm" href="#/lista/${l.id}">Abrir</a>
                  <button type="button" class="btn btn-sm" data-edit-lista="${l.id}">${ART.icon("editar")} Editar</button>
                  <button type="button" class="btn btn-sm" data-prazo-lista="${l.id}">Prazos</button>
                  <button type="button" class="btn btn-danger btn-sm" data-del-lista="${l.id}">Excluir</button>
                </td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </section>
      <section class="panel">
        <div class="panel-head"><h2>Tarefas abertas e múltipla escolha</h2></div>
        ${storeAtiv.lista.length ? `
          <table class="table">
            <thead><tr><th>Título</th><th>Turma</th><th>Prazo</th><th>Entregas</th><th></th></tr></thead>
            <tbody>
              ${storeAtiv.lista.slice().reverse().map((a) => {
                const ents = storeAtiv.entregas.filter((e) => e.ativId === a.id);
                return `<tr>
                  <td><b>${esc(a.titulo)}</b><div class="muted" style="font-size:.78rem">${a.modo === "casa" ? "Para casa" : "Em sala"} · ${a.formato === "multipla" ? "Múltipla escolha" : "Aberta"}</div></td>
                  <td>${esc(a.turma)}</td><td>${esc(a.prazo || "Sem prazo")}</td><td class="mono">${ents.length}</td>
                  <td style="text-align:right;white-space:nowrap">
                    <button type="button" class="btn btn-sm" data-ver-ent="${a.id}">Entregas</button>
                    <button type="button" class="btn btn-sm" data-edit-ativ="${a.id}">${ART.icon("editar")} Editar</button>
                    <button type="button" class="btn btn-sm" data-prazo-ativ="${a.id}">Prazos</button>
                    <button type="button" class="btn btn-danger btn-sm" data-del-ativ="${a.id}">Excluir</button>
                  </td>
                </tr>`;
              }).join("")}
            </tbody>
          </table>` : `<p class="muted" style="margin:0">Nenhuma tarefa aberta ou de múltipla escolha criada.</p>`}
      </section>

    ` : profEstado.aba === "bloqueios" ? `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px">
        <div class="tabs" style="margin:0">
          ${todasTurmas().map((t) => `<button type="button" class="tab-btn ${profEstado.turma === t ? "ativo" : ""}" data-turma="${esc(t)}">${esc(t)}</button>`).join("")}
        </div>
        <div style="display:flex;gap:8px">
          <button type="button" class="btn btn-sm" id="bloq-padrao">Padrão da série</button>
          <button type="button" class="btn btn-ok btn-sm" id="bloq-todos">Liberar todos</button>
        </div>
      </div>

      <h3 style="margin:0 0 10px">Seções da plataforma e simulados</h3>
      <div class="lock-grid" style="margin-bottom:20px">
        ${SECOES_CONTROLE.map((s) => {
          const bloq = infoBloqueioItem(s.id, profEstado.turma, "").bloqueado;
          return `
            <div class="lock-card ${bloq ? "bloqueado" : ""}">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
                <div><b style="font-size:.9rem">${esc(s.titulo)}</b><div class="muted" style="font-size:.76rem">${esc(s.desc)}</div></div>
                <label class="switch"><input type="checkbox" data-toggle-mod="${s.id}" ${!bloq ? "checked" : ""} /><span></span></label>
              </div>
              <span class="tag ${bloq ? "" : "tag-ok"}">${bloq ? "Bloqueado" : "Liberado"}</span>
            </div>`;
        }).join("")}
      </div>

      <h3 style="margin:0 0 10px">Cursos regulares</h3>
      <div class="lock-grid" style="margin-bottom:20px">
        ${CURSOS_CATALOGO.map((c) => {
          const cid = `curso_${c.id}`;
          const bloq = secaoCursosBloq || infoBloqueioItem(cid, profEstado.turma, "").bloqueado;
          return `
            <div class="lock-card ${bloq ? "bloqueado" : ""}">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
                <div><b style="font-size:.9rem">${esc(c.titulo)}</b><div class="muted" style="font-size:.76rem">${esc(c.serie)}</div></div>
                <label class="switch"><input type="checkbox" data-toggle-mod="${cid}" ${!bloq ? "checked" : ""} ${secaoCursosBloq ? "disabled" : ""} /><span></span></label>
              </div>
              <span class="tag ${bloq ? "" : "tag-ok"}">${bloq ? "Bloqueado" : "Liberado"}</span>
            </div>`;
        }).join("")}
      </div>

      <h3 style="margin:0 0 10px">Preparação OBI — Módulos</h3>
      <div class="lock-grid" style="margin-bottom:20px">
        ${MODULOS_CATALOGO.map((m) => {
          const reg = storeBloq.porTurma?.[profEstado.turma]?.[m.id];
          const bloq = secaoOBIBloq || infoBloqueioItem(m.id, profEstado.turma, "").bloqueado;
          return `
            <div class="lock-card ${bloq ? "bloqueado" : ""}">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
                <div><b style="font-size:.9rem">${esc(m.titulo)}</b><div class="muted" style="font-size:.76rem">${esc(m.faixa)}</div></div>
                <label class="switch"><input type="checkbox" data-toggle-mod="${m.id}" ${!bloq ? "checked" : ""} ${secaoOBIBloq ? "disabled" : ""} /><span></span></label>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                <span class="tag ${bloq ? "" : "tag-ok"}">${bloq ? "Bloqueado" : "Liberado"}</span>
                ${bloq && !secaoOBIBloq ? `<input type="date" class="input" style="width:auto;min-height:30px;padding:2px 8px;font-size:.78rem" data-data-mod="${m.id}" value="${esc(reg?.liberarEm || "")}" />` : ""}
              </div>
            </div>`;
        }).join("")}
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">
        <h3 style="margin:0">Preparação OBRL — 6 Níveis Oficiais (XII OBRL 2026)</h3>
        <label class="switch">
          <input type="checkbox" data-toggle-mod="secao_obrl" ${!secaoOBRLBloq ? "checked" : ""} />
          <span></span> Seção OBRL liberada para ${esc(profEstado.turma)}
        </label>
      </div>
      <div class="lock-grid" style="margin-bottom:20px">
        ${(window.NIVEIS_OBRL || []).map((n) => {
          const bloq = secaoOBRLBloq || infoBloqueioItem(n.id, profEstado.turma, "").bloqueado;
          return `
            <div class="lock-card ${bloq ? "bloqueado" : ""}">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
                <div><b style="font-size:.9rem">${esc(n.nome)}</b><div class="muted" style="font-size:.76rem">${esc(n.serie)}</div></div>
                <label class="switch"><input type="checkbox" data-toggle-mod="${n.id}" ${!bloq ? "checked" : ""} ${secaoOBRLBloq ? "disabled" : ""} /><span></span></label>
              </div>
              <span class="tag ${bloq ? "" : "tag-ok"}">${bloq ? "Bloqueado" : "Liberado"}</span>
            </div>`;
        }).join("")}
      </div>

      ${listas.filter((l) => l.turma === "Todas" || l.turma === profEstado.turma).length ? `
        <h3 style="margin:0 0 10px">Listas da turma</h3>
        <div class="lock-grid" style="margin-bottom:20px">
          ${listas.filter((l) => l.turma === "Todas" || l.turma === profEstado.turma).map((l) => {
            const lid = `lista:${l.id}`;
            const bloq = infoBloqueioItem(lid, profEstado.turma, "").bloqueado;
            return `
              <div class="lock-card ${bloq ? "bloqueado" : ""}">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
                  <div><b style="font-size:.9rem">${esc(l.titulo)}</b><div class="muted" style="font-size:.76rem">${esc(l.prazo || "Sem prazo")}</div></div>
                  <label class="switch"><input type="checkbox" data-toggle-mod="${lid}" ${!bloq ? "checked" : ""} /><span></span></label>
                </div>
                <span class="tag ${bloq ? "" : "tag-ok"}">${bloq ? "Bloqueado" : "Liberado"}</span>
              </div>`;
          }).join("")}
        </div>` : ""}

      ${storeBloq.historico.length ? `
        <section class="panel" style="margin-top:16px">
          <h3 style="margin-bottom:10px">Registro de alterações</h3>
          <table class="table">
            <thead><tr><th>Data</th><th>Responsável</th><th>Alvo</th><th>Alteração</th></tr></thead>
            <tbody>
              ${storeBloq.historico.slice(0, 10).map((h) => {
                const alvo = String(h.modulo || h["il" + "ha"] || "Módulo").replace(/Ilha d[ao]s?\s+/gi, "Módulo ").replace(/Arquipélago d[ao]s?\s+/gi, "Módulo ");
                const acao = String(h.acao || "").replace(/\ba ilha\b/gi, "o módulo").replace(/\btodas as ilhas\b/gi, "todos os módulos");
                return `<tr><td class="mono" style="font-size:.8rem">${fmtData(h.ts)}</td><td>${esc(h.por)}</td><td>${esc(h.turma)}</td><td>${esc(alvo)} — ${esc(acao)}</td></tr>`;
              }).join("")}
            </tbody>
          </table>
        </section>` : ""}
    ` : profEstado.aba === "banco" ? `
      <section class="kpi-grid">
        <div class="kpi-card"><small>Programação OBI</small><strong>${window.QUESTOES.length}</strong><span>${oficiaisCount} oficiais · ${window.QUESTOES.length - oficiaisCount} preparatórias</span></div>
        <div class="kpi-card"><small>Raciocínio Lógico OBRL</small><strong>${(window.QUESTOES_OBRL || []).length}</strong><span>6 níveis oficiais (XII OBRL 2026)</span></div>
        <div class="kpi-card"><small>Importadas OBI</small><strong>${extrasOBI.length}</strong></div>
        <div class="kpi-card"><small>Importadas OBRL</small><strong>${extrasOBRL.length}</strong></div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <h2>Importação em lote (JSON) — OBI ou OBRL</h2>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm" id="banco-modelo-obi">Modelo JSON OBI</button>
            <button type="button" class="btn btn-sm" id="banco-modelo-obrl">Modelo JSON OBRL</button>
            ${extrasOBI.length + extrasOBRL.length ? `<button type="button" class="btn btn-danger btn-sm" id="banco-limpar">Remover importadas</button>` : ""}
          </div>
        </div>
        <div class="field">
          <label for="banco-dest">Destino da importação</label>
          <select id="banco-dest" class="select" style="max-width:300px">
            <option value="obi">Banco OBI (Programação Python)</option>
            <option value="obrl">Banco OBRL (Raciocínio Lógico)</option>
          </select>
        </div>
        <input type="file" id="banco-arquivo" accept=".json" style="margin-bottom:10px" />
        <textarea id="banco-texto" class="textarea mono" style="min-height:130px;font-size:.8rem" placeholder='Cole um array JSON seguindo o modelo OBI ou OBRL'></textarea>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button type="button" class="btn" id="banco-validar">Validar prévia</button>
          <button type="button" class="btn btn-primary escondido" id="banco-confirmar">Confirmar importação</button>
        </div>
        <div id="banco-previa" style="margin-top:12px"></div>
      </section>
    ` : `
      <section class="panel">
        <h2 style="margin-bottom:12px">Preferências docentes</h2>
        <label class="switch" style="margin-bottom:14px">
          <input type="checkbox" id="modo-prof" ${estado.modoProfessor ? "checked" : ""} />
          <span></span> Ignorar bloqueios de turma na visualização do professor
        </label>
        <div><button type="button" class="btn btn-danger btn-sm" id="btn-reset">${ART.icon("lixeira")} Limpar dados locais deste navegador</button></div>
      </section>
      <section class="panel">
        <h2 style="margin-bottom:10px">Relatos técnicos recebidos (${(estado.relatosErro || []).length})</h2>
        ${(estado.relatosErro || []).length ? (estado.relatosErro || []).slice().reverse().map((r) => `
          <div style="padding:10px 0;border-bottom:1px solid var(--border)">
            <small class="muted">${fmtData(r.ts)} · <b>${esc(r.area)}</b> · ${esc(r.aluno)}</small>
            <p style="margin:4px 0 0">${esc(r.msg)}</p>
          </div>`).join("") : `<p class="muted" style="margin:0">Nenhum relato registrado.</p>`}
      </section>
    `}`;

  document.querySelectorAll("[data-paba]").forEach((b) => (b.onclick = () => { profEstado.aba = b.dataset.paba; profEstado.alunoId = null; telaProfessor(); }));
  document.querySelectorAll("[data-turma]").forEach((b) => (b.onclick = () => { profEstado.turma = b.dataset.turma; profEstado.alunoId = null; telaProfessor(); }));
  document.querySelectorAll("[data-inspec]").forEach((b) => (b.onclick = () => { profEstado.alunoId = b.dataset.inspec; profEstado.subAba = "diagnostico"; telaProfessor(); }));
  document.querySelectorAll("[data-copiar]").forEach((b) => (b.onclick = () => copiarTexto(b.dataset.copiar, `Matrícula ${b.dataset.copiar} copiada.`)));

  if ($("#btn-novo-aluno")) $("#btn-novo-aluno").onclick = () => {
    abrirModal(`<h2>Cadastrar estudante</h2><div class="field" style="margin-top:12px"><label>Nome completo</label><input id="na-nome" class="input" maxlength="40" placeholder="Ex.: João Pedro" /></div><div class="field"><label>Turma</label><select id="na-turma" class="select">${todasTurmas().map((t) => `<option ${t === profEstado.turma ? "selected" : ""}>${esc(t)}</option>`).join("")}</select></div><button type="button" class="btn btn-primary btn-block" id="na-salvar">Gerar matrícula e adicionar</button>`);
    $("#na-salvar").onclick = () => {
      const nome = $("#na-nome").value.trim(), turma = $("#na-turma").value;
      if (!nome) { $("#na-nome").focus(); return; }
      const codigo = gerarCodigoAluno(turma);
      estado.alunosCadastrados ||= [];
      estado.alunosCadastrados.push({ id: "c-" + Date.now(), nome, turma, codigo });
      salvar(); profEstado.turma = turma; fecharModal();
      toast(`Estudante cadastrado. Matrícula: ${codigo}`, "ok");
      telaProfessor();
    };
  };
  if ($("#btn-nova-turma")) $("#btn-nova-turma").onclick = () => {
    abrirModal(`<h2>Nova turma</h2><div class="field" style="margin-top:12px"><label>Nome da turma</label><input id="nt-nome" class="input" maxlength="20" placeholder="Ex.: 6º ano B" /></div><button type="button" class="btn btn-primary btn-block" id="nt-salvar">Criar turma</button>`);
    $("#nt-salvar").onclick = () => {
      const nome = $("#nt-nome").value.trim(); if (!nome) return;
      estado.turmasExtras ||= [];
      if (!todasTurmas().includes(nome)) estado.turmasExtras.push(nome);
      salvar(); profEstado.turma = nome; fecharModal(); telaProfessor();
    };
  };
  if ($("#btn-nova-lista")) $("#btn-nova-lista").onclick = () => abrirModalLista(() => telaProfessor());
  if ($("#btn-nova-tarefa")) $("#btn-nova-tarefa").onclick = () => abrirModalNovaTarefa(() => telaProfessor());
  document.querySelectorAll("[data-edit-lista]").forEach((b) => (b.onclick = () => {
    const l = lerListasStore().find((x) => x.id === b.dataset.editLista);
    if (l) abrirModalLista(() => telaProfessor(), l);
  }));
  document.querySelectorAll("[data-prazo-lista]").forEach((b) => (b.onclick = () => abrirModalPrazoIndividual("lista", b.dataset.prazoLista, () => telaProfessor())));
  document.querySelectorAll("[data-del-lista]").forEach((b) => (b.onclick = () => { salvarListasStore(lerListasStore().filter((l) => l.id !== b.dataset.delLista)); toast("Lista removida."); telaProfessor(); }));
  document.querySelectorAll("[data-edit-ativ]").forEach((b) => (b.onclick = () => {
    const a = lerAtividadesStore().lista.find((x) => x.id === b.dataset.editAtiv);
    if (a) abrirModalNovaTarefa(() => telaProfessor(), a);
  }));
  document.querySelectorAll("[data-prazo-ativ]").forEach((b) => (b.onclick = () => abrirModalPrazoIndividual("tarefa", b.dataset.prazoAtiv, () => telaProfessor())));
  document.querySelectorAll("[data-ver-ent]").forEach((b) => (b.onclick = () => {
    const st = lerAtividadesStore(), a = st.lista.find((x) => x.id === b.dataset.verEnt), ents = st.entregas.filter((e) => e.ativId === a.id);
    abrirModal(`
      <h2>Entregas · ${esc(a.titulo)}</h2>
      ${ents.length ? ents.slice().reverse().map((e) => `
        <div style="padding:10px 0;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap">
          <div>
            <small class="muted">${fmtData(e.ts)} · <b>${esc(e.alunoNome)}</b> (${esc(e.alunoTurma)})${e.tentativaNum ? ` · Tentativa ${e.tentativaNum}` : ""}</small>
            <p style="margin:4px 0 0">${esc(e.resposta)}</p>
          </div>
          <button type="button" class="btn btn-sm" data-ent-reabrir="${esc(e.alunoChave || e.alunoNome)}">Liberar nova tentativa</button>
        </div>`).join("") : `<p class="muted">Nenhuma entrega recebida.</p>`}`);
    document.querySelectorAll("[data-ent-reabrir]").forEach((btn) => (btn.onclick = () => {
      const s2 = lerAtividadesStore(), alvo = s2.lista.find((x) => x.id === a.id);
      if (alvo) {
        alvo.novaTentativa ||= {};
        alvo.novaTentativa[btn.dataset.entReabrir.toUpperCase()] = true;
        salvarAtividadesStore(s2);
        toast("Nova tentativa liberada para o estudante.", "ok");
        fecharModal();
      }
    }));
  }));
  document.querySelectorAll("[data-del-ativ]").forEach((b) => (b.onclick = () => {
    const st = lerAtividadesStore(); st.lista = st.lista.filter((x) => x.id !== b.dataset.delAtiv); st.entregas = st.entregas.filter((e) => e.ativId !== b.dataset.delAtiv);
    salvarAtividadesStore(st); toast("Tarefa removida."); telaProfessor();
  }));

  document.querySelectorAll("[data-toggle-mod]").forEach((cb) => (cb.onchange = () => {
    const mId = cb.dataset.toggleMod, liberado = cb.checked;
    const st = lerBloqueiosStore();
    st.porTurma[profEstado.turma] ||= {};
    st.porTurma[profEstado.turma][mId] = { bloq: !liberado, liberarEm: liberado ? "" : (st.porTurma[profEstado.turma][mId]?.liberarEm || ""), por: estado.aluno?.nome || "Professor", em: Date.now() };
    const nomeAlvo = nomeAlvoControle(mId);
    st.historico.unshift({ ts: Date.now(), por: estado.aluno?.nome || "Professor", turma: profEstado.turma, modulo: nomeAlvo, acao: liberado ? "liberou conteúdo" : "bloqueou conteúdo" });
    st.historico = st.historico.slice(0, 50);
    salvarBloqueiosStore(st);
    toast(`${nomeAlvo} ${liberado ? "liberado" : "bloqueado"} para ${profEstado.turma}.`, "ok");
    telaProfessor();
  }));
  document.querySelectorAll("[data-data-mod]").forEach((inp) => (inp.onchange = () => {
    const mId = inp.dataset.dataMod, st = lerBloqueiosStore();
    st.porTurma[profEstado.turma] ||= {};
    st.porTurma[profEstado.turma][mId] = { bloq: true, liberarEm: inp.value, por: estado.aluno?.nome || "Professor", em: Date.now() };
    salvarBloqueiosStore(st); toast("Data programada atualizada.", "ok"); telaProfessor();
  }));
  if ($("#bloq-padrao")) $("#bloq-padrao").onclick = () => {
    const st = lerBloqueiosStore(); st.porTurma[profEstado.turma] = {};
    bloqueiosPadraoPorTurma(profEstado.turma).forEach((id) => { st.porTurma[profEstado.turma][id] = { bloq: true, liberarEm: "", por: estado.aluno?.nome || "Professor", em: Date.now() }; });
    salvarBloqueiosStore(st); telaProfessor();
  };
  if ($("#bloq-todos")) $("#bloq-todos").onclick = () => {
    const st = lerBloqueiosStore(); st.porTurma[profEstado.turma] = {};
    [...SECOES_CONTROLE.map((s) => s.id), ...CURSOS_CATALOGO.map((c) => `curso_${c.id}`), ...MODULOS_CATALOGO.map((m) => m.id), ...(window.NIVEIS_OBRL || []).map((n) => n.id), ...listas.map((l) => `lista:${l.id}`)].forEach((id) => {
      st.porTurma[profEstado.turma][id] = { bloq: false, liberarEm: "", por: estado.aluno?.nome || "Professor", em: Date.now() };
    });
    salvarBloqueiosStore(st); telaProfessor();
  };

  let loteValidado = [], destValidado = "obi";
  if ($("#banco-arquivo")) $("#banco-arquivo").onchange = (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    const rd = new FileReader(); rd.onload = () => { $("#banco-texto").value = String(rd.result || ""); }; rd.readAsText(f, "utf-8");
  };
  const baixarJSON = (obj, nome) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" }));
    a.download = nome; a.click();
  };
  if ($("#banco-modelo-obi")) $("#banco-modelo-obi").onclick = () => baixarJSON([{
    id: "obi_exemplo_dobro", modulo: "largada", titulo: "Dobro do Número", estrelas: 1, fonte: "Preparatório OBI · CSA LogicLab", provaOficial: false,
    explicacao: "Leia o inteiro com int(input()) e imprima n * 2.", enunciado: "<p>Dado um inteiro <b>N</b>, imprima 2 × N.</p>",
    entrada: "Uma linha com N.", saida: "O dobro de N.", restricoes: ["1 ≤ N ≤ 1000"],
    exemplos: [{ entrada: "5\n", saida: "10" }], subtarefas: [{ nome: "Geral", pontos: 100, testes: [{ entrada: "5\n", saida: "10" }] }],
  }], "modelo-obi.json");
  if ($("#banco-modelo-obrl")) $("#banco-modelo-obrl").onclick = () => baixarJSON([{
    id: "obrl_prova_exemplo_f1", nivel: "obrl_alfa", fase: 1, pontos: 10, ano: 2025,
    titulo: "Exemplo Prova OBRL (1ª Fase)", tema: "Simetria",
    fonte: "OBRL 2025 · 1ª Fase · Alfa–Iota", provaOficial: true,
    enunciado: "Enunciado oficial da questão da 1ª fase da OBRL (alternativas A–E).", figuraSvg: "", imagem: "",
    opcoes: ["Alternativa A", "Alternativa B", "Alternativa C", "Alternativa D", "Alternativa E"], correta: 0,
    solucaoDidatica: "Passo 1: explique o raciocínio em linguagem simples.",
  }, {
    id: "obrl_prova_exemplo_f2", nivel: "obrl_beta", fase: 2, pontos: 15, ano: 2025,
    titulo: "Exemplo Prova OBRL (2ª Fase)", tema: "Balança de dois pratos",
    fonte: "OBRL 2025 · 2ª Fase · Beta–Kappa", provaOficial: true,
    enunciado: "Enunciado oficial da questão da 2ª fase da OBRL (alternativas A–F, valor 10, 15 ou 20 pts).", figuraSvg: "", imagem: "",
    opcoes: ["Alternativa A", "Alternativa B", "Alternativa C", "Alternativa D", "Alternativa E", "Alternativa F"], correta: 1,
    solucaoDidatica: "Passo 1: explique o raciocínio em linguagem simples.",
  }], "modelo-obrl-2026.json");

  if ($("#banco-validar")) $("#banco-validar").onclick = () => {
    const raw = $("#banco-texto").value.trim(), prev = $("#banco-previa"), btnConf = $("#banco-confirmar");
    destValidado = $("#banco-dest").value;
    loteValidado = []; btnConf.classList.add("escondido");
    if (!raw) { prev.innerHTML = `<div class="alert-err">Cole o JSON ou selecione um arquivo.</div>`; return; }
    let itens = [];
    try { const parsed = JSON.parse(raw); itens = Array.isArray(parsed) ? parsed : [parsed]; }
    catch (err) { prev.innerHTML = `<div class="alert-err">JSON inválido: ${esc(err.message)}</div>`; return; }

    const erros = [], dup = [];
    if (destValidado === "obi") {
      const ex = new Set(window.QUESTOES.map((q) => q.id)), mods = new Set(MODULOS_CATALOGO.map((m) => m.id));
      itens.forEach((q, i) => {
        const id = String(q.id || "").trim(), mod = q.modulo || q["il" + "ha"];
        if (!id || !q.titulo || !q.enunciado) { erros.push(`Item ${i + 1}: faltam id, titulo ou enunciado.`); return; }
        if (ex.has(id)) { dup.push(id); return; }
        if (!mods.has(mod)) { erros.push(`${id}: módulo inválido.`); return; }
        const sts = Array.isArray(q.subtarefas) ? q.subtarefas : [];
        if (!sts.length || sts.reduce((s, st) => s + (+st.pontos || 0), 0) !== 100) { erros.push(`${id}: subtarefas devem somar 100 pontos.`); return; }
        ex.add(id);
        loteValidado.push({ ...q, id, modulo: mod, estrelas: Math.max(1, Math.min(5, +q.estrelas || 2)), fonte: q.fonte || "Importada pelo professor", provaOficial: !!q.provaOficial, restricoes: q.restricoes || ["Conforme enunciado"], exemplos: q.exemplos?.length ? q.exemplos : [sts[0].testes[0]], importada: true });
      });
    } else {
      const ex = new Set((window.QUESTOES_OBRL || []).map((q) => q.id)), nivs = new Set((window.NIVEIS_OBRL || []).map((n) => n.id));
      itens.forEach((q, i) => {
        const id = String(q.id || "").trim();
        const fase = +q.fase === 2 ? 2 : 1;
        const esperadoOps = fase === 1 ? 5 : 6;
        if (!id || !q.titulo || !q.enunciado || !Array.isArray(q.opcoes)) { erros.push(`Item ${i + 1}: faltam campos obrigatórios da OBRL.`); return; }
        if (q.opcoes.length !== esperadoOps) { erros.push(`${id}: ${fase}ª fase exige exatamente ${esperadoOps} alternativas (${fase === 1 ? "A–E" : "A–F"}).`); return; }
        if (ex.has(id)) { dup.push(id); return; }
        if (!nivs.has(q.nivel)) { erros.push(`${id}: nível oficial OBRL inválido (use obrl_alfa, obrl_beta, obrl_gama, obrl_omega, obrl_delta ou obrl_psi).`); return; }
        const pts = fase === 1 ? 10 : ([10, 15, 20].includes(+q.pontos) ? +q.pontos : 15);
        ex.add(id);
        loteValidado.push({ ...q, id, fase, pontos: pts, ano: q.ano || null, correta: +q.correta || 0, fonte: q.fonte || "OBRL · Importada", provaOficial: !!q.provaOficial, solucaoDidatica: q.solucaoDidatica || "Solução em edição pelo professor.", importada: true });
      });
    }
    prev.innerHTML = `<div class="alert-info">Prontas: <b>${loteValidado.length}</b> · Duplicadas ignoradas: <b>${dup.length}</b> · Erros: <b>${erros.length}</b></div>${erros.map((e) => `<div class="alert-err" style="margin-top:8px">${esc(e)}</div>`).join("")}`;
    if (loteValidado.length) btnConf.classList.remove("escondido");
  };
  if ($("#banco-confirmar")) $("#banco-confirmar").onclick = () => {
    if (destValidado === "obi") { salvarBancoExtra([...lerBancoExtra(), ...loteValidado]); carregarBancoExtra(); }
    else { salvarBancoOBRLExtra([...lerBancoOBRLExtra(), ...loteValidado]); carregarBancoOBRLExtra(); }
    toast(`${loteValidado.length} questão(ões) importada(s).`, "ok");
    telaProfessor();
  };
  if ($("#banco-limpar")) $("#banco-limpar").onclick = () => {
    if (!confirm("Remover todas as questões importadas em lote?")) return;
    salvarBancoExtra([]); salvarBancoOBRLExtra([]);
    for (let i = window.QUESTOES.length - 1; i >= 0; i--) if (window.QUESTOES[i].importada) window.QUESTOES.splice(i, 1);
    for (let i = window.QUESTOES_OBRL.length - 1; i >= 0; i--) if (window.QUESTOES_OBRL[i].importada) window.QUESTOES_OBRL.splice(i, 1);
    toast("Importadas removidas."); telaProfessor();
  };
  if ($("#modo-prof")) $("#modo-prof").onchange = (e) => { estado.modoProfessor = e.target.checked; salvar(); toast("Preferência salva.", "ok"); };
  if ($("#btn-reset")) $("#btn-reset").onclick = () => {
    if (!confirm("Apagar os dados locais deste navegador?")) return;
    localStorage.removeItem(CHAVE_ESTADO); localStorage.removeItem(SESSAO_CHAVE); sessionStorage.removeItem(SESSAO_CHAVE);
    estado = estadoPadrao(); atualizarShell(); location.hash = "#/login";
  };
}

function abrirModalNovaTarefa(aoSalvar, tarefaEdit = null) {
  if (!ehProfessor()) return;
  let imgDataUrl = tarefaEdit?.imagem || null;
  const ehMult = tarefaEdit?.formato === "multipla";
  abrirModal(`
    <h2>${tarefaEdit ? "Editar tarefa" : "Nova tarefa (aberta ou múltipla escolha)"}</h2>
    <div class="field" style="margin-top:10px"><label>Título</label><input id="at-titulo" class="input" value="${esc(tarefaEdit?.titulo || "")}" placeholder="Ex.: Exercício — Tabela Verdade" /></div>
    <div class="form-row">
      <div class="field"><label>Turma</label><select id="at-turma" class="select"><option value="Todas" ${tarefaEdit?.turma === "Todas" ? "selected" : ""}>Todas</option>${todasTurmas().map((t) => `<option ${(tarefaEdit ? tarefaEdit.turma === t : t === profEstado.turma) ? "selected" : ""}>${esc(t)}</option>`).join("")}</select></div>
      <div class="field"><label>Modalidade</label><select id="at-modo" class="select"><option value="sala" ${tarefaEdit?.modo !== "casa" ? "selected" : ""}>Em sala</option><option value="casa" ${tarefaEdit?.modo === "casa" ? "selected" : ""}>Para casa</option></select></div>
    </div>
    <div class="form-row">
      <div class="field"><label>Formato</label><select id="at-formato" class="select"><option value="aberta" ${!ehMult ? "selected" : ""}>Resposta aberta</option><option value="multipla" ${ehMult ? "selected" : ""}>Múltipla escolha</option></select></div>
      <div class="field"><label>Prazo</label><input id="at-prazo" class="input" value="${esc(tarefaEdit?.prazo || "")}" placeholder="Ex.: Sexta, 18h" /></div>
    </div>
    <div class="field"><label>Enunciado</label><textarea id="at-enunc" class="textarea" placeholder="Descreva a atividade…">${esc(tarefaEdit?.enunciado || "")}</textarea></div>
    <div id="at-ops" class="${ehMult ? "" : "escondido"}">
      ${[0, 1, 2, 3].map((i) => `<div style="display:flex;gap:8px;align-items:center;margin-bottom:6px"><input type="radio" name="at-c" value="${i}" ${(tarefaEdit ? tarefaEdit.correta === i : i === 0) ? "checked" : ""} /><input class="input at-op-inp" value="${esc(tarefaEdit?.opcoes?.[i] || "")}" placeholder="Alternativa ${i + 1}" /></div>`).join("")}
    </div>
    <div class="field"><label>Imagem anexa (opcional)</label><input type="file" id="at-img" accept="image/*" /></div>
    <button type="button" class="btn btn-primary btn-block" id="at-pub">${tarefaEdit ? "Salvar alterações" : "Publicar tarefa"}</button>`);
  $("#at-formato").onchange = (e) => $("#at-ops").classList.toggle("escondido", e.target.value !== "multipla");
  $("#at-img").onchange = (e) => { const f = e.target.files?.[0]; if (!f) return; const rd = new FileReader(); rd.onload = () => { imgDataUrl = rd.result; }; rd.readAsDataURL(f); };
  $("#at-pub").onclick = () => {
    const titulo = $("#at-titulo").value.trim(), enunciado = $("#at-enunc").value.trim();
    if (!titulo || (!enunciado && !imgDataUrl)) { toast("Preencha o título e o enunciado."); return; }
    const formato = $("#at-formato").value;
    let opcoes = [], correta = 0;
    if (formato === "multipla") {
      opcoes = [...document.querySelectorAll(".at-op-inp")].map((x) => x.value.trim()).filter(Boolean);
      correta = Math.min(+(document.querySelector("input[name='at-c']:checked")?.value || 0), Math.max(0, opcoes.length - 1));
      if (opcoes.length < 2) { toast("Informe ao menos 2 alternativas."); return; }
    }
    const st = lerAtividadesStore();
    if (tarefaEdit) {
      const idx = st.lista.findIndex((x) => x.id === tarefaEdit.id);
      if (idx >= 0) st.lista[idx] = { ...st.lista[idx], titulo, turma: $("#at-turma").value, modo: $("#at-modo").value, prazo: $("#at-prazo").value.trim(), formato, enunciado, imagem: imgDataUrl, opcoes, correta };
    } else {
      st.lista.push({ id: "at-" + Date.now(), titulo, turma: $("#at-turma").value, modo: $("#at-modo").value, prazo: $("#at-prazo").value.trim(), formato, enunciado, imagem: imgDataUrl, opcoes, correta, prazosIndividuais: {}, novaTentativa: {}, criadaEm: Date.now() });
    }
    salvarAtividadesStore(st); fecharModal(); toast(tarefaEdit ? "Tarefa atualizada." : "Tarefa publicada.", "ok");
    if (aoSalvar) aoSalvar();
  };
}

// ================================================== Inicialização
if (PAPEL_URL === "professor") {
  estado.aluno = { nome: "Professor Ícaro", turma: "Docente · CSA", role: "professor", codigo: CODIGO_PROFESSOR };
  estado.modoProfessor = true;
} else if (PAPEL_URL === "aluno") {
  estado.aluno = { nome: "Lucas Ferreira", turma: "7º ano A", role: "aluno", codigo: "CSA-7A-4291" };
  estado.modoProfessor = false;
  Object.assign(estado, contaPadrao(), {
    progresso: {
      tomadas: { melhor: 100, envios: 2, enviosSemSucesso: 1, abertoEm: Date.now() - 360000, resolvidoEm: Date.now() - 180000 },
      bondinho: { melhor: 100, envios: 1, enviosSemSucesso: 0, abertoEm: Date.now() - 240000, resolvidoEm: Date.now() - 120000 },
    },
    aulasConcluidas: { "py-1": Date.now() - 864e5 },
    diasEstudo: [hojeISO()],
    tentativas: [
      { questao: "tomadas", ts: Date.now() - 180000, codigo: "t1,t2,t3,t4=map(int,input().split())\nprint(t1+t2+t3+t4-3)", pontos: 100, resumo: [], tempoSeg: 180, veredito: "AC" },
      { questao: "bondinho", ts: Date.now() - 120000, codigo: "a=int(input())\nm=int(input())\nprint('S' if a+m<=50 else 'N')", pontos: 100, resumo: [], tempoSeg: 120, veredito: "AC" },
    ],
  });
} else {
  const sessaoAtiva = !!(sessionStorage.getItem(SESSAO_CHAVE) || localStorage.getItem(SESSAO_CHAVE));
  if (!sessaoAtiva) estado.aluno = null;
}
atualizarShell();
navegar();
