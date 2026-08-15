---
id: research.tarefas.t-038.resultado
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
ator: agente-1
tarefa: T-038
lote: sato-s2-auditoria
prefixo: STV
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# T-038 — resultado do ato 1 (preparar), lote s2-auditoria da linhagem STV

## 1. O que foi feito

Ato 1 de 2. Rodei `preparar-linhagem.js --destino` uma vez e transcrevi para a fase
`preparada` os **22** documentos `migrar=sim` do lote, com prefixo **STV** (reusado do lote
irmão s1-provas, T-037). O ato 2 (`aplicar`) **não** foi executado — é do
`revisor-integrador`, e é ele quem reverifica a procedência contra o legado antes de mover.

Os 8 critérios de aceitação conferem, 22 de 22. A conferência completa, com números e tabela
documento a documento, está em `outbox/auditoria-fidelidade-stv-s2.md`; abaixo só o que muda
decisão.

## 2. Os 8 critérios

| # | critério | medido |
|--:|---|---|
| 1 | 22 preparados, IDs exatamente os 22 da allowlist, sem renumeração | **confere** — conjunto idêntico, sem sobra nem falta; os 3 truncados no limite de 50 chars saíram como pré-registrados |
| 2 | corpo verbatim (`dest.endsWith(orig)`) contra as cópias congeladas | **22/22** |
| 3 | digest SHA-256 da origem registrado e conferido | **22/22**, e as cópias congeladas foram antes conferidas contra a origem **viva**: 22/22 idênticas, nenhuma deriva desde a montagem |
| 4 | 62 declarações, nem perdidas nem promovidas | **62**, com o zero de `auditoria_split_irred_selberg_j_v1` confirmado como verdade conferida — mas **uma das 62 sai vazia**, ver §4 |
| 5 | nenhum campo epistemológico atribuído | **confere** — só `id`, `tipo_documento`, `estado_documental`, `autoria`, `criado_em`, `atualizado_em` |
| 6 | nada fora da `outbox/`, nada em `obsidian/`, 8 `talvez` intocados | **confere** — ver §5 |
| 7 | auditoria de fidelidade com destino canônico declarado | `outbox/auditoria-fidelidade-stv-s2.md`, declarando `research/migracao/auditorias/stv-s2-preparada-2026-08-15.md` |
| 8 | `resultado.md` declara o medido, o não medido e o limite | este documento |

## 3. R-13, precedência, e o limite do que isto afirma

**R-13 não toca nenhum dos 22.** Varri os 22 corpos legados por termo exato, em ASCII e em
Unicode, incluindo os objetos semânticos que a retratação nomeia (`c5(Gamma)`, `c₅(Γ)`,
`O256`/`O₂₅₆`, `O11`/`O₁₁`, `14712`, `43560`, `3p^5`/`3p⁵`, `315p^3`/`315p³`,
`0_rep0x0_sz1`, `T[0]`): **zero ocorrências em 17 formas × 22 arquivos**. Estes relatórios
auditam outras rotas do lab — cancelamentos de grau 7/8, constância orbital em `p=41`,
diagnósticos c4/gamma, rota Dixon-Greene, promoção `S_512 → c_3(Γ)`.

**Estendi a varredura às 13 retratações**, e não só a `R-13`, porque `OP-074` mediu que
resultado negativo é propriedade da lista de termos quando o símbolo da conclusão fica fora
dela. Zero ocorrências. Uma colisão de notação, e a registro em vez de calar: **`Selberg`**
aparece em `R-11` (Selberg Duplication, identidade de Fourier) e em
`auditoria_split_irred_selberg_j_v1` (Selberg quadrática, `J_ordered = 2·Se_split` sobre
quadráticos mônicos em `F_p`). Objetos distintos; não é dependência, e nada nesta entrega
apoia ou revive a linha retratada.

**O portão de precedência já achou `C-075` confirmado cobrindo esta linha** (fórmula fechada
de `c₅(P_p)` via Frobenius). A consequência vincula e eu a repito: **transcrever estes
relatórios não afirma novidade**. Eles entram como camada de auditoria de uma linha já
confirmada, o legado segue autoritativo, e nada aqui vira claim ativo. `C-097` tem parecer
bloqueante aberto e **nenhuma afirmação desta entrega se apoia nele**.

**O limite:** a varredura é lexical. Ela exclui citação e reuso de símbolo; não exclui, por si
só, dependência conceitual escrita em vocabulário disjunto. O critério da tarefa dizia "cite
ou dependa" — o que medi por varredura é a primeira metade, e a segunda foi conferida por
leitura do objeto de cada relatório, que é evidência mais fraca.

## 4. Achado novo: uma das 62 declarações sai vazia (OP-079)

`STV-auditoria-promocao-s512-c3-k5-v1` cita, como terceira declaração do bloco `o original
declara`, o fragmento `*"Status:"*` — um rótulo sem valor. Na origem (linha 78) o rótulo está
sozinho na linha e o valor `status: PASSOU` está dentro da cerca `txt` das linhas 80–82;
`transcrever()` casa o rótulo pela via de segmento de linha e leva o que sobra **na mesma
linha física**, que é nada.

A contagem de 62 confere e o corpo verbatim está correto, então nenhuma conferência por
digest ou por `endsWith` pega isto. Registrei **`OP-079`** (`papel_alvo: diretor`), com o
passivo já integrado medido: dos **402** preparados de `research/linhagens/` que trazem o
bloco, **46** carregam ao menos uma declaração de valor vazio — todos em `ccl`, onde a
declaração vazia costuma ser a **única** do bloco. É ramo distinto de `transcrever()` do que
`OP-075` descreve (via de cabeçalho, primeira linha física do parágrafo), e distinto de
`OP-039`, encerrada, onde o rótulo nem casava.

**Não é motivo de bloqueio** e não interrompi a entrega: a fidelidade do corpo está intacta,
o defeito é do bloco de citação, e o conserto é da ferramenta, não deste ato.

## 5. O que NÃO foi feito, e por quê

- **os 8 `migrar=talvez` estão intocados.** Todos na população `cientifico`. **Não estão
  cobertos** por esta entrega e não devem ser lidos como recusados: **aguardam decisão do
  dono**, que este papel não toma;
- **o ato 2 (`aplicar`) não foi executado** — é do `revisor-integrador`;
- **nada foi escrito em `obsidian/`**, em `research/linhagens/`, em
  `research/migracao/propriedade.md` ou em `research/migracao/auditorias/`. A ferramenta
  confirma: `propriedade.md NAO foi tocado`. O pedido de integração está em
  `outbox/propriedade-pendente.md`, e a auditoria em `outbox/auditoria-fidelidade-stv-s2.md`
  declarando o destino canônico pretendido;
- **nenhum claim promovido, nenhuma classificação epistemológica atribuída**, nenhuma fase
  avançada para `validada` ou `migrada`;
- `--aceitar-multi-populacao` não foi passado (e a lista não precisou: os 22 `sim` vêm todos
  de `obsidian/labs/sato_tate_vertical_cliques/teorias`).

## 6. Oportunidades da ordem — o que fiz com cada uma

| id | o que era | nesta rodada |
|---|---|---|
| `OP-070` | allowlist não prevê o `.log.md` que a ferramenta emite | **reproduzida, 4ª linhagem**: allowlist com 25 caminhos, 45 arquivos escritos (22 preparados + 22 `.log.md` + `propriedade-pendente.md`). Já aberta, **não reaberta** |
| `OP-071` | `criado_em` carimbado com a data da migração | **22 casos novos**: nenhuma das 22 origens tem front matter, e os 22 preparados saíram com `criado_em: 2026-08-15`. Já aberta, **não reaberta** |
| `OP-075` | declaração cortada na primeira linha física | **não se manifesta neste lote**: das 61 declarações que casam cabeçalho, zero têm parágrafo de mais de uma linha. Continua real como classe |
| `OP-074` | portão declara varredura negativa a partir de lista que não cobre o símbolo da conclusão | **aplicada**: estendi a varredura às 13 retratações e fiz a direção inversa, registrando a colisão `Selberg` (§3) |
| `OP-073` | inventário só classifica `.md`; script que gera os números não migra | **confirmada, não medida**: os 22 citam `validacoes/*.py` e `resultados/*.txt` fora de qualquer inventário. `papel_alvo: diretor`, fora do escopo deste ato |

## 7. Preflight

`npm run research:preflight` rodado antes de encerrar — resultado no evento de transição.

## 8. Para o revisor

O que vale reconferir por medição independente, sem confiar nesta entrega: os 22 sha256
contra a origem **viva** (não contra as cópias congeladas), o `endsWith` dos 22, e a contagem
de 62 declarações com o zero de `auditoria_split_irred_selberg_j_v1`. O achado que pode
mudar leitura é o de §4 — se a declaração vazia contar como declaração **perdida** para o
critério 4, e não como declaração transcrita, o critério 4 passa a ser 61/62 e não 62/62.
Deixo a leitura para o parecer de mérito em vez de decidi-la a meu favor.
