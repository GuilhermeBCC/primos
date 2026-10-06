---
id: OP-566
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: auditoria externa do sistema, 2026-09-01
papel_alvo: diretor
criado_em: 2026-09-02
medido_em:
  - research/ferramentas/despertar.js@5d7130240b7a
  - research/ferramentas/revisao-critica.js@a803da658d18
  - research/governanca/FLUXO.md@a9f9c0c48f17
  - research/governanca/papeis/revisor-critico.md@3abc383ec02d
atualizado_em: 2026-09-24
---

# OP-566 — nenhum degrau da escada serve parecer de merito bloqueante aberto, e sao 102 pareceres abertos contra 25 fechados na historia inteira: 14 das 16 tarefas bloqueadas esperam por um ato que ninguem e mandado fazer

## Oportunidade

Se a escada de `despertar.js` ganhar um degrau que sirva **parecer de mérito `bloqueante` ainda `aberta`** ao `revisor-critico` — cujo ato é `revisao-critica.js resolver` (o achado caiu, e diga o que mudou no mundo) ou `retirar` (o achado não procede) —, então as 14 tarefas hoje em `bloqueada` por parecer deixam de esperar um ato que nenhum papel é mandado fazer, e o passivo de 102 pareceres abertos passa a ter dono.

## Por que vale

**Medido em 2026-09-01**, depois de a faixa 7 (`Z-041`) entrar:

| | |
|---|--:|
| pareceres no acervo, `estado: aberta` | **102** |
| pareceres `resolvida` em toda a história | **25** |
| alvos com parecer `bloqueante` **aberto** | 37 |
| desses, alvos que são tarefa (`T-NNN`) | **14** |
| tarefas em `bloqueada` | 16 |
| bloqueadas cujo alvo tem parecer bloqueante aberto | **14** — T-066, T-072, T-076, T-080, T-100, T-106, T-119, T-126, T-128, T-133, T-134, T-135, T-138, T-139 |
| bloqueadas que a faixa 7 serviria hoje | **0** |

A faixa 7 foi criada para destravar bloqueio cuja causa caiu, e ela está correta — mas na fila
real **não sobra nenhuma candidata**, porque a segunda parede (parecer) está de pé em 14 das 16.
O gargalo mudou de lugar assim que o primeiro foi medido.

**Por que ninguém fecha:** `research/governanca/papeis/revisor-critico.md` **não menciona**
`resolver` nem `retirar` (`grep -i "resolver\|retirar"` no arquivo: zero linhas). A ferramenta
existe e é documentada só no `--help` de `revisao-critica.js`. E a escada não tem condição que
sirva um parecer aberto: os degraus de crítico são `resultado_entregue` (2) e `em_revisao` (4),
ambos sobre **entrega esperando julgamento** — nenhum sobre **julgamento esperando fechamento**.
É o mesmo formato do defeito que `OP-083` mediu em 2026-08-15 ("o ato que falta não é revisar: é
FECHAR a revisão"), resolvido lá só para a tarefa que está em `resultado_entregue`.

**O que se perde sem isso:** 14 tarefas — a maioria de pesquisa — ficam paradas indefinidamente,
e o passivo de pareceres cresce monotonicamente: 102 abertos contra 25 fechados em toda a
história é uma razão de 4 para 1 que não se estabiliza sozinha.

## Custo estimado

Pequeno em código, **grande em decisão**. O código é um degrau novo na escada (o mesmo formato
de `Z-041`: uma condição, uma ordem, um teste) mais as instruções no arquivo do papel.

O que a torna cara é o que **não** é código: onde o degrau entra e o que o crítico pode fazer com
o parecer alheio. Fechar parecer é ato de mérito, e a separação de atores vale — quem escreveu o
parecer não deveria ser o único que pode fechá-lo, e quem executou a entrega não pode fechá-lo de
jeito nenhum. Isso é **norma**, e `DEC-004` §5 diz que mudar norma é exclusivo do dono.

**Fora de escopo, e declarado:** fechar os 102 pareceres em lote. Cada um exige julgar se o
achado ainda procede — é exatamente o trabalho que o degrau existiria para distribuir, não um
mutirão.

## Critério de morte

A tarefa derivada FALHA se qualquer um destes ocorrer: (a) o degrau novo servir parecer a quem
executou a entrega julgada, ou ao próprio autor do parecer sem que a norma o autorize
explicitamente; (b) o degrau passar à frente de entrega esperando parecer (`resultado_entregue`,
degrau 2), porque julgamento novo tem precedência sobre fechamento de julgamento velho; (c) o
ato servido não corresponder ao que `revisao-critica.js` aceita (`resolver` exige "o que mudou no
mundo", `retirar` exige "por que o achado não procede") — ordem que prescreve comando inválido é
o defeito de `Z-035` outra vez; (d) `npm test` ou `validar.js` regredirem; (e) o número de
pareceres `aberta` não cair em 7 dias após o degrau entrar, medido pelo mesmo comando desta OP —
se não cair, o degrau é decorativo e a hipótese desta OP está errada.

## Busca de duplicata

Buscado em `research/oportunidades/` por `parecer`, `bloqueante`, `resolver`, `revisao-critica`.
A mais próxima é **OP-083** (2026-08-15, encerrada): mediu que o despertar servia "entrega
aguardando parecer" para uma tarefa cujo parecer **já estava escrito**, e o conserto foi mudar o
`porque` do degrau `resultado_entregue` — cobre o parecer recém-escrito sobre entrega viva, não o
parecer aberto sobre tarefa bloqueada, que é este achado. **OP-081** e **OP-195** tratam das
arestas da máquina de estados sob parecer bloqueante, não de quem o fecha. Em
`research/zeladoria/`: nada. Não achei duplicata.

## Decisão

**Nota do planejador em 2026-09-24 (`planejador-g1`): resolvida por `Z-045`, encerramento pendente.** O degrau que esta OP pede existe: `research/zeladoria/Z-045-criar-o-degrau-que-serve-parecer-bloqueante-aberto-ao-reviso.md` está `estado: resolvida` (`grep -m1 "^estado:"`), e `research/ferramentas/despertar.js` traz `// Z-045 (OP-566, ordem do dono em 2026-09-02): o degrau que faltava.` e os comentários dos critérios (a) e (b) desta OP (`grep -n "OP-566" research/ferramentas/despertar.js` → linhas 933, 946, 1175). Não confiro aqui se os critérios (c)-(e) foram todos cobertos — isso é do `revisor-integrador` ao encerrar com `oportunidades.js encerrar --artefato`. Sem tarefa nova: seria duplicar trabalho feito.

aceita. Achado confirmado ao reler `research/ferramentas/despertar.js` em 2026-09-03: a escada
tem degraus para "entrega esperando julgamento" (`resultado_entregue`, `em_revisao`) mas nenhum
para "julgamento esperando fechamento" — nao ha condicao alguma que sirva um parecer
`bloqueante`/`aberta` ao `revisor-critico`. O bloqueio real e de norma, nao de codigo: a propria
OP diz que "fechar parecer e ato de merito" e que a separacao de ator (quem escreveu o parecer
nao deveria ser o unico que pode fecha-lo; quem executou a entrega nao pode fecha-lo de jeito
nenhum) e norma, e `DEC-004` §5 reserva mudanca de norma ao dono. `research/governanca/papeis/
revisor-critico.md` esta em `research/governanca/`, fora do alcance deste executor (papel
executor nao edita governanca inteira). Nao apliquei o conserto.

Texto proposto para o dono aplicar, se concordar:

1. Em `research/governanca/papeis/revisor-critico.md`, acrescentar uma secao (ou paragrafo)
   dizendo explicitamente que o revisor-critico tem o dever de rodar `revisao-critica.js
   resolver` (quando o achado caiu e o motivo diz o que mudou no mundo) ou `revisao-critica.js
   retirar` (quando o achado nao procede) sobre pareceres `bloqueante`/`aberta` que ele mesmo
   nao escreveu e cuja entrega ele nao executou — replicando a separacao de ator que ja vale
   para os degraus 2 e 4 da escada.
2. Em `research/ferramentas/despertar.js`, um degrau novo (mesmo formato de `Z-041`/faixa 7:
   uma condicao, uma ordem, um teste) que sirva ao `revisor-critico` um parecer
   `bloqueante`/`aberta` cujo autor nao seja o proprio ator e cujo executor da entrega julgada
   tambem nao seja o proprio ator — entrando DEPOIS de `resultado_entregue` (degrau 2, condicao
   (b) do criterio de morte exige julgamento novo na frente de fechamento de julgamento velho).
3. Teste de regressao em `research/testes/` cobrindo os cinco itens do criterio de morte desta
   OP, principalmente (a) autor/executor barrados e (c) a ordem so prescrever `resolver`
   (motivo = "o que mudou no mundo") ou `retirar` (motivo = "por que o achado nao procede").
4. Reavaliar a 7 dias apos o degrau entrar: contar pareceres `estado: aberta` outra vez com o
   mesmo metodo desta OP; se nao cair, a hipotese caiu e o degrau e decorativo (item (e) do
   criterio de morte).

O dono pode reverter esta decisao ou aplicar o conserto ele mesmo / delegar a quem tenha
alcance sobre `research/governanca/`.
