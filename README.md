# GameSense AI

Sistema web de analise preditiva de futebol com IA local em JavaScript.

## Online

Quando o deploy do GitHub Pages estiver ativo, o projeto fica disponivel em:

https://codynovalabs.github.io/iawc/

## Rodar localmente

Como o projeto e estatico, basta abrir `index.html` no navegador ou servir a pasta:

```bash
python -m http.server 8000
```

Depois acesse:

```text
http://127.0.0.1:8000/
```

## Deploy

Para publicar pelo GitHub Pages:

1. Abra `Settings` no repositorio.
2. Entre em `Pages`.
3. Em `Build and deployment`, selecione `Deploy from a branch`.
4. Escolha branch `main` e pasta `/ (root)`.
5. Salve.
