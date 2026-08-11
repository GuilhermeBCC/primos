---
id: AUD-FASE-2
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Auditoria de fidelidade — fase 2 do plano do brain

Fase 2 de `research/migracao/PLANO-BRAIN.md`: preparação das quatro linhagens restantes do
brain. Esta auditoria decide a transição de **334 entidades** de `preparada` para
`validada`.

## 1. O que foi medido

Para cada linha do manifesto com prefixo `PSQ`, `SHD`, `PRP` ou `CCL`: leu-se o arquivo de
destino e a origem legada, comparou-se `destino.endsWith(origem)` byte a byte, recalculou-se
o SHA-256 da origem contra o hash registrado, e varreu-se o front matter atrás de qualquer
um dos sete eixos epistemológicos.

| linhagem | área do legado | entidades | corpo verbatim | digest confere | declaração transcrita |
|---|---|--:|--:|--:|--:|
| `PSQ` | `brain/pesquisas` | 90 | 90/90 | 90/90 | 16 |
| `SHD` | `brain/shared` (menos `teorias/legado/`) | 35 | 35/35 | 35/35 | 3 |
| `PRP` | `brain/propostas` + `propostas_arquivadas` | 12 | 12/12 | 12/12 | 8 |
| `CCL` | `brain/concluidas` | 197 | 197/197 | 197/197 | 72 |
| **total** | | **334** | **334/334** | **334/334** | **99** |

- **campo epistemológico atribuído: 0** de 334. Nenhum `rigor`, `estado_epistemico`,
  `originalidade`, `estado_prova`, `modo_sustentacao`, `tipo_enunciado` ou
  `estado_publicacao` foi escrito pela preparação.
- **histórico companheiro: 334/334.** Toda entidade tem seu `.log.md` com a entrada de
  criação e o motivo.
- **escrita em `obsidian/`: nenhuma.** `git status obsidian/` sai vazio.
- **99 de 334 (30%) trazem declaração transcrita.** Os outros 235 **não declaram nada**
  sobre status ou rigor no original — não é falha da transcrição, é ausência na fonte, e é
  precisamente por isso que classificar é trabalho de revisor e não de migrador.

## 2. O que esta auditoria certifica

Que **a cópia é fiel**: o corpo é o original byte a byte, o digest da origem confere com o
snapshot registrado, os IDs históricos foram preservados, nenhuma classificação foi
inventada e o legado não foi tocado.

## 3. O que ela **não** certifica

Que as entidades estejam classificadas, corretas, ou aptas a assumir autoridade. `validada`
é uma afirmação sobre a **fidelidade da cópia**, não sobre o **mérito do conteúdo**. As 334
continuam com `Origem atual: obsidian` — o legado segue autoritativo. Transferir autoridade
é a fase 4, e exige revisor.

Em particular, **os 99 rótulos transcritos não valem como classificação**. Que um documento
diga de si *"Status: validado"* é dado sobre o que o legado afirmava, não um veredito desta
camada.

## 4. Dois conflitos com o validador, e como foram resolvidos

Preservar o corpo verbatim colide com regras que o validador aplica ao conteúdo canônico.
Os dois casos têm a mesma raiz: **a regra exige uma classificação que a preparação está
proibida de fazer.**

1. **21 wikilinks não resolvem** — todos em `research/linhagens/`, escritos na convenção do
   Obsidian (nome nu, resolvido por busca no cofre). Fazê-los resolver exigiria reescrever o
   corpo.
2. **14 documentos tipados `formal.prova` e 8 `evidencia.dossie`** exigem `estado_prova`,
   `rigor` e afins. Preenchê-los seria atribuir.

**Resolução:** o validador passou a isentar dessas regras o conteúdo sob `linhagens/` — e a
isenção é **limitada pela fase, não pelo caminho**. Vale em `preparada` e `validada`; ao
passar para `migrada`, as regras plenas voltam a valer. Documento sob `linhagens/` que não
esteja no manifesto não é isento: sem fase registrada, não há o que isentar.

Isso é o que impede a isenção de virar porta dos fundos — a mesma distinção que separa
copiar de transferir autoridade. Há teste cobrindo os três casos (`preparada` isenta,
`migrada` reprova, fora do manifesto reprova) em `research/testes/nucleo.test.js`.

## 5. Uma exceção encontrada na execução

`shared/teorias/legado/fundamentos/base_de_tudo_harmonica_primos.md` foi migrado, apesar de
`DEC-002` §3 excluir `teorias/legado/`. Verificado antes de decidir: classificado `sim` (não
`talvez`, logo fora do escopo da regra), não é duplicata de nenhum arquivo da raiz, 306
linhas de conteúdo único. Registrado em `DEC-002` §3.1.

## 6. Veredito

As 334 entidades **passam** para `validada`.

Preflight: `1058 documentos, 1058 IDs, 3 aviso(s)`. Testes: 59/59.
