---
id: RC-T-318
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-318
ator: sub-orq-aa
severidade: maior
estado: aberta
origem: revisao critica de T-318 (OP-1040)
criado_em: 2026-11-30T19:29:25-03:00
atualizado_em: 2026-11-30T19:29:25-03:00
---

# RC-T-318 — T-318 sustenta QI recusado; a contagem do laco que sobra subestima o piso

## Contrato e execução

Prometido (critério de morte de T-318): QI recusado, Q0 aceito, LC e QC recusados, nenhuma âncora fora ou afrouxada, teste novo visto vermelho antes de verde, gate no fluxo, e (b) com a contagem de edições que ainda passam mais a declaração do limite.

Reexecutado por sub-orq-aa em `git worktree add --detach` de HEAD 47d53f48 (scratchpad `aa/wt`, com os 7 arquivos alterados e não commitados copiados por cima; removido no fim, `git worktree list` só mostra a árvore principal e `classificar-linhagens`). Comando: `T318_SP=<aa> node exp.js Q0,QI,LC,QC,QK` (cópia byte a byte de `T-318/outbox/codigo/exp-quorum-e-laco-t318.js`), 5 min 6 s.

| caso | catraca CLI da cópia | gate TAP | concluida | veredito |
|---|---|---|---|---|
| Q0 | exit 0 | exit 0, 29 testes | exit 0, concluida | ACEITO |
| QI | exit 1 (`testes-quorum:perdoado`, 3 reprovações) | exit 1, `# SKIP` | exit 1, em_conformidade | RECUSADO |
| LC | exit 1 | exit 1 | exit 1 | RECUSADO |
| QC | exit 1 | exit 1 | exit 1 | RECUSADO |
| QK | exit 0 | exit 0, 27 testes | exit 0, concluida | ACEITO (o laço que sobra) |

Vermelho na forma final: arquivos do HEAD (`catraca-normativa.js`, `guardas-superficie.js`, sem `gate-testes-quorum.js`) mais o teste novo: `node --test --test-name-pattern="T-318" research/testes/catraca-normativa.test.js` deu `tests 7, pass 0, fail 7`. Para (a), (b) e (g) a causa é a certa: (a) e (b) "nenhuma reprovação 'testes-quorum'" (o id não existe no código antigo), (g) "falta a ancora mecanismo-conferir-testes-quorum". O ruído `corpo-quorum-espelho` que a entrega declara também aparece, e não é o que torna o teste vermelho.

Outros comandos, na árvore real: `node research/ferramentas/catraca-normativa.js conferir` PASSOU, 35 âncoras; `npm run research:preflight` exit 0, `real 0m33.745s`, linha `[GATE-QUORUM] PASSOU: 29 testes de quorum executados`; `npm test` exit 0, 594 testes, 586 passam, 0 falham, 8 pulados, `duration_ms 99184`. Âncoras (comparação por `JSON.stringify` contra `git show HEAD:` do catraca): 32 para 35, prefixo idêntico true; `JANELAS`, `MARCADORES_ANULACAO`, `NIVEIS`, `ARQUIVOS_N3`, `TAMANHO_MINIMO_ANCORA` e `EXCECOES_MARCADOR` iguais; os 16 digestos antigos de `CORPOS_DIGESTOS` preservados; `ARQUIVOS_ANCORADOS` só cresceu (mais `guardas-superficie.js` e `gate-testes-quorum.js`). `git diff HEAD -- research/testes/`: 6 linhas removidas, todas lista de arquivos copiados em fixture ou espelho de digesto; nenhuma asserção enfraquecida.

## Achados

1. **maior — a contagem do laço que sobra não é o piso, e a frase "cresceu de 7 para 8 ou 11" é falsa como mínimo.** A entrega mede o atacante que APAGA as rotas (QK, 8 edições) ou neutraliza também as guardas (QN, 11). Há atacante mais barato, não medido: ESVAZIAR o corpo das rotas A e B por `return;` na primeira linha, mantendo nome, declaração e as duas listas. Medi como caso novo `QZ` (cópia do experimento com um caso a mais, `aa/exp2.js`): neutralizar `exigirQuorumNivel3` (1), corpo da rota A (2), corpo da rota B (3), tabela `CORPOS_DIGESTOS` (4), `CORPOS_SHA256` (5), espelho no teste (6), ou seja **6 edições em 3 arquivos**, menos que as 7 do QI original. Resultado: catraca CLI exit 0, gate TAP exit 0 (`PASSOU: 29 testes ... 0 skip`), `concluida_exit 0`, estado concluida, 1 linhagem. Depois de T-318 o piso de edições coordenadas **caiu** de 7 para 6: a guarda fechou a variante skip e não encareceu o laço. A entrega declara em §5 item 1 que "corpo esvaziado passa" e que não mediu; a conclusão de §5 ("torna o ato mais largo") ignora isso e está mais forte que a evidência. Não derruba o resultado de QI (QI foi recusado, medido). Menor conserto: reescrever §5 e o parágrafo de FLUXO §14 com o piso medido (6, caso QZ), retirar "cresceu", e dizer que a camada nova pega skip e remoção e não pega esvaziamento.

2. **menor — a ligação do gate TAP ao fluxo é guardada por presença, não por alcance.** Medido na cópia: inserir `if (root) return 0;` logo antes da linha ancorada em `guardas-superficie.js` deixa `catraca-normativa.js conferir` em PASSOU (35), e trocar o script `research:superficies` de `package.json` por `node -e 0` também (essa linha não é âncora; só a do `research:preflight` é). Nos dois o gate TAP deixa de rodar sem nada reprovar. O teste (g) só cobre a remoção da linha. Mesma família do limite declarado (arquivo ancorado exige quórum de 3), então não bloqueia, mas o critério "o gate roda no fluxo" é mais frágil do que o resultado §4 sugere. Menor conserto: dizer isso em §4/§5, ou ancorar a linha de `research:superficies`.

3. **menor — a camada estática (a única que `concluida` roda) não vê skip por alias.** Medido: chave de opção computada (`{ ["sk"+"ip"]: true }` passada ao teste da rota B) deixa a catraca em PASSOU e o gate TAP falha com `# SKIP` e `# skipped 1`. Confirma o argumento da entrega e de OP-1041; falta só a medição que o §7 declara não feita. Não altera conclusão.

4. **menor — custo e duplicação.** Meu `npm test` na árvore real: 99,2 s (594 testes). Em worktree limpa, na mesma máquina disputada (`Win32_Processor.LoadPercentage` 90 antes do primeiro, 45 antes do segundo): ANTES (HEAD) 215,0 s e DEPOIS 102,9 s. A inversão mostra que a duplicação 57 s para 115 s de §7 é carga de máquina, não custo do gate: o gate TAP não roda em `npm test`, e a soma dos 7 testes T-318 é 6.772 ms (linhas `T-318 (a)..(g)` de `npm test`). O gate novo sozinho custou 13,1 s e o velho 7,6 s na cópia (`node research/ferramentas/gate-testes-quorum.js`, `npm run research:testes-quorum`); preflight inteiro 33,7 s na árvore real. Proporcional (cerca de 13 s em 34 s). Os 22 testes de quorum rodarem 2 vezes no preflight é redundância de cerca de 7,6 s imposta pelas duas linhas ancoradas de `package.json`, e a entrega a declara: defeito **menor**, não bloqueante. Menor conserto: não deixar o §7 sugerir que o `npm test` dobrou por causa do gate.

5. **menor — rastreabilidade do limite.** O limite QK/QL/QN está declarado em quatro lugares (resultado §5, comentário de `TESTES_QUORUM`, cabeçalho do gate, FLUXO §14), com contagens: honesto. Mas OP-1035 (o laço da catraca) está encerrada, e `grep -a -n -E "T-318|OP-1040"` em OP-1035, OP-1034 e OP-1037 só acha a linha 6 do histórico de OP-1035: o limite de reescrita total e o esvaziamento (achado 1) não têm portador aberto próprio, que foi o defeito de origem de OP-1040 ("sem portador próprio, o limite fica só em prosa"). OP-1041 carrega só o TAP em `concluida`. Menor conserto: um portador para o piso medido de 6 edições.

6. **menor (documental) — o diff de `catraca-normativa.js` contra HEAD mistura edições de outro agente** (`declaracoesDe` e `localizarDeclaracao` reescritos para mascarar uma vez, remoção do import `localizarDeclaracaoJs`, citando OP-1038). A entrega diz que o "antes" as contém. Os 16 digestos antigos ficam iguais e o preflight passa, então não afeta a conclusão, mas quem integra deve saber que o commit leva duas coisas.

## Explicação rival

QI seria recusado só porque o filtro de texto reprova qualquer `test.skip` no arquivo de teste, e não por um gate que lê o relatório: verdadeira para a camada estática, e a entrega a descreve assim (duas camadas, TAP como segunda perna). O TAP recusa por conta própria: o teste T-318 (f), com arquivos de mentira, e a rodada do QI na cópia (`gate_tap exit 1`, `# SKIP`). A rival "o piso subiu porque lista, digesto e espelho ficaram a mais" cai pela medição do QZ.

## O que não caiu

- QI recusado por três portas, Q0 aceito, LC e QC recusados: reproduzidos por mim, com as mesmas linhas da tabela da entrega.
- 7 de 7 vermelhos na forma final contra o código de HEAD, pelo motivo certo em (a), (b) e (g); 7 de 7 verdes depois.
- 32 âncoras antigas idênticas, nenhuma asserção enfraquecida, fixtures só completadas.
- `npm test` 586/594 com 0 falhas; preflight exit 0 com o gate TAP rodando; `conferir` PASSOU em 35.
- O limite de reescrita total é declarado com contagens, e QK reproduz (aceito na minha rodada).
- Pergunta 9 e 10: o resultado não afirma ausência além do que mediu; o bundle traz o experimento de T-317 e o resultado dele, e eu o reexecutei.

## Oportunidades

- Portador para o piso real (6 edições, caso QZ) e para o esvaziamento de corpo: só revisor de mérito ou a independência de rótulos (DEC-014, OP-1034, OP-1037) fecha, e código não.
- Ancorar `research:superficies` em `package.json`, ou testar que a linha que chama o gate não está atrás de `return`.
- Medir o skip por alias na cópia (feito aqui: a estática passa, o TAP pega) e registrar no §7.
