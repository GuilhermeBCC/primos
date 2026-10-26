---
id: RES-T-248
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-13
atualizado_em: 2026-10-13
tarefa_id: T-248
gerado_por: agente-cientifico
---

# RES-T-248 — re-executado com o sucessor v2, psiE não reproduz os θ publicados de S1, ψ_E e S3 (desvios de 33% a 61% a 10^8); o critério de morte NÃO dispara; três notas de errata propostas

## 0. Estado e rigor

- **Estado de execução: `passou`** (controle positivo reproduz o publicado; critério de morte não disparou). Rigor **R2**. `passou` não prova hipótese: a hipótese do Guilherme (OP-915/T-247: os números da tabela S1/ψ_E/S3 dependem do a_p defeituoso) **sobrevive ao teste**; não fica provada.
- **Critério de morte** (front matter da tarefa): a tarefa falharia se, a 10^8, S1, ψ_E e S3 com o sucessor ficassem **todos** dentro de 1% dos publicados. Medido: desvios relativos de 0,3405 / 0,3312 / 0,6053 (`outbox/tabelas/resumo.tsv`). Nenhum dentro de 1%, logo **não dispara**. As escalas 10^6 e 10^7 também mostram desvios de 0,16 a 0,51 (§3).
- **O que o documento publica**: os **expoentes θ** (regressão log-log do próprio programa), não as somas. Leitura do documento (`resultados_m2_ec_2026-05-16.md`, linhas 10-12 da tabela das três somas: S₁ 1.423, ψ_E 1.500, S₃ 0.918). A comparação de 1% é sobre θ [relato: documento; o pré-registro cita as linhas como 8-10, o certo é 10-12; os valores batem, é só erro de numeração no pré-registro]. As somas finais também são reportadas, informativas.
- Pré-registro: `outbox/tabelas/preregistro.txt`, sha256 (LF) = `6efd44032679cdcc16355697b765a4f681da93b81e4e71784b2dc75aec2a2382` (`tr -d '\r' < preregistro.txt | sha256sum`), calculado ANTES da primeira corrida longa; não alterado depois.
- Autoria: a hipótese é do Guilherme; aqui estão o teste computacional e a redação proposta.

## 1. Montagem (etapa 0, mesmo ator)

Bundle: 677822 bytes de 1000000 (`prova-contexto.md`, `totalBytes`). Os três `.cpp` necessários (`m2_ec_psiE.cpp`, `cornacchia-sucessor.cpp`, `compute-ap-sucessor.cpp`) foram declarados em `## Arquivos` antes do `build`, com `origem_estado` = `concluida` (T-235) e `falhou` (T-239) conforme a lição da OP-921. Conferência: `find bundle -name '*.cpp'` lista os três. `## Referências não resolvidas` vazia.

## 2. Método

- Gerador `outbox/codigo/gera-copias-psie.js` (nenhuma fonte editada): `psie_orig.cpp` = bytes de `m2_ec_psiE.cpp` (sha256 LF `56570a3d12a9...` igual ao da fonte, `tabelas/gera-copias-psie.log`); `psie_v2.cpp` = o mesmo com as duas chamadas `int ap = compute_ap_fast(p);` trocadas por `compute_ap_fast_v2(p)` e `cornacchia_v2` + `compute_ap_fast_v2` (verbatim) inseridos antes de `main` (sha256 LF `96539bd1155b...`).
- Motor: g++ 15.2.0 (MinGW-W64 ucrt-posix-seh), `-O3 -march=native -ffp-contract=off -std=c++17`; `outbox/codigo/roda-psie.sh` roda as 6 corridas (orig e v2 × 10^6, 10^7, 10^8) em paralelo; `outbox/codigo/extrai-resumo.js` gera `tabelas/resumo.tsv` a partir das saídas `tabelas/out_*.txt`.
- Máquina antes da corrida (`tabelas/carga_antes.txt`): `LoadPercentage` 3, memória livre 11725116 KB (12 núcleos, `nproc`). Parede (`tabelas/tempo_*.txt`): orig 10^8 171 s, v2 10^8 278 s (razão 1,63); tempo de CPU somado não foi medido (6 processos monothread em 12 núcleos, máquina com 3% de carga: contenção improvável, mas é inferência).

## 3. Ground truth, controle positivo e resultados (fonte: `tabelas/resumo.tsv`, `tabelas/out_*.txt`)

- **Ground truth**: campo `COMPLETO: N primos` + 2 (o programa não conta 2 e 3) = 78498 (10^6), 664579 (10^7), 5761455 (10^8), iguais aos valores tabelados π(10^6), π(10^7) e π(10^8) em cada uma das 6 corridas. O documento diz 5,76M primos: coerente.
- **Controle positivo P1 (passou)**: o código original reproduz os θ publicados a 10^8: 1.4225 / 1.5001 / 0.9175 contra 1.423 / 1.500 / 0.918 (desvios relativos 0,035% / 0,007% / 0,054%, calculados a mão por `node -e` a partir da tabela). Logo a atribuição documento → `m2_ec_psiE.cpp` é sustentada **numericamente**, não só por leitura de linhas (T-247 tinha só a leitura).

| X | programa | θ S1 | θ ψ_E | θ S3 | desvio rel. S1 | desvio rel. ψ_E | desvio rel. S3 | R² ψ_E |
|---|---|---|---|---|---|---|---|---|
| 10^6 | orig | 1.4268 | 1.5205 | 0.9140 | 0,0027 | 0,0137 | 0,0044 | 0.9992 |
| 10^6 | v2 | 1.1043 | 1.0627 | 0.7735 | 0,2240 | 0,2915 | 0,1574 | 0.4853 |
| 10^7 | orig | 1.4180 | 1.5025 | 0.9113 | 0,0035 | 0,0017 | 0,0073 | 0.9997 |
| 10^7 | v2 | 1.0059 | 1.0519 | 0.4540 | 0,2931 | 0,2987 | 0,5054 | 0.7288 |
| 10^8 | orig | 1.4225 | 1.5001 | 0.9175 | 0,0004 | 0,0001 | 0,0005 | 0.9999 |
| 10^8 | v2 | 0.9384 | 1.0032 | 0.3623 | 0,3405 | 0,3312 | 0,6053 | 0.8301 |

(desvio relativo = |θ − publicado|/publicado, quantidade adimensional, não percentual; colunas de `resumo.tsv`). Quantidades finais informativas, último ponto da tabela do programa (X ≈ 9·10^7): ψ_E orig = 71951452112, v2 = −17119843; Σ a_p/√p orig = 659634.48, v2 = 119.32 (`resumo.tsv`, colunas `psiE_em_X`, `S3_em_X`). S1 final não é impresso pelo programa, só o θ.

- **Sentinela do programa (OP-152)**: orig 10^8 = 486644 falhas de a_p devolvidas como 0 entre 2880517 primos split (0,169 das contas), v2 = 0 (`SENTINELA` nas saídas). O sentinela só conta devolução 0; os 3 erros de valor não nulo de T-239 em 1609 não entram. O sucessor devolve 0 como "ambíguo" em 3 primos (7, 13, 181) sem passar pelo contador.

## 4. Anomalias (papel §7)

1. **R² do sucessor é baixo** (0.49 a 0.83 em ψ_E; 0.55 a 0.68 em S3): a regressão log-log de uma soma que muda de sinal, com ruído, [juízo] não define expoente; o θ do sucessor (0.36 a 1.06) [juízo] não é medida de nada nem aponta GRH (apoio: R² 0,49–0,83; o nulo de T-245 é de outro programa; o motivo de θ(v2) ≈ 1,0 não é conhecido). O resultado útil é só "não reproduz o publicado".
2. O θ de ψ_E v2 não cai a 0.5 (1.0032 a 10^8): não verifiquei se isso é regime pré-assintótico, o ruído da regressão ou outro efeito (não há modelo nulo de θ aqui; T-245 fez um para μ e mostrou desvio-padrão do θ de 0,13 e 0,07 a 10^7 e 10^8). A tarefa não pede isso.
3. Escala: o desvio em 10^6 já é 0,16 a 0,29. O defeito move os números desde a menor escala, e não só em 10^8.

## 5. Notas de errata propostas (texto pronto para o revisor-integrador)

Textos em `outbox/tabelas/nota-m2-ec-2026-05-16.txt`, `nota-m2-ec-logdetrend-2026-05-17.txt` e `nota-m2-ec-logdetrend-v2-2026-05-17.txt`. A primeira linha de cada um carrega a data (`2026-10-13`), como o `sobrepor-nota.js` exige. Nenhuma diz "retratado" nem "provado"; todas dizem "consome a_p com erro" e "efeito de v2", citam o que não foi medido (10^9, OP-927; ablação isolada da guarda, OP-925), e a das somas cita a medição desta tarefa. Aplicação, em `research/linhagens/psq/` (fontes-legadas não se edita), é ato do `revisor-integrador` depois da barra de AGENTS.md §2.5. Comando-modelo (uso lido de `sobrepor-nota.js`, linhas 239-240; **não executado** por este ator):

```
node research/ferramentas/sobrepor-nota.js --alvo research/linhagens/psq/PSQ-resultados-m2-ec-2026-05-16.md --local cabecalho --texto-arquivo research/tarefas/T-248/outbox/tabelas/nota-m2-ec-2026-05-16.txt --motivo "<causa>" --papel revisor-integrador --origem T-248
```

e o análogo para `PSQ-resultados-m2-ec-logdetrend-2026-05-17.md` e `PSQ-resultados-m2-ec-logdetrend-v2-2026-05-17.md`. Antes de aplicar, conferir que cada alvo ainda tem o bloco `> **Documento migrado` (a ferramenta recusa se não tiver, e então usa `--local antes-de-secao`).

| documento | nota | o que sustenta |
|---|---|---|
| `resultados_m2_ec_2026-05-16.md` (S1/ψ_E/S3) | nota 1 | **medição desta tarefa** (§3) + T-247/T-239 |
| `resultados_m2_ec_logdetrend_2026-05-17.md` (`mu_linear` 0,12652340, l.53) | nota 2 | T-245/RC-T-245 (não re-medido aqui, como manda o critério) + T-239; precedente T-213 como relato; 10^9 não medido |
| `resultados_m2_ec_logdetrend_v2_2026-05-17.md` | nota 3 | T-247 (defeito do produtor); efeito numérico **não medido**; ligação com T-245 só como dado relacionado |

Conferência de que cada fato da nota 2 existe em fonte do bundle: μ de T-245 (`-0,00074189`, `0,00013127`, `0,12569862`, `0,12655748`, p95 `0,00227564` e `0,000834463`) vem de `research/tarefas/T-245/outbox/resultado.md` §4 (lido nesta montagem); T-213 `diff_10e7.txt` **não** foi lido: citado como relato.

## 6. Limites

- Um único produtor (psiE); mu e θ dos documentos 2 e 3 vêm de T-245 e T-247, não de re-execução.
- O sucessor não tem oráculo a 10^8: a corretude vem de T-239 (13 ≤ p < 30000) e da amostra de 38 primos de T-245.
- "Efeito de v2" mistura guarda, `cornacchia_v2` e multiponto; ablação isolada em escala não feita (OP-925).
- 10^9 não medido (OP-927). Nenhum claim promovido ou retratado; C-012 e C-013 ficam como estão.
- Binários e `.cpp` gerados em `%TEMP%\t248` (fora do repositório); regeneráveis por `gera-copias-psie.js` + g++ acima. Nada rodando ao entregar.

## 7. A estrutura abstrata aplica-se a outra frente?

**Sim.** Estrutura: "documento publica um número produzido por uma rotina com erro silencioso; o controle positivo (versão original reproduz o publicado) liga o documento ao programa, e a re-execução com a rotina corrigida mede o efeito". Frentes candidatas: os demais consumidores `afetado` de T-239 (documentos de θ 1.10/0.894 de `m2_ec_fast`, a 5,08·10^7 primos; as execuções T-087 a T-104 listadas em `classificacao-consumidores.csv`; OP-926). Custo real: ~3 min de parede por escala 10^8 com 6 processos (171 s e 278 s aqui), mais uma tarefa por documento. Risco de falsa analogia: aqui o controle positivo reproduziu o publicado a 0,05%; em outros documentos o produtor pode não ser recuperável ou o valor ser de 10^9 (custo bem maior), e θ de soma que muda de sinal tem R² baixo.
