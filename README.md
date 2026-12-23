# Nesher Calibração

Site institucional da Nesher Calibração: frota de referência para aferição de balanças rodoviárias HS-WIM (pesagem em movimento).

Feito com React + Vite, publicado no Netlify.

## Rodar localmente

Requer Node.js 18 ou superior.

```bash
npm install
npm run dev
```

Abre em http://localhost:5555.

## Editar textos

Todo o conteúdo do site (textos, frota, etapas, números, e-mail, WhatsApp) fica em [`src/content.js`](src/content.js). Dá para alterar sem mexer nos componentes.

Para exibir WhatsApp e telefone, preencha `whatsapp` (somente números, ex.: `5511999999999`) e `telefone` no objeto `empresa`.

Imagens ficam em `public/img/`.

## Estrutura

```
public/          imagens e favicon
src/
  content.js     textos do site
  components/    seções da página (Header, Hero, About, Fleet, Services, Pillars, Faq, Contact, Footer)
  styles.css     estilos
index.html       inclui o formulário oculto usado pelo Netlify Forms
netlify.toml     configuração de build do Netlify
```

## Publicar no Netlify

1. No Netlify: **Add new site → Import an existing project → GitHub** e escolha este repositório.
2. As configurações de build já vêm do `netlify.toml` (`npm run build`, pasta `dist`).
3. Depois do primeiro deploy, ative **Site configuration → Forms → Enable form detection** e faça um novo deploy para o formulário de orçamento passar a receber envios.
4. Para o domínio próprio, use **Domain management → Add a domain**.

Cada push na branch `main` publica o site automaticamente.
