---
id: OP-656
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: RC-T-112-r2 achado 1 (T-112 r2)
papel_alvo: agente-cientifico
criado_em: 2026-09-07
atualizado_em: 2026-09-23
---

# OP-656 — exclusao de fonte justificada por 'esta resumido nas Instrucoes' nao confere que o resumo carregue o que a entrega vai citar: T-112 excluiu RC-T-072 assim e depois citou dela 0,020h, numero que ela nao publica (mede 0,05h) e que inverte a conclusao da frase

## Oportunidade

O `prova-contexto.md` aceita excluir uma fonte com a justificativa *"o que a tarefa precisa dela
está resumido nas Instruções"*, e **nada confere** que o resumo carregue aquilo que a entrega vai
de fato citar da fonte excluída. Medido em `T-112`: o montador excluiu `RC-T-072` e o seu
`.log.md` com essa exata justificativa; o resumo nas Instruções carrega **estado, motivo do
fechamento e destinatário**, e nenhum número; e a entrega então citou da fonte excluída um
**número** — `0,020h` (`RES-T-112` seção 7.1, linhas 418-420) — que `RC-T-072` **não publica**
(ela mede `0,05h`, no título e nas linhas 85, 95 e 203), e que inverte a conclusão da frase, porque
`Math.round(0.05*10)/10 = 0.1` e `Math.round(0.020*10)/10 = 0`, e a frase afirma justamente *"que
arredonda para `0,0`, e não para `0,1`"*.

O `0,020h` existe, mas no `.log.md` do parecer (entrada 2, 2026-09-03, ator `agente-2`), de uma
reexecução sobre **13 das 14** passagens — outro ator, outro subconjunto, e também fora do bundle.
A única testemunha congelada no bundle que carrega o número é `OP-371`, linha 36, e ela publica
`0,05h`.

## Por que vale

**O ganho concreto.** A pergunta 10 do `revisor-critico` pega a exclusão que **muda a conclusão**.
Esta não muda — o veredito de `T-112` sobrevive inteiro — e por isso atravessou a montagem, a
execução, um parecer de mérito (`RC-T-112`, seis achados) e uma devolução formal por conformidade
(evento `000013`, três defeitos medidos) sem ninguém a ver. O buraco não é de zelo: é que nenhum
dos três papéis tem a pergunta *"a entrega cita fonte que o bundle exclui?"*, e ela é conferível
por busca literal.

**O que se perde ao não fazer.** Toda exclusão por resumo continua sendo uma promessa não
verificada. O caso de `T-112` é benigno porque a testemunha congelada certa (`OP-371`) estava a um
`grep` de distância e o veredito não dependia da frase. O caso ruim é o mesmo defeito num número
que carrega conclusão — e a etapa 0 é do executor desde 2026-08-25, isto é, quem exclui a fonte é
quem depois decide o que citar dela.

## Custo estimado

**Baixo, e conferível.** As citações de uma entrega a fontes excluídas são detectáveis por busca
literal dos identificadores listados em `Exclusoes` dentro de `outbox/resultado.md`. Duas rotas,
e a segunda é a barata:

1. uma linha nova no `prova-contexto.md`, obrigando quem exclui por resumo a declarar **o que o
   resumo carrega** (campos, não prosa) — custo de escrita, sem código;
2. um aviso no `preflight` ou na transição para `resultado_entregue`: se `resultado.md` menciona um
   identificador que consta em `Exclusoes`, emitir aviso nomeando os dois. Não bloqueia — citar
   fonte excluída é legítimo quando o resumo de fato carrega o fato —, só torna a promessa visível.

O que a encarece: decidir o que conta como "menção" (o identificador nu aparece em prosa legítima,
como `RC-T-072` no próprio título de `T-112`), e por isso a saída certa é **aviso**, não portão.

## Critério de morte

Varrer as entregas concluídas que têm `prova-contexto.md` com ao menos uma exclusão justificada
por resumo, e contar em quantas o `resultado.md` cita a fonte excluída para uma afirmação
**quantitativa** que o resumo não carrega. **Se a contagem for 1 — só `T-112` —, o defeito é
incidente isolado e não desenho**, a oportunidade se encerra como registro e o menor conserto é a
errata de `RES-T-112` que `RC-T-112-r2` achado 1 já pede. Se forem 2 ou mais, é desenho, e a rota 1
ou 2 do custo se justifica.

## Busca de duplicata

Buscado em `research/oportunidades/` por `exclusao`, `prova-contexto`, `resumo`, `fonte excluida` e
`bundle`. O mais próximo é **`OP-592`** (*"fonte congelada em bundle não sabe que a origem recebeu
errata depois da montagem"*), que é sobre fonte **incluída** que envelheceu entre a montagem e a
leitura — anatomia oposta: lá o bundle tem a fonte e ela ficou desatualizada, aqui o bundle **não**
tem a fonte e a entrega a citou mesmo assim. **`OP-367`** mede omissão silenciosa de projeção numa
montagem, isto é, exclusão **sem motivo escrito**; aqui o motivo está escrito e é o motivo que não
se sustenta. **`OP-447`** e `RC-T-107` achado 2 são sobre o poder do ancoramento, não sobre
proveniência de citação. Declaro que não busquei a fila inteira por leitura, e sim por esses
termos.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real e tem critério de morte observável, e não bloqueia tarefa viva. Espera vaga. A errata pontual de `RES-T-112` já é pedida por `RC-T-112-r2` achado 1 e cai na reentrega de `T-112` (bloqueada). A tarefa derivada desta OP é **só a varredura** das exclusões justificadas por resumo, e a morte dela já diz o que fazer se a contagem der 1.

Seis perguntas: (1) vivo; (2) morte observável; (3) `prova-contexto.md` das entregas existe; (4) sem duplicata; (5) duas rotas nomeadas, condicionadas à contagem; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
