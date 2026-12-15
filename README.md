# Prévia da vitrine (GitHub Pages)

Este repositório contém **apenas a prévia estática** da vitrine, para apresentar o
layout à cliente.

- Serve em: `https://arthhuur.github.io/site.moda/`
- Não roda PHP. O **painel** e a **API** não funcionam aqui — a vitrine usa o
  conteúdo de reserva (`assets/dados-locais.js`).

## Conteúdo desta prévia: EXEMPLO

Para mostrar como o site fica **preenchido**, esta prévia usa dados de exemplo:

- Nome da marca, produtos, preços, tamanhos, cores, história, dúvidas e
  depoimentos são **inventados** apenas para demonstração.
- As fotos em `assets/img/` foram **geradas por IA** e saem marcadas como
  "sample / placeholder". Não são fotos reais da marca.
- Nada aqui deve ser publicado como conteúdo definitivo: o conteúdo real será
  enviado pela cliente e cadastrado pelo painel.

O **site real** (pasta `../public_html/`) continua com os campos reservados
(`[NOME DA MARCA]`, `[INSERIR FOTO DO PRODUTO]`, `[PREÇO]`) até a cliente enviar
os dados. O projeto real (com painel, banco e API) publica-se na **Hostinger**.

## Arquivos

- `index.html`, `assets/estilo.css`, `assets/app.js`, `assets/dados-locais.js`,
  `assets/img/*.jpg`, `robots.txt`.

`index.html`, `estilo.css` e `app.js` são **cópias** dos originais em
`../public_html/`. Só o `dados-locais.js` e a pasta `img/` têm o conteúdo de
exemplo. Para atualizar a prévia após editar o site, copie novamente os arquivos
estáticos para cá e faça um novo commit.
