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
criterio_de_morte: se, escrita a clausula, um executor ainda puder justificar escrita fora da outbox **sem** que o caminho esteja no `objetivo` e no manifesto — isto e, se a clausula nao estreitar nada —, ela e enfeite e cai. Falha tambem se a rota escolhida (papel `zelador`) tornar impossivel executar uma tarefa que precise ao mesmo tempo de medicao cientifica e de instalar ferramenta, que e exatamente a forma de T-152.
criado_em: 2026-09-05T13:36:29.025Z
atualizado_em: 2026-09-15T20:32:47.553Z
---

# T-157 — escrever de onde vem a autoridade para uma tarefa escrever fora da outbox

## Objetivo

`agente-cientifico.md` §9.6 (ou o ponto que o dono escolher) passa a dizer, por escrito, o que hoje so existe por ordem verbal: uma tarefa **pode** ampliar a autoridade de escrita para **caminhos concretos nomeados no `objetivo` e congelados na montagem**, e essa ampliacao tem de aparecer no `manifesto-montagem.md` para valer. Alternativa igualmente boa e talvez melhor: tarefa cujo alvo e `research/ferramentas/`, `test/`, `lib/`, `bin/` ou `package.json` nasce com `papel: zelador`, que ja e a fila desses caminhos por `zelador.md` §2.

## Instrucoes

Proposta pelo executor de T-152, confirmada por agente-3. Motivo declarado: **esta rodada atravessou um conflito de norma e eu declarei isso em `resultado.md` §8 em vez de esconder.** §10 do meu papel proibe escrever fora da `outbox/`; `RC-T-150` conferiu esse ponto e **aprovou** T-150 por respeita-lo; as instrucoes de montagem de T-150 diziam textualmente que *"a PROMOCAO do codigo para `research/ferramentas/` e do revisor"*; e `zelador.md` §2 poe `research/ferramentas/`, `test/` e `package.json` na fila do zelador. O que autorizou esta rodada foi (a) o `objetivo` da tarefa nomear os caminhos e (b) ordem direta do dono, que e a autoridade de norma. **Nada disso esta escrito onde o proximo executor va ler**, e a proxima tarefa de promocao vai reabrir a mesma discussao do zero — ou, pior, alguem vai citar T-152 como precedente sem a ordem que a sustentou. Precedente sem norma escrita e como numero sem fonte. CRITERIO DE MORTE: se, escrita a clausula, um executor ainda puder justificar escrita fora da outbox **sem** que o caminho esteja no `objetivo` e no manifesto — isto e, se a clausula nao estreitar nada —, ela e enfeite e cai. Falha tambem se a rota escolhida (papel `zelador`) tornar impossivel executar uma tarefa que precise ao mesmo tempo de medicao cientifica e de instalar ferramenta, que e exatamente a forma de T-152. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
