# Padroniza prontuário — CG

Cole o prontuário bagunçado e a nota sai no padrão Keep da Cirurgia Geral (UNIFESP/EPM-HSP): seções na ordem do esqueleto, títulos e rótulos do AP em negrito, labs no PROMPT LABS, controles com `//`, antimicrobianos, imagem com limpeza de laudo, conduta em 1ª pessoa (infinitivo na interconsulta) e "Pontos a confirmar" fora da nota.

Aba **Evolução do dia**: com o prontuário de ontem na aba Prontuário, escreva solto o que mudou hoje (queixas, dieta, flatos, diurese, deambulação, exame, dreno, controles, labs, conduta). A nota sai com a evolução e o Ao EF atualizados no padrão da skill atualiza-evolucao — troca o que mudou, mantém o resto e lista nos pontos a confirmar o que foi mantido. Conduta de ontem não vira a de hoje, a menos que você marque "Manter conduta anterior". O botão "Evolução + conduta" mostra e copia só essa parte.

Aba **Tomografias**: cole o laudo da TC (um ou vários; vale para USG, RX e RM). A vista **Atenção** mostra, com a frase literal do laudo, os alertas que ele cita, o que ele nega, o que ele não fecha ("não se pode excluir") e o que ele **não menciona** para o cenário clínico (pós-operatório, trauma, apendicite, via biliar, pancreatite, diverticulite, obstrução, isquemia, perfuração, sangramento, hérnia, tórax), tirado do HD do prontuário colado na 1ª aba ou da clínica escrita em uma linha. A vista **Prontuário** monta o bloco `# EXAMES DE IMAGEM:` com o mesmo formatador da nota (laudo literal, sem identificação, assinatura nem rodapé). Sem data do exame, usa a data do laudo e avisa; sem data nenhuma, a linha sai sem data e o aviso fica fora do bloco. O modo local não interpreta nem cruza com a clínica: isso, e a leitura das imagens ou do vídeo da TC (impressão da equipe em rascunho, nunca laudo), fica na versão com IA no Claude. O botão "Analisar com IA no Claude" leva o texto já copiado e abre a versão com IA direto na aba Tomografias (`#tc`). Lá, "Anexar imagens ou vídeo da TC" aceita print, foto e a gravação da tela rolando a série: a página tira os quadros no navegador, escolhe os que mudam (pausa na rolagem não gasta quadro), recorta a área que rola, põe a tarja e monta mosaicos 2×2 numerados dentro do limite de imagens por análise. Em cada ponto do vídeo o quadro só é copiado depois que o navegador confirma que ele é o do ponto pedido (`requestVideoFrameCallback`): no Safari o `seeked` pode chegar antes do quadro (WebKit 236755) e o canvas pintaria o quadro velho. Gravação parada vira 1 quadro só, com aviso; se parte dos pontos vier repetida sem confirmação, a página avisa quantos; e o erro de leitura diz o motivo.

Bateria da aba: `node padroniza-prontuario/testes/rodar-tomografias.cjs` (na raiz do repositório) confere o modo local contra `padroniza-prontuario/testes/tomografias.json` — laudos fictícios, com o estado esperado de cada achado (afirmado, negado, em aberto) e as garantias de que toda frase mostrada é literal e nenhum número aparece sem estar no texto colado. Rode antes de publicar qualquer mudança no motor.

Esta versão roda só no navegador: o texto não é enviado nem salvo. Ela reorganiza e formata, mas não reescreve HPMA nem evolução — a reescrita completa da skill fica na versão do Claude (botão "Padronizar com IA").

## Publicar no GitHub Pages

1. Crie um repositório (ex.: `padroniza-prontuario`) e envie o `index.html` (Add file → Upload files).
2. Settings → Pages → Source: "Deploy from a branch" → Branch `main`, pasta `/ (root)` → Save.
3. Em 1–2 minutos o site fica em `https://<seu-usuario>.github.io/padroniza-prontuario/`.

Para atualizar, troque o `index.html` pelo novo.
