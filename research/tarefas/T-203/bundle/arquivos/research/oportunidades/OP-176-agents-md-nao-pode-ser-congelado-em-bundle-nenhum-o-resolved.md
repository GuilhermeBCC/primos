---
id: OP-176
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: medido pelo montador-contexto (agente-2) na montagem de T-055 em 2026-08-18
papel_alvo: montador-contexto
criado_em: 2026-08-18
medido_em:
  - AGENTS.md@8981c1de132b
  - research/ferramentas/montar-contexto.js@24db3a25633a
  - research/migracao/propriedade.md@32448c02b7c2
  - research/tarefas/T-055/bundle/arquivos/research/migracao/propriedade.md@32448c02b7c2
  - research/tarefas/T-055/bundle/instrucoes.md@7a7dd4cefdb5
  - research/tarefas/T-055/bundle/papel.md@56c239b981bd
atualizado_em: 2026-08-28
---

# OP-176 — AGENTS.md nao pode ser congelado em bundle nenhum: o resolvedor so aceita fonte sob research/ ou raiz legada, e 0 dos 34 bundles ja montados o contem, enquanto 15 arquivos de research/governanca/ o citam como norma

## Oportunidade

`research/ferramentas/montar-contexto.js` resolve uma fonte por exatamente tres portas, e
`AGENTS.md` nao passa por nenhuma:

| porta | funcao | exige |
|---|---|---|
| dona registrada | `records.get(entity)` | linha em `research/migracao/propriedade.md` |
| norma do arcabouco | `researchFrameworkSource` | caminho comecando em `research/` **e** `id` do arquivo igual a entidade pedida |
| entidade legada | `entidadeLegada` | caminho comecando em uma das `RAIZES_LEGADAS` (`legacy/`, `obsidian/`) |

`AGENTS.md` mora na raiz do repositorio. Nao esta em `propriedade.md`, nao comeca com
`research/`, nao comeca com raiz legada. Pedi-lo na tabela de Arquivos cai no ramo de
irresolucao com o motivo *"entidade ausente do manifesto de propriedade e caminho fora de
legacy/ ou obsidian/"* — ou seja, o proprio resolvedor o classifica como referencia quebrada,
nao como exclusao deliberada.

Medicoes (2026-08-18, raiz `C:\Users\guilh\projects\javascript\primos`):

| medida | comando | valor |
|---|---|---|
| bundles ja montados | `ls -d research/tarefas/*/bundle/arquivos \| wc -l` | **34** |
| bundles que contem `AGENTS.md` | `find research/tarefas -path "*/bundle/arquivos/*" -name AGENTS.md \| wc -l` | **0** |
| arquivos de `research/governanca/` que citam `AGENTS.md` | `grep -rlc "AGENTS.md" research/governanca/ \| wc -l` | **15** |
| tamanho de `AGENTS.md` | `wc -c AGENTS.md` | **10 950 B** |

## Por que vale

**O executor e instruido a nao sair do bundle, e a norma que o julga nao esta nele.** Todo
`instrucoes.md` gerado carrega a frase *"Use somente o bundle. Nao leia o repositorio"*, e o
mesmo `instrucoes.md` carrega a `REGRA_AFIRMACAO`, que cita `AGENTS.md 2.10` pelo numero da
secao. O bundle manda obedecer a um texto que ele nao entrega: o executor so tem a parafrase
que o montador digitou, e uma parafrase nao e o texto que o revisor vai usar para julgar.

O caso que fez isto aparecer e `T-055`, cuja entrega e **uma proposta de pratica de registro**
que so nao e duplicata se nao repetir `AGENTS.md` secoes 2.2 a 2.5. A checagem de duplicata
existe, mas esta congelada de segunda mao: quem a fez foi `OP-121`, na tabela *"Busca de
duplicata"*, secao a secao. O executor de `T-055` herda a conclusao sem poder conferi-la.

**O que se perde ao nao fazer:** cada montagem que precisa da norma-raiz repete a escolha de
hoje — parafrasear no `instrucoes.md`, ou listar em Exclusoes e seguir. As duas silenciam o
texto real, e a segunda ao menos deixa rastro. Enquanto isso, `10 950 B` de norma citada por
15 documentos vivos ficam estruturalmente fora do alcance de um papel cujo `PAPEIS`-equivalente
diz que ele e o *"unico papel autorizado a percorrer o projeto completo"*.

## Custo estimado

**Baixo, e ha mais de um desenho.** Ordem de grandeza: 1 tarefa.

- **(A) registrar `AGENTS.md` em `propriedade.md`** — uma linha, fase `legado_projetado` ou
  equivalente, sem tocar no resolvedor. Mais barato; mas mistura norma-raiz viva com um ledger
  cujo proposito declarado e migracao de entidade cientifica;
- **(B) uma quarta porta no resolvedor** — lista fechada de caminhos normativos de raiz
  (`AGENTS.md` e o que mais o dono nomear), analoga a `NORMATIVE_PATHS` que ja existe para
  `research/`. Mais explicito; custa alterar `montar-contexto.js`, que e ferramenta do fluxo;
- **risco de virar inchaco:** `AGENTS.md` entrando em **todo** bundle soma 10 950 B a cada um
  (1,1% do teto de 1 000 000 B). Nao e o que mata um bundle — `propriedade.md` sozinho ja
  ocupa 188 923 B —, mas a inclusao deve ser decidida por tarefa, nao automatica.

**Requer o dono se a saida for (B) por decisao de escopo?** Nao: a mudanca e de ferramenta, nao
de norma. O texto de `AGENTS.md` nao e tocado em nenhuma das duas saidas.

## Critério de morte

A tarefa derivada **falha** se:

1. a leitura de `montar-contexto.js` mostrar uma porta ja existente que aceita caminho de raiz
   — isto e, se a medicao acima estiver errada e `AGENTS.md` sempre tiver sido montavel. Ai o
   defeito e do montador que nao a usou, e o conserto e de uma montagem, nao da ferramenta;
2. a varredura dos 34 bundles achar `AGENTS.md` congelado em **qualquer** um deles pelo caminho
   normal — mesma conclusao do item 1;
3. o dono decidir que a norma-raiz **nao deve** entrar em bundle, e que a parafrase no
   `instrucoes.md` e a forma correta. Ai a lacuna e desenho, nao defeito, e o que resta e
   documentar a decisao onde o montador a leia.

## Busca de duplicata

Buscado em `research/oportunidades/` por `grep -rli "agents.md" research/oportunidades/*.md`
(2026-08-18): 11 arquivos citam `AGENTS.md`, nenhum sobre montabilidade.

| oportunidade | do que trata | alcanca esta? |
|---|---|---|
| `OP-017` | `preparar-linhagem.js` escreve fora da outbox | nao |
| `OP-023` | painel de refutadores de `DEC-005` | nao |
| `OP-030` | `despertar --reservar` transiciona sem conferir artefato | nao |
| `OP-054` | gatilho da melhoria continua fora da escada do despertar | nao |
| `OP-105`, `OP-107`, `OP-121`, `OP-122`, `OP-123` | conteudo cientifico ou de registro; citam `AGENTS.md` como norma | nao |
| `OP-170` | rename `obsidian/` para `legacy/` fora do rito | nao — trata de caminho quebrado, nao de caminho inalcancavel por construcao |
| `OP-175` | `propriedade.md` em Exclusoes e Arquivos ao mesmo tempo | nao — e o inverso: arquivo montavel, registrado de forma contraditoria |

**Nao duplicata de `OP-143`** (`bundle/papel.md` e ponteiro de 312 B enquanto o papel real so
chega por `arquivos/`): aquela mede um arquivo do bundle que **subrepresenta** uma fonte que o
bundle **tem**; esta mede uma fonte que o bundle **nao pode ter**.

## Decisão

Encerrada em 2026-08-28 pelo terceiro ramo do criterio de morte. O desenho vigente tornou
cada arquivo de papel autossuficiente e `DESPERTAR.md` manda o ator ler o papel aplicavel,
nao sair do bundle para consultar `AGENTS.md`. A regra transversal de fatos do repositorio
e injetada em todo bundle por `REGRA_AFIRMACAO`, em `montar-contexto.js`, sem congelar o
arquivo-raiz inteiro. A regressao `todo bundle entrega a regra 2.10, porque o papel manda nao
ler AGENTS.md` passou; bundles historicos permanecem imutaveis.
