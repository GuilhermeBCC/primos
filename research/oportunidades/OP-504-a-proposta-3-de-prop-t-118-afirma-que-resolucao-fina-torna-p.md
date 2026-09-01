---
id: OP-504
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: T-120 (PROP-T-120 proposta 8, confirmada por agente-1)
papel_alvo: agente-cientifico
criado_em: 2026-08-27
atualizado_em: 2026-09-01
---

# OP-504 — a proposta 3 de PROP-T-118 afirma que resolucao fina torna p25 = 0 MAIS provavel e a aritmetica de Math.round aponta o contrario; RES-T-120 sec 5.5 mediu 0 nas duas resolucoes e nao decidiu

## Oportunidade

A proposta 3 de `PROP-T-118` afirma literalmente que *"uma resolucao mais fina torna `p25 = 0`
MAIS provavel, nao menos"*, e usa isso para argumentar que consertar o piso de `horas()` pode
ativar em silencio o ramo `Infinity` de `calcularQ`, que nunca rodou. A aritmetica de
`Math.round` aponta o contrario: `Math.round(x*10)/10` devolve `0` para toda media abaixo de
`0,05 h` (3 min), e `Math.round(x*1000)/1000` devolve `0` so abaixo de `0,0005 h` (1,8 s) — o
intervalo que colapsa em zero encolhe cem vezes, logo `p25 = 0` fica MENOS provavel, nao mais. A
frase e falseavel: medir a incidencia de `p25 = 0` sobre as mesmas 25 grades em duas resolucoes
deve subir com a resolucao mais fina se a proposta 3 estiver certa, e cair (ou ficar igual) se a
aritmetica estiver certa.

## Por que vale

**Medido em `RES-T-120` secao 5.5:** `Q` infinito ocorreu **0 vezes em P1 e 0 vezes em P2**, e
celulas com `s = 0` exato foram **0 nas duas**. A medicao NAO decide entre as duas leituras — so
mostra que a borda continua sem uso em nenhuma das duas resolucoes.

O ganho concreto: a afirmacao esta escrita numa proposta ja confirmada e ja gerou uma tarefa
(`T-120`); se ela estiver invertida, a proxima tarefa que consertar o piso vai vigiar a borda
errada — vai esperar que resolucao fina precipite `Infinity`, quando a aritmetica diz que
resolucao fina o afasta. O que se perde ao nao fazer: um argumento aritmetico simples fica
pendurado sem veredito numa fonte que a linhagem cita.

## Custo estimado

Baixo para medir mais um ponto do mesmo eixo (resolucao) — e ja foi feito: `OP-518` registra que
`Q = Infinity` ocorre `0` vezes em seis degraus de resolucao (`k` = 1, 2, 3, 4, 6 e o proxy
`k = 12`, medido em `T-122`), e conclui que o eixo da resolucao esta **esgotado** como caminho
para decidir esta oportunidade — ausencia em seis resolucoes nao prova impossibilidade, so
mostra que mais casas decimais nao vao decidir. Decidir exige outro eixo: um corpus com tarefas
de duracao sub-minuto, ou `W` menor que `0,5 d`, que e ordem de grandeza acima de um replay —
dado novo, nao reanalise.

## Critério de morte

Se um corpus com tarefas de duracao sub-minuto (ou `W` menor que `0,5 d`) produzir `p25 = 0` com
frequencia MAIOR na resolucao fina do que na grosseira, entao a proposta 3 de `PROP-T-118` estava
certa e a aritmetica de `Math.round` nao capturava o efeito dominante (por exemplo, a distribuicao
real das duracoes concentra massa perto do novo limiar); se produzir com frequencia MENOR ou
igual, a aritmetica se confirma. Se nenhuma configuracao de corpus testada produzir `p25 = 0` em
nenhuma das duas resolucoes, a tarefa derivada **falha** por medir uma borda que o dado nao
alcanca em nenhum regime disponivel.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` por `Math.round`, `p25 = 0` e `MAIS provavel`:
`OP-491` e `OP-493` sao vizinhas (estimador e fronteira de `p25 = 0`) e nao duplicatas — nenhuma
das duas decide a direcao do efeito da resolucao. `OP-518` (registro, `T-122`) e a continuacao
direta desta oportunidade pelo eixo da resolucao, e ja anexa a si mesma como nao-resolvendo esta.
Origem: proposta 8 de `PROP-T-120`, confirmada por `agente-1` em 2026-08-27; o corpo desta
oportunidade estava vazio ate esta triagem (2026-09-01) — reconstruido verbatim a partir do texto
ja medido em `research/tarefas/T-120/outbox/propostas.md` linha 83, mais a evidencia adicional ja
publicada em `OP-518`, sem medicao nova.

## Decisão

**Aceita em 2026-09-01, bloqueada.** O corpo desta oportunidade estava vazio e eu o reconstitui
integralmente a partir do texto ja medido em `PROP-T-120` proposta 8 mais a evidencia adicional
ja publicada em `OP-518` (`T-122`, seis degraus de resolucao, `0` ocorrencias de `Q = Infinity`
em todos), sem medicao nova. Achado correto e confirmado, e o proprio `OP-518` ja registrou que o
eixo da resolucao esta esgotado como caminho para decidir. Decidir exige um corpus novo (tarefas
sub-minuto ou `W` menor que `0,5 d`), que e trabalho de medicao de outra ordem de grandeza, nao
de triagem de fila. Fica para o `agente-cientifico` (papel_alvo ja declarado) montar esse corpus
conforme o criterio de morte proprio da oportunidade.
