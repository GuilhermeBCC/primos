---
id: T-157
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-157
estado_operacional: resultado_entregue
papel: zelador
classe: plataforma
prioridade: 3
criterio_de_morte: A tarefa falha se: 1. escrita a clausula, um executor ainda puder justificar escrita fora da outbox sem que o caminho esteja no objetivo e no manifesto de montagem — isto e, se a clausula nao estreitar nada; 2. a rota escolhida (papel zelador ou ampliacao nomeada) tornar impossivel executar uma tarefa que precise ao mesmo tempo de medicao cientifica e de instalar ferramenta, que e a forma de T-152; 3. (OP-739, RC-T-157 achado 1) a redacao nova da condicao de congelamento, testada literalmente e por comando contra research/tarefas/T-152/manifesto-montagem.md, deixar fora de cobertura qualquer um dos quatro caminhos que T-152 escreveu — research/ferramentas/busca-literal.js e research/testes/busca-literal.test.js (inexistentes na montagem, ausentes de todas as secoes) e test/run.js e package.json (em Referencias nao resolvidas por OP-609, com sha256 pinado por transcricao em anexo); a entrega tem de publicar a tabela caminho x secao x condicao satisfeita e o comando que a gerou; 4. o conserto de 3 for obtido afrouxando 1 — por exemplo, aceitando caminho novo so porque o objetivo o menciona como assunto, e nao como caminho que a execucao escreve, ou aceitando referencia nao resolvida sem sha256 pinado no manifesto.
criado_em: 2026-09-05T13:36:29.025Z
atualizado_em: 2026-10-06T06:47:41.626Z
---

# T-157 — escrever de onde vem a autoridade para uma tarefa escrever fora da outbox

## Objetivo

`agente-cientifico.md` §9.6 (ou o ponto que o dono escolher) passa a dizer, por escrito, o que hoje so existe por ordem verbal: uma tarefa **pode** ampliar a autoridade de escrita para **caminhos concretos nomeados no `objetivo` e congelados na montagem**, e essa ampliacao tem de aparecer no `manifesto-montagem.md` para valer. Alternativa igualmente boa e talvez melhor: tarefa cujo alvo e `research/ferramentas/`, `test/`, `lib/`, `bin/` ou `package.json` nasce com `papel: zelador`, que ja e a fila desses caminhos por `zelador.md` §2.

## Instrucoes

Proposta pelo executor de T-152, confirmada por agente-3. Motivo declarado: **esta rodada atravessou um conflito de norma e eu declarei isso em `resultado.md` §8 em vez de esconder.** §10 do meu papel proibe escrever fora da `outbox/`; `RC-T-150` conferiu esse ponto e **aprovou** T-150 por respeita-lo; as instrucoes de montagem de T-150 diziam textualmente que *"a PROMOCAO do codigo para `research/ferramentas/` e do revisor"*; e `zelador.md` §2 poe `research/ferramentas/`, `test/` e `package.json` na fila do zelador. O que autorizou esta rodada foi (a) o `objetivo` da tarefa nomear os caminhos e (b) ordem direta do dono, que e a autoridade de norma. **Nada disso esta escrito onde o proximo executor va ler**, e a proxima tarefa de promocao vai reabrir a mesma discussao do zero — ou, pior, alguem vai citar T-152 como precedente sem a ordem que a sustentou. Precedente sem norma escrita e como numero sem fonte. CRITERIO DE MORTE: se, escrita a clausula, um executor ainda puder justificar escrita fora da outbox **sem** que o caminho esteja no `objetivo` e no manifesto — isto e, se a clausula nao estreitar nada —, ela e enfeite e cai. Falha tambem se a rota escolhida (papel `zelador`) tornar impossivel executar uma tarefa que precise ao mesmo tempo de medicao cientifica e de instalar ferramenta, que e exatamente a forma de T-152. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
