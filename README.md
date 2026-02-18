# Sol Dance — Site Institucional

Site institucional da escola de dança Sol Dance, feito em **React** (Vite), responsivo e com paleta em rosa claro.

## Como editar o conteúdo

Todas as informações editáveis estão em **`src/data/siteData.js`**:

- Nome da empresa e caminho da logo
- Frases do hero, Quem Somos e seções
- WhatsApp e Instagram
- Endereços
- Lista de danças (nome, descrição, ícone)

Para trocar a logo: coloque sua imagem em `public/logo.png` ou altere `logoPath` em `siteData.js` (ex.: URL ou outro caminho).

## Desenvolvimento

```bash
npm install
npm run dev
```

Acesse [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview   # visualizar build localmente
```

## Docker

**Com Docker Compose (recomendado):**

```bash
docker compose up -d --build
```

**Sem Docker Compose:**

```bash
docker build -t soldance .
docker run -p 80:80 soldance
```

Acesse [http://localhost](http://localhost).

## Tecnologias

- React 19 + Vite 6
- Tailwind CSS
- Sem backend
