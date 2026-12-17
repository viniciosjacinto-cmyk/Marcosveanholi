# Exames, culturas e AP (versão offline)

Cole o laudo ou arraste o PDF do laboratório (lido no navegador com pdf.js). Saída:

- Laboratório no padrão EXAMES MARCOS: uma linha por coleta, ordem fixa, N/L inteiro, alterados em negrito só quando o laudo sinaliza ou o valor sai da referência impressa; frase de "não incluídos" e nota de esclarecimento.
- Culturas e anatomopatológicos no padrão Tasy, com a versão ultrarresumida.

Regras da skill exames-marcos que o modo local aplica (conferidas numa bateria com os dois exemplos da skill, mais 40 casos de regras e 94 formatos de data):

- data da linha: a da coleta; sem ela, a data do laudo — liberação/resultado, depois recebimento da amostra, depois emissão/impressão — ou a data escrita na linha do exame, ou a única data do texto, sempre com aviso fora da nota dizendo qual foi usada; data de pedido, internação, nascimento, validade ou de resultado anterior nunca vira data da linha;
- cabeçalhos digitados valem como data: `16/12:`, `lab 16/12`, `Exames de 16/12/2026`, `Coleta 16/12 06h`, `hoje`, `ontem`;
- só sem data nenhuma no texto a linha sai sem data, com o aviso fora da nota (nada de `[a confirmar]` dentro da linha); horário de coleta, ou o de liberação quando é um só para a linha;
- datas em outros formatos (21.09.2026, 2026-09-21, 10 de dezembro de 2026) viram DD/MM/AAAA; duas datas na mesma linha viram duas linhas;
- gasometria seriada com hora própria sai em linha própria, com a hora dela;
- plaquetas e leucócitos sempre no valor completo (98 mil → 98.000; "plaq 98" sem unidade → 98.000, com aviso para conferir);
- Urina 1, U1 e EAS vão para a frase de não incluídos (os leucócitos da urina não entram no Leuco do sangue);
- mais de um paciente no texto: um bloco por paciente, com a identificação que veio (Leito 12, box, nome).

"Conferir valores lidos" mostra cada valor, a referência do laudo e o motivo do negrito. Foto, print e PDF escaneado: use a versão com IA no Claude (botão na página).

Nada é enviado nem salvo. Endereço: https://viniciosjacinto-cmyk.github.io/Marcosveanholi/exames/

Bateria: `node exames/testes/rodar.cjs` (na raiz do repositório) confere o modo local contra `exames/testes/casos.json` — 136 casos com dados fictícios. Rode antes de publicar qualquer mudança no motor.
