# DELUXCAR - site institucional

Site institucional premium para **DELUXCAR - Funilaria e Pintura**, com foco em conversão pelo WhatsApp.

Stack: **React + Vite + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide React**.
A profundidade da logo é feita com CSS 3D + Framer Motion (sem Three.js/R3F), para manter o efeito leve também no celular.

## Rodar localmente

```powershell
cd "C:\Users\Sandro\Documents\Default Project\DeluxCar"
npm install
npm run dev
```

Abra `http://localhost:5173`.

Build de produção:

```powershell
npm run build
npm run preview
```

## Estrutura

```
DeluxCar/
├── index.html                  # meta tags, Open Graph, JSON-LD, favicon
├── logo-deluxcar.png           # LOGO OFICIAL (fonte única, já enviada)
├── public/
│   ├── logo-deluxcar.png       # cópia sincronizada automaticamente
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/                 # fotos JPG usadas no site
├── scripts/sync-assets.mjs     # copia a logo da raiz para public/
├── src/
│   ├── config/site.ts          # contato, WhatsApp, navegação, comparador
│   ├── data/                   # serviços e galeria
│   ├── components/             # Header, Hero, About, Services, Gallery, etc.
│   ├── App.tsx
│   ├── index.css               # Tailwind + textura carbono, neon, animações
│   └── main.tsx
└── legacy-static/              # versão estática anterior (arquivada)
```

## Logo

A logo original foi preservada, não foi recriada nem alterada. Ela fica na raiz em `logo-deluxcar.png`.

Os scripts `dev` e `build` executam automaticamente `npm run sync-assets`, que copia esse arquivo para `public/logo-deluxcar.png`.
Ao trocar a imagem, substitua o arquivo na raiz e reinicie o dev/build (ou rode `npm run sync:assets`).

Textos visíveis "DELUXCAR" usam o componente `BrandText`, com acabamento cromado 3D e neon pulsante. As logos recebem o mesmo brilho pela classe `.logo-neon`.

## Dados configuráveis

Tudo que pode mudar sem editar componentes está em `src/config/site.ts`:

- `whatsapp.number`: somente dígitos com DDI. Deixe vazio para desativar os links.
- `whatsapp.message`: texto automático: *"Olá! Conheci a DELUXCAR pelo site e gostaria de solicitar um orçamento."*
- `contact.phoneLabel`, `address`, `hours`, `instagramLabel`, `instagramUrl`.
- `beforeAfter`: caminhos das imagens do comparador arrastável.
- `nav`: itens do menu.

> `contact.hours` está como **"A definir"** de propósito: não inventamos horário de funcionamento.
> Os demais dados já tinham sido informados antes; confirme-os antes de publicar.

Se alterar telefone/endereço, atualize também o JSON-LD em `index.html` (está duplicado lá para SEO estático).

## Imagens

As fotos em `public/images/` são JPG otimizados, com direito de uso gratuito (Pexels). Elas servem como base visual enquanto as fotos próprias da DELUXCAR não são enviadas. Para trocar, basta substituir os arquivos mantendo os mesmos nomes:

- `before-after.jpg` e `before-after-before.jpg`: mesmo carro e enquadramento no comparador. O "antes" foi derivado do "depois" com pintura opaca, amassados e arranhões.
- `about-1.jpg` e `about-2.jpg`: preparação da pintura e polimento.
- `gallery-2.jpg` a `gallery-6.jpg`: fotos exibidas na galeria e no lightbox.
- `service-1.jpg` a `service-4.jpg`: fotos dos cards de serviços.
- `og-preview.jpg`: imagem 1200×630 para redes sociais.

Fotos de origem (IDs Pexels): 31138744 (comparador), 6870314 e 37809561 (sobre/OG), 40649187, 35149611, 11139244, 30250199 e 18136808 (galeria), 8478228, 35828170, 8470881 e 28571826 (serviços).

Ao receber fotos reais da oficina, priorize substituir o comparador por um par real do mesmo veículo, no mesmo ângulo e com o mesmo enquadramento.

## SEO

- Meta title/description, Open Graph, Twitter Card, JSON-LD `AutoBodyShop`, favicon com a própria logo.
- `robots.txt` e `sitemap.xml` inclusos.
- Domínio configurado: `https://deluxcargarage.projetosdisruptivos.com.br` em `index.html`, `robots.txt`, `sitemap.xml` e `public/CNAME`.
- O deploy é feito pelo GitHub Actions na branch `main`. O DNS precisa de um registro CNAME apontando `deluxcargarage` para `<usuario>.github.io`.

## Verificações já executadas

- `npm run build`: sucesso (TypeScript + Vite).
- Lighthouse local: **SEO 1.0 - Acessibilidade 1.0 - Boas práticas 1.0**, sem falhas.
- Menu mobile, filtros da galeria, lightbox (inclusive fechar com `Esc`) e links de WhatsApp testados no navegador.
- Sem overflow horizontal e sem erros no console.

---

Desenvolvido por **Projetos Disruptivos**.
