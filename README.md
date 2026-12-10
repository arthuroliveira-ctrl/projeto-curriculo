# Gerador de Currículo e Perfil do LinkedIn

Página que transforma um formulário em **um currículo formatado, sugestões para o perfil do LinkedIn e dicas de melhoria**, tudo no navegador, sem enviar seus dados para nenhum servidor.

🇺🇸 [English below](#english)

## Como funciona

1. Você preenche nome, cargo desejado, objetivo, experiências, formação, habilidades, idiomas e certificações.
2. O JavaScript monta na hora três abas:
   - **Currículo**: pronto para imprimir ou salvar em PDF.
   - **LinkedIn**: sugestão de headline e de texto para o "Sobre".
   - **Dicas de melhoria**: pontos para fortalecer o currículo.

## Tecnologias

HTML5 · CSS3 · JavaScript puro (manipulação do DOM, template strings, impressão com `window.print()`)

## Como rodar

```bash
git clone https://github.com/arthuroliveira-ctrl/projeto-curriculo.git
cd projeto-curriculo/projeto
# abra index.html no navegador
```

## Estrutura

```
projeto/
├── index.html   # formulário e área de resultado
├── style.css    # estilos
└── script.js    # geração do currículo, do LinkedIn e das dicas
```

---

<a id="english"></a>
## 🇺🇸 English

A single-page tool that turns a form into **a formatted résumé, LinkedIn profile suggestions (headline and "About") and improvement tips**. Everything runs in the browser: no data leaves your machine.

Built with plain HTML, CSS and vanilla JavaScript. To run it, clone the repo and open `projeto/index.html` in a browser. The résumé can be printed or saved as PDF.
