# DELUXCAR — site institucional

Site institucional premium para **DELUXCAR — Funilaria e Pintura**, com foco em conversão pelo WhatsApp.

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
├── logo-deluxcar.png           # LOGO OFICIAL (fonte única — já enviada)
├── public/
│   ├── logo-deluxcar.png       # cópia sincronizada automaticamente
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/                 # imagens provisórias (SVG + OG JPG)
├── scripts/sync-assets.mjs     # copia a logo da raiz para public/
├── src/
│   ├── config/site.ts          # contato, WhatsApp, navegação
│   ├── data/                   # serviços e galeria
│   ├── components/             # Header, Hero, About, Services, Gallery, etc.
│   ├── App.tsx
│   ├── index.css               # Tailwind + textura carbono, neon, animações
│   └── main.tsx
├── tools/generate_placeholders.py
└── legacy-static/              # versão estática anterior (arquivada)
```

## Logo

A logo original foi preservada — não foi recriada nem alterada. Ela fica na raiz em `logo-deluxcar.png`.

Os scripts `dev` e `build` executam automaticamente `npm run sync-assets`, que copia esse arquivo para `public/logo-deluxcar.png`.
Ao trocar a imagem, substitua o arquivo na raiz e reinicie o dev/build (ou rode `npm run sync:assets`).

## Dados configuráveis

Tudo que pode mudar sem editar componentes está em `src/config/site.ts`:

- `whatsapp.number` — somente dígitos com DDI; deixe vazio para desativar os links.
- `whatsapp.message` — texto automático: *"Olá! Conheci a DELUXCAR pelo site e gostaria de solicitar um orçamento."*
- `contact.phoneLabel`, `address`, `hours`, `instagramLabel`, `instagramUrl`.
- `nav` — itens do menu.

> `contact.hours` está como **"A definir"** de propósito: não inventamos horário de funcionamento.
> Os demais dados já tinham sido informados antes; confirme-os antes de publicar.

Se alterar telefone/endereço, atualize também o JSON-LD em `index.html` (está duplicado lá para SEO estático).

## Imagens provisórias

As imagens em `public/images/` são SVGs escuros com iluminação vermelha/dourada, criados apenas para demonstrar o layout. Substitua por fotos reais mantendo os mesmos nomes:

- `about-1.svg`, `about-2.svg`
- `service-1.svg` … `service-6.svg`
- `gallery-1.svg` … `gallery-6.svg` (`gallery-1` é o antes/depois)
- `og-preview.jpg` — imagem 1200×630 para redes sociais

Para regenerar os placeholders:

```powershell
pip install pillow
python tools/generate_placeholders.py
```

## SEO

- Meta title/description, Open Graph, Twitter Card, JSON-LD `AutoBodyShop`, favicon com a própria logo.
- `robots.txt` e `sitemap.xml` inclusos.
- **Antes de publicar:** troque `https://deluxcar.com.br` em `index.html`, `robots.txt` e `sitemap.xml` pelo domínio real.

## Verificações já executadas

- `npm run build` — sucesso (TypeScript + Vite).
- Lighthouse local: **SEO 1.0 • Acessibilidade 1.0 • Boas práticas 1.0**, sem falhas.
- Menu mobile, filtros da galeria, lightbox (inclusive fechar com `Esc`) e links de WhatsApp testados no navegador.
- Sem overflow horizontal e sem erros no console.

---

Desenvolvido por **Projetos Disruptivos**.
