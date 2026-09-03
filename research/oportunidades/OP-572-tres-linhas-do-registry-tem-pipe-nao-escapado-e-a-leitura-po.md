---
id: OP-572
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-141
papel_alvo: revisor-critico
criado_em: 2026-09-02
atualizado_em: 2026-09-03
---

# OP-572 — tres linhas do REGISTRY tem pipe nao escapado e a leitura por indice de coluna perde src/e2e_excess_multiscale.js inteiro

## Oportunidade

Escapar os tres `|` que hoje aparecem sem escape DENTRO de celula em `fontes-legadas/brain/REGISTRY.md` faz as duas rotas de leitura do registro — por indice fixo de coluna e por ancora no valor de status — devolverem a mesma coluna `Evidencia` para as 80 linhas.

## Por que vale

Proposta pelo executor de `T-141` e conferida de forma independente por `agente-3` na revisao
de merito, relendo o `REGISTRY.md` congelado no bundle da tarefa.

As tres linhas, com o token nao escapado e a contagem de celulas que ele produz:

| claim | linha | token | celulas |
|---|--:|---|--:|
| `C-020` | 116 | `q \| N_p` | 6 |
| `C-082` | 131 | `\|Cand_k\|` | 7 |
| `C-046` | 169 | `\|pi-li\|` | 7 |

O cabecalho declara 5 colunas (`ID | Claim | Status | Evidencia | Data`). Cada pipe sem escape
cria uma celula a mais e desloca todas as seguintes, de modo que a coluna 4 deixa de ser
`Evidencia`.

Efeito medido: lendo por indice fixo, `src/e2e_excess_multiscale.js` — **o unico artefato citado
por `C-082`** — desaparece inteiro, e metade da celula de `C-020` se perde junto com
`research/entregas/T-009-c-020.md`. A primeira versao do script de `T-141` lia por indice e
contou 63 tokens; a versao ancorada no status conta 65.

Controle que separa este defeito de falso positivo: `C-108`, `C-109`, `C-111` e `C-101` tambem
aparecem com mais de 5 celulas numa divisao ingenua por `|`, mas ali o pipe **esta** escapado
(`\|`) dentro de formula LaTeX — sao artefato do leitor, nao do arquivo. So as tres acima tem
pipe cru.

O parser canonico `lib/registry-parser.js` nao cai nisso: ele localiza a celula de status por
valor e exige unicidade. Por isso o defeito nao aparece em nenhuma validacao que passe por ele —
e e exatamente por isso que sobrevive. Qualquer leitor novo que assuma 5 colunas le errado e nao
recebe erro.

Ao nao fazer, o registro continua tendo uma leitura natural que perde evidencia em silencio.

## Custo estimado

Baixo para a edicao: tres substituicoes de um caractere (`|` -> `\|`) em `fontes-legadas/brain/REGISTRY.md`. O que a encarece e a superficie: `fontes-legadas/` guarda copia byte a byte de origem declarada, e `propriedade.md` fixa `hash_legado` de `brain/REGISTRY.md` — editar o arquivo muda o digest e exige decidir antes se o registro legado e imutavel por construcao ou corrigivel com atualizacao do manifesto. Essa decisao, e nao a edicao, e o custo real.

## Critério de morte

Rodar as duas rotas de leitura sobre as 80 linhas e comparar a coluna `Evidencia` token a token. Se depois do conserto ainda houver divergencia entre a leitura por indice fixo e a ancorada no status, a tarefa derivada FALHA — o escape nao era a causa, ou nao era a unica. Se a decisao for nao editar `fontes-legadas/`, a tarefa derivada morre por outra via: fica medido que o conserto e inaplicavel nessa superficie e o que resta e documentar a armadilha, nao corrigi-la.

## Busca de duplicata

Buscado em `research/oportunidades/` por `REGISTRY`, `pipe`, `escap` e `coluna`. Nenhuma oportunidade aberta trata do formato de tabela do `REGISTRY`. `OP-545` toca o mesmo arquivo mas mede pareceres fechados que citam artefato ausente, objeto diferente. `OP-573` e `OP-574` nascem da mesma revisao de `T-141` e sao objetos distintos (fronteira de `fontes-legadas/` e ausencia de digest).

## Decisão

**aceita, 2026-09-03.** Confirmado no disco: as tres linhas (116, 131, 169 de
`fontes-legadas/brain/REGISTRY.md`) tem exatamente os tokens `q | N_p`, `|Cand_k|` e `|pi-li|`
sem escape, produzindo 6/7/7 celulas contra as 5 do cabecalho — o defeito descrito procede.

O conserto (escapar os tres `|`) e trivial em si, mas o arquivo alvo esta sob
`fontes-legadas/`, que e raiz de origem declarada e imutavel por construcao fora do fluxo de
propriedade do dono (`agente-cientifico.md` §0.1: fase `legado`/`preparada`/`validada` e
autoritativa em `fontes-legadas/`; `propriedade.md` fixa `hash_legado` do arquivo). Editar
muda o digest e exige decidir antes — exatamente como a propria OP antecipa em "Custo
estimado" — se o registro legado e imutavel por construcao ou corrigivel com atualizacao do
manifesto de propriedade. Essa decisao e do dono, nao de um executor de rotina; nao apliquei
a edicao.
