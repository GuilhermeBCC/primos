---
id: T-159
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-159
estado_operacional: montando_contexto
papel: agente-cientifico
classe: plataforma
prioridade: 0
criterio_de_morte: A tarefa falha se: 1. a entrega corrigida mantiver, no cabecalho ou em qualquer resumo, veredito de topo nao derivavel das tres condicoes do contrato original como medidas — em particular se continuar declarando `passou` sem dizer que o criterio de morte 3 disparou; 2. algum numero publicado for alterado apenas na prosa, sem republicar o artefato e o comando que o produz — a errata do contador obsoleto de `rodadas-V1.json` e `rodadas-V2.json` e regeracao do JSON ou marcacao dentro dele, nao conserto em texto; 3. fechar qualquer um dos seis achados de `RC-T-159` ou dos tres de `RC-T-159-r2` exigir rodada de medicao nova — este item existe para tornar falsificavel a premissa deste reescopo, que e a afirmacao dos dois pareceres de que todo menor conserto e textual ou de regeracao; se nao for, a premissa caiu, a tarefa falha e volta ao diretor em vez de crescer; 4. a entrega corrigida usar as 113 rodadas de `rodadas-V2b.json` como satisfacao do criterio 3, omitir que `executando` e `reivindicada` ficam sem freio com o conserto proposto, ou afirmar que o conserto fecha `OP-626`.
criado_em: 2026-09-06T14:18:31.562Z
atualizado_em: 2026-09-07T01:53:21.173Z
---

# T-159 — uma reivindicacao abandonada em executando serve a mesma ordem a todo ator para sempre: medidas 39 de 40 rodadas com…

## Objetivo

Publicar a versao corrigida de `outbox/resultado.md`, cujo veredito de topo seja derivavel das tabelas que a propria entrega publica.

**Por que o contrato mudou, e o que NAO mudou.** O contrato original pedia duas coisas numa tarefa so: (i) medir e reproduzir a corrida de repeticao, e (ii) propor um conserto que destrave o que esta abaixo. A maquina de estados tem um terminal por tarefa, e as duas metades tiveram desfechos opostos. A metade (i) sobreviveu aos dois pareceres de merito, cada um por caminho proprio. A metade (ii) morreu pelo criterio de morte 3 do contrato original, que **disparou e continua valendo** — este reescopo nao o revoga, ele registra que disparou e faz do registro a entrega.

**Medido pelo diretor em 2026-09-06**, recontando as 40 linhas de `outbox/tabelas/rodadas-V2.json` com a funcao `abaixoDaFaixaDeExecucao` do gerador entregue: **0** rodadas com degrau abaixo da faixa de execucao e **0** rodadas com lab. O bloco `resumo` do mesmo arquivo publica `rodadas_com_degrau_abaixo_da_execucao` igual a 2, e as duas linhas responsaveis sao `T-147` contada por papel — o falso positivo que a secao 8 da propria entrega ja declarava. Nas duas leituras, 0 ou 2 em 40, o criterio 3 disparou.

**O que esta tarefa passa a exigir** e apenas trabalho textual e de regeracao de artefato, ja nomeado item a item pelos dois pareceres abertos, que declaram todos os seus menores consertos como textuais ou de regeracao:

1. trocar o veredito de topo de `passou` por um que nomeie os tres criterios e diga que o 3 disparou;
2. reescrever o fim da secao 6 dizendo que as 113 rodadas de `rodadas-V2b.json` **sao** as 113 rodadas que a secao 7 reporta como defeito, sem oferece-las como satisfacao do criterio 3 (`RC-T-159`, achado 1);
3. os cinco demais achados de `RC-T-159` (2 a 6), cada um pelo menor conserto que o parecer nomeia — censo da copia V2 ou declaracao de que nao foi tomado, com os tres numeros corrigidos; declaracao de que V2 nao discrimina o freio proposto da intervencao minima; regeracao ou marcacao de obsoleto do contador em `rodadas-V1.json` e `rodadas-V2.json`; rotulo do campo `estado`; ressalva no titulo da secao 7;
4. os tres achados de `RC-T-159-r2`, em especial o achado 1 — que `executando` e `reivindicada` ficam **sem freio** com o conserto proposto, que essa e a faixa que `OP-626` nomeou, e que instalar o prototipo **nao** fecha `OP-626`.

**O que esta tarefa NAO faz.** Nao instala o conserto, que e objeto de `T-161`. Nao mede de novo. Nao promove claim e nao classifica — a barra e `AGENTS.md` secao 2.5 e quem a atravessa e o `revisor-integrador`. Nao escreve fora da propria outbox. Nao encerra `OP-626`, que segue apontando para esta tarefa.

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-626-uma-reivindicacao-abandonada-em-executando-serve-a-mesma-ord.md (OP-626). Por que vale: **Medido em 2026-09-06, sobre copia integral da fila real, com o codigo vivo:** Custo estimado pela oportunidade: **Nao e "ligar o muro de volta", e quem tentar isso reintroduz `OP-514`.** Aquela oportunidade NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: A tarefa derivada **falha** se:  1. a reproducao com **40 rodadas de ator inedito** sobre copia da fila real **nao** confirmar a    corrida de repeticao — se a maior corrida for menor que `ATORES_ANTES_DE_ESCALAR`, a premissa    cai inteira; 2. o conserto proposto **reintroduzir** o falso positivo de `OP-514`: se um ator com transicao    legal disponivel passar a receber escalada de diretor em vez da ordem normal, o conserto e pior    que o defeito e a tarefa falhou; 3. depois do conserto, a mesma simulacao de 40 rodadas **continuar** sem alcancar nenhum degrau    abaixo da faixa de execucao. O item existe para destravar o que esta abaixo; se nao destrava,    nao serve. ORCAMENTO DECLARADO (o criterio nomeia faixa): O criterio de morte nomeia **40 rodadas** de `despertar` sobre copia da fila real, duas vezes (antes e depois do conserto). A aritmetica, com a taxa medida nesta maquina em 2026-09-06: | item | conta | resultado | |---|---|---| | copia da fila real | 1 copia integral de `research/`, medida | ~60 s | | taxa por rodada de `despertar --reservar` | 18 rodadas x 2 variantes passaram de 600 s no relogio | **~17 s/rodada** | | 40 rodadas, uma variante | `40 x 17 s` | ~11 min | | duas variantes (antes/depois) mais as copias | `2 x (11 min + 60 s)` | **~24 min de parede** | **Teto declarado: 40 minutos de tempo de parede em maquina nao quiescente**, que e a condicao real desta maquina — ha agendas e subagentes concorrendo. Nada aqui exige GPU, rede ou Ollama. A taxa de 17 s/rodada e **piso pessimista**: ela vem de uma corrida que estourou o relogio de 600 s, entao o valor verdadeiro e menor. Se a remedicao der taxa muito diferente, a tarefa deve declarar e seguir — o teto tem folga de mais de 60%. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.
