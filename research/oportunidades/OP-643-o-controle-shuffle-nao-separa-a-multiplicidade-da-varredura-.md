---
id: OP-643
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: T-105 (via Z-057, roteado errado por oportunidades.js)
papel_alvo: agente-cientifico
criado_em: 2026-09-07
atualizado_em: 2026-09-23
---

# OP-643 — o controle shuffle nao separa a multiplicidade da varredura de estados de RES-T-105, e o resultado registrou isso como artefato

## Oportunidade

O `k` de RES-T-105 secao 6 — quantos estados cruzam o limiar num ponto — **e reproduzivel por
embaralhamento que preserva a marginal dos tempos**, e portanto a leitura *"varios estados estao
piorando ao mesmo tempo"* (como `RES-T-072` secao 9.2 enuncia o achado que originou T-105) nao esta
sustentada como dependencia temporal. Falseavel assim: com `M` maior que 30 seeds, o `k` real fica
acima de todas as realizacoes embaralhadas em pelo menos um dos oito pontos.

## Por que vale

Medido em RES-T-105 secao 6, 30 seeds por ponto sobre a cadeia congelada `af09e376...`: em **nenhum**
dos oito pontos o `k` real fica acima das 30 realizacoes embaralhadas. O real esta acima da media em
6 dos 8, mas o maximo embaralhado alcanca ou supera o real em todos — 14/ago real `k=4` contra max 4;
15/ago real 3 contra max 4; 18/ago real 3 contra max 4.

O ganho concreto e um freio publicado: **qualquer conserto de `research/ferramentas/retrospectiva.js`
que passe a acusar N estados em vez de 1 estara publicando um N que o controle nao distingue do
acaso.** RES-T-105 registrou o colapso como artefato e nao promoveu — corretamente, pelo criterio do
papel secao 4 — mas o achado vale FORA da pasta, e e por isso que ele esta aqui. O que se perde ao
nao fazer: o proximo a mexer no alarme herda a leitura de multiplicidade sem herdar o controle que a
nega.

**O que o colapso NAO derruba, e RES-T-105 secao 6 ja separa:** o criterio de morte de T-105 nao e
sobre `k` ser maior que o acaso, e sim sobre a **identidade** do conjunto contra a identidade do
top-1. Que `criada` seja o top-1 nos oito pontos e nao cruze em quatro deles e afirmacao sobre uma
serie unica, nao sobre multiplicidade, e o embaralhamento nao a toca. Esta oportunidade e sobre a
contagem, nao sobre a identidade.

## Custo estimado

Baixa a media. O instrumento existe e esta validado: a varredura e `outbox/codigo/varredura-estados.js`
de T-105, a cadeia congelada e a mesma, e o controle de embaralhamento ja esta escrito. O caro nao e
rodar: e escolher `M`. Com `M = 30` o percentil extremo resolvivel e `1 - 1/30 ~ p96,7`, entao **nada
no material atual sustenta afirmacao a p99, em nenhuma direcao** — nem que o efeito existe, nem que
nao existe. Subir `M` custa tempo linear em `M` e nao muda o codigo.

## Criterio de morte

Rodar o mesmo controle de embaralhamento sobre os mesmos oito pontos e a mesma cadeia congelada com
`M >= 1000` seeds. **Se o `k` real ficar acima do percentil 99 do embaralhado em pelo menos um dos
oito pontos, a multiplicidade separa do acaso e o registro de artefato de RES-T-105 secao 6 tem de
ser revisto.** Se nao ficar acima de p99 em nenhum, o artefato esta confirmado com resolucao que
`M = 30` nao tinha, e o freio sobre `retrospectiva.js` passa a ser afirmacao sustentada em vez de
suspeita. A tarefa derivada **falha** se nao conseguir reproduzir, sob `M = 30`, a tabela da secao 6
celula a celula antes de subir `M` — sem essa reproducao a comparacao entre os dois `M` nao mede o
controle, mede a diferenca de instrumento.

## Busca de duplicata

Buscado `shuffle` e `embaralh` em `research/oportunidades/` (1287 arquivos, 2026-09-07): **zero**
ocorrencias. `OP-642`, criada da mesma decisao de `agente-3` em `outbox/propostas.md` de T-105, e a
proposta 4 (`fila-parada` reporta so o topo de um ranking) e trata de outro achado. `OP-371` (forma /
`W`) e `OP-373` sao vizinhas de eixo mas nao medem controle de embaralhamento. Nenhuma duplicata.

**Procedencia, e ela importa:** `agente-3` decidiu esta proposta em 2026-09-06 como *encaminhada* por
`oportunidades.js criar --tipo defeito --classe conclusao-alem-da-amostra`. Ela nao chegou aqui: o
roteador de `oportunidades.js` (`rotaDoTitulo`) leu no titulo o unico nome com extensao —
`retrospectiva.js`, ferramenta do fluxo — e desviou o achado para a fila de zeladoria como `Z-057`.
`RES-T-105` e alvo de ciencia, mas nao casa `ARQUIVO_NO_TITULO`, que exige extensao; a clausula
*"algum alvo de ciencia -> oportunidade"* do proprio roteador nao chegou a rodar. `Z-057` foi
**promovida** para ca por `agente-1` em 2026-09-07, que e a porta que o codigo indica
(`--forcar-op true`). O defeito do roteador **nao e desta fila** e nao esta consertado por esta
oportunidade: ele foi registrado como `Z-058` na zeladoria, porque o conserto muda
`research/ferramentas/oportunidades.js`, que e ferramenta do fluxo.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova: o conserto cai dentro da entrega de `T-105`, que está `bloqueada` e viva (`grep estado_operacional`). Vai na reentrega depois do reescopo pelo `diretor`. Uma tarefa separada duplicaria `T-105`. **Não criar tarefa derivada enquanto `T-105` estiver viva.** Quem concluir a reentrega encerra esta OP.

Seis perguntas: (1) vivo pela leitura; (2) morte observável com `M >= 1000`; (3) a cadeia congelada e `varredura-estados.js` estão na outbox de `T-105`; (4) sem duplicata; `OP-648` e `OP-650` são outros achados da mesma entrega; (5) conserto nomeado (mais seeds sobre o mesmo controle); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
