# PROJETO_LANDING_SAAS

## Objetivo

Criar uma landing page profissional no estilo SaaS para divulgacao e venda de produto, com foco em saude da mulher, usando `HTML + CSS + JavaScript`, com execucao local via Bun no WSL e estrutura pronta para publicacao futura em provedor na nuvem.

## Fonte unica de conteudo

- Arquivo de referencia obrigatorio: `textos/texto exemplo`
- Todo o conteudo textual da landing deve ser mantido de forma literal, completa e sem simplificacao.

## Restricoes de conteudo

- Nao inventar sessoes editoriais extras.
- Nao inventar textos promocionais adicionais.
- Nao resumir, reescrever ou simplificar o conteudo base.
- Preservar integralmente todos os itens literais do texto de referencia, incluindo titulos, subtitulos, CTAs, listas, FAQ, microcopy, campos e consentimento.
- Arquivos tecnicos necessarios para a entrega podem e devem ser criados.

## Stack obrigatoria

- `HTML`
- `CSS`
- `JavaScript`
- `Bun` para servidor local no WSL

## Fases de entrega

### Fase 1 — Base tecnica local

- Criar `index.html`
- Criar `style.css`
- Criar `script.js`
- Criar `server.js`
- Criar `package.json`
- Configurar servidor estatico simples com Bun

### Fase 2 — Estrutura literal do conteudo

- Montar a landing em HTML semantico usando apenas as secoes existentes no texto-base:
  - Hero / Primeira dobra
  - Problema
  - Solucao
  - Para quem e
  - Beneficios principais
  - Como funciona
  - Diferenciais
  - Confianca e seguranca
  - Bloco emocional / manifesto
  - CTA final
  - FAQ
  - Sugestoes de microcopy

### Fase 3 — Direcao visual e assets

- Criar identidade visual SaaS premium
- Criar layout moderno e responsivo
- Produzir imagens e elementos graficos leves
- Priorizar SVG, formas CSS e composicoes estaticas

### Fase 4 — Interacoes

- Navegacao suave por ancoras
- FAQ expansivel em JavaScript
- Formulario da lista de espera com validacao no navegador
- Feedback visual local sem backend real
- Acessibilidade basica

### Fase 5 — Refinamento e validacao

- Ajustar desktop, tablet e mobile
- Revisar hierarquia visual, espacamento e consistencia
- Validar integridade literal do conteudo
- Validar execucao local com Bun no WSL
- Manter estrutura pronta para futura publicacao em nuvem

## Arquivos previstos

- `ESPECIFICAÇÕES/PROJETO_LANDING_SAAS.md`
- `index.html`
- `style.css`
- `script.js`
- `server.js`
- `package.json`
- `assets/` para imagens e elementos graficos da landing

## Criterios de aceite

- `~/.bun/bin/bun run start` deve servir a landing localmente no WSL
- A pagina deve carregar sem dependencia de backend
- Todo o conteudo de `textos/texto exemplo` deve estar presente de forma literal e completa
- Nenhuma secao editorial adicional deve ser criada
- O layout deve funcionar em mobile e desktop
- Os CTAs devem navegar corretamente
- O FAQ deve expandir e recolher corretamente
- O formulario deve validar no navegador e mostrar feedback local sem envio real

## Comandos locais de execucao com Bun no WSL

```bash
cd "/mnt/c/Users/User/Desktop/Design de Ecossistemas/DMHealth/Exemplo VibeCoding Samira"
~/.bun/bin/bun install`r`n~/.bun/bin/bun run start
```

Para modo de desenvolvimento com recarga automatica:

```bash
cd "/mnt/c/Users/User/Desktop/Design de Ecossistemas/DMHealth/Exemplo VibeCoding Samira"
~/.bun/bin/bun run dev
```

## Defaults fechados para implementacao

- A restricao sobre nao inventar vale para conteudo editorial, nao para arquivos tecnicos.
- O servidor local sera Bun sem framework.
- O formulario sera validado no navegador e nao enviara dados para backend nesta etapa.
- Os elementos visuais serao criados sem introduzir novo copy.
- A implementacao sera pensada para futura hospedagem estatica ou adaptacao simples para cloud.

