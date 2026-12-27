/* ==========================================================================
   CSA Logic Lab — Banco de Preparação OBRL (Edital XII OBRL · 2026)
   6 níveis oficiais (6º ano ao Ensino Médio), formato oficial de prova
   (10 questões em 50 min = 5 min/questão; 1ª fase A–E; 2ª fase A–F com
   pontuação de 10, 15 e 20 pontos), figuras vetoriais SVG nítidas e
   soluções didáticas passo a passo (visíveis somente para o professor).
   ========================================================================== */

window.OBRL_FORMATO = {
  questoesPorProva: 10,
  minutosPorProva: 50,
  minutosPorQuestao: 5,
  fase1: { alternativas: 5, letras: "A–E", descricao: "1ª Fase · Alternativas A–E (peso igual)" },
  fase2: { alternativas: 6, letras: "A–F", pontos: [10, 15, 20], descricao: "2ª Fase · Alternativas A–F (10, 15 e 20 pts)" },
};

window.NIVEIS_OBRL = [
  {
    id: "obrl_alfa",
    nome: "Alfa–Iota",
    serie: "6º ano · Ensino Fundamental",
    tempoPorQuestao: 5,
    temas: ["Lógica espacial e visual", "Simetria", "Planificação de embalagens", "Palitos de fósforo", "Correlacionamento", "Contagem e caminhos"],
    resumo: "Lógica espacial e visual, simetria, planificação de embalagens, palitos de fósforo e correlacionamento.",
  },
  {
    id: "obrl_beta",
    nome: "Beta–Kappa",
    serie: "7º ano · Ensino Fundamental",
    tempoPorQuestao: 5,
    temas: ["Balança de dois pratos", "Tangram e dobradura", "Sudoku", "Correlacionamento", "Planificação e vistas", "Ciclos e engrenagens"],
    resumo: "Tangram com dobradura, balança de dois pratos, sudoku, correlacionamento e ciclos.",
  },
  {
    id: "obrl_gama",
    nome: "Gama–Sigma",
    serie: "8º ano · Ensino Fundamental",
    tempoPorQuestao: 5,
    temas: ["Simetria de reflexão e rotação", "Padrões em sequências", "Números e letras", "Conjuntos", "Princípio das gavetas", "Proporcionalidade lógica"],
    resumo: "Simetria de reflexão e rotação, padrões em sequências, números e letras e conjuntos.",
  },
  {
    id: "obrl_omega",
    nome: "Ômega–Tau",
    serie: "9º ano · Ensino Fundamental",
    tempoPorQuestao: 5,
    temas: ["Sequências", "Balança de dois pratos", "Planificação de cubos", "Palitos de fósforo", "Invariante de paridade", "Combinatória lógica"],
    resumo: "Sequências, balança de dois pratos, planificação de cubos, palitos de fósforo e invariantes.",
  },
  {
    id: "obrl_delta",
    nome: "Delta",
    serie: "1ª série · Ensino Médio",
    tempoPorQuestao: 5,
    temas: ["Sistemas de numeração", "Lógica proposicional", "Tabelas verdade", "Sequências lógicas", "Quantificadores"],
    resumo: "Sistemas de numeração (binário, octal, hexadecimal), lógica proposicional, tabelas verdade e sequências.",
  },
  {
    id: "obrl_psi",
    nome: "Psi",
    serie: "2ª e 3ª séries · Ensino Médio",
    tempoPorQuestao: 5,
    temas: ["Grafos", "Lógica modular", "Lógica booleana e portas lógicas", "Probabilidade e estatística", "Argumentação"],
    resumo: "Grafos, lógica modular, lógica booleana e portas lógicas, probabilidade, estatística e argumentação.",
  },
];

window.QUESTOES_OBRL = [
  // ========================================================================= ALFA–IOTA (6º ano)
  {
    id: "obrl_a2", nivel: "obrl_alfa", fase: 1, pontos: 10, ano: null,
    titulo: "Matriz de Padrões 3×3", tema: "Lógica espacial e visual",
    fonte: "Preparatório OBRL · Alfa–Iota · 1ª Fase", provaOficial: false,
    enunciado: "Observe a tabela 3×3 de figuras. Em cada linha e em cada coluna aparecem exatamente um círculo, um quadrado e um triângulo, e exatamente uma figura vazia, uma listrada e uma preenchida. Qual figura deve ocupar o espaço com <b>?</b>?",
    figuraSvg: `<svg viewBox="0 0 270 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Matriz lógica 3 por 3">
      <defs>
        <pattern id="listras-a2" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#103b6b" stroke-width="2.5"/>
        </pattern>
      </defs>
      <rect x="15" y="15" width="240" height="240" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="95" y1="15" x2="95" y2="255" stroke="currentColor" stroke-width="1.5"/>
      <line x1="175" y1="15" x2="175" y2="255" stroke="currentColor" stroke-width="1.5"/>
      <line x1="15" y1="95" x2="255" y2="95" stroke="currentColor" stroke-width="1.5"/>
      <line x1="15" y1="175" x2="255" y2="175" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="55" cy="55" r="22" fill="#103b6b" stroke="#103b6b" stroke-width="2.5"/>
      <rect x="113" y="33" width="44" height="44" fill="url(#listras-a2)" stroke="#103b6b" stroke-width="2.5"/>
      <polygon points="215,32 238,76 192,76" fill="none" stroke="#103b6b" stroke-width="2.5"/>
      <rect x="33" y="113" width="44" height="44" fill="none" stroke="#103b6b" stroke-width="2.5"/>
      <polygon points="135,112 158,156 112,156" fill="#103b6b" stroke="#103b6b" stroke-width="2.5"/>
      <circle cx="215" cy="135" r="22" fill="url(#listras-a2)" stroke="#103b6b" stroke-width="2.5"/>
      <polygon points="55,192 78,236 32,236" fill="url(#listras-a2)" stroke="#103b6b" stroke-width="2.5"/>
      <circle cx="135" cy="215" r="22" fill="none" stroke="#103b6b" stroke-width="2.5"/>
      <text x="215" y="226" text-anchor="middle" font-size="34" font-weight="700" fill="#103b6b">?</text>
    </svg>`,
    opcoes: ["Quadrado preenchido", "Quadrado vazio", "Triângulo preenchido", "Círculo listrado", "Quadrado listrado"],
    correta: 0,
    solucaoDidatica: "Passo 1 (Forma): Na 3ª linha há triângulo e círculo → falta o QUADRADO.\nPasso 2 (Preenchimento): Na 3ª linha há listrado e vazio → falta o PREENCHIDO.\nConferindo na 3ª coluna: há triângulo vazio e círculo listrado → confirma Quadrado preenchido."
  },
  {
    id: "obrl_a4", nivel: "obrl_alfa", fase: 1, pontos: 10, ano: null,
    titulo: "Ordem na Fila do Laboratório", tema: "Correlacionamento",
    fonte: "Preparatório OBRL · Alfa–Iota · 1ª Fase", provaOficial: false,
    enunciado: "Cinco estudantes — Ana, Bruno, Carla, Diego e Eva — formam uma fila única (1º ao 5º lugar). Sabe-se que:<br>• Carla está exatamente no meio da fila;<br>• Diego está imediatamente atrás de Ana;<br>• Eva não está nas pontas e está à frente de Carla.<br>Quem ocupa o <b>último lugar (5º)</b> da fila?",
    figuraSvg: "",
    opcoes: ["Ana", "Bruno", "Carla", "Diego", "Eva"],
    correta: 3,
    solucaoDidatica: "Passo 1: Desenhe 5 vagas [1º][2º][3º][4º][5º]. Carla no meio → 3º lugar.\nPasso 2: Eva não está nas pontas e está antes do 3º → só pode ser o 2º lugar.\nPasso 3: Diego está logo atrás de Ana (precisam de duas vagas seguidas livres) → 4º e 5º lugares (Ana em 4º, Diego em 5º; Bruno fica em 1º)."
  },
  {
    id: "obrl_a3", nivel: "obrl_alfa", fase: 1, pontos: 10, ano: null,
    titulo: "Pirâmide de Somas", tema: "Lógica espacial e visual",
    fonte: "Preparatório OBRL · Alfa–Iota · 1ª Fase", provaOficial: false,
    enunciado: "Na pirâmide numérica abaixo, cada bloco acima da base é igual à <b>soma dos dois blocos imediatamente abaixo dele</b>. Qual número deve estar no lugar de <b>X</b>?",
    figuraSvg: `<svg viewBox="0 0 360 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pirâmide numérica">
      <g stroke="currentColor" stroke-width="1.8" font-size="16" font-weight="700" text-anchor="middle">
        <rect x="145" y="15" width="70" height="36" rx="4" fill="#eaf1f8"/><text x="180" y="39" stroke="none" fill="#103b6b">54</text>
        <rect x="110" y="55" width="70" height="36" rx="4" fill="none"/><text x="145" y="79" stroke="none" fill="currentColor">?</text>
        <rect x="180" y="55" width="70" height="36" rx="4" fill="#eaf1f8"/><text x="215" y="79" stroke="none" fill="#103b6b">29</text>
        <rect x="75" y="95" width="70" height="36" rx="4" fill="#eaf1f8"/><text x="110" y="119" stroke="none" fill="#103b6b">11</text>
        <rect x="145" y="95" width="70" height="36" rx="4" fill="none"/><text x="180" y="119" stroke="none" fill="currentColor">?</text>
        <rect x="215" y="95" width="70" height="36" rx="4" fill="#eaf1f8"/><text x="250" y="119" stroke="none" fill="#103b6b">15</text>
        <rect x="40" y="135" width="70" height="36" rx="4" fill="#eaf1f8"/><text x="75" y="159" stroke="none" fill="#103b6b">5</text>
        <rect x="110" y="135" width="70" height="36" rx="4" fill="none"/><text x="145" y="159" stroke="none" fill="currentColor">?</text>
        <rect x="180" y="135" width="70" height="36" rx="4" fill="#fde68a"/><text x="215" y="159" stroke="none" fill="#92400e">X</text>
        <rect x="250" y="135" width="70" height="36" rx="4" fill="none"/><text x="285" y="159" stroke="none" fill="currentColor">?</text>
      </g>
    </svg>`,
    opcoes: ["6", "7", "8", "9", "10"],
    correta: 2,
    solucaoDidatica: "Passo 1: 54 − 29 = 25 (bloco esquerdo do 2º andar).\nPasso 2: 25 − 11 = 14 (bloco central do 3º andar; conferindo: 14 + 15 = 29).\nPasso 3: Na base, 11 − 5 = 6 (segundo bloco).\nPasso 4: 6 + X = 14 → X = 8."
  },
  {
    id: "obrl_a5", nivel: "obrl_alfa", fase: 2, pontos: 10, ano: null,
    titulo: "Caminhos na Grade com Obstáculo", tema: "Contagem e caminhos",
    fonte: "Preparatório OBRL · Alfa–Iota · 2ª Fase", provaOficial: false,
    enunciado: "Um robô sai do ponto <b>A</b> e precisa chegar ao ponto <b>B</b> andando somente para a <b>direita (→)</b> ou para <b>baixo (↓)</b>, sem passar pelo cruzamento bloqueado (<b>✕</b>). Quantos caminhos diferentes ele pode fazer?",
    figuraSvg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grade 3 por 2 com obstáculo">
      <g stroke="currentColor" stroke-width="2">
        <line x1="50" y1="40" x2="260" y2="40"/><line x1="50" y1="100" x2="260" y2="100"/><line x1="50" y1="160" x2="260" y2="160"/>
        <line x1="50" y1="40" x2="50" y2="160"/><line x1="120" y1="40" x2="120" y2="160"/><line x1="190" y1="40" x2="190" y2="160"/><line x1="260" y1="40" x2="260" y2="160"/>
      </g>
      <circle cx="50" cy="40" r="11" fill="#103b6b"/><text x="50" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">A</text>
      <circle cx="260" cy="160" r="11" fill="#15803d"/><text x="260" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">B</text>
      <circle cx="190" cy="100" r="12" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/><text x="190" y="105" text-anchor="middle" font-size="14" font-weight="700" fill="#b91c1c">✕</text>
    </svg>`,
    opcoes: ["3", "4", "5", "6", "7", "8"],
    correta: 1,
    solucaoDidatica: "Escrevendo em cada cruzamento a soma dos caminhos de cima + esquerda:\n• Linha 1: 1, 1, 1, 1.\n• Linha 2: 1, 2, 0 (bloqueado), 1.\n• Linha 3: 1, 3, 3, 4.\nTotal = 4 caminhos diferentes."
  },
  {
    id: "obrl_a6", nivel: "obrl_alfa", fase: 2, pontos: 15, ano: null,
    titulo: "Planificação de Embalagem Prismática", tema: "Planificação de embalagens",
    fonte: "Preparatório OBRL · Alfa–Iota · 2ª Fase", provaOficial: false,
    enunciado: "A figura mostra a planificação de uma caixa em forma de <b>prisma triangular fechado</b> (com 2 tampas triangulares e 3 faces retangulares laterais). Sabendo que a embalagem precisa fechar perfeitamente sem sobrar nem faltar face, qual face retangular ficará <b>encostada na borda tracejada</b> ao montar a caixa?",
    figuraSvg: `<svg viewBox="0 0 380 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Planificação de prisma triangular com faces R1, R2, R3">
      <g stroke="#103b6b" stroke-width="2" font-size="14" font-weight="700" text-anchor="middle">
        <rect x="65" y="65" width="80" height="58" fill="#eaf1f8"/><text x="105" y="99" stroke="none" fill="#103b6b">R1</text>
        <rect x="145" y="65" width="80" height="58" fill="#dbeafe"/><text x="185" y="99" stroke="none" fill="#103b6b">R2</text>
        <rect x="225" y="65" width="80" height="58" fill="#eaf1f8"/><text x="265" y="99" stroke="none" fill="#103b6b">R3</text>
        <polygon points="145,65 225,65 185,15" fill="#ecfdf5"/><text x="185" y="52" stroke="none" fill="#0f766e">T1</text>
        <polygon points="145,123 225,123 185,173" fill="#ecfdf5"/><text x="185" y="148" stroke="none" fill="#0f766e">T2</text>
      </g>
      <line x1="65" y1="65" x2="65" y2="123" stroke="#b91c1c" stroke-width="4" stroke-dasharray="6 4"/>
      <text x="48" y="98" text-anchor="end" font-size="11" font-weight="700" fill="#b91c1c">borda</text>
    </svg>`,
    opcoes: [
      "A borda direita de R3",
      "A borda superior de T1",
      "A borda inferior de T2",
      "A aresta entre R1 e R2",
      "A aresta entre R2 e R3",
      "Nenhuma borda, pois o prisma fica aberto"
    ],
    correta: 0,
    solucaoDidatica: "Passo 1: Mantenha R2 apoiado na mesa.\nPasso 2: Dobre R1 para cima pela esquerda e R3 para cima pela direita em formato de triângulo.\nPasso 3: As duas pontas soltas da faixa de retângulos — a borda esquerda de R1 (tracejada) e a borda direita de R3 — se encontram no topo fechando as 3 laterais do prisma!\nResposta: A borda direita de R3."
  },
  {
    id: "obrl_a7", nivel: "obrl_alfa", fase: 2, pontos: 20, ano: null,
    titulo: "Desafio dos Palitos de Fósforo", tema: "Palitos de fósforo",
    fonte: "Preparatório OBRL · Alfa–Iota · 2ª Fase", provaOficial: false,
    enunciado: "A figura abaixo foi montada com <b>12 palitos de fósforo iguais</b> formando uma grade 2×2 (4 quadrados pequenos). Deseja-se retirar o <b>menor número possível de palitos</b> de modo que restem <b>exatamente 2 quadrados</b> (sem deixar nenhum palito solto). Quantos palitos devem ser retirados?",
    figuraSvg: `<svg viewBox="0 0 210 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grade 2 por 2 com 12 palitos de fósforo">
      <g stroke="#b45309" stroke-width="4" stroke-linecap="round">
        <line x1="45" y1="28" x2="100" y2="28"/><line x1="110" y1="28" x2="165" y2="28"/>
        <line x1="45" y1="88" x2="100" y2="88"/><line x1="110" y1="88" x2="165" y2="88"/>
        <line x1="45" y1="148" x2="100" y2="148"/><line x1="110" y1="148" x2="165" y2="148"/>
        <line x1="40" y1="33" x2="40" y2="83"/><line x1="40" y1="93" x2="40" y2="143"/>
        <line x1="105" y1="33" x2="105" y2="83"/><line x1="105" y1="93" x2="105" y2="143"/>
        <line x1="170" y1="33" x2="170" y2="83"/><line x1="170" y1="93" x2="170" y2="143"/>
      </g>
    </svg>`,
    opcoes: ["1 palito", "2 palitos", "3 palitos", "4 palitos", "5 palitos", "6 palitos"],
    correta: 1,
    solucaoDidatica: "Passo 1: Repare que na grade 2×2 há 4 quadrados pequenos e também 1 quadrado grande externo (total de 5 quadrados).\nPasso 2: Se retirarmos APENAS 2 palitos internos adjacentes (por exemplo, o vertical de cima do meio e o horizontal esquerdo do meio, ou quaisquer 2 internos que formem um L), os 3 quadrados pequenos encostados neles se desfazem, restando EXATAMENTE 2 quadrados inteiros: o quadrado grande 2×2 externo + 1 quadrado pequeno intacto no canto! E não sobra nenhum palito solto!\nResposta: apenas 2 palitos."
  },

  // ========================================================================= BETA–KAPPA (7º ano)
  {
    id: "obrl_a1", nivel: "obrl_beta", fase: 1, pontos: 10, ano: null,
    titulo: "Balanças em Equilíbrio", tema: "Balança de dois pratos",
    fonte: "Preparatório OBRL · Beta–Kappa · 1ª Fase", provaOficial: false,
    enunciado: "As duas balanças abaixo estão em perfeito equilíbrio. Todos os cubos têm o mesmo peso, todas as esferas têm o mesmo peso e cada bloco retangular pesa exatamente 6 kg. Qual é o peso de <b>1 esfera</b>?",
    figuraSvg: `<svg viewBox="0 0 520 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Duas balanças de dois pratos em equilíbrio">
      <g transform="translate(20,10)">
        <text x="105" y="14" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Balança 1</text>
        <line x1="25" y1="92" x2="185" y2="92" stroke="currentColor" stroke-width="3"/>
        <polygon points="105,94 92,135 118,135" fill="#103b6b"/>
        <rect x="42" y="64" width="24" height="24" rx="3" fill="#2563eb"/>
        <rect x="70" y="64" width="24" height="24" rx="3" fill="#2563eb"/>
        <rect x="130" y="66" width="46" height="22" rx="3" fill="#0f766e"/>
        <text x="153" y="81" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">6 kg</text>
        <rect x="130" y="42" width="46" height="22" rx="3" fill="#0f766e"/>
        <text x="153" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">6 kg</text>
      </g>
      <g transform="translate(280,10)">
        <text x="105" y="14" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Balança 2</text>
        <line x1="25" y1="92" x2="185" y2="92" stroke="currentColor" stroke-width="3"/>
        <polygon points="105,94 92,135 118,135" fill="#103b6b"/>
        <rect x="34" y="64" width="24" height="24" rx="3" fill="#2563eb"/>
        <rect x="62" y="64" width="24" height="24" rx="3" fill="#2563eb"/>
        <rect x="128" y="66" width="46" height="22" rx="3" fill="#0f766e"/>
        <text x="151" y="81" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">6 kg</text>
        <circle cx="131" cy="52" r="10" fill="#d97706"/>
        <circle cx="151" cy="52" r="10" fill="#d97706"/>
        <circle cx="171" cy="52" r="10" fill="#d97706"/>
        <text x="105" y="152" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.75">Cubo = azul · Esfera = âmbar</text>
      </g>
    </svg>`,
    opcoes: ["2 kg", "3 kg", "4 kg", "6 kg", "9 kg"],
    correta: 0,
    solucaoDidatica: "Passo 1: Na Balança 1, 2 cubos equilibram 2 blocos de 6 kg (= 12 kg).\nPasso 2: Na Balança 2, os mesmos 2 cubos (12 kg) equilibram 1 bloco de 6 kg + 3 esferas.\nPasso 3: 12 − 6 = 6 kg para as 3 esferas → cada esfera pesa 6 ÷ 3 = 2 kg."
  },
  {
    id: "obrl_b1", nivel: "obrl_beta", fase: 1, pontos: 10, ano: null,
    titulo: "Engrenagens Conectadas", tema: "Ciclos e engrenagens",
    fonte: "Preparatório OBRL · Beta–Kappa · 1ª Fase", provaOficial: false,
    enunciado: "Três engrenagens estão encaixadas em sequência: <b>A</b> tem 12 dentes, <b>B</b> tem 6 dentes e <b>C</b> tem 8 dentes. Se a engrenagem <b>A</b> girar <b>2 voltas completas no sentido horário</b>, o que acontece com a engrenagem <b>C</b>?",
    figuraSvg: `<svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Três engrenagens A, B e C">
      <circle cx="95" cy="75" r="46" fill="#eaf1f8" stroke="#103b6b" stroke-width="4" stroke-dasharray="10 6"/>
      <text x="95" y="72" text-anchor="middle" font-size="15" font-weight="700" fill="#103b6b">A</text>
      <text x="95" y="88" text-anchor="middle" font-size="11" fill="#103b6b">12 dentes</text>
      <circle cx="176" cy="75" r="26" fill="#ecfdf5" stroke="#0f766e" stroke-width="4" stroke-dasharray="8 5"/>
      <text x="176" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">B</text>
      <text x="176" y="86" text-anchor="middle" font-size="10" fill="#0f766e">6 dentes</text>
      <circle cx="246" cy="75" r="35" fill="#fffbeb" stroke="#b45309" stroke-width="4" stroke-dasharray="9 6"/>
      <text x="246" y="72" text-anchor="middle" font-size="14" font-weight="700" fill="#b45309">C</text>
      <text x="246" y="88" text-anchor="middle" font-size="10" fill="#b45309">8 dentes</text>
      <text x="345" y="72" text-anchor="middle" font-size="12" fill="currentColor">A gira 2 voltas</text>
      <text x="345" y="88" text-anchor="middle" font-size="12" fill="currentColor">(sentido horário)</text>
    </svg>`,
    opcoes: [
      "Gira 3 voltas no sentido horário",
      "Gira 3 voltas no sentido anti-horário",
      "Gira 4 voltas no sentido horário",
      "Gira 2 voltas no sentido anti-horário",
      "Gira 6 voltas no sentido horário"
    ],
    correta: 0,
    solucaoDidatica: "Passo 1 (Sentido): A (horário) → B (anti-horário) → C (horário).\nPasso 2 (Dentes): 2 voltas de A = 2 × 12 = 24 dentes.\nPasso 3 (Voltas de C): 24 ÷ 8 = 3 voltas no sentido horário."
  },
  {
    id: "obrl_b3", nivel: "obrl_beta", fase: 1, pontos: 10, ano: null,
    titulo: "Tabela de Modalidades", tema: "Correlacionamento",
    fonte: "Preparatório OBRL · Beta–Kappa · 1ª Fase", provaOficial: false,
    enunciado: "Lucas, Marina e Pedro estudam cada um uma linguagem diferente (Python, C++ ou Java) e moram em andares diferentes (1º, 2º ou 3º). Sabe-se que:<br>1. Quem estuda Python mora no 3º andar.<br>2. Pedro não mora no 3º andar e não estuda Java.<br>3. Marina mora no 1º andar.<br>Qual linguagem <b>Marina</b> estuda?",
    figuraSvg: "",
    opcoes: ["Python", "C++", "Java", "Python ou Java", "C++ ou Python"],
    correta: 2,
    solucaoDidatica: "Passo 1: Quem está no 3º andar não é Marina (1º) nem Pedro (dica 2), logo é Lucas → Lucas estuda Python.\nPasso 2: Sobram C++ e Java para Pedro e Marina. Como Pedro não estuda Java → Pedro estuda C++ e Marina estuda Java."
  },
  {
    id: "obrl_b2", nivel: "obrl_beta", fase: 2, pontos: 10, ano: null,
    titulo: "Três Caixas e Apenas Uma Verdade", tema: "Correlacionamento",
    fonte: "Preparatório OBRL · Beta–Kappa · 2ª Fase", provaOficial: false,
    enunciado: "Um medalhão foi escondido em exatamente uma de três caixas fechadas. Cada caixa tem uma etiqueta, mas sabe-se que <b>exatamente UMA etiqueta diz a verdade</b>:<br>• Caixa 1: \"O medalhão está aqui.\"<br>• Caixa 2: \"O medalhão não está aqui.\"<br>• Caixa 3: \"O medalhão não está na Caixa 1.\"<br>Em qual caixa está o medalhão?",
    figuraSvg: `<svg viewBox="0 0 460 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Três caixas com etiquetas lógicas">
      <g stroke="#103b6b" stroke-width="1.8">
        <rect x="15" y="15" width="132" height="78" rx="6" fill="#eaf1f8"/>
        <rect x="164" y="15" width="132" height="78" rx="6" fill="#eaf1f8"/>
        <rect x="313" y="15" width="132" height="78" rx="6" fill="#eaf1f8"/>
      </g>
      <g text-anchor="middle" fill="#0f172a">
        <text x="81" y="36" font-size="12" font-weight="700">CAIXA 1</text><text x="81" y="60" font-size="11">"Está aqui."</text>
        <text x="230" y="36" font-size="12" font-weight="700">CAIXA 2</text><text x="230" y="60" font-size="11">"Não está aqui."</text>
        <text x="379" y="36" font-size="12" font-weight="700">CAIXA 3</text><text x="379" y="60" font-size="11">"Não está na 1."</text>
      </g>
    </svg>`,
    opcoes: ["Caixa 1", "Caixa 2", "Caixa 3", "Caixa 1 ou Caixa 2", "Caixa 2 ou Caixa 3", "É impossível determinar"],
    correta: 1,
    solucaoDidatica: "Testando cada hipótese:\n• Na Caixa 1: V, V, F (2 verdades).\n• Na Caixa 2: F, F, V (EXATAMENTE 1 verdade — única válida!).\n• Na Caixa 3: F, V, V (2 verdades).\nLogo, está na Caixa 2."
  },
  {
    id: "obrl_b6", nivel: "obrl_beta", fase: 2, pontos: 15, ano: null,
    titulo: "Sudoku Lógico 4×4", tema: "Sudoku",
    fonte: "Preparatório OBRL · Beta–Kappa · 2ª Fase", provaOficial: false,
    enunciado: "Complete mentalmente o Sudoku 4×4 abaixo usando os números <b>1, 2, 3 e 4</b>, sem repetir nenhum número em cada linha, em cada coluna e em cada bloco 2×2. Qual é o valor da soma <b>X + Y</b>?",
    figuraSvg: `<svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sudoku 4 por 4 com X e Y">
      <g transform="translate(18,18)">
        <rect x="0" y="0" width="184" height="184" fill="none" stroke="currentColor" stroke-width="2.5"/>
        <line x1="92" y1="0" x2="92" y2="184" stroke="currentColor" stroke-width="2.5"/>
        <line x1="0" y1="92" x2="184" y2="92" stroke="currentColor" stroke-width="2.5"/>
        <line x1="46" y1="0" x2="46" y2="184" stroke="currentColor" stroke-width="1"/>
        <line x1="138" y1="0" x2="138" y2="184" stroke="currentColor" stroke-width="1"/>
        <line x1="0" y1="46" x2="184" y2="46" stroke="currentColor" stroke-width="1"/>
        <line x1="0" y1="138" x2="184" y2="138" stroke="currentColor" stroke-width="1"/>
        <rect x="92" y="46" width="46" height="46" fill="#fde68a"/>
        <rect x="138" y="138" width="46" height="46" fill="#fde68a"/>
        <g text-anchor="middle" font-size="20" font-weight="700" fill="currentColor">
          <text x="23" y="30">1</text><text x="115" y="30">3</text>
          <text x="69" y="76">4</text><text x="115" y="76" fill="#92400e">X</text><text x="161" y="76">2</text>
          <text x="23" y="122">4</text><text x="115" y="122">2</text><text x="161" y="122">1</text>
          <text x="69" y="168">1</text><text x="115" y="168">4</text><text x="161" y="168" fill="#92400e">Y</text>
        </g>
      </g>
    </svg>`,
    opcoes: ["3", "4", "5", "6", "7", "8"],
    correta: 1,
    solucaoDidatica: "Passo 1 (Descobrir X): Olhe a 3ª coluna (vertical): já possui os números 3, 2 e 4. Logo, o único número que falta nessa coluna é X = 1.\nPasso 2 (Descobrir Y): Olhe o bloco 2×2 inferior direito: já possui os números 2, 1 e 4. Logo, o único número que falta nesse bloco é Y = 3.\nPasso 3: Somando os dois valores: X + Y = 1 + 3 = 4."
  },
  {
    id: "obrl_b5", nivel: "obrl_beta", fase: 2, pontos: 20, ano: null,
    titulo: "Sequência de Dias da Semana", tema: "Ciclos e engrenagens",
    fonte: "Preparatório OBRL · Beta–Kappa · 2ª Fase", provaOficial: false,
    enunciado: "Se o dia <b>10 de março</b> de um determinado ano caiu em uma <b>terça-feira</b>, em que dia da semana cairá o dia <b>10 de maio</b> desse mesmo ano? (Março tem 31 dias e abril tem 30 dias.)",
    figuraSvg: "",
    opcoes: ["Quinta-feira", "Sexta-feira", "Sábado", "Domingo", "Segunda-feira", "Terça-feira"],
    correta: 3,
    solucaoDidatica: "Passo 1: Dias decorridos = (31 − 10) de março + 30 de abril + 10 de maio = 61 dias.\nPasso 2: 61 ÷ 7 dá 8 semanas inteiras e resto 5.\nPasso 3: 5 dias após terça-feira = domingo."
  },

  // ========================================================================= GAMA–SIGMA (8º ano)
  {
    id: "obrl_g1", nivel: "obrl_gama", fase: 1, pontos: 10, ano: null,
    titulo: "Diagrama das Olimpíadas", tema: "Conjuntos",
    fonte: "Preparatório OBRL · Gama–Sigma · 1ª Fase", provaOficial: false,
    enunciado: "Em uma turma de <b>36 alunos</b>, 22 participam da OBI, 19 participam da OBRL e 5 não participam de nenhuma das duas. Quantos alunos participam <b>somente da OBI</b>?",
    figuraSvg: `<svg viewBox="0 0 380 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama de Venn OBI e OBRL">
      <rect x="12" y="10" width="356" height="150" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <text x="355" y="28" text-anchor="end" font-size="11" fill="currentColor">Total = 36</text>
      <circle cx="145" cy="88" r="54" fill="#2563eb" fill-opacity="0.14" stroke="#103b6b" stroke-width="2"/>
      <circle cx="225" cy="88" r="54" fill="#0f766e" fill-opacity="0.14" stroke="#0f766e" stroke-width="2"/>
      <text x="115" y="84" text-anchor="middle" font-size="13" font-weight="700" fill="#103b6b">OBI</text>
      <text x="115" y="102" text-anchor="middle" font-size="12" fill="#103b6b">?</text>
      <text x="185" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">ambas</text>
      <text x="255" y="84" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">OBRL</text>
      <text x="30" y="148" font-size="12" fill="currentColor">Nenhuma: 5</text>
    </svg>`,
    opcoes: ["10", "12", "14", "15", "17"],
    correta: 1,
    solucaoDidatica: "Passo 1: 36 − 5 = 31 alunos estão em pelo menos uma olimpíada.\nPasso 2: 22 + 19 − 31 = 10 alunos fazem ambas.\nPasso 3: Somente OBI = 22 − 10 = 12."
  },
  {
    id: "obrl_g2", nivel: "obrl_gama", fase: 1, pontos: 10, ano: null,
    titulo: "Sequência de Palitos", tema: "Padrões em sequências",
    fonte: "Preparatório OBRL · Gama–Sigma · 1ª Fase", provaOficial: false,
    enunciado: "Observe a sequência de figuras montadas com palitos iguais. A Figura 1 usa 4 palitos, a Figura 2 usa 7 palitos e a Figura 3 usa 10 palitos. Mantendo a mesma regra, quantos palitos serão necessários para montar a <b>Figura 25</b>?",
    figuraSvg: `<svg viewBox="0 0 460 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sequência de quadrados feitos com palitos">
      <g stroke="#103b6b" stroke-width="3" fill="none">
        <rect x="25" y="25" width="40" height="40"/>
        <rect x="115" y="25" width="40" height="40"/><rect x="155" y="25" width="40" height="40"/>
        <rect x="250" y="25" width="40" height="40"/><rect x="290" y="25" width="40" height="40"/><rect x="330" y="25" width="40" height="40"/>
      </g>
      <g text-anchor="middle" font-size="12" fill="currentColor">
        <text x="45" y="88">Fig. 1 (4)</text><text x="155" y="88">Fig. 2 (7)</text><text x="310" y="88">Fig. 3 (10)</text><text x="415" y="52" font-size="18" font-weight="700">…</text>
      </g>
    </svg>`,
    opcoes: ["73", "75", "76", "78", "100"],
    correta: 2,
    solucaoDidatica: "Cada novo quadrado acrescenta +3 palitos ao palito inicial: Total(n) = 1 + 3 × n. Para n = 25: 1 + 75 = 76 palitos."
  },
  {
    id: "obrl_g3", nivel: "obrl_gama", fase: 1, pontos: 10, ano: null,
    titulo: "Princípio das Gavetas", tema: "Princípio das gavetas",
    fonte: "Preparatório OBRL · Gama–Sigma · 1ª Fase", provaOficial: false,
    enunciado: "Em uma caixa fechada há 10 cartões azuis, 8 cartões verdes e 6 cartões amarelos. Sem olhar, qual é o <b>menor número de cartões</b> que devemos retirar para ter <b>certeza absoluta</b> de obter pelo menos <b>3 cartões da mesma cor</b>?",
    figuraSvg: "",
    opcoes: ["4", "5", "6", "7", "9"],
    correta: 3,
    solucaoDidatica: "No pior azar possível, tiramos 2 azuis + 2 verdes + 2 amarelos = 6 cartões sem completar 3 de nenhuma cor. O 7º cartão garante 3 da mesma cor."
  },
  {
    id: "obrl_g4", nivel: "obrl_gama", fase: 2, pontos: 10, ano: null,
    titulo: "Código de 3 Dígitos", tema: "Números e letras",
    fonte: "Preparatório OBRL · Gama–Sigma · 2ª Fase", provaOficial: false,
    enunciado: "Descubra a senha de <b>3 algarismos distintos</b> usando as quatro dicas:<br>• <b>6 8 2</b> — Um algarismo está certo e na posição certa.<br>• <b>6 1 4</b> — Um algarismo está certo, mas na posição errada.<br>• <b>2 0 6</b> — Dois algarismos estão certos, ambos em posições erradas.<br>• <b>7 3 8</b> — Nenhum algarismo está certo.<br>Qual é a senha correta?",
    figuraSvg: "",
    opcoes: ["0 4 2", "0 1 2", "2 4 0", "0 6 2", "4 0 2", "4 2 0"],
    correta: 0,
    solucaoDidatica: "1) 7, 3, 8 eliminados. 2) Pelas dicas 1 e 2, o 6 não pode estar certo e errado na mesma posição → 6 eliminado. 3) Na dica 1 sobra o 2 na 3ª posição. 4) Na dica 3, 0 entra na 1ª posição. 5) Na dica 2, 1 não pode ficar no meio (posição certa), logo 4 vai no meio. Senha: 0 4 2."
  },
  {
    id: "obrl_g6", nivel: "obrl_gama", fase: 2, pontos: 15, ano: null,
    titulo: "Reflexão e Rotação de Ladrilho", tema: "Simetria de reflexão e rotação",
    fonte: "Preparatório OBRL · Gama–Sigma · 2ª Fase", provaOficial: false,
    enunciado: "Um ladrilho quadrado com uma seta apontando para o <b>Nordeste (↗)</b> e um ponto no canto <b>inferior esquerdo</b> sofre duas transformações em sequência:<br>1º) <b>Reflexão horizontal</b> (espelhamento em torno do eixo vertical central);<br>2º) <b>Rotação de 90° no sentido horário</b>.<br>Para onde a seta passa a apontar e em qual canto fica o ponto ao final?",
    figuraSvg: `<svg viewBox="0 0 360 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ladrilho inicial com seta para nordeste e ponto no canto inferior esquerdo">
      <g transform="translate(30,15)">
        <rect x="0" y="0" width="96" height="96" rx="4" fill="#eaf1f8" stroke="#103b6b" stroke-width="2.2"/>
        <line x1="48" y1="-6" x2="48" y2="102" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.5"/>
        <line x1="28" y1="68" x2="70" y2="26" stroke="#103b6b" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="75,21 59,24 72,37" fill="#103b6b"/>
        <circle cx="20" cy="76" r="8" fill="#d97706"/>
        <text x="48" y="116" text-anchor="middle" font-size="11" fill="currentColor">Posição inicial</text>
      </g>
      <text x="172" y="68" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">1. Espelhar (|) →</text>
      <text x="292" y="68" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">2. Girar 90° ↻ → ?</text>
    </svg>`,
    opcoes: [
      "Seta para Nordeste (↗) e ponto no canto inferior esquerdo",
      "Seta para Sudeste (↘) e ponto no canto inferior direito",
      "Seta para Sudoeste (↙) e ponto no canto superior esquerdo",
      "Seta para Noroeste (↖) e ponto no canto superior direito",
      "Seta para Nordeste (↗) e ponto no canto superior esquerdo",
      "Seta para Sudoeste (↙) e ponto no canto inferior esquerdo"
    ],
    correta: 0,
    solucaoDidatica: "Passo 1 (Reflexão em torno do eixo vertical): esquerda e direita trocam de lado.\n• A seta ↗ (Nordeste) vira ↖ (Noroeste).\n• O ponto no canto inferior esquerdo passa para o canto inferior direito.\nPasso 2 (Rotação de 90° no sentido horário):\n• A seta ↖ (Noroeste) girada 90° no sentido horário vira ↗ (Nordeste)!\n• O canto inferior direito girado 90° no sentido horário vai para o canto inferior esquerdo!\nCuriosidade geométrica: o ladrilho volta exatamente à orientação inicial!"
  },
  {
    id: "obrl_g5", nivel: "obrl_gama", fase: 2, pontos: 20, ano: null,
    titulo: "Relógio Adiantado", tema: "Proporcionalidade lógica",
    fonte: "Preparatório OBRL · Gama–Sigma · 2ª Fase", provaOficial: false,
    enunciado: "Um relógio analógico desregulado adianta exatamente <b>4 minutos a cada hora real</b>. Ele foi acertado às <b>08:00</b>. Quando o horário real for <b>14:30</b> do mesmo dia, que horas esse relógio estará marcando?",
    figuraSvg: "",
    opcoes: ["14:48", "14:52", "14:54", "14:56", "14:58", "15:00"],
    correta: 3,
    solucaoDidatica: "De 08:00 a 14:30 passam-se 6,5 horas reais. Adiantamento = 6,5 × 4 = 26 minutos. 14:30 + 26 min = 14:56."
  },

  // ========================================================================= ÔMEGA–TAU (9º ano)
  {
    id: "obrl_b4", nivel: "obrl_omega", fase: 1, pontos: 10, ano: null,
    titulo: "Faces Opostas na Planificação do Cubo", tema: "Planificação de cubos",
    fonte: "Preparatório OBRL · Ômega–Tau · 1ª Fase", provaOficial: false,
    enunciado: "A figura mostra a planificação de um cubo numerado de 1 a 6. Ao dobrar o papel para montar o cubo, qual número ficará na face <b>exatamente oposta ao 2</b>?",
    figuraSvg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Planificação de cubo numerado">
      <g stroke="#103b6b" stroke-width="2" fill="#eaf1f8" font-size="18" font-weight="700" text-anchor="middle">
        <rect x="105" y="15" width="48" height="48"/><text x="129" y="46" stroke="none" fill="#103b6b">1</text>
        <rect x="57" y="63" width="48" height="48"/><text x="81" y="94" stroke="none" fill="#103b6b">2</text>
        <rect x="105" y="63" width="48" height="48"/><text x="129" y="94" stroke="none" fill="#103b6b">3</text>
        <rect x="153" y="63" width="48" height="48"/><text x="177" y="94" stroke="none" fill="#103b6b">4</text>
        <rect x="201" y="63" width="48" height="48"/><text x="225" y="94" stroke="none" fill="#103b6b">5</text>
        <rect x="153" y="111" width="48" height="48"/><text x="177" y="142" stroke="none" fill="#103b6b">6</text>
      </g>
    </svg>`,
    opcoes: ["1", "3", "4", "5", "6"],
    correta: 2,
    solucaoDidatica: "Fixando a face 3 na base, 2 dobra pela esquerda e 4 dobra pela direita (opostos); 5 fecha o topo (oposto a 3) e 1 fica oposto a 6. Resposta: 4."
  },
  {
    id: "obrl_o4", nivel: "obrl_omega", fase: 1, pontos: 10, ano: null,
    titulo: "Torneio de Todos Contra Todos", tema: "Combinatória lógica",
    fonte: "Preparatório OBRL · Ômega–Tau · 1ª Fase", provaOficial: false,
    enunciado: "Em um torneio escolar de xadrez com <b>8 estudantes</b>, cada estudante enfrenta todos os outros exatamente uma vez. Qual é o número total de confrontos disputados no torneio?",
    figuraSvg: "",
    opcoes: ["16", "24", "28", "32", "56"],
    correta: 2,
    solucaoDidatica: "8 × 7 = 56 confrontos ordenados; dividindo por 2 (pois A×B é o mesmo que B×A), temos 28 confrontos."
  },
  {
    id: "obrl_o5", nivel: "obrl_omega", fase: 1, pontos: 10, ano: null,
    titulo: "Pesagem com Moeda Falsa", tema: "Balança de dois pratos",
    fonte: "Preparatório OBRL · Ômega–Tau · 1ª Fase", provaOficial: false,
    enunciado: "Você possui <b>9 moedas</b> idênticas na aparência, mas sabe que exatamente <b>uma delas é falsa e mais leve</b>. Usando uma balança de dois pratos (sem pesos), qual é o <b>número mínimo de pesagens</b> necessárias para garantir a identificação da moeda falsa?",
    figuraSvg: "",
    opcoes: ["1 pesagem", "2 pesagens", "3 pesagens", "4 pesagens", "5 pesagens"],
    correta: 1,
    solucaoDidatica: "Divida em 3 grupos de 3 moedas (A, B, C). 1ª pesagem (A contra B) identifica o grupo de 3 que contém a falsa. 2ª pesagem (1 contra 1 do grupo suspeito) identifica exatamente a moeda mais leve. Total: 2 pesagens."
  },
  {
    id: "obrl_o3", nivel: "obrl_omega", fase: 2, pontos: 10, ano: null,
    titulo: "Tabuleiro Sem Dois Cantos", tema: "Invariante de paridade",
    fonte: "Preparatório OBRL · Ômega–Tau · 2ª Fase", provaOficial: false,
    enunciado: "De um tabuleiro de xadrez 8×8, retiram-se <b>duas casas de cantos opostos</b>, restando 62 casas. Deseja-se cobrir exatamente essas 62 casas com <b>31 peças de dominó 2×1</b> sem sobrepor nem sair do tabuleiro. Sobre essa cobertura, é correto afirmar:",
    figuraSvg: `<svg viewBox="0 0 210 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tabuleiro 8 por 8 sem dois cantos opostos">
      <g transform="translate(15,15)">
        ${Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, c) => {
          if ((r === 0 && c === 0) || (r === 7 && c === 7)) return `<rect x="${c * 22}" y="${r * 22}" width="22" height="22" fill="#fee2e2" stroke="#b91c1c" stroke-dasharray="3 2"/>`;
          return `<rect x="${c * 22}" y="${r * 22}" width="22" height="22" fill="${(r + c) % 2 === 0 ? "#cbd5e1" : "#1e3a5f"}" stroke="#94a3b8" stroke-width="0.5"/>`;
        }).join("")).join("")}
      </g>
    </svg>`,
    opcoes: [
      "É possível cobrir de uma única maneira.",
      "É possível cobrir de várias maneiras diferentes.",
      "É impossível, pois faltam duas casas da mesma cor e cada dominó cobre 1 clara e 1 escura.",
      "É impossível apenas porque 31 é um número ímpar.",
      "Só é possível usando dominós apenas na horizontal.",
      "É possível somente se trocarmos os dominós por peças 3×1."
    ],
    correta: 2,
    solucaoDidatica: "Os dois cantos removidos têm a mesma cor (claros), sobrando 32 casas escuras e 30 claras. Como cada dominó 2×1 cobre 1 clara + 1 escura, 31 dominós precisariam de 31 de cada cor → impossível."
  },
  {
    id: "obrl_o6", nivel: "obrl_omega", fase: 2, pontos: 15, ano: null,
    titulo: "Sequência de Diferenças Crescentes", tema: "Sequências",
    fonte: "Preparatório OBRL · Ômega–Tau · 2ª Fase", provaOficial: false,
    enunciado: "Observe a sequência numérica: <b>3, 7, 15, 31, 63, …</b>. Mantendo a mesma lei de formação, qual é o <b>8º termo</b> dessa sequência?",
    figuraSvg: "",
    opcoes: ["127", "255", "383", "511", "512", "1023"],
    correta: 3,
    solucaoDidatica: "Passo 1: Veja a relação entre termos consecutivos: cada termo é o dobro do anterior mais 1 (ou simplesmente 2^(n+1) − 1):\n• 1º: 3 (2²−1)\n• 2º: 7 (2³−1)\n• 3º: 15\n• 4º: 31\n• 5º: 63\n• 6º: 63×2 + 1 = 127\n• 7º: 127×2 + 1 = 255\n• 8º: 255×2 + 1 = 511."
  },
  {
    id: "obrl_o7", nivel: "obrl_omega", fase: 2, pontos: 20, ano: null,
    titulo: "Igualdade com Palitos (Algarismos Romanos)", tema: "Palitos de fósforo",
    fonte: "Preparatório OBRL · Ômega–Tau · 2ª Fase", provaOficial: false,
    enunciado: "A igualdade <b>VI = IV + III</b> foi montada com palitos de fósforo, mas está matematicamente falsa (6 ≠ 4 + 3). Movendo <b>exatamente 1 palito</b>, qual das igualdades verdadeiras abaixo pode ser obtida?",
    figuraSvg: `<svg viewBox="0 0 380 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Igualdade VI = IV + III com palitos">
      <text x="190" y="56" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="34" font-weight="700" fill="#b45309">VI = IV + III</text>
    </svg>`,
    opcoes: [
      "VI = IV + II (retirando um palito)",
      "VII = IV + III (movendo um palito de outro lugar)",
      "VI = VI + III",
      "IV = IV + II",
      "XI = IV + VII",
      "VI = IX − III"
    ],
    correta: 5,
    solucaoDidatica: "Atenção ao detalhe: só podemos MOVER 1 palito (não podemos retirar nem acrescentar palitos!).\nPegamos o palito VERTICAL do sinal de '+' (que vira '−') e o colocamos inclinado no 'V' de 'IV' para transformá-lo em 'X' → 'IX'!\nResultado: VI = IX − III (6 = 9 − 3), usando exatamente os mesmos palitos!"
  },

  // ========================================================================= DELTA (1ª série EM)
  {
    id: "obrl_o1", nivel: "obrl_delta", fase: 1, pontos: 10, ano: null,
    titulo: "Equivalência da Condicional", tema: "Lógica proposicional",
    fonte: "Preparatório OBRL · Delta · 1ª Fase", provaOficial: false,
    enunciado: "Considere como verdadeira a afirmação:<br><i>\"Se o algoritmo não tem laço infinito, então o programa termina dentro do tempo.\"</i><br>Qual das afirmações abaixo é <b>logicamente equivalente</b> a ela?",
    figuraSvg: "",
    opcoes: [
      "Se o programa termina dentro do tempo, então o algoritmo não tem laço infinito.",
      "Se o algoritmo tem laço infinito, então o programa não termina dentro do tempo.",
      "Se o programa não termina dentro do tempo, então o algoritmo tem laço infinito.",
      "O algoritmo não tem laço infinito e o programa termina dentro do tempo.",
      "O programa termina dentro do tempo se, e somente se, não há laço infinito."
    ],
    correta: 2,
    solucaoDidatica: "Pela equivalência contrapositiva (P → Q ≡ ¬Q → ¬P), invertemos a ordem e negamos ambas as partes: \"Se o programa não termina dentro do tempo, então o algoritmo tem laço infinito.\""
  },
  {
    id: "obrl_o2", nivel: "obrl_delta", fase: 1, pontos: 10, ano: null,
    titulo: "Negação de Proposição Composta", tema: "Lógica proposicional",
    fonte: "Preparatório OBRL · Delta · 1ª Fase", provaOficial: false,
    enunciado: "Qual é a <b>negação lógica</b> da frase:<br><i>\"Se chove em Manaus, então o trânsito atrasa e a aula começa mais tarde.\"</i>?",
    figuraSvg: "",
    opcoes: [
      "Não chove em Manaus, ou o trânsito não atrasa e a aula começa no horário.",
      "Chove em Manaus, e o trânsito não atrasa ou a aula não começa mais tarde.",
      "Se não chove em Manaus, então o trânsito não atrasa ou a aula não começa mais tarde.",
      "Chove em Manaus, e o trânsito não atrasa e a aula não começa mais tarde.",
      "Não chove em Manaus, e o trânsito atrasa ou a aula começa mais tarde."
    ],
    correta: 1,
    solucaoDidatica: "Negação de (P → (A ∧ B)) é P ∧ ¬(A ∧ B). Por De Morgan, ¬(A ∧ B) ≡ ¬A ∨ ¬B. Portanto: \"Chove em Manaus, e o trânsito não atrasa ou a aula não começa mais tarde.\""
  },
  {
    id: "obrl_d6", nivel: "obrl_delta", fase: 1, pontos: 10, ano: null,
    titulo: "Conversão Binário para Hexadecimal", tema: "Sistemas de numeração",
    fonte: "Preparatório OBRL · Delta · 1ª Fase", provaOficial: false,
    enunciado: "Um registrador digital armazena o número binário de 8 bits <b>10110110₂</b>. Qual é a representação desse mesmo número na base <b>hexadecimal (base 16)</b>?",
    figuraSvg: "",
    opcoes: ["A6₁₆", "B4₁₆", "B6₁₆", "C6₁₆", "D2₁₆"],
    correta: 2,
    solucaoDidatica: "Passo 1: Divida o número binário em grupos de 4 bits da direita para a esquerda: (1011) e (0110).\nPasso 2: Converta cada grupo para decimal e depois para dígito hexadecimal (10=A, 11=B, 12=C…):\n• 1011₂ = 8 + 0 + 2 + 1 = 11 = B.\n• 0110₂ = 0 + 4 + 2 + 0 = 6.\nResposta: B6₁₆."
  },
  {
    id: "obrl_d1", nivel: "obrl_delta", fase: 2, pontos: 10, ano: null,
    titulo: "Silogismo com Quantificadores", tema: "Quantificadores",
    fonte: "Preparatório OBRL · Delta · 2ª Fase", provaOficial: false,
    enunciado: "Admita que as duas premissas abaixo são verdadeiras:<br>I. <i>Todo finalista da OBI domina estruturas de dados.</i><br>II. <i>Algum estudante do 1º ano não domina estruturas de dados.</i><br>A partir apenas dessas premissas, conclui-se necessariamente que:",
    figuraSvg: "",
    opcoes: [
      "Nenhum estudante do 1º ano é finalista da OBI.",
      "Algum estudante do 1º ano não é finalista da OBI.",
      "Todo estudante que domina estruturas de dados é finalista da OBI.",
      "Algum finalista da OBI é do 1º ano.",
      "Nenhum finalista da OBI é do 1º ano.",
      "Todo estudante do 1º ano não domina estruturas de dados."
    ],
    correta: 1,
    solucaoDidatica: "O estudante X do 1º ano (premissa II) não domina estruturas de dados; pela contrapositiva de I, quem não domina estruturas de dados não é finalista da OBI. Logo, algum estudante do 1º ano não é finalista da OBI."
  },
  {
    id: "obrl_d7", nivel: "obrl_delta", fase: 2, pontos: 15, ano: null,
    titulo: "Tabela Verdade Incompleta", tema: "Tabelas verdade",
    fonte: "Preparatório OBRL · Delta · 2ª Fase", provaOficial: false,
    enunciado: "Observe a tabela verdade da proposição composta <b>(P → Q) ↔ (¬P ∨ Q)</b>. Quantas linhas da última coluna recebem o valor <b>Verdadeiro (V)</b>?",
    figuraSvg: `<svg viewBox="0 0 360 145" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tabela verdade para P e Q">
      <g stroke="currentColor" stroke-width="1.2" font-size="12" text-anchor="middle">
        <rect x="15" y="10" width="330" height="26" fill="#eaf1f8"/>
        <rect x="15" y="36" width="330" height="96" fill="none"/>
        <line x1="70" y1="10" x2="70" y2="132"/><line x1="125" y1="10" x2="125" y2="132"/><line x1="215" y1="10" x2="215" y2="132"/>
        <line x1="15" y1="60" x2="345" y2="60"/><line x1="15" y1="84" x2="345" y2="84"/><line x1="15" y1="108" x2="345" y2="108"/>
        <g stroke="none" fill="#103b6b" font-weight="700">
          <text x="42" y="27">P</text><text x="97" y="27">Q</text><text x="170" y="27">P → Q</text><text x="280" y="27">(P → Q) ↔ (¬P ∨ Q)</text>
        </g>
        <g stroke="none" fill="currentColor">
          <text x="42" y="52">V</text><text x="97" y="52">V</text><text x="170" y="52">V</text><text x="280" y="52">?</text>
          <text x="42" y="76">V</text><text x="97" y="76">F</text><text x="170" y="76">F</text><text x="280" y="76">?</text>
          <text x="42" y="100">F</text><text x="97" y="100">V</text><text x="170" y="100">V</text><text x="280" y="100">?</text>
          <text x="42" y="124">F</text><text x="97" y="124">F</text><text x="170" y="124">V</text><text x="280" y="124">?</text>
        </g>
      </g>
    </svg>`,
    opcoes: ["0 (contradição)", "1 linha", "2 linhas", "3 linhas", "4 linhas (tautologia)", "Depende dos valores de P e Q"],
    correta: 4,
    solucaoDidatica: "Sabemos pela equivalência fundamental da condicional que (P → Q) tem exatamente a mesma tabela verdade de (¬P ∨ Q): [V, F, V, V]. Como a bicondicional (↔) é verdadeira sempre que os dois lados têm o mesmo valor lógico, TODAS as 4 linhas resultam em V — trata-se de uma tautologia!"
  },
  {
    id: "obrl_d8", nivel: "obrl_delta", fase: 2, pontos: 20, ano: null,
    titulo: "Soma em Base Octal", tema: "Sistemas de numeração",
    fonte: "Preparatório OBRL · Delta · 2ª Fase", provaOficial: false,
    enunciado: "Efetue a soma <b>(57)₈ + (34)₈</b> diretamente no sistema de numeração <b>octal (base 8)</b>. Qual é o resultado em base 8?",
    figuraSvg: "",
    opcoes: ["(83)₈", "(91)₈", "(103)₈", "(113)₈", "(123)₈", "(111)₈"],
    correta: 3,
    solucaoDidatica: "Passo 1 (Unidades): 7 + 4 = 11. Em base 8, 11 = 1×8 + 3 → escrevemos 3 e 'vai 1'.\nPasso 2 (Oitavas): 5 + 3 + 1 (que foi) = 9. Em base 8, 9 = 1×8 + 1 → escrevemos 1 e 'vai 1' para a próxima casa.\nResultado: (113)₈. (Conferindo em decimal: 47 + 28 = 75 = 64 + 8 + 3 = 113₈.)"
  },

  // ========================================================================= PSI (2ª e 3ª séries EM)
  {
    id: "obrl_d2", nivel: "obrl_psi", fase: 1, pontos: 10, ano: null,
    titulo: "Circuito de Portas Lógicas", tema: "Lógica booleana e portas lógicas",
    fonte: "Preparatório OBRL · Psi · 1ª Fase", provaOficial: false,
    enunciado: "No circuito lógico abaixo, as entradas são <b>A = 1</b>, <b>B = 0</b> e <b>C = 1</b>. Sabendo que <b>AND</b> retorna 1 somente quando ambas são 1, <b>OR</b> retorna 1 quando ao menos uma é 1 e <b>NOT</b> inverte o valor, qual é a saída final <b>S</b>?",
    figuraSvg: `<svg viewBox="0 0 460 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Circuito lógico com portas OR, NOT e AND">
      <g stroke="currentColor" stroke-width="2" fill="none">
        <line x1="40" y1="38" x2="115" y2="38"/><line x1="40" y1="78" x2="115" y2="78"/><line x1="40" y1="118" x2="115" y2="118"/>
        <line x1="175" y1="58" x2="270" y2="58"/><line x1="175" y1="118" x2="230" y2="118"/><line x1="230" y1="118" x2="230" y2="86"/><line x1="230" y1="86" x2="270" y2="86"/><line x1="340" y1="72" x2="405" y2="72"/>
      </g>
      <rect x="115" y="28" width="60" height="60" rx="6" fill="#eaf1f8" stroke="#103b6b" stroke-width="2"/><text x="145" y="63" text-anchor="middle" font-size="13" font-weight="700" fill="#103b6b">OR</text>
      <rect x="115" y="98" width="60" height="40" rx="6" fill="#fffbeb" stroke="#b45309" stroke-width="2"/><text x="145" y="123" text-anchor="middle" font-size="13" font-weight="700" fill="#b45309">NOT</text>
      <rect x="270" y="42" width="70" height="60" rx="6" fill="#ecfdf5" stroke="#0f766e" stroke-width="2"/><text x="305" y="77" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">AND</text>
      <g font-size="12" font-weight="700" fill="currentColor"><text x="12" y="42">A=1</text><text x="12" y="82">B=0</text><text x="12" y="122">C=1</text><text x="415" y="77">S = ?</text></g>
    </svg>`,
    opcoes: ["0", "1", "Depende de B", "Indeterminado", "Igual a A"],
    correta: 0,
    solucaoDidatica: "OR(1, 0) = 1; NOT(1) = 0; AND(1, 0) = 0. Logo S = 0."
  },
  {
    id: "obrl_d5", nivel: "obrl_psi", fase: 1, pontos: 10, ano: null,
    titulo: "Probabilidade Condicional nas Urnas", tema: "Probabilidade e estatística",
    fonte: "Preparatório OBRL · Psi · 1ª Fase", provaOficial: false,
    enunciado: "Uma urna contém <b>3 bolas azuis e 2 bolas vermelhas</b>. Duas bolas são retiradas sucessivamente, <b>sem reposição</b>. Qual é a probabilidade de ambas serem da <b>mesma cor</b>?",
    figuraSvg: "",
    opcoes: ["1/5", "3/10", "2/5", "1/2", "3/5"],
    correta: 2,
    solucaoDidatica: "P(A,A) = (3/5)×(2/4) = 6/20; P(V,V) = (2/5)×(1/4) = 2/20. Soma = 8/20 = 2/5."
  },
  {
    id: "obrl_p1", nivel: "obrl_psi", fase: 1, pontos: 10, ano: null,
    titulo: "Último Algarismo de uma Potência", tema: "Lógica modular",
    fonte: "Preparatório OBRL · Psi · 1ª Fase", provaOficial: false,
    enunciado: "Qual é o <b>algarismo das unidades</b> (resto na divisão por 10) do número <b>7²⁰²⁶</b>?",
    figuraSvg: "",
    opcoes: ["1", "3", "5", "7", "9"],
    correta: 4,
    solucaoDidatica: "Passo 1: Veja o ciclo do último algarismo das potências de 7 (módulo 10):\n• 7¹ → 7\n• 7² → 9\n• 7³ → 3\n• 7⁴ → 1\n• 7⁵ → 7 (o ciclo se repete de 4 em 4!).\nPasso 2: Dividimos o expoente 2026 por 4: 2026 = 4 × 506 + 2 (resto 2).\nPasso 3: O 2º elemento do ciclo [7, 9, 3, 1] é 9!"
  },
  {
    id: "obrl_d3", nivel: "obrl_psi", fase: 2, pontos: 10, ano: null,
    titulo: "Caminho de Euler em Grafo", tema: "Grafos",
    fonte: "Preparatório OBRL · Psi · 2ª Fase", provaOficial: false,
    enunciado: "Um grafo conexo tem 5 vértices cujos graus são <b>3, 3, 2, 2 e 2</b>. É possível percorrer <b>todas as arestas exatamente uma vez</b> sem tirar o lápis do papel?",
    figuraSvg: "",
    opcoes: [
      "Não, pois existem vértices de grau ímpar.",
      "Sim, começando em qualquer vértice e terminando no mesmo.",
      "Sim, desde que comece em um vértice de grau 3 e termine no outro de grau 3.",
      "Não, pois a soma dos graus é 12.",
      "Sim, começando obrigatoriamente em um vértice de grau 2.",
      "Só é possível se o grafo for uma árvore."
    ],
    correta: 2,
    solucaoDidatica: "Pelo Teorema de Euler, um grafo conexo com EXATAMENTE 2 vértices de grau ímpar possui caminho euleriano começando em um vértice ímpar e terminando no outro."
  },
  {
    id: "obrl_d4", nivel: "obrl_psi", fase: 2, pontos: 15, ano: null,
    titulo: "Corredor das 100 Lâmpadas", tema: "Lógica modular",
    fonte: "Preparatório OBRL · Psi · 2ª Fase", provaOficial: false,
    enunciado: "Há <b>100 lâmpadas</b> numeradas de 1 a 100, inicialmente apagadas. A pessoa 1 aciona os múltiplos de 1; a pessoa 2 os múltiplos de 2; e assim até a pessoa 100. Ao final, quantas lâmpadas ficam <b>acesas</b>?",
    figuraSvg: "",
    opcoes: ["8", "9", "10", "11", "25", "50"],
    correta: 2,
    solucaoDidatica: "A lâmpada k termina acesa se tiver número ÍMPAR de divisores, o que ocorre somente para quadrados perfeitos (1², 2², …, 10²). Total: 10 lâmpadas."
  },
  {
    id: "obrl_p2", nivel: "obrl_psi", fase: 2, pontos: 20, ano: null,
    titulo: "Validade de Argumento Dedutivo", tema: "Argumentação",
    fonte: "Preparatório OBRL · Psi · 2ª Fase", provaOficial: false,
    enunciado: "Considere as três premissas verdadeiras:<br>1. <i>Se o servidor cai (P), então o backup é ativado (Q).</i><br>2. <i>Se o backup é ativado (Q), então os dados permanecem íntegros (R).</i><br>3. <i>Os dados não permaneceram íntegros (¬R).</i><br>Qual conclusão torna o argumento <b>dedutivamente válido</b>?",
    figuraSvg: "",
    opcoes: [
      "O servidor caiu (P).",
      "O backup foi ativado (Q).",
      "O servidor não caiu (¬P) e o backup não foi ativado (¬Q).",
      "O servidor caiu (P), mas o backup falhou (¬Q).",
      "Nada se pode concluir sobre o servidor.",
      "Se o backup não é ativado, o servidor cai."
    ],
    correta: 2,
    solucaoDidatica: "Aplicamos Modus Tollens duas vezes:\nPasso 1: De (Q → R) e ¬R, concluímos obrigatoriamente ¬Q (o backup não foi ativado).\nPasso 2: De (P → Q) e ¬Q, concluímos obrigatoriamente ¬P (o servidor não caiu).\nConclusão válida: ¬P e ¬Q."
  },
];
