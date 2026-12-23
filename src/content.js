// Todo o texto do site fica aqui. Edite à vontade sem mexer nos componentes.

export const empresa = {
  nome: 'NESHER',
  sub: 'Calibração',
  // Somente números, com DDI e DDD.
  whatsapp: '5534999280015',
  whatsappExibicao: '(34) 99928-0015',
  // Deixe vazio para ocultar.
  email: 'contato@neshercalibracao.com.br',
}

export const nav = [
  { href: '#frota', label: 'Frota' },
  { href: '#servico', label: 'Serviço' },
  { href: '#qualidade', label: 'Qualidade' },
  { href: '#historico', label: 'Histórico' },
  { href: '#contato', label: 'Contato' },
]

export const hero = {
  tag: 'Pesagem em movimento  /  HS-WIM',
  titulo: ['Frota especializada', 'na aferição de', 'balanças', 'HS-WIM'],
  texto:
    'Na pesagem em movimento, comparamos o peso de referência de cada veículo com a leitura dos sensores na velocidade da via.',
  primario: 'Conheça a frota',
  contato: 'Fale conosco',
  dica: 'Role para conhecer a frota',
}

export const numeros = [
  { valor: '4', label: 'Veículos' },
  { valor: '+3', label: 'Anos aferindo HS-WIM' },
  { valor: '+40.000', label: 'Passagens em alta velocidade' },
  { valor: '+6', label: 'Estados brasileiros' },
]

// axles: posição de cada eixo em metros (0 = eixo dianteiro, negativo = para trás).
// beds: [início, fim] de cada carroceria/semirreboque, em metros.
// rigido: true para caminhão de chassi único (sem semirreboque).
export const frota = {
  titulo: 'Quatro configurações',
  veiculos: [
    {
      nome: 'Truck',
      eixos: 3,
      config: '6×2 rígido',
      uso: 'Referência para veículos rígidos com tandem traseiro.',
      axles: [0, -4.7, -6],
      beds: [[-1.6, -7.6]],
      rigido: true,
    },
    {
      nome: 'Carreta simples',
      eixos: 5,
      config: '4×2 + 3',
      uso: 'Comparação entre eixo de tração simples e conjunto triplo.',
      axles: [0, -3.7, -10, -11.3, -12.6],
      beds: [[-2.1, -14]],
    },
    {
      nome: 'Carreta trucada',
      eixos: 6,
      config: '6×2 + 3',
      uso: 'Verificação da leitura de grupos duplos e triplos na mesma passagem.',
      axles: [0, -3.5, -4.8, -11, -12.3, -13.6],
      beds: [[-2.2, -15]],
    },
    {
      nome: 'Bitrem',
      eixos: 7,
      config: '6×2 + 2 + 2',
      uso: 'Teste da identificação de grupos de eixos em composição longa.',
      axles: [0, -3.4, -4.7, -9, -10.3, -16.4, -17.7],
      beds: [
        [-2, -10.6],
        [-11.4, -19],
      ],
    },
  ],
}

export const servico = {
  titulo: 'Como aferimos',
  passos: [
    'Pesagem estática de referência',
    'Passagens de teste',
    'Análise do erro por eixo e peso total',
    'Ajuste e validação',
    'Relatório de resultados',
  ],
}

export const qualidade = {
  titulo: 'Controle da referência',
  itens: [
    'Carga padrão com peso conferido',
    'Frota nova',
    'Manutenção preventiva em dia',
    'Pneus calibrados',
    'Freios e suspensão inspecionados',
    'Motoristas treinados para os testes HS-WIM',
  ],
}

export const historico = {
  titulo: 'Nossa trajetória',
  itens: [
    { valor: '+3 anos', texto: 'de experiência em aferição HS-WIM' },
    { valor: '+40.000', texto: 'passagens em alta velocidade' },
    { valor: '+6 estados', texto: 'com operações realizadas no Brasil' },
  ],
}

export const contato = {
  titulo: 'Planeje sua aferição',
  texto: 'Informe a rodovia, o trecho e a janela de testes para consultar a disponibilidade da frota.',
}
