---
id: OP-627
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-127
papel_alvo: diretor
criado_em: 2026-09-06
atualizado_em: 2026-09-15
---

# OP-627 — preparar C-020 colide com RC-C-020 achado 2: estado_epistemico e derivado do simbolo do REGISTRY e nao aceita flag, entao hipotese_experimental + confirmado_no_escopo + rigor<R3 nao tem entrada honesta

## Oportunidade

Existe, hoje, um par (`tipo_enunciado`, `rigor`) que `migrar.js prepare-claim` aceita para
C-020 e que nao viola `RC-C-020` achado 2 nem inventa numero? Medido em T-127: **nao**.

## Por que vale

`estado_epistemico` nao e parametro de `prepare-claim`: `research/ferramentas/migrar.js:23`
declara `EPISTEMIC = { CONFIRMED: "confirmado_no_escopo", ... }` e a linha 52 o escreve a
partir de `claim.status`. O simbolo verde da celula de C-020 no `REGISTRY` forca
`confirmado_no_escopo`, sem flag que o alcance.

Com `hipotese_experimental` — o tipo que `RC-C-020` achado 2 declara correto e **proibe
trocar** —, `validar.js` para com `hipotese confirmada no escopo exige R3 ou R4`. As tres
saidas: trocar o tipo (o parecer chama de *"o defeito, nao o conserto"*); subir para R3
(`research/entregas/T-009-c-020.md` registra que o artefato nunca foi executado, e o
`.cpp` e a saida citados pela celula sao referencias nao resolvidas); ou baixar o
`estado_epistemico`, que e o menor conserto que o parecer prescreve e **exige decidir que o
`CONFIRMED` de C-020 esta errado desde maio** — revisao cientifica do dono, nao transcricao.

Sem decisao, C-020 fica sem dossie indefinidamente e a diferenca `REGISTRY` x
`research/evidencias/brain/` nunca fecha. Ver [[research/oportunidades/OP-629-migrar-js-nao-tem-porta-de-retirada-dossie-escrito-por-prepa.md]].

## Custo estimado

Baixa para decidir, alta para executar. A decisao e uma frase do dono sobre se o
`CONFIRMED` de C-020 se sustenta. Executa-la depois disso e um `prepare-claim` mais a
correcao da celula legada, que e escrita em `fontes-legadas/` e tem protocolo proprio.

## Critério de morte

Se o dono (ou o `revisor-critico` que fechar `RC-C-020` achado 2) decidir que
`confirmado_no_escopo` se sustenta para C-020 **e** que `hipotese_experimental` nao e o tipo
correto, esta oportunidade cai: o par passa a existir e a colisao era do parecer, nao da
ferramenta.

## Busca de duplicata

`RC-C-020` achado 2 ja registra a colisao em abstrato e sua nota de encerramento diz que
*"so se decide quando C-020 ganhar dossie"*. Esta oportunidade nao a duplica: registra que a
condicao de encerramento **foi atingida** em 2026-09-06 e que a medicao foi feita
(`prepare-claim` executado, `ok: true`, `validar.js` reprovando).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

### Absorção pela T-175 — conferência de 2026-09-15

O impasse específico de C-020 foi tratado pela T-175, não por mudança silenciosa
de tipo ou inflação de rigor. Lendo a seção `Classificação nesta fase` do dossiê,
a classificação preparada passou a `apoiado_parcialmente`, mantendo
`hipotese_experimental`, `R2` e o `legado_status: CONFIRMED` histórico. A solução
separa classificação do dossiê preparado de autoridade do registro legado;
não exige declarar aqui que o claim foi retratado.

Rastro de revisão: `RC-T-175-r3`, seção `O que não caiu`, registra que essa rota
sobreviveu ao mérito; `T-175/eventos/000022-tarefa-transicao.md` registra a
conformidade e conclusão, sem promover nem retratar o claim. Esta conferência
administrativa não emite novo parecer de mérito nem encerra os achados menores.

Verificação regenerável: `node -e 'const fs=require("node:fs"),c=require("node:crypto");
const p="research/evidencias/brain/C-020/evidencia.md";const b=fs.readFileSync(p);
console.log(b.toString().split("---")[1]);console.log(c.createHash("sha256").update(b).digest("hex"));'`
produziu `b62b1b4ca1ac1d03e0a2b846047bb64819a9a32e9ae1b36b084f2b2d80ed99eb`,
mesmo prefixo da entrada 4 do histórico e da entrega aceita no evento 22.
`npm run research:preflight` passou, sem erro de C-020 (6069 documentos,
dois avisos de histórico de outras revisões).

Limite: `migrar.js` continua derivando o estado inicial do símbolo legado;
nenhuma flag nova foi adicionada. O que foi absorvido é a impossibilidade
registrada nesta OP de C-020 ter dossiê classificado sem violar o parecer.
Não se declara resolvida a API genérica de reclassificação, a retirada de
dossiês da OP-629, nem o mérito remanescente do claim.
