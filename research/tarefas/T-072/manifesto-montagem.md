---
id: montagem:T-072:80d2591f-b5fe-424d-b5fc-9e004410d5c6
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-25
atualizado_em: 2026-08-25
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-072
papel: agente-cientifico
tarefa_sha256: 7f4e67c00114dfa4c85a3e74cc8b488879eccb57f2f9b71d854aa6075defce63
outbox: [resultado.md]
outbox_opcional: []
---

# Plano de contexto minimo — T-072

## Instrucoes

Esta montagem executa o reescopo do diretor sobre `OP-371`; ela nao reabre o experimento original.

1. Use apenas este bundle e os dois alvos vivos explicitamente autorizados abaixo. Nao use rede, nao procure fonte adicional e nao refaca medicao.
2. Em `research/tarefas/T-072/outbox/resultado.md`, cuja versao viva tinha sha256 `3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f` na montagem, retire da secao 4 a propriedade 2 de complementaridade e reescreva a secao 8 para classificar o unico disparo fora da amostra como lote de destravamento, nao como taxa.
3. Em `research/ferramentas/retrospectiva.js`, e somente nesse fonte externo a outbox, baixe `gargalo-espera-recente` para severidade `baixa` e remova-o de `EMITEM`, preservando o registro impresso. O fonte congelado neste bundle e o estado de partida e tinha sha256 `f565a7a6c8c75d22cfbf60e05e491e4a977c09c4fa79d906f5bea5740418e4ed`.
4. Antes de editar cada alvo vivo, confira o sha256. Se divergir do valor acima, nao sobrescreva: devolva a tarefa informando a divergencia.
5. Nao altere janela, limiar, valores, estatistica ou codigo de medicao. Nao rode experimento. Os achados nao bloqueantes do parecer recebem somente ressalvas textuais que nao exijam nova medicao.
6. Registre em `outbox/resultado.md` o antes/depois, os comandos de verificacao e a declaracao explicita de que nenhuma medicao foi refeita.
7. Nao escreva em `legacy/`, nao promova claim, nao altere parecer ou oportunidade e nao integre a propria entrega.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | f565a7a6c8c75d22cfbf60e05e491e4a977c09c4fa79d906f5bea5740418e4ed | fonte a corrigir, congelado para comparacao antes da edicao viva autorizada |
| RC-T-072 | research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md | bfb7da09fbbb1de04a2635dcb480d6f082b739030121d075dac5cb96edcd7ddf | parecer bloqueante e alternativas de conserto |
| OP-371 | research/oportunidades/OP-371-o-disparo-vivo-de-gargalo-espera-recente-e-um-lote-de-destra.md | 1704548872cff378500d29fe52ba9b9c8e4541075facddf3881aa1297984a935 | medicao que motivou o reescopo conservador |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | contrato integral do executor |

## Exclusoes

| caminho | motivo |
|---|---|
| series e projecoes do experimento original | o reescopo proibe nova medicao e escolhe a saida textual e de severidade do parecer |
| legacy/ | o objeto e ferramenta de fluxo e entrega de tarefa, nao corpus cientifico |
| research/tarefas/T-072/outbox/propostas.md | nao e alvo do conserto reescopado |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

