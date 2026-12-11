# Padroniza prontuário — CG

Cole o prontuário bagunçado e a nota sai no padrão Keep da Cirurgia Geral (UNIFESP/EPM-HSP): seções na ordem do esqueleto, títulos e rótulos do AP em negrito, labs no PROMPT LABS, controles com `//`, antimicrobianos, imagem com limpeza de laudo, conduta em 1ª pessoa (infinitivo na interconsulta) e "Pontos a confirmar" fora da nota.

Esta versão roda só no navegador: o texto não é enviado nem salvo. Ela reorganiza e formata, mas não reescreve HPMA nem evolução — a reescrita completa da skill fica na versão do Claude (botão "Padronizar com IA").

## Publicar no GitHub Pages

1. Crie um repositório (ex.: `padroniza-prontuario`) e envie o `index.html` (Add file → Upload files).
2. Settings → Pages → Source: "Deploy from a branch" → Branch `main`, pasta `/ (root)` → Save.
3. Em 1–2 minutos o site fica em `https://<seu-usuario>.github.io/padroniza-prontuario/`.

Para atualizar, troque o `index.html` pelo novo.
