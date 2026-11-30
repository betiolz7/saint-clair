<div align="center">

# 🕊️ Saint Clair

**Vitrine online de uma loja de moda: catálogo com fotos por cor, filtros e compra direto pelo WhatsApp.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Spotify](https://img.shields.io/badge/Spotify-iFrame%20API-1DB954?logo=spotify&logoColor=white)](https://developer.spotify.com/documentation/embeds)
[![Vercel](https://img.shields.io/badge/deploy-Vercel-000000?logo=vercel&logoColor=white)](https://saint-clair.vercel.app)

[**🌐 Ver online**](https://saint-clair.vercel.app)

<br>

<img src="docs/img/home.jpg" width="900" alt="Página inicial da Saint Clair com a coleção Itália & Grécia">

</div>

---

## ✨ Sobre

A **Saint Clair** é uma loja de moda com a identidade *"atemporal por essência"*: azul-marinho, branco e títulos em fonte serifada. O site é a vitrine da loja. O cliente navega pelo catálogo, escolhe a peça, a cor e o tamanho, e cai direto numa conversa no WhatsApp com a mensagem pronta.

É um site estático, **sem build e sem dependências**: HTML, CSS e JavaScript puro. O catálogo inteiro fica em um único arquivo, fácil de editar por quem não programa.

## 🚀 Funcionalidades

| | |
|---|---|
| 🛍️ **Catálogo** | Filtros por categoria, cor e coleção, além de ordenação. Os filtros ficam na URL, então dá para compartilhar o link de uma busca |
| 🎨 **Cores e galeria** | Cada cor tem as próprias fotos. A galeria troca ao escolher a cor, com miniaturas e contador |
| 💬 **Compra pelo WhatsApp** | O botão abre a conversa com peça, cor e tamanho já escritos |
| 🧭 **Categorias com ícones** | Faixa de ícones na home leva direto a cada categoria. Categoria sem peças mostra um convite para encomendar |
| 🌴 **Coleções** | Itália e Grécia, cada uma com o próprio filtro no catálogo |
| 🎵 **Música ambiente** | Botão que toca a playlist da loja no Spotify (ou MP3 próprios) e continua tocando enquanto o cliente navega, sem recarregar a página |
| 🧱 **Navbar transparente** | Sobre a foto de capa fica transparente e vira sólida ao rolar, com menu em tela cheia |
| 📱 **Responsivo** | Pensado primeiro para o celular |

## 📸 Telas

<table>
  <tr>
    <td width="50%"><img src="docs/img/catalogo.jpg" alt="Catálogo com filtros por categoria, cor e coleção"></td>
    <td width="50%"><img src="docs/img/produto.jpg" alt="Página da peça com cores, tamanhos e botão de compra pelo WhatsApp"></td>
  </tr>
  <tr>
    <td align="center"><sub>Catálogo com filtros</sub></td>
    <td align="center"><sub>Página da peça: cor, tamanho e compra pelo WhatsApp</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/img/home-categorias.jpg" alt="Faixa de ícones de categoria na página inicial"></td>
    <td width="50%"><img src="docs/img/sobre.jpg" alt="Página Sobre"></td>
  </tr>
  <tr>
    <td align="center"><sub>Categorias com ícones na home</sub></td>
    <td align="center"><sub>Página Sobre</sub></td>
  </tr>
</table>

<p align="center">
  <img src="docs/img/celular-home.jpg" width="260" alt="Página inicial no celular">
  &nbsp;&nbsp;&nbsp;
  <img src="docs/img/celular-produto.jpg" width="260" alt="Página da peça no celular">
  <br><sub>No celular</sub>
</p>

## 🛠️ Stack

- **Front:** HTML5, CSS3 (custom properties, grid, `clamp()`), JavaScript puro
- **Música:** Spotify iFrame API, carregada só no primeiro clique, com Media Session para MP3
- **Ícones:** [Phosphor Icons](https://phosphoricons.com) (MIT) e [Simple Icons](https://simpleicons.org) (CC0), em SVG inline
- **Deploy:** Vercel, direto do GitHub

## 💡 Decisões

- **Sem build:** qualquer pessoa edita o site e sobe no GitHub. Não tem `npm install` nem etapa de compilação
- **Catálogo num arquivo só:** todas as peças ficam em [`js/produtos.js`](js/produtos.js), com instruções no topo do arquivo
- **Navegação suave só com a música ligada:** com a música tocando, os links trocam o conteúdo da página sem recarregar, para o som não parar. Com a música desligada, os links funcionam normalmente
- **WhatsApp em vez de checkout:** a venda é pessoal, então o site leva o cliente para a conversa com tudo o que o vendedor precisa saber

## 📁 Estrutura

```
├── index.html          # Página inicial
├── produtos.html       # Catálogo com filtros
├── produto.html        # Página da peça (?id=...&cor=...)
├── sobre.html          # Sobre a loja
├── atendimento.html    # Como comprar, FAQ e contato
├── css/style.css
├── js/
│   ├── produtos.js     # Catálogo: peças, cores, fotos e tamanhos
│   ├── main.js         # Páginas, filtros, galeria e WhatsApp
│   └── musica.js       # Botão de música (Spotify ou MP3)
├── img/                # Logo, fotos e fotos das peças
└── musica/             # MP3 opcionais
```

## 💻 Rodando localmente

Não precisa instalar nada. Basta servir a pasta:

```bash
git clone https://github.com/betiolz7/saint-clair.git
cd saint-clair
npx serve .
```

Ou abra o `index.html` com a extensão **Live Server** do VS Code.

## ✏️ Editando

| O que | Onde |
|---|---|
| Adicionar ou editar uma peça | [`js/produtos.js`](js/produtos.js): copie um bloco `{ ... }` e troque os dados |
| Número do WhatsApp | Topo de [`js/main.js`](js/main.js) |
| Playlist ou MP3 | Topo de [`js/musica.js`](js/musica.js) |
| Endereço e horário | Procure por `EDITAR` nos arquivos `.html` |

---

<div align="center">
<sub>Desenvolvido por <a href="https://github.com/betiolz7">betiolz7</a></sub>
</div>
