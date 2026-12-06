# CoddersMFM · Portfólio

Sites, cardápios, lojas e sistemas sob medida para pequenos negócios.
O portfólio fica na raiz (`index.html`), a galeria com todos os sites (inclusive os que estão só na Hostinger) fica em `galeria/`, e cada site fica em `projetos/<nome>/`.

## Projetos

| Site | Segmento | O que mudou na repaginada (dez/2026) |
|---|---|---|
| [Village Artesanal Burguer](projetos/village-burguer/) | Gastronomia | Refeito do zero: cardápio com sacola e pedido pronto no WhatsApp, status "aberto agora" |
| [Theodoro Pratas](projetos/theodoro-pratas/) | Varejo | Refeito do zero: vitrine com filtros, sacola, entrega e fechamento pelo WhatsApp |
| [Santa Bárbara Resort Residence](projetos/santa-barbara-resort/) | Imobiliário | Refeito do zero: um modelo para 5 corretores (Sabrina, Fabiana, Rafael, Luci, Kemy) + página da equipe |
| [Lumera Evolux](projetos/lumera-evolux/) | Tecnologia | Refeito do zero: identidade nova e briefing pelo WhatsApp |
| [Matilha Tattoo](projetos/matilha-tattoo/) | Beleza e estética | Imagens mais leves, SEO e compartilhamento |
| [Forma 3D Studio](projetos/forma3d-studio/) | Varejo | Catálogo com reserva em `products.json` quando a API PHP não está disponível |
| [Açaí da Nove](projetos/acai-da-nove/) | Gastronomia | Página de 1,7 MB para 120 KB (imagens base64 viraram WebP) |
| [Brothers Barbershop](projetos/brothers-barbershop/) | Barbearia | Imagens otimizadas, SEO |
| [Aldenaire & Partners](projetos/aldenaire-barbershop/) | Barbearia | SEO, acessibilidade |
| [Dom Bigode](projetos/dom-bigode/) | Barbearia | Entrada da fila digital |
| [Aurelia Capilar](projetos/aurelia-capilar/) | Beleza e estética | Tailwind compilado (antes dependia do CDN e quebrava) |
| [Leandro Lima](projetos/leandro-filmmaker/) | Serviços | Fotos de 84 MB para 2,4 MB |
| [Helena Albuquerque Advocacia](projetos/helena-advocacia/) | Serviços | SEO e ícone |
| [Raiz](projetos/raiz-cardapio/) | Gastronomia | SEO e ícone |

Também estão em `projetos/`, publicados como estavam na pasta de trabalho (só otimizados): [Equipe Mavericks](projetos/equipe-mavericks/), [BarberPro](projetos/barberpro/) e o [portfólio pessoal do Fellipe](projetos/fellipe-farias/).

Em todos: `lang`, descrição e Open Graph para Google e WhatsApp, favicon, `loading="lazy"` e `alt` nas imagens, e um atalho de volta para o portfólio.

## Fora do repositório

Sistemas com login ou banco de dados (Codders CRM, Codders Radar, Vitta Radar, Robô de Leads, painel do Dom Bigode, admin do Nerivaldo, Imports Barber, Toman) não estão aqui porque guardam senhas e dados de clientes. Eles aparecem no portfólio só como produtos.

## Publicar no GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → Branch `main`, pasta `/ (root)`.
O site fica em `https://farias000.github.io/portifoliofarias/`.

## Incluir um projeto novo

1. Copie a pasta do site para `projetos/<nome>/` (com `index.html`).
2. Adicione um item em `assets/projetos.js`.
3. Coloque as capturas em `assets/shots/<nome>-d.webp` (1200×750) e `<nome>-m.webp` (390×844).

Os projetos de estudo antigos estão em [`legado/`](legado/).
