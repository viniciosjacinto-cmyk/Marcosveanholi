# Exames, culturas e AP (versão offline)

Cole o laudo ou arraste o PDF do laboratório (lido no navegador com pdf.js). Saída:

- Laboratório no padrão EXAMES MARCOS: uma linha por coleta, ordem fixa, N/L inteiro, alterados em negrito só quando o laudo sinaliza ou o valor sai da referência impressa; frase de "não incluídos" e nota de esclarecimento.
- Culturas e anatomopatológicos no padrão Tasy, com a versão ultrarresumida.

Regras da skill exames-marcos que o modo local aplica (conferidas numa bateria com os dois exemplos da skill e mais 40 casos):

- sem data no laudo nem no texto: a linha sai sem data e o aviso fica fora da nota (nada de `[a confirmar]` dentro da linha); horário de coleta, ou o de liberação quando é um só para a linha;
- datas em outros formatos (21.09.2026, 2026-09-21, 10 de dezembro de 2026) viram DD/MM/AAAA; duas datas na mesma linha viram duas linhas;
- gasometria seriada com hora própria sai em linha própria, com a hora dela;
- plaquetas e leucócitos sempre no valor completo (98 mil → 98.000; "plaq 98" sem unidade → 98.000, com aviso para conferir);
- Urina 1, U1 e EAS vão para a frase de não incluídos (os leucócitos da urina não entram no Leuco do sangue);
- mais de um paciente no texto: um bloco por paciente, com a identificação que veio (Leito 12, box, nome).

"Conferir valores lidos" mostra cada valor, a referência do laudo e o motivo do negrito. Foto, print e PDF escaneado: use a versão com IA no Claude (botão na página).

Nada é enviado nem salvo. Endereço: https://viniciosjacinto-cmyk.github.io/Marcosveanholi/exames/
