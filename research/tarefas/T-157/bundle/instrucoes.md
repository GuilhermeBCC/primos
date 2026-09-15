---
id: bundle:a56d6e59-b2e9-4455-b229-5be055687f17:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: zelador
bundle_id: bundle:a56d6e59-b2e9-4455-b229-5be055687f17
---

# Instrucoes

Proposta pelo executor de T-152, confirmada por agente-3. Motivo declarado: **esta rodada atravessou um conflito de norma e eu declarei isso em `resultado.md` §8 em vez de esconder.** §10 do meu papel proibe escrever fora da `outbox/`; `RC-T-150` conferiu esse ponto e **aprovou** T-150 por respeita-lo; as instrucoes de montagem de T-150 diziam textualmente que *"a PROMOCAO do codigo para `research/ferramentas/` e do revisor"*; e `zelador.md` §2 poe `research/ferramentas/`, `test/` e `package.json` na fila do zelador. O que autorizou esta rodada foi (a) o `objetivo` da tarefa nomear os caminhos e (b) ordem direta do dono, que e a autoridade de norma. **Nada disso esta escrito onde o proximo executor va ler**, e a proxima tarefa de promocao vai reabrir a mesma discussao do zero — ou, pior, alguem vai citar T-152 como precedente sem a ordem que a sustentou. Precedente sem norma escrita e como numero sem fonte. CRITERIO DE MORTE: se, escrita a clausula, um executor ainda puder justificar escrita fora da outbox **sem** que o caminho esteja no `objetivo` e no manifesto — isto e, se a clausula nao estreitar nada —, ela e enfeite e cai. Falha tambem se a rota escolhida (papel `zelador`) tornar impossivel executar uma tarefa que precise ao mesmo tempo de medicao cientifica e de instalar ferramenta, que e exatamente a forma de T-152. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
