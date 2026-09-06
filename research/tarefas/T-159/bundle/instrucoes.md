---
id: bundle:055ba304-da0b-4c7d-a4d9-73efc1f2f7a4:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:055ba304-da0b-4c7d-a4d9-73efc1f2f7a4
---

# Instrucoes

Oportunidade de origem: research/oportunidades/OP-626-uma-reivindicacao-abandonada-em-executando-serve-a-mesma-ord.md (OP-626). Por que vale: **Medido em 2026-09-06, sobre copia integral da fila real, com o codigo vivo:** Custo estimado pela oportunidade: **Nao e "ligar o muro de volta", e quem tentar isso reintroduz `OP-514`.** Aquela oportunidade NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: A tarefa derivada **falha** se:  1. a reproducao com **40 rodadas de ator inedito** sobre copia da fila real **nao** confirmar a    corrida de repeticao — se a maior corrida for menor que `ATORES_ANTES_DE_ESCALAR`, a premissa    cai inteira; 2. o conserto proposto **reintroduzir** o falso positivo de `OP-514`: se um ator com transicao    legal disponivel passar a receber escalada de diretor em vez da ordem normal, o conserto e pior    que o defeito e a tarefa falhou; 3. depois do conserto, a mesma simulacao de 40 rodadas **continuar** sem alcancar nenhum degrau    abaixo da faixa de execucao. O item existe para destravar o que esta abaixo; se nao destrava,    nao serve. ORCAMENTO DECLARADO (o criterio nomeia faixa): O criterio de morte nomeia **40 rodadas** de `despertar` sobre copia da fila real, duas vezes (antes e depois do conserto). A aritmetica, com a taxa medida nesta maquina em 2026-09-06: | item | conta | resultado | |---|---|---| | copia da fila real | 1 copia integral de `research/`, medida | ~60 s | | taxa por rodada de `despertar --reservar` | 18 rodadas x 2 variantes passaram de 600 s no relogio | **~17 s/rodada** | | 40 rodadas, uma variante | `40 x 17 s` | ~11 min | | duas variantes (antes/depois) mais as copias | `2 x (11 min + 60 s)` | **~24 min de parede** | **Teto declarado: 40 minutos de tempo de parede em maquina nao quiescente**, que e a condicao real desta maquina — ha agendas e subagentes concorrendo. Nada aqui exige GPU, rede ou Ollama. A taxa de 17 s/rodada e **piso pessimista**: ela vem de uma corrida que estourou o relogio de 600 s, entao o valor verdadeiro e menor. Se a remedicao der taxa muito diferente, a tarefa deve declarar e seguir — o teto tem folga de mais de 60%. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `obsidian/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
