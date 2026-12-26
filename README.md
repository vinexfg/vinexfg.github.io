# vinexfg.github.io

Portfólio de Vinicius Almeida em React e Vite.

Com Node.js 24, execute `npm ci` e `npm run dev` para editar localmente. Use `npm run build` para gerar `dist/` e `npm run preview` para conferir o build.

O fluxo em `.github/workflows/pages.yml` publica `dist/` em `https://vinexfg.github.io/` quando o GitHub Pages usa **GitHub Actions** como fonte em **Settings → Pages → Build and deployment**. A pasta `public/` preserva os endereços de imagens, certificados e currículo.

## Estrutura

```
index.html              página única do portfólio
src/                    código React
  components/           um arquivo por seção e por efeito
  styles.css            todo o visual
  projects.js           dados dos projetos
  smallProjects.js      dados da seção "Pequenos projetos"
  navigation.js         itens do menu
public/                 copiado como está para o site
  assets/
    projetos/           capturas, uma pasta por projeto
    livros/             capas do carrossel
    retrato/            foto usada no hero
    social/             imagem de compartilhamento (og-image)
  certificados/         PDFs dos certificados
  curriculo/            página do currículo e o PDF para baixar
  projeto/              páginas de estudo de caso, uma por projeto
  fonts/                fontes servidas pelo próprio site
  favicon-32.png        ícone da aba
  favicon-180.png       ícone da tela inicial
scripts/                utilitários (baixa as fontes do Google)
curriculo-fonte/        HTML e PDF de origem do currículo (não vai para o site)
```
