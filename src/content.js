// Todo o texto do site fica aqui. Edite à vontade sem mexer nos componentes.

export const empresa = {
  nome: 'Nesher',
  sub: 'Calibração',
  email: 'contato@neshercalibracao.com.br',
  // Preencha para mostrar botão de WhatsApp (somente números, com DDI e DDD). Ex.: '5511999999999'
  whatsapp: '',
  telefone: '',
}

export const nav = [
  { href: '#quem-somos', label: 'Quem somos' },
  { href: '#frota', label: 'Frota' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#pilares', label: 'Pilares' },
  { href: '#duvidas', label: 'Dúvidas' },
]

export const hero = {
  eyebrow: 'Calibração e aferição de balanças rodoviárias',
  titulo: ['Tolerância', 'zero ao erro.'],
  texto:
    'Aferição e calibração de balanças para veículos pesados, com foco em equipamentos HSWIN e RODOWIN. Frota própria, laudos rastreáveis e atendimento em todo o território nacional.',
}

export const numeros = [
  { valor: '100%', label: 'conformidade técnica' },
  { valor: '24h', label: 'para emissão de laudos' },
  { valor: 'BR', label: 'atendimento em todo o país' },
]

export const quemSomos = {
  titulo: 'Estrutura própria para levar precisão até a sua balança.',
  paragrafos: [
    'Somos uma empresa especializada em aferição e calibração de balanças para veículos pesados, com foco em equipamentos HSWIN e RODOWIN.',
    'Contamos com veículos pesados exclusivos para a prestação dos serviços, garantindo estrutura, mobilidade e eficiência para atender nossos clientes onde for necessário.',
    'Nosso trabalho é realizado com foco em precisão, confiabilidade e segurança, para que os equipamentos estejam devidamente aferidos e calibrados para o seu correto funcionamento.',
  ],
  destaques: ['Frota própria de veículos de carga', 'Técnicos qualificados', 'Atendimento em todo o Brasil'],
}

export const frota = {
  eyebrow: 'Frota Nesher',
  titulo: 'Frota especializada para pesagem em movimento HSWIN e RODOWIN.',
  intro:
    'A Nesher Calibração conta com uma frota própria de veículos pesados, destinada exclusivamente à aferição e calibração de balanças de pesagem em movimento. São caminhões equipados e preparados para atender às necessidades de nossos clientes, em diferentes configurações.',
  veiculos: [
    {
      eixos: 3,
      codigo: 'C3',
      texto:
        'Veículo para operações que demandam uma configuração mais compacta, possibilitando ensaios em diferentes condições de pesagem e circulação.',
    },
    {
      eixos: 5,
      codigo: 'CTS4',
      texto:
        'Configuração intermediária, indicada para avaliações que exigem maior capacidade de carga e uma distribuição de peso representativa das condições reais de operação.',
    },
    {
      eixos: 6,
      codigo: 'CTS10',
      texto:
        'Veículo de maior capacidade, destinado a ensaios que necessitam de uma configuração mais robusta e maior distribuição de carga entre os eixos.',
    },
    {
      eixos: 7,
      codigo: 'CTSS8',
      texto:
        'Configuração de alta capacidade, indicada para simular combinações veiculares de grande porte, ampliando a abrangência dos processos de aferição e calibração.',
    },
  ],
  fechamento:
    'Os veículos são carregados dentro das faixas de peso exigidas pelos procedimentos aplicáveis e pelos requisitos do INMETRO. Mais do que uma frota, é uma estrutura desenvolvida para o segmento de pesagem em movimento: veículos pesados, diferentes configurações de carga e equipe especializada, com agilidade e segurança em cada serviço.',
  selo: 'Atendimento em todo o Brasil',
}

export const servicos = [
  {
    titulo: 'Aferição de pesagem em movimento',
    texto: 'Verificação completa de balanças rodoviárias de pesagem em movimento, com veículos de 3 a 7 eixos da nossa própria frota.',
  },
  {
    titulo: 'Calibração HSWIN e RODOWIN',
    texto: 'Ajuste fino especializado nos sistemas HSWIN e RODOWIN, eliminando desvios e garantindo pesagens exatas.',
  },
  {
    titulo: 'Balanças industriais e comerciais',
    texto: 'Calibração de balanças das classes I, II, III e IIII, das analíticas de laboratório às de grande porte.',
  },
  {
    titulo: 'Laudo técnico rastreável',
    texto: 'Certificados claros, rastreáveis aos padrões do Inmetro e prontos para fiscalização e auditorias ISO 9001.',
  },
]

export const pilares = {
  titulo: 'Nossos pilares metrológicos',
  texto:
    'Processos estruturados sob rígidos padrões para assegurar a máxima confiabilidade das suas medições.',
  itens: [
    {
      titulo: 'Tolerância zero ao erro',
      texto: 'Ajustes finos executados por técnicos qualificados para eliminar desvios e garantir pesagens exatas.',
    },
    {
      titulo: 'Laudo descomplicado',
      texto: 'Certificados claros, rastreáveis e em total conformidade com as exigências da fiscalização vigente.',
    },
    {
      titulo: 'Rastreabilidade metrológica',
      texto: 'Garantia de origem com padrões calibrados pelos órgãos de metrologia oficiais do país.',
    },
  ],
}

export const citacao = {
  texto:
    'A calibração rigorosa evita desvios que comprometem toda a cadeia produtiva e a segurança das operações.',
  autor: 'Diretoria de Metrologia Nesher',
}

export const faq = [
  {
    p: 'Como funciona o laudo de rastreabilidade?',
    r: 'Nossos laudos técnicos contam com rastreabilidade metrológica direta aos padrões primários do Inmetro, garantindo aceitação em auditorias de qualidade ISO 9001.',
  },
  {
    p: 'Qual é a periodicidade recomendada?',
    r: 'Depende do volume de uso e da criticidade do processo. Recomendamos calibrações semestrais ou anuais para manter a tolerância zero ao erro operacional.',
  },
  {
    p: 'Atendem quais classes de balanças?',
    r: 'Realizamos calibrações em balanças das classes I, II, III e IIII, cobrindo desde balanças analíticas de laboratório até balanças rodoviárias de grande porte.',
  },
  {
    p: 'Vocês atendem na minha região?',
    r: 'Sim. Com frota própria, atendemos em todo o território nacional. Envie sua localização no formulário e retornamos com as datas disponíveis.',
  },
]
