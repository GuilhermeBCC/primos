---
id: OP-013
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
estado: encerrada
origem: fase 3 do plano do brain, comparacao entre projecao da espinha e navegacao legada
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# OP-013 — 23 claims apontam para uma fronteira cujo documento nao os lista

## Oportunidade

Vinte e tres claims declaram um escopo `F-XX` cujo documento de fronteira nao os lista nem
em `claims:` nem em `retracted:`.

## Por que vale

Medido na fase 3, comparando `research/projecoes/fronteiras.md` (gerada so da espinha) com
o front matter dos documentos em `obsidian/brain/fronteiras/`.

| fronteira | claims na espinha | listados pelo documento | ausentes do documento |
|---|--:|--:|---|
| F-02 | 11 | 6 | C-016, C-017, C-018, C-019, C-106, C-107, C-108 |
| F-03 | 1 | 1 | C-021 |
| F-04 | 8 | 5 | C-109, C-110, C-111 |
| F-09 | 20 | 8 | C-082, C-084 a C-089, C-095 a C-099 |
| **total** | | | **23** |

No agregado, os documentos de navegacao listam **41** claims; o REGISTRY tem **79**.

**A direcao importa.** O caso oposto — claim listado pelo documento e ausente da projecao —
tem cinco ocorrencias (C-012, C-013, C-020, C-043, C-044) e **nao e defeito**: sao cinco dos
nove claims que ficaram fora da migracao por decisao registrada. Ja os 23 acima estao no
REGISTRY, estao na espinha, e mesmo assim nao aparecem na fronteira que eles proprios
declaram.

**O que se perde sem isso:** a fronteira deixa de ser um indice do que ela reune. Em F-09 o
documento cobre 8 de 20 — quem ler o documento ve menos da metade do trabalho da fronteira,
sem nenhum sinal de que esta vendo um recorte.

## Custo estimado

Mecanico para reconciliar as listas: os 23 IDs estao nomeados acima e o escopo de cada um
esta declarado no REGISTRY, entao nao ha o que descobrir.

O que custa e a parte que **nao** e mecanica: incluir um claim no documento normalmente pede
uma frase dizendo o que ele estabelece dentro da fronteira, e isso e trabalho de quem
conhece o resultado. Reconciliar so a lista do front matter e barato e ja fecha o buraco de
rastreabilidade; escrever a prosa e o que escala com 23.

Vale decidir antes se o documento de fronteira deve ser **mantido a mao** ou **gerado** a
partir do escopo declarado pelos claims. Se for gerado, esta oportunidade nao volta a
acontecer — e a defasagem deixa de ser possivel em vez de ser corrigida.

## Busca de duplicata

Buscado por `fronteira`, `defasad` e `F-0` em `research/`: nenhuma oportunidade anterior
sobre a lista de claims das fronteiras. `OP-012` e o caso vizinho — fronteira **sem**
documento. `analise_claims_fronteiras.md` da uma terceira contagem (F-02 com 10), mas se
declara na primeira linha como fotografia de 30/mai/2026 sobre "46+ claims": e snapshot
datado, nao afirmacao viva, e por isso **nao** entra como divergencia.

## Decisão

**Decidida e encerrada em 11/ago pelo arquiteto, por delegação explícita do dono.**

Encerrada por **conserto estrutural, não por conserto dos 23 casos**. Reconciliar as listas à
mão devolveria o mesmo defeito no próximo claim registrado; a defasagem é possível porque a
lista é mantida em dois lugares.

`research/ferramentas/projetar-espinha.js` passa a ser a fonte da lista de claims por
fronteira, gerada do escopo que cada claim declara. Uma lista derivada não pode estar
defasada em relação à sua fonte — o defeito deixa de ser possível em vez de ser corrigido.

Os documentos legados de fronteira continuam válidos pelo que só eles têm: a pergunta, a
conexão entre fronteiras, a leitura de maturidade. A lista de claims sai de lá.

**O que isto não faz:** não reescreve os documentos legados (a migração não escreve em
`obsidian/`), e não cobre os 9 claims fora da migração — a projeção só mostra o que migrou, e
declara isso no cabeçalho.
