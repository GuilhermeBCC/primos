---
id: research.migracao.mapeamento-legado.v1
tipo_documento: governanca.norma
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-05
atualizado_em: 2026-08-05
---

# Mapeamento do vocabulário legado → canônico

Referenciado por `research/governanca/PROTOCOLO-DE-CONVIVENCIA.md` §5 desde 2026-08-04,
este arquivo **não existia**. Ele existe agora, e o que ele mostra muda o plano de
migração.

Complementa — **não substitui** — [[research/taxonomia/aliases-legado.md]], que mapeia 37
termos **ingleses**. Nenhum daqueles termos ocorre no corpus real deste projeto: uma busca
pelos 8 mais centrais nos 1266 `.md` de `obsidian/` retornou **zero ocorrências cada**
(`OP-001`). O legado real é português, e é ele que esta tabela cobre.

## 1. Como foi levantado

Inventário por leitura, não por nome de arquivo: agentes abriram cada documento, leram
título, front matter e as primeiras linhas, e registraram o **rótulo que o próprio projeto
usa** (`termo_legado`) junto do `tipo_documento` canônico proposto.

| medida | valor |
|---|--:|
| documentos inventariados | **682** de 1266 |
| termos legados distintos | **130** |
| termos seguros (≥85 % de concordância, n≥3) | 21 termos, **163** arquivos |
| termos ambíguos (<85 %, n≥3) | 20 termos, **416** arquivos |
| cauda (n<3) | 89 termos, 103 arquivos |

O inventário **está incompleto**: faltam 410 arquivos, concentrados em
`labs/sato_tate_vertical_cliques` (185), `labs/curvas_elipticas_schoof` (61) e
`labs_archive/ramsey_paley_clique` (47). Esta tabela será revista quando fecharem.

## 2. O achado que governa a migração

> **O termo legado não determina o tipo canônico em 61 % do corpus.**

Só 163 dos 682 arquivos (24 %) podem ser convertidos pelo rótulo. Isso **não** é falha dos
classificadores — é a medida do defeito que a arquitetura nova existe para corrigir.

O caso central é `resultado`, o termo mais comum do legado, com **159 arquivos** e apenas
33 % de concordância. Classificadores independentes o distribuíram assim:

| tipo canônico | n | o que significa |
|---|--:|---|
| `estudo.registro_execucao` | 52 | o que a execução produziu |
| `estudo.relatorio` | 49 | a análise daquilo |
| `avaliacao.relatorio_validacao` | 45 | o teste contra critério pré-registrado |
| outros 6 tipos | 13 | — |

São três autoridades epistêmicas diferentes sob uma palavra só. É exatamente por isso que
`PASSOU` virava "confirmado" no registro antigo: o vocabulário não tinha onde escrever a
diferença.

O segundo caso é `prova`. Numa varredura dos 90 arquivos `prova_*` de um único lab,
**4 eram `formal.prova`**; 71 eram `formal.derivacao` e 15 `formal.rascunho_demonstracao`.
O prefixo era enganoso em 96 % dos casos.

## 3. Conversões seguras

Concordância ≥85 % com pelo menos 3 ocorrências. **Ainda assim, conversão lexical não
altera estado epistemológico** — ver §5.

| termo legado | n | tipo canônico | concordância |
|---|--:|---|--:|
| `validacao` | 36 | `avaliacao.relatorio_validacao` | 92% |
| `proposta` | 18 | `investigacao.proposta` | 100% |
| `prova agregada` | 13 | `formal.derivacao` | 100% |
| `prova beta` | 11 | `formal.rascunho_demonstracao` | 100% |
| `prova local` | 11 | `formal.derivacao` | 100% |
| `sintese` | 8 | `sintese.nota_tecnica` | 88% |
| `fronteira` | 8 | `operacao.estado` | 100% |
| `log_pesquisa` | 7 | `operacao.log` | 100% |
| `objetivo` | 6 | `investigacao.objetivo` | 100% |
| `decisao` | 4 | `governanca.decisao` | 100% |
| `plano` | 4 | `investigacao.plano_estudo` | 100% |
| `roadmap` | 4 | `operacao.roadmap` | 100% |
| `paper` | 3 | `publicacao.preprint` | 100% |
| `derivacao` | 3 | `formal.derivacao` | 100% |
| `reflexao` | 3 | `sintese.nota_tecnica` | 100% |
| `hipotese` | 3 | `investigacao.hipoteses` | 100% |
| `formalizacao` | 3 | `formal.modelo_teorico` | 100% |
| `r3_validacao` | 3 | `avaliacao.reproducao_independente` | 100% |
| `bruto` | 3 | `operacao.diario` | 100% |

O andaime operacional do loop descontinuado — `estado`, `fila`, `diario`, `direcoes`,
`avancos`, `template`, `readme`, `indice` — foi classificado por regra determinística
(175 arquivos, sem julgamento) e **não migra**. Ver §4 do
[[research/governanca/PROTOCOLO-DE-CONVIVENCIA.md]]: a unidade de corte é a linhagem.

## 4. Termos que exigem julgamento

Conversão automática destes é **proibida**. Cada arquivo precisa ser aberto e decidido.

| termo legado | n | tipo dominante | concordância | disputantes |
|---|--:|---|--:|---|
| `resultado` | 159 | `estudo.registro_execucao` | **33%** | `estudo.relatorio` 49, `avaliacao.relatorio_validacao` 45 |
| `prova` | 61 | `formal.derivacao` | **72%** | `avaliacao.relatorio_validacao` 10, `formal.prova` 6 |
| `analise` | 43 | `sintese.nota_tecnica` | **33%** | `formal.derivacao` 6, `estudo.relatorio` 5 |
| `teoria` | 29 | `formal.modelo_teorico` | **79%** | `formal.definicoes` 3 |
| `auditoria` | 21 | `avaliacao.relatorio_validacao` | **76%** | `avaliacao.auditoria` 5 |
| `diagnostico` | 16 | `avaliacao.relatorio_validacao` | **75%** | `avaliacao.retrospectiva` 1 |
| `teorema` | 14 | `formal.prova` | **71%** | `formal.modelo_teorico` 2 |
| `descoberta` | 11 | `sintese.nota_tecnica` | **55%** | `evidencia.dossie` 1 |
| `documentacao` | 10 | `sintese.nota_tecnica` | **40%** | `formal.modelo_teorico` 2 |
| `resumo` | 8 | `operacao.estado` | **75%** | `sintese.relatorio_final` 2 |
| `readme` | 6 | `operacao.estado` | **33%** | `governanca.protocolo` 2 |
| `algoritmo` | 6 | `sintese.nota_tecnica` | **50%** | `evidencia.workflow` 1 |
| `consolidado` | 5 | `sintese.nota_tecnica` | **20%** | `sintese.relatorio_final` 1 |
| `relatorio` | 5 | `estudo.relatorio` | **60%** | `estudo.registro_execucao` 1 |
| `revisao` | 4 | `avaliacao.auditoria` | **25%** | `avaliacao.revisao_adversarial` 1 |
| `prova formal` | 4 | `formal.prova` | **50%** | `formal.derivacao` 2 |
| `investigacao` | 3 | `formal.modelo_teorico` | **33%** | `evidencia.resultado_processado` 1 |
| `comparativo` | 3 | `avaliacao.relatorio_validacao` | **33%** | `avaliacao.veredito` 1 |

Nota de forma: alguns registros trazem frase descritiva no lugar do rótulo (`rota de
investigação (teorema provado)`). É ruído de coleta, não classificação errada; normalizar
antes de usar a tabela como fonte.

## 5. Regras de uso

1. **Conversão lexical nunca altera estado epistemológico.** Rótulo muda; rigor, estado
   epistêmico, originalidade e estado de prova **não**. Se o documento legado não declara
   rigor — e a maioria não declara —, o migrado nasce sem rigor declarado.
2. **Concordância <85 % ⟹ abrir o arquivo.** A tabela informa o julgamento; não o
   substitui.
3. **`formal.prova` exige demonstração completa no escopo declarado.** Na dúvida entre
   prova e derivação, escolha `formal.derivacao`. Classificar derivação como prova é o erro
   que já custou um R3 neste projeto: uma "fórmula exata" com erro zero em 35 primos, e 5
   predições cegas out-of-sample, era identidade polinomial sem conteúdo aritmético.
4. **O artefato legado continua autoritativo** até a fase `migrada` em
   [[research/migracao/propriedade.md]]. Este mapa não move ninguém de fase.
5. **Similaridade de nome não é equivalência** — ver
   [[research/migracao/equivalencias.md]].

## 6. Limitações

Cobre 682 de 1266 arquivos. Os 410 pendentes estão concentrados em três linhagens grandes
e podem introduzir termos novos ou alterar as concordâncias medidas. A tabela é
`em_revisao` e não deve ser tratada como fechada.
