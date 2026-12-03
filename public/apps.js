// Para incluir um novo aplicativo no portal, acrescente um item nesta lista.
// sheet: bp | bo | bf | dvp | dfc | ne | rg  (desenho da miniatura de folha)  ·  entrada: frase "Recebe ..."
window.HUB_APPS = [
  {
    id: 'bp',
    code: 'BP',
    sheet: 'bp',
    title: 'Balanço Patrimonial',
    description: 'Diagramação do BP a partir do SIAFI, tabelas e notas explicativas com o Tesouro Gerencial, conferência aritmética e exportação em Word.',
    entrada: 'Recebe o BGU-BP do SIAFI e os saldos analíticos do Tesouro Gerencial.',
    url: 'https://balanco-patrimonial-comaer.vercel.app'
  },
  {
    id: 'bo',
    code: 'BO',
    sheet: 'bo',
    title: 'Balanço Orçamentário',
    description: 'Diagramação de receitas, despesas e restos a pagar, Tabelas 21 a 28 e conferência de integridade entre o BO e as tabelas.',
    entrada: 'Recebe o BGU-BO do SIAFI e o arquivo base das tabelas.',
    url: 'https://balanco-orcamentario-comaer.vercel.app'
  },
  {
    id: 'bf',
    code: 'BF',
    sheet: 'bf',
    title: 'Balanço Financeiro',
    description: 'Diagramação do BF, prévia editável da nota explicativa com a Tabela 33 (resultado financeiro), conferência dos totais e exportação em Word.',
    entrada: 'Recebe o BGU-BF do SIAFI.',
    url: 'https://balanco-financeiro-comaer.vercel.app'
  },
  {
    id: 'dvp',
    code: 'DVP',
    sheet: 'dvp',
    title: 'Demonstração das Variações Patrimoniais',
    description: 'Revisão analítica da DVP com variações, impactos, notas explicativas, transferências e resultado financeiro.',
    entrada: 'Recebe o BGU-DVP do SIAFI.',
    url: 'https://dvp-comaer.vercel.app'
  },
  {
    id: 'dfc',
    code: 'DFC',
    sheet: 'dfc',
    title: 'Demonstração dos Fluxos de Caixa',
    description: 'Diagramação da DFC, prévia editável da nota explicativa com a Tabela 34, conferência dos totais e exportação em Word.',
    entrada: 'Recebe o BGU-DFC do SIAFI.',
    url: 'https://dfc-comaer.vercel.app'
  },
  {
    id: 'ne',
    code: 'NE',
    sheet: 'ne',
    title: 'Notas Explicativas',
    description: 'Consolidação das demonstrações diagramadas e das notas explicativas em um único documento, com sumário e lista de tabelas, prévia editável, três paletas de cores e exportação em Word.',
    entrada: 'Recebe os arquivos Word do BP, da DVP, do BO, do BF e da DFC.',
    url: 'https://consolidador-decon-comaer-sucont1.vercel.app'
  },
  {
    id: 'rg',
    code: 'RG',
    sheet: 'rg',
    title: 'Relatório de Gestão',
    description: 'Preparação do relatório de gestão do COMAER e da FAER a partir dos demonstrativos, com conferência de integridade, prévia editável e exportação em Word.',
    entrada: 'Recebe BP, DVP, BF, DFC e BO do SIAFI, dos órgãos 52111 e 52911.',
    url: 'https://relatorio-gestao-comaer.vercel.app'
  }
];
