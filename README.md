# Seu Portfólio — Dev Edition 🖥️

Um portfólio pessoal de página única, com tema escuro, gradiente neon e uma vibe de terminal/editor de código. HTML + CSS + JS puro — sem build, sem dependências, sem npm install.

## Como rodar

Só abrir o arquivo no navegador:

- **Mais simples:** dê duplo clique em `index.html`.
- **Alternativa (recomendada):** rode um servidor local pra evitar qualquer restrição do navegador com `file://`:
  ```bash
  cd portfolio
  python3 -m http.server 8000
  ```
  Depois acesse `http://localhost:8000` no navegador.

## Como personalizar

Tudo o que importa está em **um único lugar**: o objeto `CONFIG` dentro da tag `<script>`, perto do final do `index.html`. Procure por:

```js
const CONFIG = {
  name: "Seu Nome",
  ...
```

Edite os campos:

| Campo | O que é |
|---|---|
| `name`, `handle`, `role` | Nome, "@usuário" da navbar, e seu cargo/título |
| `typedLines` | As frases que aparecem digitando no terminal do topo |
| `bio` | Array com os parágrafos da seção "Sobre" |
| `stats` | Números de destaque (anos de experiência, projetos, etc.) |
| `skills` | Categorias e itens da sua stack técnica |
| `projects` | Seus projetos — adicione, remova ou edite itens livremente |
| `contact` | Email, GitHub e LinkedIn |

Depois de editar, é só salvar e atualizar a página no navegador — não precisa recompilar nada.

### Dica
Cada projeto tem um campo `status` que pode ser `"live"`, `"wip"` ou `"archived"` — isso muda a cor e o texto da etiqueta automaticamente.

## Estrutura visual

- **Hero**: janela de terminal com efeito de digitação + seu nome em gradiente
- **Sobre**: bio + estatísticas
- **Skills**: visual de "stack.json", agrupado por categoria
- **Projetos**: cards estilo aba de editor de código, com hash de commit fictício
- **Contato**: prompt de terminal com links sociais

## Customizações fáceis de ir além

- Trocar as cores do gradiente: edite `--cyan`, `--violet`, `--pink` no topo do `<style>`.
- Trocar as fontes: as três fontes (Space Grotesk, Inter, JetBrains Mono) vêm do Google Fonts — troque o link `<link href="https://fonts.googleapis.com/...">` se quiser outras.
- Adicionar uma foto: insira uma `<img>` dentro de `.hero-main`, antes do `<h1>`.

Respeita `prefers-reduced-motion`, tem foco visível pro teclado, e é responsivo até telas de celular.

Bom código! 🚀
