// =====================================================================
// CATÁLOGO SAINT CLAIR
// ---------------------------------------------------------------------
// Para adicionar uma peça: copie um bloco { ... }, cole na lista e troque
// os dados. As fotos vão em img/produtos/ (ou img/fotos/).
//
//  id         → identificador único, sem espaços nem acentos (vai na URL)
//  marca      → nome da marca
//  nome       → nome da peça
//  categoria  → ex.: 'Camisetas', 'Camisas', 'Polos', 'Malhas', 'Casacos',
//               'Calçados', 'Acessórios' (um nome novo cria a categoria)
//  colecao    → 'italia', 'grecia' ou ''
//  descricao  → texto da página da peça
//  tamanhos   → lista de tamanhos ([] = tamanho único)
//  preco      → número (ex.: 1890) ou null para "sob consulta"
//  novo       → true para aparecer em "Novidades" na página inicial
//  esgotado   → true para marcar como esgotado
//  cores      → uma ou mais cores. Cada cor tem:
//                 nome  → nome da cor
//                 hex   → cor da bolinha (ex.: '#1a1a1a')
//                 fotos → lista de fotos; a primeira é a capa. Se o corte
//                         esconder a peça, use { src: '...', foco: '70% center' }
//
// As fotos de img/produtos/ são provisórias (bancos gratuitos, ver
// img/produtos/CREDITOS.md). Troque pelas fotos reais do estoque.
// =====================================================================

const PRODUTOS = [
  // ---------------- Moncler ----------------
  {
    id: 'moncler-camiseta-logo',
    marca: 'Moncler',
    nome: 'Camiseta logo',
    categoria: 'Camisetas',
    colecao: 'italia',
    descricao: 'Camiseta em algodão com o logo clássico da Moncler aplicado no peito. Modelagem regular, gola careca.',
    tamanhos: ['P', 'M', 'G', 'GG'],
    preco: null,
    novo: true,
    cores: [
      { nome: 'Preto', hex: '#1a1a1a', fotos: ['img/fotos/moncler-camiseta.jpg'] },
    ],
  },
  {
    id: 'moncler-moletom',
    marca: 'Moncler',
    nome: 'Moletom',
    categoria: 'Malhas',
    colecao: 'italia',
    descricao: 'Moletom em algodão felpado com punhos e barra canelados e o logo Moncler no peito. Uma peça de base para os dias mais frios.',
    tamanhos: ['P', 'M', 'G', 'GG'],
    preco: null,
    novo: true,
    cores: [
      { nome: 'Preto', hex: '#1a1a1a', fotos: ['img/fotos/moncler-moletom.jpg', 'img/produtos/moncler-moletom-2.jpg'] },
    ],
  },

  // ---------------- Ralph Lauren ----------------
  {
    id: 'rl-polo-piquet',
    marca: 'Ralph Lauren',
    nome: 'Polo piquet',
    categoria: 'Polos',
    colecao: 'grecia',
    descricao: 'A polo clássica em piquet de algodão, com o Polo Pony bordado no peito. Gola e punhos em ribana.',
    tamanhos: ['P', 'M', 'G', 'GG'],
    preco: null,
    novo: true,
    cores: [
      {
        nome: 'Branco',
        hex: '#f3f1ec',
        fotos: [
          { src: 'img/produtos/rl-polo-branca-1.jpg', foco: '72% center' },
          { src: 'img/produtos/rl-polo-branca-2.jpg', foco: '20% center' },
        ],
      },
    ],
  },
  {
    id: 'rl-camiseta-polo-pony',
    marca: 'Ralph Lauren',
    nome: 'Camiseta Polo Pony',
    categoria: 'Camisetas',
    colecao: 'grecia',
    descricao: 'Camiseta em malha de algodão com o Polo Pony bordado. Leve e versátil, do dia a dia à viagem.',
    tamanhos: ['P', 'M', 'G', 'GG'],
    preco: null,
    novo: true,
    cores: [
      { nome: 'Branco', hex: '#f3f1ec', fotos: ['img/fotos/rl-camiseta.jpg'] },
    ],
  },
  {
    id: 'rl-camisa-oxford',
    marca: 'Ralph Lauren',
    nome: 'Camisa Oxford',
    categoria: 'Camisas',
    colecao: 'italia',
    descricao: 'Camisa em tecido Oxford com colarinho button-down e Polo Pony bordado. Um básico que não sai de moda.',
    tamanhos: ['P', 'M', 'G', 'GG'],
    preco: null,
    novo: true,
    cores: [
      { nome: 'Branco', hex: '#f3f1ec', fotos: ['img/produtos/rl-camisa-oxford-branco-estudio.jpg', 'img/fotos/rl-camisa.jpg'] },
    ],
  },
  {
    id: 'rl-camisa-veludo',
    marca: 'Ralph Lauren',
    nome: 'Camisa de veludo cotelê',
    categoria: 'Camisas',
    colecao: '',
    descricao: 'Camisa em veludo cotelê fino com colarinho button-down e Polo Pony bordado. Para os dias mais frios.',
    tamanhos: ['P', 'M', 'G', 'GG'],
    preco: null,
    novo: true,
    cores: [
      { nome: 'Azul-marinho', hex: '#1c2a4a', fotos: ['img/produtos/rl-camisa-veludo-marinho-estudio.jpg'] },
    ],
  },
  {
    id: 'rl-quarter-zip',
    marca: 'Ralph Lauren',
    nome: 'Quarter zip',
    categoria: 'Malhas',
    colecao: 'italia',
    descricao: 'Suéter em tricô canelado com gola alta e meio zíper metálico. Combina com camisa por baixo ou sozinho.',
    tamanhos: ['P', 'M', 'G', 'GG'],
    preco: null,
    novo: false,
    cores: [
      { nome: 'Cinza', hex: '#77706a', fotos: ['img/fotos/quarter-zip.jpg'] },
    ],
  },

  // ---------------- Burberry ----------------
  {
    id: 'burberry-trench',
    marca: 'Burberry',
    nome: 'Trench coat',
    categoria: 'Casacos',
    colecao: '',
    descricao: 'Trench coat clássico com abotoamento duplo e forro xadrez.',
    tamanhos: ['P', 'M', 'G', 'GG'],
    preco: null,
    novo: true,
    cores: [
      {
        nome: 'Bege',
        hex: '#c8b08a',
        fotos: [
          'img/produtos/burberry-trench-estudio.jpg',
          'img/produtos/burberry-trench-estudio-2.jpg',
          'img/produtos/burberry-trench-1.jpg',
          'img/produtos/burberry-trench-2.jpg',
          'img/produtos/burberry-trench-3.jpg',
          'img/produtos/burberry-trench-4.jpg',
        ],
      },
    ],
  },
  {
    id: 'burberry-cachecol-check',
    marca: 'Burberry',
    nome: 'Cachecol Check',
    categoria: 'Acessórios',
    colecao: '',
    descricao: 'Cachecol no xadrez Check, o padrão mais reconhecível da Burberry. Macio, quente e atemporal.',
    tamanhos: [],
    preco: null,
    novo: true,
    cores: [
      {
        nome: 'Bege',
        hex: '#c8b08a',
        fotos: [
          'img/produtos/burberry-cachecol-1.jpg',
          'img/produtos/burberry-cachecol-2.jpg',
          'img/produtos/burberry-cachecol-3.jpg',
          'img/produtos/burberry-cachecol-4.jpg',
        ],
      },
    ],
  },
  {
    id: 'burberry-camiseta',
    marca: 'Burberry',
    nome: 'Camiseta',
    categoria: 'Camisetas',
    colecao: 'grecia',
    descricao: 'Camiseta em algodão cinza mescla com lettering Burberry e o emblema do cavaleiro bordado.',
    tamanhos: ['P', 'M', 'G', 'GG'],
    preco: null,
    novo: false,
    cores: [
      { nome: 'Cinza mescla', hex: '#b9b9b6', fotos: ['img/fotos/burberry-camiseta.jpg'] },
    ],
  },
  {
    id: 'burberry-camiseta-check',
    marca: 'Burberry',
    nome: 'Camiseta com ombros Check',
    categoria: 'Camisetas',
    colecao: '',
    descricao: 'Camiseta em algodão branco com recortes no xadrez Check nos ombros.',
    tamanhos: ['P', 'M', 'G', 'GG'],
    preco: null,
    novo: true,
    cores: [
      { nome: 'Branco', hex: '#f3f1ec', fotos: ['img/produtos/burberry-camiseta-check-branco-estudio.jpg'] },
    ],
  },
  {
    id: 'burberry-polo',
    marca: 'Burberry',
    nome: 'Polo piquet',
    categoria: 'Polos',
    colecao: '',
    descricao: 'Polo em piquet de algodão com o xadrez Check no interior da carcela e emblema bordado no mesmo tom.',
    tamanhos: ['P', 'M', 'G', 'GG'],
    preco: null,
    novo: true,
    cores: [
      { nome: 'Preto', hex: '#1a1a1a', fotos: ['img/produtos/burberry-polo-preto-estudio.jpg'] },
    ],
  },

  // ---------------- Golden Goose ----------------
  {
    id: 'golden-goose-may',
    marca: 'Golden Goose',
    nome: 'May',
    categoria: 'Calçados',
    colecao: 'italia',
    descricao: 'Tênis em couro branco com estrela em camurça, fechamento em velcro e contraforte em couro navy.',
    tamanhos: ['37', '38', '39', '40', '41', '42', '43', '44'],
    preco: null,
    novo: true,
    cores: [
      {
        nome: 'Branco e navy',
        hex: '#f3f1ec',
        fotos: [
          'img/fotos/golden-goose.jpg',
          'img/produtos/golden-goose-may-2.jpg',
          'img/produtos/golden-goose-may-3.jpg',
          'img/produtos/golden-goose-may-4.jpg',
          'img/produtos/golden-goose-may-5.jpg',
          'img/produtos/golden-goose-may-6.jpg',
          'img/produtos/golden-goose-may-7.jpg',
          'img/produtos/golden-goose-may-8.jpg',
        ],
      },
    ],
  },
  {
    id: 'golden-goose-superstar',
    marca: 'Golden Goose',
    nome: 'Superstar',
    categoria: 'Calçados',
    colecao: 'italia',
    descricao: 'Tênis com acabamento envelhecido, estrela em couro e cadarço contrastante.',
    tamanhos: ['37', '38', '39', '40', '41', '42', '43', '44'],
    preco: null,
    novo: true,
    cores: [
      { nome: 'Branco', hex: '#f3f1ec', fotos: ['img/produtos/golden-goose-superstar-branco-estudio.jpg'] },
      { nome: 'Floral', hex: '#c56a8a', fotos: ['img/produtos/golden-goose-superstar-floral.jpg'] },
    ],
  },
  {
    id: 'golden-goose-francy',
    marca: 'Golden Goose',
    nome: 'Francy',
    categoria: 'Calçados',
    colecao: 'italia',
    descricao: 'Cano alto com acabamento metalizado, estrela lateral e o efeito envelhecido característico da marca.',
    tamanhos: ['35', '36', '37', '38', '39', '40'],
    preco: null,
    novo: false,
    cores: [
      { nome: 'Rosa metálico', hex: '#a8326f', fotos: ['img/produtos/golden-goose-francy-rosa.jpg'] },
    ],
  },

  // ---------------- Birkenstock ----------------
  {
    id: 'birkenstock-arizona',
    marca: 'Birkenstock',
    nome: 'Arizona',
    categoria: 'Calçados',
    colecao: 'grecia',
    descricao: 'O clássico de duas tiras com fivelas ajustáveis e palmilha anatômica em cortiça e látex. Feita para o verão.',
    tamanhos: ['35', '36', '37', '38', '39', '40', '41', '42', '43', '44'],
    preco: null,
    novo: true,
    cores: [
      {
        nome: 'Taupe',
        hex: '#a39684',
        fotos: [
          'img/produtos/birkenstock-arizona-taupe-estudio.jpg',
          'img/fotos/birkenstock.jpg',
          'img/produtos/birkenstock-arizona-taupe-2.jpg',
          'img/produtos/birkenstock-arizona-taupe-3.jpg',
          'img/produtos/birkenstock-arizona-taupe-4.jpg',
        ],
      },
      { nome: 'Preto', hex: '#1a1a1a', fotos: ['img/produtos/birkenstock-arizona-preto-estudio.jpg', 'img/produtos/birkenstock-arizona-preto-1.jpg'] },
      {
        nome: 'Marrom',
        hex: '#6b4a2f',
        fotos: ['img/produtos/birkenstock-arizona-marrom-estudio.jpg', 'img/produtos/birkenstock-arizona-marrom-estudio-2.jpg', 'img/produtos/birkenstock-arizona-marrom-1.jpg', 'img/produtos/birkenstock-arizona-marrom-2.jpg'],
      },
      { nome: 'Branco', hex: '#f3f1ec', fotos: ['img/produtos/birkenstock-arizona-branco-estudio.jpg', 'img/produtos/birkenstock-arizona-branco-estudio-2.jpg', 'img/produtos/birkenstock-arizona-branco-1.jpg'] },
      { nome: 'Rosa', hex: '#e6c4bb', fotos: ['img/produtos/birkenstock-arizona-rosa-estudio.jpg', 'img/produtos/birkenstock-arizona-rosa-estudio-2.jpg', 'img/fotos/grecia-birkenstock.jpg'] },
    ],
  },
  {
    id: 'birkenstock-arizona-eva',
    marca: 'Birkenstock',
    nome: 'Arizona EVA',
    categoria: 'Calçados',
    colecao: 'grecia',
    descricao: 'A Arizona em EVA: leve, resistente à água e fácil de limpar. Feita para a praia e a piscina.',
    tamanhos: ['35', '36', '37', '38', '39', '40', '41', '42', '43', '44'],
    preco: null,
    novo: true,
    cores: [
      { nome: 'Preto', hex: '#1a1a1a', fotos: ['img/produtos/birkenstock-arizona-eva-preto-estudio.jpg'] },
    ],
  },
  {
    id: 'birkenstock-boston',
    marca: 'Birkenstock',
    nome: 'Boston',
    categoria: 'Calçados',
    colecao: '',
    descricao: 'O clog fechado da Birkenstock, em camurça, com palmilha anatômica em cortiça. Vai bem com meia, o ano inteiro.',
    tamanhos: ['35', '36', '37', '38', '39', '40', '41', '42', '43', '44'],
    preco: null,
    novo: false,
    cores: [
      { nome: 'Taupe', hex: '#a39684', fotos: ['img/produtos/birkenstock-boston-taupe-estudio.jpg'] },
      { nome: 'Preto', hex: '#1a1a1a', fotos: ['img/produtos/birkenstock-boston-preto-estudio.jpg', 'img/produtos/birkenstock-boston-preto-estudio-2.jpg', 'img/produtos/birkenstock-boston-preto-1.jpg'] },
    ],
  },

  // ---------------- Saint Clair (linha própria) ----------------
  {
    id: 'sc-camiseta-basica',
    marca: 'Saint Clair',
    nome: 'Camiseta essencial',
    categoria: 'Camisetas',
    colecao: '',
    descricao: 'Camiseta em algodão de toque macio, gola careca reforçada e caimento reto. A base de qualquer guarda-roupa.',
    tamanhos: ['P', 'M', 'G', 'GG'],
    preco: null,
    novo: true,
    cores: [
      {
        nome: 'Branco',
        hex: '#f3f1ec',
        fotos: [
          'img/produtos/sc-camiseta-branco-1.jpg',
          'img/produtos/sc-camiseta-branco-2.jpg',
          'img/produtos/sc-camiseta-branco-3.jpg',
        ],
      },
      {
        nome: 'Preto',
        hex: '#1a1a1a',
        fotos: [
          'img/produtos/sc-camiseta-preto-1.jpg',
          'img/produtos/sc-camiseta-preto-2.jpg',
          'img/produtos/sc-camiseta-preto-3.jpg',
        ],
      },
      {
        nome: 'Areia',
        hex: '#c9a98a',
        fotos: ['img/produtos/sc-camiseta-areia-1.jpg', 'img/produtos/sc-camiseta-areia-2.jpg'],
      },
    ],
  },
  {
    id: 'sc-polo-piquet',
    marca: 'Saint Clair',
    nome: 'Polo em malha texturizada',
    categoria: 'Polos',
    colecao: 'italia',
    descricao: 'Polo de malha leve com textura discreta, gola macia e botões no mesmo tom. Vai do almoço de domingo ao jantar.',
    tamanhos: ['P', 'M', 'G', 'GG'],
    preco: null,
    novo: true,
    cores: [
      { nome: 'Preto', hex: '#1a1a1a', fotos: ['img/produtos/sc-polo-preto-1.jpg', 'img/produtos/sc-polo-preto-2.jpg'] },
      { nome: 'Azul-claro', hex: '#8fb0d6', fotos: ['img/produtos/sc-polo-azul-1.jpg'] },
      { nome: 'Branco', hex: '#f3f1ec', fotos: ['img/produtos/sc-polo-branco-1.jpg'] },
    ],
  },
  {
    id: 'sc-camisa-linho',
    marca: 'Saint Clair',
    nome: 'Camisa de linho',
    categoria: 'Camisas',
    colecao: 'grecia',
    descricao: 'Camisa de linho, fresca e com o amassado natural do tecido. Manga longa para dobrar até o cotovelo.',
    tamanhos: ['P', 'M', 'G', 'GG'],
    preco: null,
    novo: true,
    cores: [
      {
        nome: 'Azul',
        hex: '#2f6fd0',
        fotos: [
          'img/produtos/sc-camisa-linho-azul-1.jpg',
          'img/produtos/sc-camisa-linho-azul-2.jpg',
          'img/produtos/sc-camisa-linho-azul-3.jpg',
        ],
      },
      {
        nome: 'Off-white',
        hex: '#efebe2',
        fotos: [
          'img/produtos/sc-camisa-linho-offwhite-1.jpg',
          'img/produtos/sc-camisa-linho-offwhite-2.jpg',
          'img/produtos/sc-camisa-linho-offwhite-3.jpg',
        ],
      },
    ],
  },
  {
    id: 'sc-camisa-gola-padre',
    marca: 'Saint Clair',
    nome: 'Camisa gola padre',
    categoria: 'Camisas',
    colecao: 'grecia',
    descricao: 'Camisa de linho cru com gola padre. Leve, sem estrutura, feita para o calor.',
    tamanhos: ['P', 'M', 'G', 'GG'],
    preco: null,
    novo: false,
    cores: [
      {
        nome: 'Cru',
        hex: '#e4dccb',
        fotos: ['img/produtos/sc-camisa-gola-padre-1.jpg', 'img/produtos/sc-camisa-gola-padre-2.jpg'],
      },
    ],
  },
  {
    id: 'sc-calca-alfaiataria',
    marca: 'Saint Clair',
    nome: 'Calça de alfaiataria',
    categoria: 'Calças',
    colecao: 'italia',
    descricao: 'Calça de alfaiataria com pregas frontais, cintura média e barra reta. Elegante sem ser formal demais.',
    tamanhos: ['38', '40', '42', '44', '46', '48'],
    preco: null,
    novo: true,
    cores: [
      {
        nome: 'Bege',
        hex: '#c8b08a',
        fotos: [
          { src: 'img/produtos/sc-calca-alfaiataria-bege-1.jpg', foco: 'center 70%' },
          { src: 'img/produtos/sc-calca-alfaiataria-bege-2.jpg', foco: 'center 65%' },
        ],
      },
      { nome: 'Cinza', hex: '#a7a59c', fotos: ['img/produtos/sc-calca-alfaiataria-cinza-1.jpg'] },
      { nome: 'Marrom', hex: '#4a3328', fotos: ['img/produtos/sc-calca-alfaiataria-marrom-1.jpg'] },
      { nome: 'Preto', hex: '#1a1a1a', fotos: ['img/produtos/sc-calca-alfaiataria-preto-1.jpg'] },
    ],
  },
  {
    id: 'sc-calca-linho',
    marca: 'Saint Clair',
    nome: 'Calça de linho',
    categoria: 'Calças',
    colecao: 'grecia',
    descricao: 'Calça em linho com modelagem solta e cós confortável. Combina com camisa aberta e mocassim.',
    tamanhos: ['38', '40', '42', '44', '46', '48'],
    preco: null,
    novo: false,
    cores: [
      {
        nome: 'Off-white',
        hex: '#efebe2',
        fotos: [
          { src: 'img/produtos/sc-calca-linho-offwhite-1.jpg', foco: 'center 70%' },
          'img/produtos/sc-calca-linho-offwhite-2.jpg',
        ],
      },
      {
        nome: 'Verde-oliva',
        hex: '#59603f',
        fotos: [
          'img/produtos/sc-calca-linho-oliva-1.jpg',
          { src: 'img/produtos/sc-calca-linho-oliva-2.jpg', foco: 'center 70%' },
        ],
      },
    ],
  },
  {
    id: 'sc-sueter-trico',
    marca: 'Saint Clair',
    nome: 'Suéter de tricô',
    categoria: 'Malhas',
    colecao: '',
    descricao: 'Suéter em tricô encorpado, gola careca e punhos canelados. Quente na medida para as noites de inverno.',
    tamanhos: ['P', 'M', 'G', 'GG'],
    preco: null,
    novo: true,
    cores: [
      {
        nome: 'Off-white',
        hex: '#efebe2',
        fotos: ['img/produtos/sc-sueter-offwhite-1.jpg', 'img/produtos/sc-sueter-offwhite-2.jpg'],
      },
      { nome: 'Azul', hex: '#3b5e9a', fotos: ['img/produtos/sc-sueter-azul-1.jpg'] },
      { nome: 'Cinza', hex: '#8d8f8c', fotos: ['img/produtos/sc-sueter-cinza-1.jpg'] },
    ],
  },
  {
    id: 'sc-oculos-sol',
    marca: 'Saint Clair',
    nome: 'Óculos de sol',
    categoria: 'Óculos',
    colecao: 'italia',
    descricao: 'Armação em acetato com lentes escuras. Um clássico para a viagem de verão.',
    tamanhos: [],
    preco: null,
    novo: true,
    cores: [
      {
        nome: 'Tartaruga',
        hex: '#8a5a2b',
        fotos: ['img/produtos/sc-oculos-tartaruga-1.jpg', 'img/produtos/sc-oculos-tartaruga-2.jpg'],
      },
      { nome: 'Preto', hex: '#1a1a1a', fotos: ['img/produtos/sc-oculos-preto-1.jpg'] },
    ],
  },
  {
    id: 'sc-bone',
    marca: 'Saint Clair',
    nome: 'Boné aba curva',
    categoria: 'Bonés',
    colecao: '',
    descricao: 'Boné de seis gomos com aba curva e regulagem atrás. Sem estampa, para combinar com tudo.',
    tamanhos: [],
    preco: null,
    novo: false,
    cores: [
      { nome: 'Preto', hex: '#1a1a1a', fotos: ['img/produtos/sc-bone-preto-1.jpg'] },
      { nome: 'Azul', hex: '#2b4f8a', fotos: [{ src: 'img/produtos/sc-bone-azul-1.jpg', foco: '70% center' }] },
      {
        nome: 'Branco e preto',
        hex: '#f3f1ec',
        fotos: [
          'img/produtos/sc-bone-branco-preto-1.jpg',
          'img/produtos/sc-bone-branco-preto-2.jpg',
          'img/produtos/sc-bone-branco-preto-3.jpg',
        ],
      },
    ],
  },
  {
    id: 'sc-mocassim',
    marca: 'Saint Clair',
    nome: 'Mocassim de couro',
    categoria: 'Calçados',
    colecao: 'italia',
    descricao: 'Mocassim em couro liso com tira frontal e solado fino. Calça sem meia, do linho à alfaiataria.',
    tamanhos: ['38', '39', '40', '41', '42', '43', '44'],
    preco: null,
    novo: true,
    cores: [
      {
        nome: 'Marrom',
        hex: '#6b4a2f',
        fotos: ['img/produtos/sc-mocassim-marrom-1.jpg', 'img/produtos/sc-mocassim-marrom-2.jpg'],
      },
      { nome: 'Preto', hex: '#1a1a1a', fotos: ['img/produtos/sc-mocassim-preto-1.jpg'] },
    ],
  },
  {
    id: 'sc-cinto-couro',
    marca: 'Saint Clair',
    nome: 'Cinto de couro',
    categoria: 'Acessórios',
    colecao: '',
    descricao: 'Cinto em couro com fivela de metal e acabamento liso. Para o dia a dia ou com alfaiataria.',
    tamanhos: ['90', '100', '110', '120'],
    preco: null,
    novo: false,
    cores: [
      { nome: 'Preto', hex: '#1a1a1a', fotos: ['img/produtos/sc-cinto-preto-1.jpg'] },
      {
        nome: 'Caramelo',
        hex: '#8b4a2b',
        fotos: ['img/produtos/sc-cinto-caramelo-1.jpg', 'img/produtos/sc-cinto-caramelo-2.jpg'],
      },
    ],
  },
];

// Ordem em que as categorias aparecem nos filtros
// (uma categoria sem peças só aparece quando alguém chega por um link,
//  ex.: a faixa de ícones da página inicial)
const CATEGORIAS = ['Camisetas', 'Polos', 'Camisas', 'Malhas', 'Casacos', 'Calças', 'Calçados', 'Óculos', 'Bonés', 'Acessórios'];

const COLECOES = {
  italia: 'Itália',
  grecia: 'Grécia',
};
