# Site da Lynk

O site é estático. Os arquivos HTML, CSS e JavaScript em `dist/` são editáveis e prontos para publicação.

## Publicar

- **Hospedagem comum** — Envie o conteúdo de `dist/` para a raiz pública de `lynkhq.com.br`. Preserve a estrutura das pastas.
- **Vercel** — Importe a pasta do projeto em um repositório. Selecione “Other”, deixe o comando de build vazio e use `dist` como diretório de saída.
- **Prévia local** — Dentro da pasta do projeto, execute `python3 -m http.server 8000 --directory dist`. Abra `http://localhost:8000/` e `http://localhost:8000/zeca/`.

## Conteúdo e edição

A página institucional fica em `dist/index.html`. O piloto do Zeca fica em `dist/zeca/index.html`. Os botões abrem o WhatsApp comercial da Lynk com uma mensagem editável pelo visitante. A participação e as condições do piloto são combinadas durante a conversa.

Os estilos, o controle de tema, a fonte local, as imagens e o vídeo da capa ficam em `dist/assets/`. A licença da fonte está em `OFL.txt`. O vídeo da capa inicia automaticamente, mudo e em loop, com controle de pausa. A preferência por movimento reduzido abre a página com o vídeo pausado. As transições usam Anime.js distribuído no próprio projeto em assets/vendor. As cinco demonstrações integradas no início do site usam dados fictícios e funcionam no navegador.

## SEO

As duas páginas contêm conteúdo visível em HTML, título, descrição, URL canônica, dados estruturados e metadados para compartilhamento. O domínio de produção configurado é `https://lynkhq.com.br`. Se mudar de domínio, atualize o HTML, `robots.txt` e `sitemap.xml`. Após publicar, o sitemap estará em `https://lynkhq.com.br/sitemap.xml` para envio ao Google Search Console.

## Publicação direta na Vercel

Extraia o ZIP. Na pasta que contém vercel.json, usando Node.js com npm, execute `npx vercel --prod`. Entre na sua conta e selecione o projeto desejado. O site usa o diretório dist, sem build. Confira o endereço vercel.app antes de adicionar o domínio próprio.
