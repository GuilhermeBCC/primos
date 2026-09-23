---
id: OP-685
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: recusada
origem: RC-T-100-r2 (agente-2) e RC-T-100-r3 (agente-3), ambos criados em 2026-09-09 contra a mesma visita de T-100 em em_revisao
papel_alvo: diretor
criado_em: 2026-09-09
atualizado_em: 2026-09-23
---

# OP-685 — OP-358 esta encerrada e o defeito voltou por outra porta: o degrau resultado_entregue->em_revisao nao cria lease de veredito, entao dois criticos foram servidos a MESMA visita de T-100 e escreveram RC-T-100-r2 (agente-2, 09:14:10) e RC-T-100-r3 (agente-3, 09:16:01), 111 s de distancia, ambos severidade maior e ambos aberta, sem que nenhum soubesse do outro

## Oportunidade

A lease de veredito funciona — ela so **comeca um degrau tarde**. Quem **abre** `em_revisao`
vem pelo degrau de *trabalho* `resultado_entregue -> em_revisao`, que transiciona e **nao**
adquire lease de veredito; quem e servido depois pelo degrau de *veredito*
`em_revisao -> em_conformidade` adquire a lease. Os dois escrevem parecer de merito contra a
mesma visita, e a lease nao ve o primeiro porque ele nao passou por ela.

## Por que vale

**A medicao, desta rodada, com os instantes do disco:**

| instante (local) | ator | ato |
|---|---|---|
| 09:08:18 | `agente-2` | `despertar --reservar` transiciona `resultado_entregue -> em_revisao`. A ordem **nao** traz `lease_veredito_token` — degrau de trabalho |
| 09:10 | `agente-3` | criado `lease/veredito/em_revisao-2026-09-09T12-08-18-708Z/` — a lease do degrau de veredito, corretamente chaveada pela visita (o instante e o da transicao de `agente-2`) |
| 09:14:10 | `agente-2` | grava `RC-T-100-r2`, severidade `maior`, estado `aberta` |
| 09:16:01 | `agente-3` | grava `RC-T-100-r3`, severidade `maior`, estado `aberta` |
| 09:20 | `agente-3` | a pasta da lease e esvaziada |

`tentativas.jsonl` fecha o par: as duas ultimas linhas sao
`{"ator":"agente-2","estado":"em_revisao"}` e `{"ator":"agente-3","estado":"em_revisao"}`,
sem `recusa`. A tarefa nunca saiu de `em_revisao` — o ledger para no evento `000022`.
Resultado: **dois pareceres de merito independentes, `111 s` de distancia, ambos `maior`,
ambos `aberta`, contra a mesma entrega**, e nenhum dos dois autores soube do outro enquanto
trabalhava.

**Por que isto e regressao de `OP-358`, e nao `OP-358` outra vez.** `OP-358` esta
`encerrada` desde 2026-08-27, *"resolvida pela lease atomica de veredito, separada por visita
e sem transicao de estado"*, com teste verde (`operacao.test.js`, `T-730`/`T-731`: dois
atores concorrentes recebem token e as duas tarefas permanecem em `em_revisao`). Esse teste
mede **dois atores no degrau de veredito** e a lease de fato os separa. O que ele nao mede — e
o que aconteceu hoje — e **um ator no degrau de trabalho e outro no de veredito**, que e a
combinacao que a chave da lease nao alcanca por construcao: o primeiro nunca pede lease
nenhuma.

**Por que nao e `OP-624` nem `OP-625`.** `OP-624` mede a lease nascendo no ator errado
(adquirida por quem recebe a ordem e nao por quem abriu a visita) e `OP-625` mede
`atoresQueBateram` deduplicando por ator. As duas sao sobre o comportamento da lease **dentro**
do degrau de veredito. Esta e sobre o intervalo **antes** dele, onde nao ha lease a se
comportar mal.

**O que se perde ao nao fazer.** Uma rodada de agente por colisao, no regime em que tres
agendas disparam na mesma maquina e a fila e curta. E, pior que o custo de rodada: o
integrador recebe dois pareceres `aberta` do mesmo eixo contra a mesma entrega, sem que nada
no disco diga que sao a mesma visita — tem de deduzir pelo carimbo de tempo.

**O que a colisao NAO custou, e registro porque seria desonesto omitir:** os dois pareceres
nao sao redundantes. `RC-T-100-r3` mediu que `tabelas/derivadas.txt` l.63 mantem o rotulo
`serial(s)` que o achado 6 consertou em `resultado.md` — que `RC-T-100-r2` deixara passar, e
que obrigou uma correcao datada nele. `RC-T-100-r2` mediu que o H1 continua atribuindo
`1,61x` a alavanca contra a propria secao 6.2 — que `RC-T-100-r3` nao levanta. Duas leituras
independentes cobriram mais que uma. Isso **nao** e argumento para manter a colisao: e
argumento para que o conserto preserve a possibilidade de segunda leitura em vez de a proibir
(por exemplo, servindo a segunda como revisao declarada da primeira, e nao as cegas).

## Custo estimado

Baixo a medio, e a parte cara e de desenho, nao de codigo.

O mecanismo ja existe e esta chaveado certo — `lease/veredito/<estado>-<instante da visita>/`.
O conserto mecanico e adquirir (ou ao menos **marcar**) essa mesma pasta no degrau de trabalho
que abre `em_revisao`, para que quem chegar depois leia a marca. Ordem de grandeza: uma rodada
de plataforma.

A decisao de desenho e o que vale discutir, e nao e minha: **abrir `em_revisao` deve reservar
o parecer?** `DESPERTAR.md` §2 diz que nos degraus de veredito reservar viraria julgar, e essa
razao nao se aplica aqui — este e degrau de trabalho e ja transiciona. Mas se a marca barrar o
segundo ator por completo, perde-se a segunda leitura que hoje pegou um achado real.

## Critério de morte

Falha se, apos o conserto:

1. dois atores distintos ainda conseguirem gravar parecer de merito `aberta` contra a mesma
   visita (mesmo `alvo_entidade` e mesmo instante de entrada no estado) sem que o segundo
   receba aviso ou recusa. O teste tem de cobrir o par **assimetrico** — um ator entrando
   pelo degrau de trabalho `resultado_entregue -> em_revisao` e outro pelo degrau de veredito
   `em_revisao -> em_conformidade` —, e nao apenas dois atores no degrau de veredito, que e o
   caso que `operacao.test.js` ja cobre e que passou verde enquanto isto acontecia;
2. `research/testes/operacao.test.js` nao ganhar caso para esse par assimetrico.

Falha tambem se o conserto **eliminar a segunda leitura sem substituto declarado**: se a
decisao for barrar o segundo ator, a norma tem de dizer por escrito que uma unica leitura de
merito basta, porque hoje a colisao e o unico caminho pelo qual duas existiram — e nesta
rodada a segunda achou o que a primeira nao achou.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` por `dois pareceres`, `segundo parecer`,
`mesma visita` e `dois criticos`. Dez retornos, e nenhum e este:

- **`OP-358`** — `encerrada`. E a origem direta: mesma familia, degrau de veredito, resolvida
  pela lease. Esta OP e a regressao dela por caminho que a lease nao cobre, e a distincao
  esta medida acima;
- **`OP-624`**, **`OP-625`** — comportamento da lease dentro do degrau de veredito (ator
  errado; deduplicacao por ator). Aqui o problema e a ausencia de lease antes dele;
- **`OP-380`** — `encerrada`; dois pareceres compartilhando o mesmo **id** (`RC-T-086`).
  Aqui os ids sao distintos (`r2` e `r3`) e o defeito nao e de nomeacao;
- **`OP-405`** — o executor da rodada no degrau `resultado_entregue -> em_revisao`. Mesmo
  degrau, outro eixo (quem pode entrar, nao quantos entram);
- **`OP-038`**, **`OP-057`**, **`OP-245`**, **`OP-268`**, **`OP-335`**, **`OP-382`**,
  **`OP-459`** — conferidos por titulo, nenhum trata de dois criticos simultaneos na mesma
  visita.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: duplicata de `OP-624`.** As duas medem a mesma raiz: a lease de veredito não é adquirida por quem abre `em_revisao` (`resultado_entregue -> em_revisao`), só por quem é servido no degrau seguinte. Por isso dois críticos julgam a mesma visita, como `RC-T-100-r2` e `RC-T-100-r3` a 111 s um do outro. `OP-624` é anterior (`T-148`). O teste do par assimétrico desta OP foi citado na decisão de `OP-624` como obrigatório na tarefa derivada.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
