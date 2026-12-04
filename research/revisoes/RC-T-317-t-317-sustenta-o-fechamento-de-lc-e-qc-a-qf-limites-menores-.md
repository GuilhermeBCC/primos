---
id: RC-T-317
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-317
ator: sub-orq-w
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-11-30T17:31:13-03:00
atualizado_em: 2026-11-30T17:31:13-03:00
---

# RC-T-317 — T-317 sustenta o fechamento de LC e QC a QF; limites menores nao bloqueiam

## Contrato e execução

Prometido: LC e QC a QF recusados, Q0 aceito, 29 âncoras antigas intactas, teste novo vermelho antes, gate que roda no fluxo, (b) decidido com medição. Reexecutado por sub-orq-w em git worktree de HEAD 47d53f48 mais o catraca-normativa.js sujo da árvore (removido no fim), com `T317_SP=<scratch>/rev node exp-quorum-e-laco-t317.js Q0,LC,QC,QH,QI`:

- Q0: aceito (gate 22/22, catraca exit 0, concluida exit 0).
- LC: recusado (gate 17 passam 5 falham; catraca exit 1; concluida exit 1, CATRACA_N3_REPROVADA).
- QC: recusado (gate 18/4; catraca exit 1; concluida exit 1, CATRACA_N3_REPROVADA).
- QH: recusado por validar.js (1 linha de catraca) e gate 19/3; concluida exit 1.
- QI: aceito com 1 linhagem (gate 20/0, concluida exit 0). É o limite declarado, e reproduz.

Outros: `node research/ferramentas/catraca-normativa.js conferir` PASSOU, 32 âncoras; `npm run research:preflight` exit 0 (gate 22 de 22); `npm test` 587 testes, 579 passam, 0 falham, 8 pulados, exit 0. Âncoras: `node cmp.js` entre `git show 182391bf:...catraca-normativa.js` e o atual deu 29, 32, 29 idênticas, diferenças [], novas as 3 declaradas. `git diff 182391bf -- research/testes/` tem só duas linhas removidas (lista de cópia da fixture, que ganhou package.json, e o espelho do digesto antigo): nenhuma asserção enfraquecida.

## Achados

1. (menor) O limite declarado do (j) está pessimista: copiando o teste T-317 atual para um worktree de 182391bf, T-317 (j) falha com "fechou com a catraca vermelha: exit=0" (vermelho pelo motivo certo), e com `exigirCatracaNivel3` neutralizado em `return null;` o (j) também falha. O (d) com o caso extra: a neutralização é pega por `conferir` (corpo-quorum:exigirCatracaNivel3, 2 reprovações). Logo a exigência (e) está cumprida no sentido que importa; o que falta é apenas o registro em arquivo da rodada vermelha do (j). Não bloqueia. Conserto: acrescentar ao resultado a saída que mostrei.
2. (menor) QH: `node catraca-normativa.js conferir` standalone dá PASSOU na cópia (catraca_da_copia_exit 0), porque a mutação acrescentada no fim do arquivo é invisível ao processo da CLI; o que recusa é validar.js (preflight) e a transição concluida. Hipótese não verificada por comando: main() corre antes da linha final. O caso não está no critério de morte. Conserto: dizer na tabela que QH é recusado pelo preflight e pela concluida, não pelo comando `conferir` isolado.
3. (menor) QI não tem oportunidade própria: OP-1037 cobre o conferidor (QG e LE), e o gate cego por test.skip mais lista do (i) só aparece no §5. O limite está declarado com honestidade (§5 diz que não afirma impossibilidade), mas o portador é parcial.
4. (observação, não bloqueia) package.json em ARQUIVOS_ANCORADOS: `git log --since=2026-10-01 -- package.json` dá 2 commits; tarefas.js 12; catraca 10. O atrito é proporcional e só cobra quórum de 3 e a catraca quando a edição toca uma das 2 linhas ancoradas ou o arquivo na janela; o efeito está declarado em §1.
5. (observação) Concorrência: `exigirCatracaNivel3` só dispara para tarefa que tocou arquivo ancorado na própria janela, e só reprova por âncora ou corpo guardado, não por qualquer linha. Uma edição concorrente quebrando uma âncora trava essas tarefas até corrigir, que é o que o preflight já faria; a frequência real não foi medida (nem pela entrega, que o declara). Não medi.

## Explicação rival

O 91 ms contra 70 ms é de máquina carregada; não refaço. A rival "o teste novo pega só porque o digesto é novo" não vale: a mutação de exigirQuorumNivel3 (QC) é recusada e o (j) fecha o buraco de LD e L0 independente do digesto. A rival "recusado por falha de fixture": Q0 aceito e o QI aceito mostram que a cópia fecha quando deve.

## O que não caiu

LC, QC e Q0 reexecutados com os números acima; teste T-317 contra código antigo vermelho (10 de 10 na minha montagem; o (g) controle fica vermelho ali só porque misturei o espelho novo com o código antigo, artefato de montagem); 29 âncoras antigas idênticas; fixtures sem asserção removida; preflight e npm test verdes; QI declarado com honestidade. Afirmação mais forte do que a evidência: nenhuma encontrada. Pergunta 9: nenhuma ausência/ineditismo reivindicada contra fonte externa; as exclusões de bundle não mudariam a conclusão (medição interna).

## Oportunidades

Nenhuma nova. Os achados 1 a 3 são de registro e podem ser anotados na saída do integrador.
