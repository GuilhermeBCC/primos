---
id: OP-473
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-053 (RC-T-053-r2)
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-473 — o criterio pre-registrado 'nao e identidade formal em Z[p]' e satisfeito por qualquer formula nao-polinomial em p, inclusive identidade em Z[p,u] com u funcao de p, e por isso nao guarda o que R-13 custou

## Oportunidade

O criterio de sucesso pre-registrado de `T-053` — verbatim, *"nao e identidade formal em
`Z[p]`"* — e satisfeito por **qualquer** formula que nao seja polinomio em `p`, e portanto
tambem por uma identidade polinomial em `Z[p, u]`, onde `u` nao e variavel livre e sim funcao
de `p` (o lado impar de `p = u² + v²`). Um criterio que pretendia excluir o modo de falha de
`R-13` deixa passar a mesma falha assim que o anel ganha um simbolo derivado de `p`.

## Por que vale

Medido em `T-053`: dos 256 fechamentos, 220 sao polinomio em `p` (colapsam) e **36**
sobrevivem, dos quais **29 tem forma fechada exata em `(p, u²)`** e 7 nao tem forma fechada
nenhuma. Os 29 satisfazem o criterio pre-registrado ao pe da letra e sao, simultaneamente,
identidades polinomiais num anel maior — exatamente a duvida que `§7.5` da entrega declara nao
decidir, e nao decide.

Conferi ainda que as **29/29** tem `divisivel_por_p_menos_5 = true` e `anula_em_p5_u2_1 =
true` em `outbox/tabelas/mecanismo_divisibilidade.csv`: elas estao inteiras dentro das 249
`FECHA & divisivel` que `§7.3` declara explicadas pelo mecanismo de divisibilidade identica —
o mesmo `§7.3` que conclui que ali o gate *"nao mede conteudo aritmetico"*.

`R-13` custou um `R3` e sobreviveu a cinco predicoes cegas com erro zero. O criterio escrito
para nao repetir isso e formalmente satisfeito por 29 candidatos cuja unica evidencia e do
mesmo tipo que enganou `R-13`.

**Ao nao fazer:** toda tarefa futura da linha vertical de `S1` que reusar esta formulacao vai
ler "sobreviveu ao anti-`R-13`" como sinal, quando a formulacao nao distingue conteudo
aritmetico de identidade formal em anel estendido. `T-053` nao promoveu claim e declarou o
limite — mas declarou-o na prosa, nao no criterio, e e o criterio que a proxima montagem
copia.

## Custo estimado

Baixo, e e trabalho de redacao de norma, nao de medicao: reescrever a clausula do criterio nas
instrucoes de montagem da linha vertical. A forma candidata (**nao escolhida aqui**, porque a
decisao e de quem for consertar) e exigir que a formula nao seja identidade polinomial em
**nenhum** anel gerado por funcoes de `p` ja usadas no lab (`p`, `u`, `v`, `chi`), e nao so em
`Z[p]`.

## Critério de morte

Falha se, enumerando as formulas fechadas ja registradas no lab, **nenhuma** que satisfaz
*"nao e polinomio em `p`"* for identidade polinomial num anel gerado por funcoes de `p` — ai
o criterio como esta ja separa o que promete e o achado nao procede. Falha tambem se a
clausula reescrita rejeitar algum resultado hoje **confirmado** do lab, porque entao ela e
estrita demais e o conserto e pior que o defeito.

## Busca de duplicata

Busquei em `research/oportunidades/` por `identidade formal`, `Z[p,u]`, `criterio
pre-registrado` e pelas cadeias do proprio titulo: nenhuma cobre a **fraqueza do criterio**.
`OP-236` (aberta) e vizinha e **nao** e a mesma: ela registra que o bundle nao arbitra entre
as duas leituras do controle anti-`R-13` (`§7.1` × `§7.2`) — divergencia de montagem. Esta
aqui diz que a leitura **vencedora** (`§7.2`) tambem nao basta.

## Decisão

Bloqueado. Conferi: não existe hoje um arquivo único de "instruções de montagem da linha
vertical" reutilizável — `T-053`, `T-074` e `T-095` escrevem a cláusula do critério cada uma
na própria `Instrucoes` congelada (frozen no bundle de cada tarefa), e `T-053` já está
terminal. Reescrever o critério de `T-053` retroativamente alteraria os termos de uma tarefa
já executada e julgada; a única superfície onde a correção valeria prospectivamente teria de
nascer como parte de uma tarefa nova ainda não criada, o que este lote proíbe.

Mais fundo que isso: escolher o anel certo contra o qual testar "identidade formal" — a
própria oportunidade recusa escolher, dizendo "a decisão é de quem for consertar" — é
julgamento de **mérito matemático** sobre o que conta como evidência válida nesta linha de
pesquisa, não redação de processo. `AGENTS.md` §2.5 reserva decisão de mérito ao
`revisor-critico`, ator distinto do executor; não é meu papel neste lote redefinir o que
`R-13` deveria ter barrado. O critério de morte desta oportunidade também exige, antes de
qualquer reescrita, enumerar e testar **todas** as fórmulas fechadas já registradas no lab
contra a cláusula nova, para garantir que ela não rejeita resultado hoje confirmado — um
levantamento não trivial que pertence à esteira formal (montagem + execução + parecer de
mérito), não a uma correção pontual.
