---
id: OP-025
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
estado: encerrada
origem: T-032, primeira montagem real apos a recriacao da fila
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# OP-025 — montador-contexto.md diz que entidade ausente do manifesto e legada; montar-contexto.js a trata como irresoluvel

## Oportunidade

Medido ao montar `T-032` (entidades `C-020`, `C-043`, `C-097`):
`montar-contexto.js assemble` falha com `[CONTEXT_UNRESOLVED] O contexto automatico possui
2 referencia(s) nao resolvida(s)`. As duas sao `C-020` e `C-043`.

**A causa e uma divergencia entre a norma e o codigo, e as duas leituras sao incompativeis:**

- `research/governanca/papeis/montador-contexto.md` §1 diz, textualmente: *"Entidade
  ausente do manifesto permanece legada."* Isso e uma RESOLUCAO — ausencia significa que
  `obsidian/` e autoritativo, e a montagem deveria prosseguir;
- `research/ferramentas/montar-contexto.js`, linha 115, faz o oposto:
  `if (!owner && !framework) { unresolved.push({ referencia: entity, motivo: "entidade
  ausente do manifesto de propriedade" }) ... }` — ausencia vira referencia NAO RESOLVIDA,
  e referencia nao resolvida bloqueia a montagem inteira.

Conferido: `C-097` esta em `propriedade.md` na fase `preparada` e resolve normalmente;
`C-020` e `C-043` nao aparecem no manifesto. `researchFrameworkSource` cobre arquivos de
norma e schema, nao claims, entao elas caem no ramo do `!owner && !framework`.

**Qual das duas leituras vale e decisao normativa, nao deste papel.** As duas sao
defensaveis: a norma e mais permissiva e casa com a tabela de fases; o codigo e mais
conservador e exige registro explicito antes de congelar qualquer fonte num bundle.

## Por que vale

Enquanto durar, **nenhuma tarefa cujo escopo toque claim fora do manifesto pode ser
montada** — e sao muitos: `propriedade.md` cobre uma fracao dos 79 claims. `T-032`,
`T-033` e `T-034` acabaram de nascer da fila e a primeira ja bateu nisto.

Pior que o bloqueio e a forma dele: o montador que ler o §1 do proprio papel conclui que
deve prosseguir, tenta, e a ferramenta recusa sem explicar que a norma e que esta
desatualizada — ou que o codigo esta. Isso e uma rodada perdida por agente, repetidamente,
que e o padrao que `DESPERTAR.md` §5.5 existe para cortar.

## Custo estimado

Baixo em execucao, e a escolha e que importa. Duas saidas:

- **(a)** o codigo passa a implementar a norma: ausencia do manifesto resolve para
  `obsidian/` como fase `legado`, e a montagem segue registrando isso no manifesto do
  bundle;
- **(b)** a norma passa a descrever o codigo: ausencia BLOQUEIA, e o §1 do papel manda
  registrar a entidade em `propriedade.md` antes de montar.

A (b) tem custo escondido: exige um ato de registro por entidade antes de qualquer
montagem que a toque, e ninguem hoje tem esse passo escrito em lugar nenhum.

## Critério de morte

A medicao e textual e exata, e ja foi feita uma vez: rodar
`node research/ferramentas/montar-contexto.js assemble --task-dir research/tarefas/T-032
--entities C-020,C-043,C-097` e ler o codigo de erro.

Se a montagem **passar** — isto e, se a falha vier de outra causa que nao a ausencia de
`C-020` e `C-043` no manifesto, por exemplo de hash divergente ou arquivo ausente —, entao
nao ha divergencia norma-codigo, a tarefa falha pelo proprio criterio e este registro fica
como leitura errada de quem o abriu.

## Busca de duplicata

Busquei `CONTEXT_UNRESOLVED`, `propriedade` e `montar-contexto` em
`research/oportunidades/*.md`: nenhuma ocorrencia. `OP-016` trata do teto de bytes do
bundle e `OP-017` da autoridade de escrita de `preparar-linhagem.js` — os dois tocam
montagem, nenhum toca resolucao de propriedade.

## Decisão

**Decidida pelo dono em 2026-08-12: saida (a) — o codigo passa a implementar a norma.**

O conservadorismo do codigo nao comprava nada. `propriedade.md` e ledger de MIGRACAO, nao
lista de permissao: entidade ausente dele nunca comecou a migrar, logo `obsidian/` e
autoritativo COM CERTEZA — nao existe o dual-write contra o qual o bloqueio protegeria. E a
integridade do bundle nao vem dali: vem do digest que o montador registra, como o proprio
§1 do papel ja dizia. A saida (b) cobraria um ato de registro por entidade antes de qualquer
montagem, para proteger de um risco que a ausencia ja exclui.

**A implementacao achou algo melhor que as duas opcoes enunciadas.** Para claim legado, o
portador autoritativo — `obsidian/brain/REGISTRY.md` — ja entra em todo bundle como
entidade-nucleo. Pedir `--entities C-020` nunca precisou acrescentar arquivo: o enunciado ja
esta congelado ali. Entao a ausencia resolve registrando em `exclusions` que a entidade veio
pelo nucleo, e a montagem segue. Registrado, e nao em silencio: o executor precisa saber que
aquela entidade nao tem linha propria na tabela de arquivos por essa razao, e nao por
esquecimento da montagem.

**Duas guardas acrescentadas, que nenhuma das opcoes originais tinha:**

1. com `--include-core false`, ausencia volta a ser irresoluvel — sem o nucleo legado no
   bundle, nada carrega o enunciado, e ai o bloqueio esta certo;
2. em `resolveSources`, para manifesto escrito a mao, ausencia so resolve se o caminho pedido
   estiver em `obsidian/`. Caminho fora de la reivindica autoridade do lado `research/` sem
   registro algum, e permanece nao resolvida.

A guarda 2 entrou tambem no §1 de `research/governanca/papeis/montador-contexto.md`, porque
e conteudo normativo novo — o resto da decisao nao muda a norma, so a faz valer.

Conferido: `T-032` monta, com `unresolvedReferences: []`.
