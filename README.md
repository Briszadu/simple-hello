# Phrases de l'Obsession — Quiz

Quiz mobile-first (React + Vite + TypeScript + Tailwind), reconstruit a partir de
"Phrases de l'Obsession — GAMIFICADO v5 ULTRA (Copy Otimizada)" do Atomicat.

Projeto Lovable: https://lovable.dev/projects/cdbf6a46-f4b4-4ece-be6f-4574dcab958f

## Rodar localmente

```sh
npm i
npm run dev
```

## Onde editar

Tudo (textos, perguntas, preco, link de checkout) fica em `src/data/content.ts`.
O link do checkout recebe automaticamente os parametros `utm_*` da URL de entrada.

## Fluxo

Intro -> 5 perguntas (avanco automatico) -> analise -> resultado personalizado com oferta, depoimentos, FAQ e CTA fixo no mobile.
