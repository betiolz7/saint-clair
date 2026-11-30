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
      { nome: 'Branco', hex: '#f3f1ec', fotos: ['img/fotos/rl-camisa.jpg'] },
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
          'img/fotos/birkenstock.jpg',
          'img/produtos/birkenstock-arizona-taupe-2.jpg',
          'img/produtos/birkenstock-arizona-taupe-3.jpg',
          'img/produtos/birkenstock-arizona-taupe-4.jpg',
        ],
      },
      { nome: 'Preto', hex: '#1a1a1a', fotos: ['img/produtos/birkenstock-arizona-preto-1.jpg'] },
      {
        nome: 'Marrom',
        hex: '#6b4a2f',
        fotos: ['img/produtos/birkenstock-arizona-marrom-1.jpg', 'img/produtos/birkenstock-arizona-marrom-2.jpg'],
      },
      { nome: 'Branco', hex: '#f3f1ec', fotos: ['img/produtos/birkenstock-arizona-branco-1.jpg'] },
      { nome: 'Rosa', hex: '#e6c4bb', fotos: ['img/fotos/grecia-birkenstock.jpg'] },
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
      { nome: 'Preto', hex: '#1a1a1a', fotos: ['img/produtos/birkenstock-boston-preto-1.jpg'] },
    ],
  },
];

// Ordem em que as categorias aparecem nos filtros
// (categorias sem peças só aparecem nos filtros quando alguém chega por um link,
//  ex.: a faixa de ícones da página inicial)
const CATEGORIAS = ['Camisetas', 'Polos', 'Camisas', 'Malhas', 'Casacos', 'Calças', 'Calçados', 'Óculos', 'Bonés', 'Acessórios'];

const COLECOES = {
  italia: 'Itália',
  grecia: 'Grécia',
};
