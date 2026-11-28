# Delux Car Garage — site oficial (versão local)

Site institucional estático, responsivo e otimizado para SEO local em Trindade - GO.
Sem frameworks, sem build e sem dependências em runtime — é só abrir o `index.html`.

## Rodar localmente

Duas opções:

1. Abrir `index.html` direto no navegador.
2. Recomendado (evita bloqueios de iframe/mapa em `file://`):

```powershell
cd "C:\Users\Sandro\Documents\Default Project\DeluxCar"
python -m http.server 8080
```

Acesse `http://localhost:8080`.

## Estrutura

```
DeluxCar/
├── index.html                  # páginas, SEO, Schema.org e conteúdo
├── logo-deluxcar.png           # PLACEHOLDER da logo (trocar pela oficial)
├── assets/
│   ├── css/style.css           # tema, 3D, responsividade
│   ├── js/main.js              # tilt, partículas, slider e menu
│   └── img/
│       ├── og-preview.jpg      # PLACEHOLDER da imagem Open Graph
│       ├── antes.svg           # PLACEHOLDER do "antes"
│       ├── depois.svg          # PLACEHOLDER do "depois"
│       └── galeria-1..6.svg    # PLACEHOLDERs da galeria
└── tools/generate_placeholders.py  # gerador dos placeholders (Pillow)
```

## ⚠️ Antes de publicar

1. **Logo oficial:** substitua `logo-deluxcar.png` pelo arquivo real da oficina, mantendo o mesmo nome.
2. **Fotos reais:** troque `assets/img/antes.svg`, `assets/img/depois.svg` e `galeria-1..6.svg`
   por JPG/WebP reais. Mantenha a proporção 16:9 ou ajuste o `aspect-ratio` no CSS.
   - Para o comparador, use duas fotos do **mesmo ângulo/enquadramento** para o efeito ficar convincente.
   - Troque também os `alt` das imagens e o texto dos placeholders.
3. **Open Graph:** substitua `assets/img/og-preview.jpg` por uma imagem real 1200x630 e
   atualize as URLs absolutas (`og:image`, `twitter:image`, `canonical`, `@id` do JSON-LD)
   para o domínio final.
4. **Google Maps:** o iframe já aponta para o endereço informado. Confira se o pin caiu no
   ponto exato; se necessário, gere o link "Compartilhar → Incorporar um mapa" e troque o `src`.
5. **Avaliação 5.0:** o selo está visível no hero. No JSON-LD, `aggregateRating` foi omitido
   de propósito para não inventar `reviewCount`. Adicione-o quando o número real de avaliações
   estiver confirmado (Google exige `ratingValue` + `reviewCount`).
6. **Telefone/WhatsApp e Instagram:** já configurados com `(62) 99238-0125` e `@delux_car_oficial`.

## Regenerar placeholders

```powershell
pip install pillow
python tools/generate_placeholders.py
```

## Git

O repositório já foi iniciado e commitado localmente.

```powershell
git status
git add .
git commit -m "Ajustes no site Delux Car Garage"
```

## Performance e acessibilidade

- CSS e JS próprios, sem bibliotecas 3D pesadas: o efeito usa `perspective` + `transform` e
  `requestAnimationFrame` com no máximo uma atualização por frame.
- Animações respeitam `prefers-reduced-motion`.
- slider "antes e depois" é arrastável com mouse/toque e operável por teclado
  (setas, Page Up/Down, Home/End) via `role="slider"`.
- menu, logo e mapa têm fallbacks/estados acessíveis; imagens da galeria são `loading="lazy"`.

---

Desenvolvido por **Projetos Disruptivos**.
