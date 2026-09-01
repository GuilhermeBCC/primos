---
id: OP-321
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: OP-317 consertado em 2026-08-21; varredura de migrar.js compare-claim sobre as 70 entidades do manifesto
papel_alvo: revisor-integrador
criado_em: 2026-08-21
medido_em:
  - research/ferramentas/migrar.js@5eb5c612aa06
  - research/ferramentas/recertificar.js@e7456e128df6
atualizado_em: 2026-08-31
---

# OP-321 — shadow read voltou a rodar e isolou 3 divergencias reais entre dossie preparado e REGISTRY: C-073 no enunciado, C-081 e C-108 na evidencia

## Oportunidade

Com `migrar.js` voltando a rodar (`OP-317`), o shadow read `compare-claim` foi passado sobre
as 70 entidades do manifesto de propriedade em 2026-08-21. Resultado: **67 conferem, 3
divergem** — e as tres divergem por conta propria, nao pelo digest de arquivo que a
recertificacao do mesmo dia ja resolveu.

| entidade | campo que diverge | o que o `REGISTRY` diz hoje e o dossie nao transcreve |
|---|---|---|
| `C-073` | `legado_claim_sha256` — **o enunciado** | o enunciado foi reescrito no legado depois da preparacao |
| `C-081` | `legado_evidencia_sha256` | a celula ganhou o aviso *"NUMERO NAO REGENERA — retratacao pendente de rito por `OP-105`"*, que o dossie nao carrega |
| `C-108` | `legado_evidencia_sha256` | a celula ganhou a medicao em 9 escalas e a nota de vizinhanca externa |

As 560 entidades restantes do manifesto nao sao claims do `REGISTRY` (documentos, teorias,
relatorios) e retornam `CLAIM_NOT_FOUND` por construcao — nao sao achado.

## Por que vale

`C-081` e o caso que dói. O dossie preparado transcreve *"omega_0/ln(p) ~ 1,17 para 95 primos"*
como se fosse afirmacao limpa, e a celula legada **ja carrega a retratacao pendente**. Quem ler
o lado `research/` — que e o lado para onde a migracao esta levando tudo — nao ve o aviso. E o
caso de escola da classe `divergencia-nao-comparada`: nao e que alguem esteja errado, e que
duas superficies dizem coisas diferentes e nada compara.

`C-073` e mais grave em natureza e menos em consequencia: o que diverge e o **enunciado**, nao
a evidencia. Fase `preparada` nao e autoritativa, entao o legado ainda manda — mas transcricao
verbatim que nao e mais verbatim perde a unica propriedade que a justifica.

## Custo estimado

**Baixo, e agora tem ferramenta.** `migrar.js prepare-claim` regenera o dossie a partir do
legado. O cuidado esta em que `prepare-claim` **exige a classificacao de novo**
(`--tipo-enunciado`, `--rigor`, `--originalidade`, `--modos`), entao regenerar sem antes ler o
que o dossie atual declara **perde a classificacao ja decidida**. Ler os tres dossies, anotar
os quatro campos de cada um e so entao regenerar.

Nao confundir com o conserto de digest: os tres NAO se resolvem por recarimbo.
`recertificar.js` cuida do `legado_registry_sha256`, que e digest de arquivo; estes tres sao
`legado_claim_sha256` e `legado_evidencia_sha256`, que sao digest de **conteudo transcrito**.
Recarimbar sem transcrever de novo seria declarar verbatim o que nao e — o defeito que
`RC-T-038` mediu em outro lote.

## Critério de morte

A tarefa derivada falha se, depois de regenerados os tres dossies, a varredura de
`compare-claim` sobre o manifesto nao devolver **70 ok e 0 divergentes**; ou se qualquer um dos
tres dossies regenerados sair com `tipo_enunciado`, `rigor`, `originalidade` ou
`modo_sustentacao` diferente do que o dossie anterior declarava sem que a mudanca esteja
justificada por escrito.

## Busca de duplicata

`OP-317` e a causa de este achado ter ficado invisivel — a ferramenta que o mediria estava
quebrada —, mas o objeto e outro: la e caminho de ferramenta, aqui e conteudo de dossie. Nao
ha oportunidade aberta sobre divergencia de dossie preparado: a varredura por `compare-claim`
e por `shadow read` em `research/oportunidades/` nao traz nenhuma. `OP-105` cobre a retratacao
pendente de `C-081` no legado, e nao a transcricao dela para `research/`.

## Decisão

Consertado em 2026-08-31. Confirmei em ato que as 3 divergências ainda existiam
(`compare-claim` devolvia `ok:false` para `C-073`, `C-081`, `C-108`) e apurei a causa exata de
cada uma antes de tocar nos arquivos:

- `C-073`: o corpo do dossiê já carregava o enunciado certo (correção de `OP-051`,
  2026-08-15), mas `legado_claim_sha256` no front matter nunca foi recalculado — carimbava a
  hash de uma versão de 2026-08-11 que nem batia com o próprio corpo do dossiê.
- `C-081`: o `REGISTRY` ganhou o aviso de retratação pendente (`OP-105`) dentro do próprio
  campo `evidence`; a seção "## Limitações" do dossiê já tinha um aviso equivalente em prosa,
  mas a seção "## Evidência registrada no legado" (transcrição verbatim) e o hash continuavam
  na versão curta anterior.
- `C-108`: o `REGISTRY` foi reescrito em 21/ago com a medição em 9 escalas e a nota de
  vizinhança externa; a transcrição verbatim do dossiê nunca acompanhou.

Corrigi os três: recalculei `legado_claim_sha256`/`legado_evidencia_sha256` a partir do
`REGISTRY` atual e substitui o texto de "## Evidência registrada no legado" (ou o enunciado
citado) pela transcrição verbatim corrente, sem tocar em `tipo_enunciado`, `rigor`,
`originalidade` nem `modo_sustentacao` — a classificação já decidida ficou de pé, como o
próprio achado pedia. `atualizado_em` dos três foi para 2026-08-31 e o histórico de cada
arquivo ganhou uma entrada nova (`historico.js registrar`) com a causa.

Critério de morte conferido por comando: varredura de `compare-claim` sobre as 630 entidades
do manifesto de propriedade (script descartável, não voltou para `research/ferramentas/`)
devolveu **70 comparáveis, 70 ok, 0 divergentes** (as 560 restantes seguem `CLAIM_NOT_FOUND`
por construção, como o achado já previa).
