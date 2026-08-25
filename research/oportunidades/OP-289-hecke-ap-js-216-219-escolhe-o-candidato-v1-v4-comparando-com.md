---
id: OP-289
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aberta
origem: T-061
papel_alvo: agente-cientifico
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-061/bundle/arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/hecke_ap.js@6ece5c5fdbe0
atualizado_em: 2026-08-20
---

# OP-289 — hecke_ap.js:216-219 escolhe o candidato v1..v4 comparando com ap_real, a propria resposta, e L233 imprime acertos2/total2 como taxa de predicao: a quantidade medida e 'existe combinacao de sinal que reproduz a resposta', nao 'a formula preve'

## Oportunidade

`hecke_ap.js:216-219` seleciona entre os quatro candidatos `v1..v4` testando `Number(v1/2n) === ap_real`, isto e consultando `ap_real`, que e o valor que o bloco deveria prever; logo `acertos2/total2`, impresso em `L233`, nao mede "a formula preve", e sim "existe alguma combinacao de sinal que reproduz a resposta".

## Por que vale

O primeiro bloco do mesmo arquivo (`L112-L135`) NAO tem o defeito, porque decide o sinal por `ratio === chi3` sem olhar `ap_real`. As duas taxas impressas pelo arquivo sao, portanto, quantidades diferentes sob o mesmo rotulo, e quem ler a saida lera as duas como comparaveis. Nao fazer deixa em circulacao um numero que se le como taxa de acerto de uma formula e nao e.

## Custo estimado

Baixo. `LIMIT = 5000n` (`L57`): o arquivo roda em segundos, e o teste que distingue e remover `=== ap_real` de `L216-L219` e reexecutar.

## Critério de morte

Remover a consulta a `ap_real` de `L216-L219`, decidir o candidato so pelo criterio de Lehmer, e reexecutar; morre se a taxa impressa em `L233` nao mudar (a selecao nunca dependeu da resposta na pratica). Morre tambem se `hecke_ap.js` nao existir mais no repositorio.

## Busca de duplicata

Buscado em `research/oportunidades/` pelo arquivo e pelas linhas citadas. Nenhuma oportunidade aberta cita `hecke_ap.js:216-219` nem `acertos2`. `OP-290` cita `hecke_ap.js:117` — outro bloco, outro defeito.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
