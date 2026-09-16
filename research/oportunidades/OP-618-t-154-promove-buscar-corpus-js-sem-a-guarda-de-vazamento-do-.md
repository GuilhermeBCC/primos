---
id: OP-618
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-151 volta 4 (RC-T-151-r2), medido por sub-agente-1-s
papel_alvo: agente-cientifico
criado_em: 2026-09-05
atualizado_em: 2026-09-15
---

# OP-618 — T-154 promove buscar-corpus.js sem a guarda de vazamento do gabarito: ela vive so em calibrar-e-testar.js, que T-154 nao promove, e o criterio de morte de T-154 nao a exige

## Oportunidade

Acrescentar a `buscar-corpus.js` a mesma guarda de vazamento de gabarito que hoje so existe em `calibrar-e-testar.js:69-71`, e exigi-la no criterio de morte de `T-154`, antes que a promocao leve para `research/ferramentas/` uma ferramenta cuja unica documentacao afirma que ela confere o que ela nao confere.

## Por que vale

Medido por `sub-agente-1-s` na volta 4 de `T-151`, por leitura propria dos dois arquivos na `outbox/`:

- `outbox/codigo/calibrar-e-testar.js:35` define `PROIBIDO_NA_CONSULTA = ["c-090", "c090", "gamma/2", "gamma_n", "spectralsquarefree", ".tex", "paper_"]` e `:69-71` aplica o filtro **so** a constante `CONSULTA_MORTE`;
- `outbox/codigo/buscar-corpus.js` aceita `--consulta` livre e tem uma unica validacao, em `:214` (`consulta nao vazia`). Varredura propria por `/confere|conferid|guarda|proibid|gabarito|vaza|gamma/i` sobre os tres arquivos que `T-154` promove devolve **zero** ocorrencias em `buscar-corpus.js` e em `hibrido.js`, e uma so em `indexar-corpus.js` (`:20`, sobre float32, sem relacao);
- `T-154` promove exatamente `indexar-corpus.js`, `buscar-corpus.js` e `hibrido.js`. `calibrar-e-testar.js`, onde a guarda vive, **nao** esta na lista, e o criterio de morte de `T-154` so exige reproduzir o veredito do criterio 1 (alvo no top 10) e nao quebrar a suite — nao pega a guarda.

O que se perde ao nao fazer: a ferramenta canonica de busca de precedencia nao tem nenhuma barreira contra uma consulta que carrega o gabarito, e `RC-T-151-r2` ja registrou uma medicao real em que isso aconteceu sem ninguem notar (a parafrase P1 de `T-151` §6.1 carrega `gamma/2`, que e um dos tres tokens que o criterio de morte 1 proibe).

## Custo estimado

Pequeno. Mover as duas constantes e as tres linhas do filtro para o modulo compartilhado, expor uma flag (`--permitir-gabarito`) para o uso deliberado, e acrescentar um caso a suite de `T-154`. O que a encarece: decidir se a guarda **bloqueia** ou apenas **anota** no JSON de saida — bloquear quebra uso legitimo (o controle positivo de §6.1 e justamente a consulta com o token).

## Critério de morte

A tarefa derivada **falha** se, promovido `buscar-corpus.js`, uma consulta contendo qualquer item de `PROIBIDO_NA_CONSULTA` passar sem que a saida a sinalize; ou se a sinalizacao quebrar o controle positivo (a consulta verbatim do criterio de morte 1 de `T-151`, que **contem** `squarefree` e precisa continuar rodando).

## Busca de duplicata

Varri `research/oportunidades/` por `OP-605` a `OP-617` e `research/zeladoria/`. `OP-608` (rebuild completo), `OP-609` (`montar-contexto.js` recusa `.rag`/`artigos`) e `OP-610` (vantagem do hibrido nunca medida) tocam as mesmas ferramentas e **nao** tocam a guarda. `OP-616` (quem escreve a frase que um achado pede) e `OP-617` (`nomearSubator`) sao de processo. `RC-T-151-r2` declara textualmente *"Nada a encaminhar por oportunidades.js neste parecer"*, porque o eixo do parecer e a **frase** em §6.1; este achado e o eixo **da ferramenta promovida**, e e por isso que vai por oportunidade e nao por devolucao (papel `revisor-integrador` §7: defeito que nao vive na `outbox/` nao se conserta devolvendo).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## Verificação da absorção pela T-154 — 2026-09-15

Lendo `research/ferramentas/buscar-corpus.js`, a ferramenta promovida contém
`PROIBIDO_NA_CONSULTA`, `detectarVazamento` e o campo de retorno `vazamento`.
A opção `permitirGabarito` suprime o aviso em stderr, mas conserva o sinal
no resultado. A escolha só-anota preserva consultas deliberadas, sem bloqueá-las.

Rastro do rito: `RC-T-154`, seção `O que não caiu`, atesta especificamente
as sete grafias e o atendimento ao critério desta OP; o evento
`research/tarefas/T-154/eventos/000016-tarefa-transicao.md` conclui a tarefa
com conformidade de ator distinto. Os achados menores sobre a contagem
histórica de avisos de preflight não são encerrados por esta conferência.

A regressão em `research/testes/corpus-semantico.test.js` foi ampliada para
consultar **cada** termo da lista com `permitirGabarito: true`, exigindo
`detectado: true`, presença do termo no retorno e `permitido: true`.
O caso original com `gamma/2` sem permissão continua exigindo sinalização;
o controle de consulta sem gabarito permanece separado. Não foi alterado
o código promovido nem a outbox da T-154 nesta verificação.

`node --test research/testes/corpus-semantico.test.js`: 10 testes aprovados,
zero falhas e zero skips, índice reduzido reconstruído com 56 arquivos e
535 chunks. As sete consultas adicionais terminaram e conservaram o sinal
mesmo com permissão; o controle positivo também continuou retornando resultados.
Essa medição sustenta o encerramento por absorção na T-154, sem alegar
cobertura de corpus maior que o testado.
