---
id: RES-T-322
tipo_documento: operacao.resultado
estado_documental: rascunho
autoria: Guilherme Farias Lima
tarefa_id: T-322
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# RES-T-322 — Rascunho de dossiê de claim nativo para ω(C1000.9) ≤ 114, forma condicional

**Autoria.** O delta alvo, a árvore e o theta certificado são de **Guilherme Farias Lima**. O agente `sub-cient-m` montou o bundle, leu fontes, mediu e redigiu o rascunho. Nada aqui promove, cria `C-NNN` nem afirma originalidade (`AGENTS.md` §2.1, §2.5, §2.12).

**Estado de execução: `passou`**, só como estado de execução (a forma condicional se sustenta como escrita; o rascunho foi escrito). **Rigor da entrega de execução: R1**; o rigor **proposto** para o dossiê é R3 pela letra, com o alcance dito no próprio rascunho.

## 1. O que foi entregue, e onde

- **Rascunho do dossiê:** `outbox/tabelas/evidencia-rascunho.txt` (`sha256` LF, 0 CR conferido: `b2edd57e2dff67d2994b11cc098b9ea98df55615dd10b040a506daf25c190e30`; `sha256sum` sobre o arquivo). **Não** está em `outbox/evidencia.md` porque a allowlist congelada (`bundle/outbox/MANIFESTO.md`) só permite `resultado.md` e os padrões opcionais: o plano de montagem gerou `outbox: [resultado.md]` e eu não declarei `evidencia.md` antes do `build`. Falha da minha montagem; registrada em `propostas.md` (proposta 2). O integrador copia os bytes para `outbox/evidencia.md` (ou para o dossiê) e o `rascunho_sha256` é o acima.
- **Instrumento novo:** `outbox/codigo/cota-refeita.js` (`sha256` `0c2d8c0c60ae187618145f98259ef7fb24e0da8e4dedd666ae9279c805c4a83d`), saída `outbox/tabelas/cota-refeita.saida.txt` (`6e3c96b27f57f6ebc63b821ed9288cbfac864371b61ea06785c5cebe1e7bf7b3`), stderr vazio, tempo `0m0.882s` (`cota-refeita.tempo.txt`, informativo). Comando: `THETA=<theta-escala.js do bundle> node research/tarefas/T-322/outbox/codigo/cota-refeita.js`.
- **Propostas:** `outbox/propostas.md`, 3 oportunidades (vão de literatura sobre o teorema; defeito de allowlist; conferência de bloqueios).

## 2. Forma escolhida: condicional (`afirmacao_condicional`), e por quê

A tarefa pedia a forma incondicional **se** a fonte do teorema fosse lida além do abstract e cobrisse a cota. Não foi lida a fonte primária: dos nove endereços tentados, nenhum entregou o texto de Higham 10.3/10.7, Higham 1990, Demmel (LAWN 14) ou Rump & Jeannerod 2014. Detalhe por endereço no dossiê, Evidências item 2. Lida (via `WebFetch`, que devolve **resumo por modelo pequeno**, não o texto bruto) foi uma **nota de aula** (Darve, Teorema 18) `[LIDO — página do teorema e seção seguinte, resumo do WebFetch, fonte secundária]`. Ela traz o enunciado `|E| ≤ γ_{n+1}|L̂||L̂|ᵀ` com hipóteses "(n+1)u < 1" e "completa com diagonal positiva", e diz que a derivação não exige `A` SPD. Isso basta para refazer a cota, não para tirar H1 do rol de hipóteses. Mesmo com H1 lido, H2 (rótulo theta ⇒ Cholesky completa, leitura de código, 72 de 48438 reexecutados) e H3 (grafo por contagem) permaneceriam condições nomeadas.

**Achado novo sobre H1.** Pelo resultado de busca (`[NÃO LIDO — só resultados de busca]`), o enunciado do livro é dito para a matriz **simétrica definida positiva** que roda até o fim. A matriz `Â = t·I − M` da árvore **não é sabidamente SPD a priori**. Se a derivação sem SPD vale, a nota de aula a apoia; a fonte primária ainda tem de ser conferida **neste ponto**. `T-320` não distinguiu isso.

## 3. Fonte do teorema: o que foi lido e em que profundidade

Ver o dossiê, Evidências item 2, afirmação por afirmação. Resumo: nota de aula de Darve: `[LIDO — texto do Teorema 18 e da seção de consequências, via WebFetch com resumo]`. Higham, Teoremas 10.3 e 10.7: `[NÃO LIDO]` (só o que devolveu a busca). Rump & Jeannerod (SIMAX 35, 2014): `[NÃO LIDO — só resultados de busca]`. Higham 1990 e Demmel 1989: `[NÃO LIDO]`. O WebFetch guardou três PDFs binários na pasta de resultados do harness (`tool-results`); eu não os abri nem os copiei (a regra "não baixe arquivos" vale; o salvamento foi do harness).

## 4. Cota refeita com o que a fonte lida prova (passo 2)

Comando e saída em §1. (A) Forma fechada, `m` de 1 a 809, `a ∈ {112, 113}`: cota máxima `8.2209e-9` (`m` 809, `a` 113), margem `1.140000e-4`, razão `1.387e+4`; reproduz o `8.2209e-9` e o `1.387e+4` de `T-320` (`cota-apriori-todos.saida.txt`). A hipótese da fonte `(n+1)u < 1` vale com `(m+1)u ≤ 8.993e-14`. (B) Forma de laço: produto escalar (`choleskyOk`), atualização sucessiva (a que a nota de aula analisa) e `choleskyOk` do lab: passa/falha igual em 240 de 240 pares e `L` bit a bit igual nas 180 fatorações completas. (C) Enunciado de H1 em aritmética exata (`BigInt`): razão máxima `|F_ij|/(γ_{m+1}(|L̂||L̂|ᵀ)_ij) = 3.119e-1`, nenhuma violação em 180 fatorações, `m` 20, 40 e 60. (C) é consistência, não prova de H1, e não chega a `m ≈ 800`.

**Anti-ancoramento (`OP-447`).** O crivo `π(10^6)`, `π(10^7)` ancora o crivo e nada mais. (B) e (C) exercitam a forma de laço e o enunciado em matrizes pequenas; existe perturbação que move a cota nos nós reais e deixa (B)/(C) intactos (por exemplo `m ≈ 800` ou uma `M` ótima real).

## 5. Classificação proposta

`tipo_enunciado: afirmacao_condicional`; `estado_epistemico: apoiado` (alternativa honesta: `em_teste`, se o crítico pesar H2 mais que eu); `rigor: R3` pela letra do `revisor-integrador.md` §5 (72 nós reexecutados, 39 com cota a posteriori, 3 configurações × 20 sementes, código independente de `RC-T-320`), **com o alcance escrito** (R3 aqui não é cobertura da população); `modo_sustentacao: [evidencia_computacional, argumento_teorico, referencia_secundaria]`, `referencia_primaria` omitido de propósito; `originalidade: nao_avaliada`. Justificativa completa na tabela do dossiê.

## 6. Precedência

Só o zero de lista de `T-321` (16 consultas, motor `WebSearch`/`WebFetch`/API arXiv/OpenAlex, controle Krpan & Povh reencontrado em 7 consultas de 2 famílias de motor, corrigindo o "quatro rotas independentes" de `RES-T-321` conforme `RC-T-321` achado 1). O dossiê **não afirma ausência**. Incorpora as limitações do `RC-T-321`: controle só de título/resumo, um índice de citantes, 41 de 91 obras não vistas.

## 7. O que não cobri

- Fonte primária do teorema (vão de literatura, proposta 1).
- Nenhum nó da árvore foi rodado de novo (`NAO FACA`). A cota a posteriori segue cobrindo 39 nós.
- `OP-1062` não está no bundle: não a li; o dossiê a cita como item de conferência do integrador, sem afirmar o conteúdo.
- Pareceres bloqueantes: ver §8.
- Prova do teorema H1 e prova de que a derivação dispensa SPD: não escrevi nem li.
- O `sha256` do arquivo DIMACS oficial (H3).
- Nenhuma conclusão sobre `ω ≥`, `C500.9`, `C2000.9`.

## 8. Desvios de isolamento e de rito, declarados

1. Na etapa 1 rodei **uma vez** `node research/ferramentas/revisao-critica.js bloqueios`, que lê fora do bundle (`research/revisoes/`), para o critério de morte 3. Gravei só as últimas 26 linhas da saída num arquivo temporário e **não** tirei conclusão sobre `T-320`, `T-321` ou `OP-1062` dessa saída (truncada, sem denominador nem controle). O dossiê remete a conferência ao integrador. É violação de escopo de pequeno porte, declarada, e a saída não alimenta nenhum número do rascunho.
2. A ferramenta `despertar --reservar` criou uma rodada de lease (`research/rodadas/sub-cient-m`), fora de `T-322`.
3. As correções à `outbox` allowlist: §1.

## 9. A estrutura abstrata se aplica a outra frente?

**Sim, custo baixo.** Estrutura: *certificado numérico em ponto flutuante que repousa em teorema de erro retroativo publicado; o rascunho de claim separa (i) o que o teorema dá, (ii) o que foi medido sem ele e (iii) o que é leitura de código.* Frentes: qualquer lab com "teto certificado por Cholesky/LDLᵀ" (outras instâncias DIMACS, `C500.9 ≤ 72`). Custo: o par `cota-refeita.js` + `cota-apriori-todos.js` roda sobre qualquer TSV com `m` e `a`. Risco de falsa analogia: a cota cresce com `m·a`; para `m ~ 10^5` a hipótese `(m+1)u < 1` ainda vale, mas a razão margem/cota cai. É hipótese de transferência, não prova.
