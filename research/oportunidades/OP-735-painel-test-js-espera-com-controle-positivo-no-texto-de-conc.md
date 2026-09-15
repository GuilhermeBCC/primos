---
id: OP-735
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: npm test isolado em research/testes/painel.test.js:1145-1160, reproduz sozinho sem nenhuma mudanca de T-154 (indexar-corpus.js/buscar-corpus.js/hibrido.js nao tocam busca-literal.js nem painel.js)
papel_alvo: agente-cientifico
criado_em: 2026-09-15
atualizado_em: 2026-09-15
---

# OP-735 — painel.test.js espera /COM controle positivo/ no texto de conclusao de busca-literal.js, mas a mensagem atual diz so 'instrumento operacional, NAO atestado de ausencia' -- pre-existente, achado ao rodar npm test para T-154

## Oportunidade

Atualizar o texto do teste `research/testes/painel.test.js:1145-1160` (caso "servidor: /api/busca
so devolve ZERO com atestado de controle positivo") para casar com a mensagem que
`research/ferramentas/busca-literal.js` de fato produz hoje na `conclusao` de um zero atestado —
ou, se a redacao antiga for a intencional, reverter `busca-literal.js` para produzi-la.

## Por que vale

Medido ao rodar `npm test` e `node --test research/testes/painel.test.js` isoladamente para a
entrega de `T-154` (a suite inteira, sem nenhuma mudanca minha em `busca-literal.js` nem em
`painel.js`/`servidor.js` — `git status --short` confirma que so toquei
`research/ferramentas/{indexar-corpus,buscar-corpus,hibrido}.js`, o teste novo e os dois pontos
de instalacao): o caso falha com

```
AssertionError: The input did not match the regular expression /COM controle positivo/. Input:
"zero ocorrencias devolvidas pelo motor node para estas consultas em 17 arquivo(s). Controle
positivo 'revisao_critica' reencontrado em research/avaliacoes/REV-001.md: instrumento
operacional, NAO atestado de ausencia. ..."
```

A asserção em `painel.test.js:1160` espera a substring `COM controle positivo`, mas a `conclusao`
atual de `buscar()` (`research/ferramentas/busca-literal.js`) usa outra redacao ("Controle
positivo '<termo>' reencontrado em <arquivo>: instrumento operacional, NAO atestado de
ausencia"). Um teste vermelho que ninguem nota vira ruido de fundo: a proxima regressao real
nessa rota passa despercebida atras dele.

## Custo estimado

Pequeno: ou trocar a regex do teste pela redacao atual (se ela for a decisao vigente), ou
localizar quando/por que `busca-literal.js` mudou a redacao e decidir se foi intencional. Nao
investiguei qual lado esta desatualizado — so medi a divergencia; e por isso vai por
oportunidade, nao por conserto meu (T-154 nao autoriza tocar `busca-literal.js` nem
`painel.test.js`, e o papel proibe alargar o bundle depois de congelado).

## Critério de morte

A tarefa derivada falha se, apos o conserto, `node --test research/testes/painel.test.js` ainda
reprovar o caso "servidor: /api/busca so devolve ZERO com atestado de controle positivo", ou se a
suite completa (`npm test`) apresentar nova reprovacao que nao existia antes do conserto.

## Busca de duplicata

`node research/ferramentas/busca-literal.js buscar --termo "painel.test.js" --em
research/oportunidades --controle "OP::<este arquivo>"`: 11 hits, so esta OP e o proprio
`.log.md` companheiro, mais `OP-343` (achado historico e ja resolvido, sobre `lab` faltando na
allowlist do leitor de eventos — nao e esta divergencia). `--termo "COM controle positivo"` com o
mesmo controle: so os 4 hits desta propria OP. Zero duplicata antes desta.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## Correção operacional — 2026-09-15

A redação atual é intencional: a OP-615 separou controle de funcionamento do
instrumento de prova de ausência. Não se restaura a promessa antiga para satisfazer
o teste. Em `research/testes/painel.test.js`, a regressão agora exige controle
positivo aprovado, `atesta_ausencia: false` e a ressalva textual
`NAO atestado de ausencia`, mantendo as verificações do termo, arquivo e corpus.

`node --test research/testes/painel.test.js`: 36 testes aprovados, zero falhas e
zero skips. O artefato de correção é esse teste de integração da rota `/api/busca`;
o contrato do motor não foi alterado nesta correção. A relação com OP-615 é de
consumidor desatualizado, não de uma nova equivalência entre motores.
