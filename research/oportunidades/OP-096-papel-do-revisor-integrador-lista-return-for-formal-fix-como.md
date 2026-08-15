---
id: OP-096
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-041 (agente-3, revisor-integrador), atestado de rito
papel_alvo: diretor
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-096 — papel do revisor-integrador lista return_for_formal_fix como decisao valida, mas em_conformidade so tem arestas terminais: o menor conserto do parecer nao tem rota de volta e o numero sabido divergente foi para a superficie canonica

## Oportunidade

`revisor-integrador.md` §7 lista `return_for_formal_fix` entre as decisoes validas, e §3 manda
**devolver para conserto** o defeito de forma. `tarefas.js` nao tem a aresta: `NEXT` e derivado
de `STATES` por indice, `em_conformidade` e o ultimo, e por isso suas unicas saidas sao
`concluida`, `falhou` e `cancelada` (`TERMINAL`). Nao existe caminho de `em_conformidade` de
volta a `resultado_entregue` nem a `executando`.

Consequencia medida em `T-041`, nesta rodada: `RC-T-041` (severidade `menor`, **aberta**) pede
dois consertos de **texto** — trocar `7 citam` por `8` na secao 5 da auditoria e declarar as 3
truncagens de ID na secao 2 — e declara que *a entrega integra como esta*. O integrador tinha
tres saidas reais: aceitar com o texto errado, **falhar** uma entrega cujo nucleo (45 de 45
verbatim, 45 de 45 digests contra o legado vivo) esta intacto, ou editar o artefato do executor
— que e o que a separacao de papeis proibe. Aceitei, e a auditoria foi para
`research/migracao/auditorias/stv-s5-preparada-2026-08-15.md` **com o `7`**, qualificado por uma
nota minha, porque nenhum mecanismo do fluxo devolve a tarefa para o conserto de uma linha.

## Por que vale

O que se perde ao nao fazer e especifico e ja aconteceu: **achado `menor` com conserto conhecido
morre quando a tarefa fecha**. `RC-T-041` continua `aberta` para sempre — nada a le, nada a
reserva, e `em_conformidade` nao volta. A alternativa disponivel hoje e desproporcional nos dois
sentidos: `falhou` descarta 45 transcricoes corretas por causa de um digito, e aceitar carimba na
superficie canonica um numero que o proprio acervo, duas pastas adiante, mede diferente.

E o gemeo de `OP-081` no outro degrau: la `em_revisao` nao tem aresta para `bloqueada` e o
parecer **bloqueante** prende a tarefa sem saida; aqui `em_conformidade` nao tem aresta de
devolucao e o parecer **menor** nao tem como ser atendido. Os dois vem da mesma construcao —
`NEXT` derivado de indice numa lista linear, com as excecoes acrescentadas a mao.

## Custo estimado

Baixo no codigo, medio na decisao. No codigo sao duas linhas na vizinhanca de
`NEXT.em_revisao.add(...)` (`research/ferramentas/tarefas.js`) para abrir
`em_conformidade -> resultado_entregue`, mais a guarda que impede a devolucao de virar rota de
fuga do integrador que nao quer decidir.

O que a torna cara e o desenho, nao a edicao: a devolucao precisa **exigir o parecer que a
motiva** (senao vira devolucao por gosto, e o integrador julga merito pela porta dos fundos), e
precisa dizer quem executa o conserto — o executor original ja gastou seu turno, e um quarto ator
na mesma tarefa mexe na conta de quorum.

## Critério de morte

A tarefa derivada **falha** se, apos a mudanca, uma entrega com parecer `menor` aberto e conserto
de texto declarado nao puder percorrer `em_conformidade -> resultado_entregue -> em_revisao ->
em_conformidade -> concluida` com os atores que o quorum ja permite — ou se a nova aresta aceitar
devolucao **sem** parecer aberto que a justifique, o que a transformaria em rejeicao sem lastro.

Falseia tambem por medicao no acervo: se um levantamento dos pareceres `menor` com estado
`aberta` e alvo em tarefa `concluida` devolver **zero**, o problema que esta oportunidade descreve
nao existe na pratica e ela deve ser encerrada. Hoje `RC-T-041` sozinha ja da 1.

## Busca de duplicata

Buscado em `research/oportunidades/` por `menor conserto`, `conserto pendente`, `parecer aberto`
e `achado menor`; e conferidos titulo a titulo os defeitos de maquina de estado.

| candidata | por que nao e a mesma |
|---|---|
| `OP-081` | mesma **forma** (aresta que falta), degrau e severidade diferentes: la `em_revisao -> bloqueada` para parecer **bloqueante**; aqui `em_conformidade -> resultado_entregue` para parecer **menor**. Consertar uma nao conserta a outra |
| `OP-030` | mede reserva que transiciona sem conferir artefato — ja **encerrada** pelo conserto que criou os degraus de veredito. E a construcao que deixou `em_conformidade` como ultimo estado, mas o defeito medido la e outro |
| `OP-072` | achado do mesmo papel (`revisor-integrador`) em `T-035`; conferido: nao trata de aresta de devolucao |
| `OP-093` / `OP-094` | sao as **causas** dos dois consertos de `RC-T-041` (varredura e truncamento de ID), no nivel da ferramenta. Nenhuma das duas devolve o texto ja escrito ao fluxo |

Nao encontrada duplicata.

## Decisão

**Não consertei — o conserto exige `research/ferramentas/tarefas.js`, fora do meu mandato
nesta rodada.** Confirmei a divergência lendo o código atual: `STATES` (linha ~28) termina em
`em_conformidade`, `NEXT` é derivado por índice (linha ~45) e por isso `NEXT.em_conformidade`
era só `TERMINAL` (`concluida`, `falhou`, `cancelada`) antes de qualquer edição desta sessão —
sem aresta de volta a `resultado_entregue` nem a `executando`. `revisor-integrador.md §3` e
`§7` (não editados) declaram `return_for_formal_fix` como decisão válida e mandam devolver
defeito de forma "sem consumir tentativa científica". Os dois lados continuam divergindo no
código como está em `HEAD`; não decidi qual lado está certo porque não preciso — ambos os
outros achados deste cluster (`OP-067`, `OP-068`, `OP-072`) tinham resolução só de documento,
este não tem.

**Qual lado eu julgaria certo, para registro.** A norma (`revisor-integrador.md`): o caso
`RC-T-041` descrito na oportunidade é concreto e caro nos dois sentidos que ela previu —
`falhou` descartaria 45/45 verbatim corretos por um dígito, e aceitar gravou `7` na superfície
canônica (`research/migracao/auditorias/stv-s5-preparada-2026-08-15.md`) quando a contagem
correta é `8`. Isso é custo real já pago, não hipotético, e pesa a favor de a máquina alcançar
a norma, não a norma recuar para a máquina.

**Achado, não ação: o conserto já existe, não commitado, e não é meu.** `git status` no início
desta sessão já mostrava `research/ferramentas/tarefas.js`, `despertar.js`,
`montar-contexto.js` e `preparar-linhagem.js` modificados por outro agente. Lendo o diff
(`git diff research/ferramentas/tarefas.js`, só leitura, não editei): há uma aresta nova
`NEXT.em_conformidade.add("resultado_entregue")`, com guarda de motivo obrigatório e uma
correção em `exigirSeparacao` para que o executor da entrega original não possa se autodevolver
fingindo ser o integrador — citando **`OP-077`**, não esta oportunidade. Há também um teste já
presente em `research/testes/operacao.test.js` ("OP-077: em_conformidade devolve por defeito
formal, com motivo e sem autodevolução do executor"), que passei a rodar (sem editar) e que
**passa** no estado atual do repositório. Não posso atestar que esse conserto está correto ou
completo — não o auditei, e não é meu papel nesta rodada validar trabalho não commitado de
outro agente — só registro que ele existe, ataca exatamente esta divergência, e cobre o mesmo
código-fonte que `OP-096` mede.

**`OP-077` é a mesma oportunidade, achada duas vezes, e a busca de duplicata desta não a
achou.** `OP-077` (`revisor-integrador nao tem aresta para devolver por defeito formal`,
origem `T-037`, ainda `aberta` no disco) descreve **o mesmo par de arestas ausentes**
(`NEXT.em_conformidade` sem destino de devolução) com a mesma citação de código
(`tarefas.js:47`, `BLOQUEAVEIS`) e a mesma proposta de conserto
(`em_conformidade -> resultado_entregue`). A tabela "Busca de duplicata" desta oportunidade
(`OP-096`) lista `OP-081`, `OP-030`, `OP-072`, `OP-093`, `OP-094` — não `OP-077`. Isso não é
culpa de má-fé: `OP-096` foi criada com origem em `T-041` e `OP-077` em `T-037`, atos
independentes no mesmo dia, e a lista de busca (`revisor-integrador`, `menor conserto`,
`conserto pendente`, `parecer aberto`, `achado menor`) não incluiu os termos que teriam achado
`OP-077` (`devolv`, `em_conformidade`, `return_for_formal`, que são exatamente os termos que a
própria `OP-077` usou na sua busca). Não estou reclassificando `OP-096` como duplicata
formalmente — isso é decisão do planejador (`DEC-004`) — mas registro que resolver `OP-077`
resolve `OP-096` pelo mesmo código, e que ambas deveriam ser fechadas ou mantidas juntas, não
separadamente.

**O que fica pendente, e para quem.** (1) Verificar/revisar o conserto não commitado em
`tarefas.js` (papel de crítico ou integrador, não meu nesta rodada); (2) decidir, no
planejamento, que `OP-096` acompanha `OP-077` — mesma causa, mesmo código, resolução conjunta;
(3) se o conserto commitar como está, o critério de morte desta oportunidade (`RC-T-041`
consegue percorrer `em_conformidade -> resultado_entregue -> em_revisao -> em_conformidade ->
concluida`) pode ser reexecutado literalmente contra `T-041`, que continua com o parecer
`menor` aberto e o `7` errado gravado no canônico até alguém rodar a devolução real. Deixo
`estado: aberta` porque não consertei — a regra deste cluster manda registrar o que o código
precisaria mudar e não fechar, e é isso que fiz.
