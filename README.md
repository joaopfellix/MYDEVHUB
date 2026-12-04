# My Dev Hub

Site profissional de João Félix, desenvolvedor web em Itumbiara-GO. Reúne os projetos que estão no ar, os serviços oferecidos e os canais de contato.

**No ar em [mydevhub.club](https://mydevhub.club)**

## Projetos apresentados

| Projeto | O que é | Destaques |
| --- | --- | --- |
| [Radar](https://radar.mydevhub.club) | Plataforma que encontra comércios sem site e gera o site com IA, produto próprio | Busca por nicho e região, site gerado por IA e publicado num link, mapa do Brasil em 3D no navegador. Em pré-lançamento |
| [Nexus Mídia](https://nexusmidia.club) | Painel de serviços para redes sociais | Login e banco de dados no Supabase, Pix integrado, envio automático de pedidos e estorno automático |
| [Point Cut](https://pointcut.club) | Site e área do cliente de uma barbearia em Itumbiara | Agendamento em tempo real e planos mensais de assinatura |
| [Sorteio Certo](https://sorteiocerto.com) | Sorteador para Instagram, produto próprio | Sorteio auditável com link público de conferência, certificado em PDF e Pix dentro do site. [Código aberto](https://github.com/joaopfellix/sorteiocerto) |

## Como o site é feito

HTML, CSS e JavaScript puros, sem framework e sem etapa de build. O que está no repositório é exatamente o que vai para o ar.

- **Leve por escolha**: nenhuma dependência para instalar, fontes hospedadas no próprio site e imagens em WebP.
- **Segurança**: política de segurança de conteúdo (CSP) em todas as páginas, sem estilos embutidos no HTML e com scripts só das origens liberadas.
- **Privacidade**: os scripts de medição só carregam depois que o visitante aceita os cookies.
- **SEO local**: páginas por serviço e por cidade, dados estruturados (schema.org), sitemap e endereços canônicos.
- **Acessível no celular primeiro**: o layout é pensado para a tela pequena e depois ampliado.

## Estrutura

```
index.html                      página inicial
servicos/                       serviços e preços
portfolio/                      projetos em detalhe
sobre/  contato/  privacidade/  páginas institucionais
criacao-de-sites-itumbiara/     página de SEO local
site-para-barbearia/  cardapio-digital/  site-para-loja/  site-para-clinica/
                                páginas por tipo de negócio
demo/                           site de demonstração (hamburgueria fictícia)
assets/css/                     site.css (base) e work.css (projetos)
assets/js/                      site.js (interações), shader.js (fundo animado),
                                track.js (medição com consentimento)
assets/img/  assets/fonts/      imagens e fontes
sitemap.xml  robots.txt  CNAME
```

O cabeçalho e o rodapé são repetidos em cada página. Ao mudar um deles, mude em todas.

## Rodar no computador

```bash
git clone https://github.com/joaopfellix/MYDEVHUB.git
cd MYDEVHUB
python3 -m http.server 8000
```

Depois abra http://localhost:8000.

## Publicação

O site é publicado pelo GitHub Pages a partir do branch `main`, no domínio próprio definido em `CNAME`. Toda mudança entra por pull request e vai ao ar sozinha depois de aprovada.

## Contato

- Site: [mydevhub.club/contato](https://mydevhub.club/contato/)
- GitHub: [@joaopfellix](https://github.com/joaopfellix)

---

© João Félix. O código pode ser lido como referência. Textos, imagens e marca My Dev Hub não podem ser reutilizados sem autorização.
