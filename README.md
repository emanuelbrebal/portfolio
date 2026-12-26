# Portfólio de Emanuel Brebal

Site de uma página em React 19, TypeScript e Vite, com CSS puro.

## Rodar

```bash
npm install
cp .env.example .env     # preencha VITE_CONTACT_EMAIL
npm run dev
npm run build            # checa os tipos e gera dist/
```

## Onde editar

| O quê | Arquivo |
|---|---|
| Projetos: textos, links, prints | `src/projects.tsx` |
| Demais seções | `src/App.tsx` |
| Idiomas | `t("português", "english")` em cada texto; páginas `/` e `/en/` |
| Cores · estilos | `src/styles.css` |
| Currículo | `cv/make_cv.py`, que gera `public/curriculo.pdf` e `public/resume.pdf` |

**Quando um app for ao ar:** preencha `demo` no projeto, em `src/projects.tsx`. O botão "Abrir demonstração" aparece sozinho.

**Quando a `main` de um repositório for atualizada:** apague o segundo argumento de `gh(...)`.

## Publicar na Vercel

1. Add New > Project > importe este repositório (Vite é detectado).
2. Em Environment Variables, crie `VITE_CONTACT_EMAIL`. Sem ela o build falha de propósito.
3. Deploy. Cada push na `main` publica de novo.

Endereço canônico e imagem de compartilhamento usam o domínio da Vercel automaticamente. Com domínio próprio, defina `VITE_SITE_URL`.
