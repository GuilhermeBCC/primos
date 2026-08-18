---
id: RES-T-051
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-3
tarefa_id: T-051
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# Resultado — T-051

**Estado de execução: `passou`.** Isso significa apenas que a execução satisfez os critérios
pré-registrados no bundle. Não é hipótese provada e não é claim confirmado. Nenhum claim foi
promovido e nenhuma classificação epistemológica foi atribuída.

Transcrição verbatim não testa hipótese, então a isenção de critério de morte científico
permanece; os dois critérios de morte desta tarefa são operacionais e estão medidos em §4.

## 1. O que foi feito

Ato 1 da migração do lote `sato-s2-auditoria` da linhagem `sato_tate_vertical_cliques`:

    node research/ferramentas/preparar-linhagem.js \
      --prefixo STV \
      --lista research/migracao/inventario-bruto/sato-s2-auditoria.jsonl \
      --destino research/tarefas/T-051/outbox/linhagens \
      --ator agente-3

Saída: *"22 documentos preparados … 21 com declaracao de estado transcrita … pedido de
integracao em research/tarefas/T-051/outbox/propriedade-pendente.md — propriedade.md NAO foi
tocado"*.

A extensão `.jsonl` foi usada como as Instruções do bundle corrigiram; o comando da seção
Instruções de `tarefa.md`, sem extensão, falharia com `ENOENT`.

Entregues na `outbox/`: 22 preparados em `linhagens/stv/` (mais 22 `.log.md` automáticos),
`propriedade-pendente.md` (gerado pela ferramenta), `auditoria-fidelidade-stv-s2.md` e este
arquivo. **Nada foi escrito fora da `outbox/`.**

## 2. O que foi medido, e com qual comando

| medição | comando | resultado |
|---|---|---|
| digest da lista de trabalho | `sha256sum` | `0b7311765bf1148a…`, casa com o bundle |
| tamanho e linhas da lista | `wc -c -l` | 16.708 B, 30 linhas |
| linhas `migrar=sim` | `grep -c` | 22 |
| IDs produzidos vs. allowlist | script `verificar.js` | 22 = 22, listas idênticas |
| corpo verbatim | `dest.endsWith(orig)` | **22/22** |
| digest de cada origem | `crypto.createHash('sha256')` vs. `prova-contexto.md` | **22/22 conferem**, soma 62.645 B |
| declarações casadas | script `decl2.js` sobre os preparados | **63**, nenhuma com valor vazio |
| campos de front matter | script | só `id`, `tipo_documento`, `estado_documental`, `autoria`, `criado_em`, `atualizado_em` |
| varredura das 13 retratações | script `varredura.js` | **0 ocorrências reais** (ver §3) |

Detalhe documento a documento em `outbox/auditoria-fidelidade-stv-s2.md`.

**Enunciado do critério 4, pelo que ele mede:** *63 declarações casadas pelo vocabulário de
rótulos dentro da janela de 80 linhas, nenhuma promovida.* A origem declara em formas que o
vocabulário não reconhece, e três casos foram medidos e estão nomeados na §4.1 da auditoria
de fidelidade (split_irred linhas 43 e 55; traco_cubico linha 99; promocao linhas 81, 131,
135 e 167).

## 3. Varredura das 13 retratações — refeita por mim, com normalização de notação

Não herdada da montagem: refeita sobre os 22 originais congelados, com 61 símbolos cobrindo
**R-01 a R-13**, tomados da **união** das duas cópias do ledger (`RETRACTIONS.md` e a §3 do
`REGISTRY.md`) — as duas divergem em texto (`OP-137`: R-13 fala em *5 camadas BigInt* numa e
em *8 camadas* na outra), e usar a união faz o negativo não depender de qual está certa.

Normalização aplicada dos dois lados antes de comparar: subscritos e sobrescritos unicode
para dígito, letras gregas para nome, remoção de `$`, contrabarra, chaves, sublinhado, crase,
asterisco, espaço, parênteses, circunflexo e acentos.

| varredura | resultado |
|---|---|
| string literal `R-NN` em qualquer dos 22 | **0 arquivos** |
| 61 símbolos das 13 retratações, normalizado | 9 casamentos brutos |
| dos 9, confirmados por fronteira de palavra no texto cru | **0** |

**Zero ocorrências reais.** Os 9 brutos são falsos positivos de termo curto, e ficam
registrados porque o negativo vale o que o método vale:

- `GUE` (de R-07), 3 caracteres, casou em **7 dos 22** — a remoção de espaços faz `GUE` casar
  dentro de `segue`/`consegue`. Com `\bGUE\b` sobre o texto cru: 0;
- `RH` (de R-03), 2 caracteres, casou em **2 dos 22** — casa dentro de `rho`/`Jrho`. Com
  `\bRH\b` sobre o texto cru: 0.

**Divergência com a montagem, declarada:** a montagem registrou os 7 falsos positivos de
`GUE` e não os 2 de `RH`. Não é contradição — os dois métodos dão o mesmo negativo real (0) —
mas a minha varredura cobriu um termo curto a mais. Reforça a mesma regra: **termo com menos
de 4 caracteres tem de ser conferido por fronteira de palavra no texto cru**.

**Colisão de notação, e ela continua sendo colisão:** `auditoria_split_irred_selberg_j_v1` é o
único dos 22 que contém a palavra *Selberg* (`grep -i`), e trata de soma sobre quadráticos
mônicos em `F_p` (lema J). `R-11` retratou uma identidade de Fourier
(`(Ê₂h)(r)=2h(2r)`, preprint Selberg Duplication). São objetos distintos: colisão de nome,
não dependência.

## 4. Critérios de morte

**(a) tamanho do bundle — não disparou.** `bundle/prova-contexto.md` declara *"Total de bytes
de origem: 483501. Limite: 1000000"*, em 58 fontes: 48% do teto. Li o número lá, como as
Instruções mandaram, em vez de recomputá-lo. Os 22 corpos legados somam os mesmos **62.645
bytes** com os mesmos 22 digests de T-038, medidos por mim — a entrada do lote não mudou.

**(b) a negativa falsa — não disparou.** Nenhum dos 22 preparados afirma ausência de status ou
rigor sobre origem que declare. Verificado por script sobre os 22 gerados, com três padrões
proibidos (`nada sobre status ou rigor`, `o original declara: nada`, `nao declara status`):
**0 arquivos**. A verificação mínima obrigatória —
`STV-auditoria-split-irred-selberg-j-v1` contra a origem que declara `PASSOU` na linha 43 e
`R3` na linha 55 — sai com **0 declarações casadas e a frase de varredura**, não a negativa.
O conserto de `OP-080` alcança este lote.

## 5. O que esta entrega **não** afirma

1. **Nenhum valor numérico dos 22 tem procedência conferida.** Os 22 nomeiam 70 artefatos
   não-`.md` (produtores `.py` e saídas `.txt`/`.csv`) que o bundle não congela. Sem o
   produtor no bundle, procedência de número não é afirmável (`OP-151`, `OP-153`). Isso não
   bloqueou a tarefa porque a transcrição é verbatim e não avalia número nenhum;
2. **os 8 `talvez` do lote não foram tocados** e **não estão cobertos** por esta entrega. São
   `auditoria_fibras_discriminante_AB_v1`, `auditoria_identidade_transformada_para_U_v1`,
   `auditoria_ND_para_identidade_transformada_v1`,
   `auditoria_independente_definicao_3_10_U_v1`, `auditoria_selberg_total_para_AB_v1`,
   `diagnostico_estrato_c4_zero_residuo_ge6_v1`,
   `diagnostico_sexticas_tamanho48_c4_gamma_v1` e
   `diagnostico_tracos_completos_grau34_v1_beta`. **Aguardam decisão do dono** — pendência,
   não cobertura;
3. **a transcrição não afirma novidade.** O portão de precedência da montagem achou `C-075`
   **confirmado** (linha 124 do `REGISTRY.md` congelado) cobrindo a mesma linha destes 22
   relatórios: fórmula fechada de `c5(P_p)` via Frobenius de curvas de Legendre, 147/147
   primos. Transcrever não é descobrir. Estes 22 entram na fase `preparada` como camada de
   auditoria dessa linha; o legado segue autoritativo e **nada neles vira claim ativo**;
4. **`C-097` não sustenta nada aqui.** Tem parecer crítico bloqueante aberto, e nenhuma
   afirmação desta entrega se apoia nele;
5. **a leitura em prosa de `split_irred` não foi feita** — é da fase `migrada`, não desta.
   O zero de declarações casadas daquele documento **não** é certificado como verdade
   conferida.

## 6. Anomalias, reportadas antes de interpretadas

1. **Os 2 falsos positivos de `RH`** que a montagem não registrou (§3). Esperado: os 7 de
   `GUE`. Observado: 9, sendo 2 de um termo de 2 caracteres. Estranho porque mostra que a
   lista de termos curtos ainda não estava fechada. Teste que distingue: `\bTERMO\b` no texto
   cru, que zerou os 9. Não muda o negativo;
2. **a repartição dos 70 artefatos não-`.md` não reproduz exatamente.** O bundle declara 25
   `.py` em `validacoes/` e 45 `.txt`/`.csv` em `resultados/`. Meu `grep -oh` por caminho
   literal sobre os 22 congelados dá **26** caminhos `.py` únicos sob `validacoes/` e **43**
   `.txt`/`.csv` únicos sob `resultados/`. A diferença tem causa identificada: um dos
   originais nomeia quatro CSVs por abreviação de chaves
   (`diagnostico_setimas_tamanho{48,24,12,8}_c4_gamma.csv`), que um grep por caminho literal
   conta como um token e um inventário por artefato conta como quatro. O total continua na
   casa de 70 e a conclusão não muda: **nenhum deles está no bundle**, logo nenhuma
   procedência de número é afirmável. Registro porque o número está no bundle e não bateu;
3. **contagem de linhas dos originais depende da convenção.** `auditoria_split_irred_selberg_j_v1`
   tem 68 linhas por `split('\n')` e 67 por `wc -l` (o arquivo termina em `0a`); o mesmo
   deslocamento aparece em `promocao_s512_c3_k5` (236 vs. 235). O bundle usa a primeira
   convenção. Não muda nada aqui: 68 < 80 pelas duas, então a janela continua não sendo a
   restrição no caso de `split_irred`.

## 7. Limites do que eu pude verificar

- `preparar-linhagem.js` **não está congelado no bundle** (`OP-141`): confiro o comportamento
  dele contra a descrição medida nas Instruções, e ela casou em tudo que testei (63
  declarações, 0 vazias, frase de varredura em vez da negativa, IDs determinísticos com os 3
  truncados em 54);
- `bundle/papel.md` é um ponteiro de 312 bytes e nomeia `montador-contexto` (`OP-143`). Li o
  papel do executor de `bundle/arquivos/research/governanca/papeis/agente-cientifico.md`,
  incluído deliberadamente na montagem, como as Instruções mandaram;
- o segundo ato (`preparar-linhagem.js aplicar`) **não** foi executado, e não é deste papel:
  quem reverifica a procedência contra o legado e move para o canônico é o
  `revisor-integrador`.
