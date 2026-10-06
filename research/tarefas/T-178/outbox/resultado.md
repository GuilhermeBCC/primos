---
id: T-178.resultado
tipo_documento: avaliacao.auditoria
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-10-06
atualizado_em: 2026-10-06
estado_execucao: passou
rigor: R1
---

# T-178 — o rito de revisão crítica obriga comparar o enunciado provado com o enunciado externo?

Executor: `agente-1` (agente-cientifico). Bundle `bundle:3e0e4839-b335-47c0-8753-20b50434384a`.
Ideia, hipótese e programa: Guilherme Farias Lima (via `OP-693` e `DEC-011`). Este documento organiza
a medição; não reivindica autoria.

## 0. Aceite

- `sha256sum -c` sobre as 41 linhas de `Fontes incorporadas` de `bundle/prova-contexto.md`
  (coluna `frozen_sha256` contra `bundle/arquivos/<path>`): **41 de 41 OK**. `sha256sum contexto.md
  tarefa.md` devolve `af3798f2…` e `262114e2…`, iguais a `contexto_sha256` e `tarefa_sha256`.
- Objetivo único: o enunciado falseável integral é o da seção `## Oportunidade` de `OP-693`
  (congelada no bundle); o `## Objetivo` de `tarefa.md` termina truncado em "com arq" (nota 1 de
  `instrucoes.md`). Critério de morte 1 é desta tarefa; 2 e 3 são da tarefa derivada e não foram medidos.
- Pré-registro escrito antes de qualquer consulta e antes da leitura integral:
  `outbox/tabelas/preregistro.txt` (hipótese, predição, regra de classificação OBRIGA/ADJACENTE/NAO,
  consultas, controles, denominador).

## 1. Instrumento: consultas por lista de termos

Comando: `node research/tarefas/T-178/outbox/codigo/medir-rito.js > outbox/tabelas/consultas_saida.txt`
(exit 0). Motor próprio em node sobre os bytes congelados, NFD sem diacríticos, minúsculas, CR final
removido antes de casar. Consultas, serializadas por `JSON.stringify` na saída: `enunciado, oficial,
externo, canonic, problema, alvo, escopo, afirma, literatura, conhecid, precedent, verbatim, pergunta,
hipotes, caso, teorema, conjectura, riemann, milenio, navier, compar, tautolog`.

Controles positivos (da medição de `OP-693`): `tautolog::revisor-critico.md` esperado `[78]`, achado
`[78,91]`, passou; `enunciado::revisao-critica.md` esperado `[19,22]`, achado `[19,22]`, passou.

Zero hits para estas consultas: `oficial`, `literatura`, `verbatim`, `conjectura`, `riemann`,
`milenio`, `navier`. As demais têm hits (2 a 8 por consulta, lista integral em
`tabelas/consultas_saida.txt`), e nenhum hit é passo que mande comparar com enunciado externo — mas
isso é leitura dos hits, e o denominador do instrumento continua sendo "estas consultas". A refutação
do zero está na seção 2.

## 2. Refutação do zero fora do instrumento: leitura integral

Os dois arquivos foram lidos inteiros (Read, 278 linhas de `revisor-critico.md`, 59 de
`revisao-critica.md`; contagens de `medir-rito.js`). Regra de classificação fixada no pré-registro:
**OBRIGA** = passo mandatório cujo texto manda comparar o enunciado provado/medido com o enunciado de um
problema externo que o claim diz atacar; **ADJACENTE** = passo mandatório que compara evidência com o
próprio claim, com o contrato da tarefa ou com fonte/literatura, sem nomear o enunciado externo do
problema mirado; **NAO** = não compara enunciado.

### `research/governanca/papeis/revisor-critico.md`

| linhas | passo | classe | por quê |
|---|---|---|---|
| 18–25 | §1 postura: refutar; julga o escrito | NAO | postura, sem objeto de comparação |
| 29 | P1 contraexemplo simples | NAO | ataca a afirmação por contraexemplo, não por enunciado externo |
| 30 | P2 artefato de implementação | NAO | |
| 31 | P3 benchmark injusto | NAO | |
| 32 | P4 "A métrica mede o avanço real?" | ADJACENTE | compara métrica com "avanço real", que o texto não ancora em enunciado externo nenhum |
| 33 | P5 "renomeia efeito conhecido?" | ADJACENTE | compara com o já conhecido (novidade), não com o enunciado do problema mirado |
| 34 | P6 fora do caso onde foi descoberta | NAO | generalidade da evidência; "caso" aqui é a amostra, não o caso do enunciado externo |
| 35 | P7 explicação mais simples | NAO | |
| 36 | P8 "A conclusão está mais forte do que a evidência permite?" | ADJACENTE | **candidato mais forte**: compara conclusão com evidência; pegaria "resolveu NS" vs (C)/(D) só se o crítico trouxesse por conta própria o enunciado oficial — nada no texto o obriga a buscar nem a citar o enunciado externo |
| 37–38, 41–46 | P9 ausência/ineditismo sem corpo da fonte (bloqueante) | ADJACENTE | compara afirmação de **ausência ou ineditismo** com o corpo de fonte externa; não compara o enunciado provado com o enunciado do problema |
| 39, 62–76 | P10 seleção de fontes / exclusões | NAO | compara exclusões com a conclusão; não toca enunciado externo |
| 48–53 | fonte interna congelada: comparar contra cada fonte nomeada | ADJACENTE | mesma classe da P9, restrita a ausência/ineditismo |
| 55–60 | conferir contra a entrega | ADJACENTE | idem |
| 78–96 | §3 gate de tautologia | NAO | avalia a fórmula em `p` não-primo; o próprio texto (93–96) nomeia "erro semântico", mas o teste é de vacuidade da fórmula, não de correspondência com enunciado externo |
| 98–110 | §4 hierarquia de evidência | ADJACENTE | casa classe de evidência com conclusão permitida; não pede o enunciado do problema |
| 114–121 | §5 ground truth, controles, seeds, constante, reprodutibilidade | NAO | |
| 122–123 | §5 linguagem: "a conclusão cabe no rigor declarado?" | ADJACENTE | conclusão vs rigor, não vs enunciado externo |
| 127–129 | §6 explicação rival (não opcional) | NAO | rival do mesmo resultado |
| 133–152 | §7 retratação | NAO | |
| 156–172 | §8 severidades (`maior` = "escopo menor que o declarado") | NAO | vocabulário de severidade, não passo; "declarado" é o escopo da própria entrega |
| 176–181 | §9 saída: `## Contrato e execução` (prometido × medido) | ADJACENTE | compara o prometido **pela tarefa** com o medido; o contrato é interno |
| 185–207 | §10 nunca / montagem | NAO | |
| 211–215 | §11 fluxo | NAO | |
| 219–234 | §12 propostas | NAO | |
| 238–278 | §13 fechar parecer | NAO | |

### `research/governanca/protocolos/revisao-critica.md`

| linhas | passo | classe | por quê |
|---|---|---|---|
| 12–13 | escopo do protocolo | NAO | |
| 17–24 | §1 quando é obrigatória (19: "sustenta enunciado"; 20: "reproduz resultado conhecido") | NAO | gatilho de obrigatoriedade; não diz com o que comparar |
| 28–29 | §2 entrada | NAO | |
| 33 | passo 1 Contrato | ADJACENTE | o que **a tarefa** prometeu medir |
| 34 | passo 2 Execução ("em que domínio") | ADJACENTE | domínio do medido, sem referência externa |
| 35 | passo 3 Lacuna entre 1 e 2 | ADJACENTE | **segundo candidato mais forte**: mede a distância prometido × medido, mas o prometido é o contrato interno; se o contrato não trouxer o enunciado externo verbatim, a lacuna contra ele não é medida |
| 36 | passo 4 Nulo | NAO | |
| 37 | passo 5 Controles | NAO | |
| 38 | passo 6 Linguagem ("excede o medido?") | ADJACENTE | conclusão vs medido |
| 39–41 | passo 7 refutação / rival | NAO | |
| 42 | passo 8 sobrevivência | NAO | |
| 46–52 | §4 saída | ADJACENTE | espelha passos 1–3 |
| 56–59 | §5 limites | NAO | |

**Contagem:** 0 passos OBRIGA; 14 ADJACENTE (9 em `revisor-critico.md`, 5 em `revisao-critica.md`
contando a §4 da saída); o resto NAO. Contagem feita a mão sobre as duas tabelas acima, não por script.

Nenhuma classificação ficou ambígua entre OBRIGA e ADJACENTE **pela regra pré-registrada**, porque
nenhum dos 14 textos menciona enunciado de problema externo, oficial, canônico ou da literatura (a
consulta `oficial` deu zero; `externo` só casa a linha 38, que é sobre ausência/ineditismo). A
leitura alternativa — "P8 e Lacuna já cobrem, porque um claim que diz atacar RH tem o enunciado de RH
como conclusão implícita" — está na seção 4 como explicação rival, para o crítico julgar.

## 3. Achado fora do escopo nominal, que pesa a favor da hipótese

`DEC-011` (congelada no bundle), §7 "Como saber se falhou", linhas 286–289: *"Enquanto `OP-693` não
fechar, qualquer parecer `RC-*` sobre claim que nomeie problema externo tem de trazer, em prosa, o que o
enunciado oficial pede e a prova não dá."* (`grep -n` nas linhas 286–287 do arquivo congelado).

É uma obrigação escrita — mas (a) vive fora dos dois arquivos que o Objetivo define como o rito;
(b) está redigida como condição de falha da própria decisão e é provisória, condicionada a `OP-693`
aberta, o que é a decisão reconhecendo que o rito não tem o passo; (c) não chega ao crítico pelo rito:
`grep -n -i -E "OP-693|DEC-011|enunciado"` sobre `revisor-critico.md`, `revisao-critica.md` e
`revisor-integrador.md` congelados devolve só `revisao-critica.md:19` e `:22` — nenhum dos três cita
`DEC-011` ou `OP-693`, e `revisor-critico.md:16` diz ao crítico *"Não procure norma fora dele"*.
Por isso não conta como passo do rito para o critério de morte 1; declaro-o para que o crítico decida
se a leitura do escopo deve ser outra.

## 4. Explicação rival e limites

**Rival:** P8 (l.36) + §5 linguagem (l.122) + passo 3 Lacuna (l.35) já obrigariam a comparação de
facto, porque um crítico que pergunta "a conclusão é mais forte que a evidência?" diante de "resolve
Navier–Stokes" teria de abrir o enunciado oficial. Contra ela: nenhum desses passos manda buscar,
citar verbatim, nem declarar qual caso/alternativa foi atingida; o crítico recebe só o bundle (§1, l.24;
protocolo §2), e se o enunciado externo não está no bundle, a comparação não tem com o que ser feita.
É exatamente a diferença entre ADJACENTE e OBRIGA. Se o crítico julgar que ADJACENTE basta, o critério
1 dispara e `OP-693` encerra apontando l.36 — a medição aqui não decide isso, publica o material.

**O que foi medido:** os bytes congelados de dois arquivos (digests `d8c4d5ab…` e `27c2476e…`,
impressos por `medir-rito.js`, iguais aos de `prova-contexto.md`), por 22 consultas com 2 controles e
por leitura integral classificada.
**O que não foi medido:** outras normas que um crítico possa ler (`FLUXO.md`, `DEC-009` foram excluídas
na montagem, ver `prova-contexto.md` `Exclusoes`); a prática efetiva dos pareceres `RC-*` existentes
(se algum crítico já fez a comparação por iniciativa própria); os critérios de morte 2 e 3 (tarefa
derivada); o artigo 10 e `artigos/INDEX.md` (excluídos na montagem).
**Limite do que afirma:** "nos dois arquivos congelados, nenhum passo obriga a comparação; 14 passos
são adjacentes". Não afirma que nenhum crítico jamais a fez, nem que a norma inteira do projeto é
silente (DEC-011 §7 não é).

## 5. Anomalia: a nota 2 de `instrucoes.md` (CRLF) não confere com os bytes congelados

`instrucoes.md` (nota 2, escrita por mim na montagem) diz *"278 de 278 linhas … e 59 de 59 … em CRLF,
medido com `grep -c $'\r$'`"*. Medido agora sobre as cópias congeladas: `tr -cd '\r' < f | wc -c` dá
**0** bytes CR nos dois arquivos; `grep -c $'\r$'` dá **0** e `grep -c '$'` dá **278** e **59**;
`medir-rito.js` imprime `linhas_crlf=0`. Como `frozen_sha256 = raw_sha256` em `prova-contexto.md`, a
origem no instante da montagem também não tinha CR. Explicação provável (hipótese, não medida): na
montagem o `\r` se perdeu no escape e o padrão virou `$`, que casa toda linha — os números coincidem com
`grep -c '$'`. Efeito sobre esta tarefa: nenhum (o instrumento remove CR quando existe e as consultas não
usam âncora). Efeito fora: a nota cita `OP-846` como risco aplicável a estes arquivos, e não é. Errata
declarada aqui; o bundle congelado não se reescreve.

## 6. Classificação

`estado_execucao: passou` — a execução satisfez o pré-registro: controles reapareceram, a leitura
integral foi publicada passo a passo. Resultado: **zero passos OBRIGA** nos dois arquivos; o critério de
morte 1 **não disparou** na leitura pré-registrada; `OP-693` sobrevive como enunciado, com a ressalva da
seção 4 (a decisão sobre se ADJACENTE basta é de mérito, do `revisor-critico`). Rigor R1: medição
documental regenerável, sem prova formal. Isso não é a norma corrigida nem o gate validado: os critérios
2 e 3 seguem para a tarefa derivada.

## 7. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: *duas representações do mesmo fato — o que foi feito e o que se diz ter feito —
sem passo que as compare, com passos vizinhos que comparam cada uma com um terceiro texto interno*
(classe `divergencia-nao-comparada`). Frentes candidatas: (a) o rito do `revisor-integrador` versus o
`## Enunciado-alvo` de `evidencia.schema.md` (linha 39 do schema congelado; o integrador confere forma,
e nada no schema exige verbatim externo); (b) dossiês `C-NNN` que citam teorema da literatura como
âncora. Custo de testar: o mesmo desta tarefa por arquivo (leitura integral + tabela), menos de uma
rodada. Risco de falsa analogia: alto em (a), porque o integrador não julga mérito por desenho e a
ausência ali pode ser correta; transferência gera hipótese, não prova.

## 8. Artefatos

- `outbox/tabelas/preregistro.txt` — pré-registro;
- `outbox/codigo/medir-rito.js` — instrumento (`module.exports = { medir, … }`, `require.main`);
- `outbox/tabelas/consultas_saida.txt` — saída integral do instrumento;
- `outbox/propostas.md` — proposta da tarefa derivada.
