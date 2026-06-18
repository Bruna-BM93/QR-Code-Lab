# Laboratório PD&I de IA Generativa — Landing Page

Landing page imersiva (tema escuro, fundo fluido WebGL) do primeiro Laboratório de
Pesquisa, Desenvolvimento e Inovação em IA Generativa do Brasil.

## Deploy no Vercel (recomendado)

### Opção A — Upload direto pela interface (sem terminal)

1. Acesse [vercel.com](https://vercel.com) e faça login.
2. Clique em **"Add New… → Project"**.
3. Escolha **"Import Third-Party Git Repository"** → conecte ao GitHub.
4. No GitHub, crie um repositório novo em [github.com/new](https://github.com/new):
   - Nome: `landing-lab-ia` (ou o que preferir)
   - Visibilidade: *Public* ou *Private*
   - Clique em **Create repository**
5. Na tela do repositório vazio, clique em **"uploading an existing file"**.
6. Arraste **todos os arquivos** da pasta deste zip → **Commit changes**.
7. Volte ao Vercel → selecione o repositório recém-criado → **Deploy**.

Em menos de 1 minuto a página fica no ar em `https://landing-lab-ia.vercel.app`.

### Opção B — Via terminal (mais rápido)

```bash
# 1. Descompacte o zip e entre na pasta
cd landing-lab-ia

# 2. Inicie o git e faça o primeiro commit
git init
git add .
git commit -m "Landing page Laboratório IA Generativa"
git branch -M main

# 3. Crie o repositório no GitHub e faça o push
git remote add origin https://github.com/SEU-USUARIO/landing-lab-ia.git
git push -u origin main

# 4. Importe no Vercel
# Acesse vercel.com → New Project → selecione o repositório → Deploy
```

## Estrutura do projeto

```
index.html                           ← Arquivo principal (standalone, pronto para Vercel)
Laboratório IA Generativa.html       ← Versão de desenvolvimento (editor)
app/
  fluid.jsx                          ← Fundo fluido WebGL (Three.js)
  sections.jsx                       ← Header, seções e rodapé
  main.jsx                           ← App, Tweaks, render
  assets-data.js                     ← Imagens e vídeos embutidos (data URIs)
tweaks-panel.jsx                     ← Painel de ajustes
public/
  images/equipe-lab.jpg
  videos/                            ← Vídeos de cases
```

## Como rodar localmente

O `index.html` abre direto no navegador — sem build, sem servidor.

Para a versão de desenvolvimento (`Laboratório IA Generativa.html`):

```bash
python3 -m http.server 8000   # ou: npx serve .
```
