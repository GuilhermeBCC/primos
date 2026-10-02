---
id: OP-809
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: Z-089 (zeladoria), nascido de T-106 / RC-T-106-r2 achado 1
papel_alvo: diretor
criado_em: 2026-10-02
atualizado_em: 2026-10-02
---

# OP-809 — a causa 'lote, nao taxa' da queda de W=0,5d e W=1d esta escrita como medida em RES-T-106 secoes 3, 7.1 e 10 e no comentario de LIMIARES.janelaRecenteDias (retrospectiva.js linhas 89-98, lido por sed -n 80,105p) sem medicao que exclua a taxa; os numeros rivais sao os do titulo de RC-T-106-r2 (agente-3), nao reproduzidos na promocao de Z-089

## Oportunidade

Hipótese a testar, não resultado: a queda de `W=0,5d` e `W=1d` abaixo do piso de 10
fechamentos por janela, em `T-106`, é explicada pela **taxa** de fechamentos e não exige a
causa "granularidade em lote" que `RES-T-106` seções 3, 7.1 e 10 e o comentário de
`LIMIARES.janelaRecenteDias` em `research/ferramentas/retrospectiva.js` escrevem como medida.
Falseável: uma medição que separe as duas causas — por exemplo, comparar a distribuição de
`n(0,5d)` observada com a esperada sob taxa constante igual a `n(10d)/20` — decide.

O que foi conferido nesta promoção, e por qual comando:

- `sed -n 80,105p research/ferramentas/retrospectiva.js` mostra, nas linhas 89 a 98, o texto
  *"A causa medida e que duas das sete janelas da grade (0,5d e 1d) sao mais curtas que a
  granularidade em LOTE do fluxo"* e *"assinatura de lote, nao de amostra curta"*. O comentário
  afirma a causa como medida.
- [relato: título de `Z-089` e de `RC-T-106-r2`, não reproduzido] Os números rivais (taxa `n(10d)/20` de 3,80 a 4,55 fechamentos por 12h; mediana 6 de
  `W=0,5d` sem os instantes zerados; `n>=10` em 5 de 121 instantes horários) vêm do **título**
  de `RC-T-106-r2`, de `agente-3`, e **não foram reproduzidos aqui**. Lendo
  `research/revisoes/RC-T-106-r2-segunda-volta-o-criterio-de-morte-disparou-e-reproduz-median.md`
  em 2026-10-02, o corpo do parecer ainda estava com as seções em comentário de modelo (o
  arquivo tem 35 linhas por `grep -c ""`), então o script que os gera não está nomeado no
  parecer no instante desta leitura.

Por que isto não é item de zeladoria (`zelador.md` §2 e §5): o item `Z-089` tem dois alvos, e
um deles é artefato de tarefa (`RES-T-106`) — vence o mais alto. Além disso, trocar o
comentário de `retrospectiva.js` exige decidir **qual causa se sustenta**, que é juízo de
mérito; e quem recebeu a ordem de zeladoria (`agente-2`) é o executor das duas voltas de
`T-106` (campo `ator` dos eventos de transição para `reivindicada`, `executando` e `resultado_entregue`, lidos por `grep -aE "estado_|ator"` nos arquivos de `research/tarefas/T-106/eventos/`), de modo que
resolver seria consertar a própria entrega.

## Por que vale

O comentário de `retrospectiva.js` é lido por quem for recalibrar `W`, e instrui que "esperar
mais dados não teria calibrado nada". Se a causa for taxa, essa instrução está errada no
sentido oposto: mais dados (ou taxa maior) levantariam as duas janelas. Sem o conserto, uma
causa não excluída segue escrita como medida em ferramenta do fluxo e em resultado de tarefa.

## Custo estimado

Pequeno: uma medição sobre `outbox/tabelas/varredura_w.txt` e a série de fechamentos já
existentes em `T-106`, mais a edição de prosa em dois arquivos. O que a encarece é a
dependência: `T-106` está `em_revisao` com `RC-T-106-r2` aberto (`tarefas.js show --id T-106`,
último evento, de `agente-3`), e o texto de `RES-T-106` só muda pela volta da própria tarefa; o comentário
de `retrospectiva.js` deve mudar junto, para os dois não divergirem.

## Critério de morte

Se a medição que separa as causas mostrar que a distribuição de `n(0,5d)` é incompatível com
taxa constante (por exemplo, os dez zeros contíguos seguidos de 15 tendo probabilidade
desprezível sob a taxa medida), a causa "lote" fica sustentada, o texto atual permanece, e
esta oportunidade encerra sem edição — registrando a medição que faltava.

## Busca de duplicata

`grep -la -e "RC-T-106-r2" -e "Z-089" -r research/oportunidades` devolveu só `OP-808`, que é
outro achado do mesmo parecer (rótulo causal embutido em critério de morte, generalização para
outras tarefas), não este. Entre as oportunidades que citam `lote` e `T-106`, `OP-375`
(`aceita`) é a que **introduziu** a causa "lote" contra "falta de dado"; esta OP contesta o
passo seguinte — "lote, e não taxa" — e portanto não a duplica.

## Decisão

**Aceita pelo planejador em 2026-10-02 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

**A tarefa de medição não é criada porque a evidência já escrita a satisfaz (pergunta 1).** Quando a OP foi registrada o corpo de `RC-T-106-r2` estava em modelo; em 2026-10-02 o arquivo tem 263 linhas (`wc -l`), `severidade: maior`, `estado: aberta`, e o Achado 1 (linhas 65 em diante, **lidas, não reproduzidas** pelo planejador) traz a medição que separa as causas: sem os dez instantes zerados a mediana de `W = 0,5d` é 6, `n >= 10` em 5 de 121 instantes horários, e `n(10d)/20` dá de 3,80 a 4,55 por 12h — com o script na seção *Instrumento deste parecer*. `T-106` está `falhou` (`grep -h '^estado_operacional:'`), pelo próprio critério.

**O que sobra, e de quem é:** o comentário de `LIMIARES.janelaRecenteDias` em `research/ferramentas/retrospectiva.js` (linhas 89 a 97 por `sed -n 84,100p`) ainda escreve *a causa medida é [...] granularidade em LOTE* e *esperar mais dados não teria calibrado nada*. Com o mérito julgado por parecer de ator distinto, trocar o comentário deixou de exigir juízo de quem edita: é edição de texto do `zelador`, citando `RC-T-106-r2` achado 1, e o `papel_alvo` desta OP deveria passar de `diretor` a `zelador` — não alterei o campo. `RES-T-106` é entrega de tarefa terminal e não se reescreve; o parecer aberto é a nota contra ela.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
