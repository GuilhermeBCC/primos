---
id: RES-T-287
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-287
ator: cientifico-T287-s1
bundle_id: bundle:24933432-2950-4900-9138-c1e11e7f7e83
criado_em: 2026-11-22
atualizado_em: 2026-11-22
---

# RES-T-287 — Notas datadas de C-073 e C-094 (OP-977), prontas para aplicar, com o que o 1,44 e o 0,415 são

**Estado de execução: `passou`.** O critério de morte pré-registrado não disparou (§2). Rigor: **R1**: reprodução exata de uma saída guardada, contagens exatas independentes e leitura de código recuperado de git; nenhuma hipótese nova é provada aqui. `passou` não é teorema nem claim confirmado: o mérito é do `revisor-critico`.

**Esta entrega não aplica nada.** Os dossiês `research/evidencias/brain/C-073/evidencia.md` e `.../C-094/evidencia.md`, o lab, `fontes-legadas/`, `README.md` e `OBJETIVOS.md` não foram tocados. As duas notas saem prontas, com o lugar exato (§4); quem aplica é o `revisor-integrador`, depois da barra de `AGENTS.md` §2.5.

Autoria: a hipótese e a prova legada da cota `N^-0,415` são de Guilherme Farias Lima; os Teoremas 2, 6, 7 e o Corolário 1 são de Andrew Granville e Olivier Ramaré (Mathematika 43, 1996). Nada aqui reivindica originalidade, e o caso D=2 já é o Corolário 1 desde 1996 (`RC-T-286`, achado 2).

## 1. O que se achou, em cinco linhas

1. **1,44 de C-073** = inclinação log–log de **dois pontos**, d(40) e d(120), de `25_densidade_nula_3d.py`. Reproduzida: 1,4359. O mesmo estimador, em N maior, dá cerca de 2.
2. **0,415 de C-094** = `log2(4/3)` = `2 − log2 3` = 0,415037: o expoente da base da **cota superior analítica** `N_4(2^m)/total`, da Rota 23 do legado. **Não é ajuste, nem estimador sobre dados, nem valor pré-assintótico**: nenhum dado do script dá 0,415, e o script 19 não calcula expoente algum.
3. A densidade que o script 19 mede é `squarefree / total`, com `total = 2^m(2^m+1)/2` (todos os `(n,k)`, `0 ≤ k ≤ n < 2^m`). É contagem sobre o triângulo, a mesma quantidade que o Corolário 1 controla; a diferença (`n < N` contra `n ≤ N`) não muda o expoente. O critério de morte não dispara por aqui.
4. Para D=2 o expoente-limite é 1 pelo **Corolário 1** de Granville–Ramaré (não pela Proposição de T-286). `O(N^-0,415)` segue verdadeiro como cota, e é cota frouxa.
5. Para D=3 o expoente-limite é 2, **condicional** à Proposição de `RES-T-286` (Teoremas 2, 6, 7; provas não lidas). `O(N^-1,44)` segue verdadeiro como cota sob a mesma condição.

## 2. Critério de morte, aplicado como escrito

Pré-registrado em `tarefa.md`: morre se (a) o revisor-crítico mostrar que a nota de C-073 ou C-094 afirma mais do que `RES-T-286`, `RC-T-286` e `alfa-dois-pontos` sustentam, ou se (b) a definição de densidade do script de C-094 não for a do Corolário 1 e a diferença mudar o expoente.

- **(b), medido por mim:** a definição é a mesma (§3.2, linhas do script que a fixam, comando `L`). Não dispara.
- **(a), o que fiz para não dispará-lo:** cada frase das notas está na tabela da §6 com o comando que a produz; o que vem de leitura está marcado como leitura; o que é condicional a Granville–Ramaré diz que é. O que **não** afirmo: que o limite é 2 (D=3) ou 1 (D=2) sem a condição; que o script Python legado foi executado (não foi, §3.3); que a causa das oscilações do estimador seja a dependência dos dígitos de N em base p (hipótese do lab, não testada aqui). Quem decide se isto basta é o crítico.

## 3. Medições

### 3.1 C-073: o 1,44

Bundle: `bundle:24933432-2950-4900-9138-c1e11e7f7e83`, `totalBytes` 654673, teto 1000000 (`bundle/prova-contexto.md`, "Contabilidade do teto"). Node v26.7.0 (`node -v`), execução serial. Tempo de parede de `A1`: 3 min 49 s (informativo; `user` do `time` do shell não é confiável nesta máquina, `%CPU` e razão CPU/parede **não medidos**, e o tempo não serve de base de custo).

- **Leitura do script legado** (`research/tarefas/T-144/outbox/codigo/25_densidade_nula_3d.py`, `sha256` `4a825308…fb81`; `grep -n alpha`): linha 59 `scales = [10, 20, ..., 120]`; linha 66 `alpha = - (np.log(densities[-1]) - np.log(densities[3])) / (np.log(scales[-1]) - np.log(scales[3]))`. `densities[3]` é N=40 e `densities[-1]` é N=120. É estimador de dois pontos. [leitura, não execução: o script Python não foi rodado, §3.3]
- **A1** reproduz o estimador e a densidade; comando de `outbox/tabelas/alfa-dois-pontos.saida.txt`: `node research/labs/crivagem-kummer-altas-dimensoes/experimentos/alfa-dois-pontos.js 1800`. A saída é **idêntica byte a byte** à guardada: `sha256` `5450c441162b337499eef9077681f94c0a8b6e7407326c2532a9169fc4971946`, igual ao `alvo_sha256` do sidecar congelado (`alfa-dois-pontos.saida.txt.meta.md`, que traz o mesmo valor, comparado com `grep alvo_sha256` e `diff` depois de normalizar CR).

| par (N, 3N) | alpha | fonte |
|---|---|---|
| (10, 30) | 1,0933 | A1 |
| (20, 60) | 1,4021 | A1 |
| **(40, 120), o do script** | **1,4359** | A1 |
| (60, 180) | 1,7839 | A1 |
| (80, 240) | 1,7007 | A1 |
| (100, 300) | 1,8017 | A1 |
| (120, 360) | 1,8299 | A1 |
| (150, 450) | 1,8006 | A1 |
| (200, 600) | 1,8151 | A1 |
| (300, 900) | 2,0391 | A1 |
| (400, 1200) | 2,0005 | A1 |
| (500, 1500) | 2,0782 | A1 |
| (600, 1800) | 2,0568 | A1 |

Densidade A(3,2,N)/C(N+3,3) em %: N=40 → 7,4305; N=120 → 1,5343 (A1, primeira linha). Isto coincide com os quatro valores legados que `RES-T-286` §4 conferiu (G1: 41,6084 / 7,4305 / 3,1007 / 1,5343): `A3` abaixo regenera os quatro com o código de `alfa-dois-pontos.js`, que não é o `contagem-k-free.js` de G1.

**Anomalias, antes de interpretar (papel §7).** (i) A série **não é monótona**: 1,7839 → 1,7007 em (60,180)→(80,240); 2,0391 → 2,0005; e 2,0782 passa de 2. Esperado, se fosse convergência limpa a 2: subida monótona. Observado: oscilação de ±0,04 a ±0,08 em torno de 2 para N ≥ 300. O que distingue erro de fenômeno: a contagem é exata (inteiros); só o alpha é ponto flutuante. A hipótese do lab (a contagem depende dos dígitos de N em base p) **não foi testada aqui**. (ii) O valor 1,4359 não é o 1,3591 de `RES-T-286` A3: os dois estimadores são diferentes (§3.1, `A3`), e o crítico já havia marcado isso (`RC-T-286`, achado 1).

- **A2**, decomposição do alpha (`node outbox/codigo/decomposicao-alfa.js <alfa-dois-pontos.js do bundle> 360` → `outbox/tabelas/decomposicao-alfa.saida.txt`). Ground truth impresso na saída: `C(43,3)=12341` (esperado 12341) e `A(120)=4643` (igual ao V3 de `RES-T-286`). A(N) é a contagem de trinomiais squarefree com x+y+z ≤ N; A(N)/N vale **22,925 em N=40** e **38,692 em N=120** (linha n=40 de A2), e a partir de N=1000 fica em 40,6 a 43,5 (`RES-T-286` §4, G1, relato da tabela, não regenerado aqui). Para o Teorema, A(N) = Θ(N). O alpha de dois pontos entre 40 e 120 vale 1,4359 porque, nessa janela, A(N)/N **ainda cresce** (expoente local de A: 1,4764, contra 1 no limite) e o `C(N+3,3)` contribui 2,9124 (limite 3): `alpha = 2,9124 − 1,4764`; a saída de A2 imprime 1,4359 para o par n=40, e a subtração dos dois valores já arredondados dá 1,4360.
- **A3**: `node outbox/codigo/ols-janela-legada.js <alfa-dois-pontos.js do bundle>` → `outbox/tabelas/ols-janela-legada.saida.txt`. Regenera a densidade em N = 10, 40, 80, 120 (41,6084 / 7,4305 / 3,1007 / 1,5343), o ajuste OLS em N = 10, 20, …, 120 (12 pontos) = **1,3591** (o A3 de `RES-T-286`) e os dois pontos (40,120) = 1,4359 e (10,120) = 1,3281.

### 3.2 C-094: o 0,415

O script legado de C-094 **foi achado**, mas só em git. Caminho: `legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/19_squarefree_binomial_density.py`, blob `50f813f2f69606029f83de17fbfb4adb4fdf2afe` (165 linhas, 6176 bytes), no pai de `329f324e` (`4dcad5c430476578a5aa6779f8776a7ff8592e62`, obtido por `git rev-parse 329f324e^`, sem passar por shell, §6.5 do papel). Cópia idêntica (mesmo blob) em `legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/`. O caminho do REGISTRY (`REGISTRY.md` linha 210) cita só o nome do arquivo. Como achei: `git ls-files` no HEAD não o lista; `git log --all -- '*19_squarefree_binomial_density*'` aponta `329f324e` (exclusão de `legacy/`) como último a tocá-lo; `git ls-tree -r 329f324e^` dá os caminhos.

O que **ele** faz (leitura; recuperado e conferido por blob em `C`, saída `outbox/tabelas/c094-conferencia.saida.txt`): para `m = 1..10`, com `rows = 2**m`, percorre `for n in range(rows): for k in range(n+1)`, conta `total_count` e os `squarefree` (todo primo `p ≤ rows` com `v_p ≤ 1`, por valorações de fatorial), calcula `bound = 3**m * (1 + (m-1)/9)` e imprime `SF Count`, `Bound`, `Ratio (SF/Bound)` e `Density = sf/total`. **Não calcula expoente, ajuste, erro nem inclinação**: `grep -c -E 'error|erro|0\.01|10\*\*7|1e7|1e\+7|polyfit|linregress|curve_fit|np\.log|math\.log'` → 0 em 1 arquivo (GNU grep 3.0), com controle positivo `grep -c -E 'total_count|density_sf|bound = '` → 17 linhas (`outbox/tabelas/script19-busca.saida.txt`). Denominador: um único arquivo; não varri os outros scripts do lab legado.

**Onde está o 0,415.** No texto `23_Rota_Teorema_Densidade_Nula_Squarefree_Kummer.md` (blob `314909bf50cf5b2ba3bb32d4342c8887d618fa01`, mesmo pai): "`D_sf(2^m) ≤ N_4(2^m)/[2^m(2^m+1)/2] = (3/4)^m (1+(m-1)/9) · 2/(1+2^-m)`", donde `O(m·(0,75)^m) = O(ln N · N^{log2(3/4)}) ≈ O(N^-0,415)` [leitura da prova legada, com a ressalva de que ela traz o fator `ln N`; a prova do Teorema do Carry Único que dá `N_4`, citada ali como Rota 16, **não foi lida**]. Isto é a cota superior da densidade pelo conjunto dos binomiais não divisíveis por 4. `log2(4/3)` impresso por `C`: 0,415037 (`2 − log2 3` dá o mesmo).

**C**, `node research/tarefas/T-287/outbox/codigo/c094-conferencia.js` (`outbox/tabelas/c094-conferencia.saida.txt`; 0,36 s). Ground truth na saída: `#primos ≤ 1024 = 172`, `v_3(C(10,5)) = 2`, `v_2(C(7,3)) = 0`. Para `m = 1..10`, contagem exata **sem importar nada do legado** (v_p por Legendre; v_2 por carries `s2(k)+s2(n−k)−s2(n)`):

- `total`, `SF` e `bound` batem com o CSV que o script legado gravou (`kummer_squarefree_binomial_density.csv`, blob `a5e83c13…`): **10/10 linhas**. Ex.: m=10 → total 524800, SF 12108, bound 118098.
- `N_4` (conta direta de `v_2 ≤ 1`) **é igual** a `3^m(1+(m−1)/9)` para todo `m = 1..10`, e `SF ≤ N_4` em todos. Isto confere a fórmula da cota **até m = 10**; não a prova.
- Expoente local da densidade SF entre `m−1` e `m` (`α = −Δln dens/Δln N`, N = 2^m linhas): m=5 → 0,7605; m=6 → 0,5646; m=7 → 0,8505; m=8 → 0,7596; m=9 → 0,9564; **m=10 → 1,0436**. Ajustes OLS log–log da densidade SF: m=1..10 → 0,6264; m=3..10 → 0,7621; m=5..10 → 0,8381; m=7..10 → 0,9235. Os da densidade da cota: local em m=10 → 0,3312; OLS m=1..10 → 0,2533. **Nenhum destes é 0,415**, e nenhum valor da densidade SF se aproxima dele.
- `SF/linhas` em m = 7, 8, 9, 10: 10,08; 11,86; 12,20; 11,82 (`SF(m=10)/SF(m=9)` = 1,9385), compatível com contagem `~ τ·N` e com `τ₇ ≈ 10,66` do Corolário 1 (relação aproximada, com `n < 2^m`; **não** é teste da constante).

**Definição da densidade (comando `L`, mesma saída):** `total_count` conta um por par `(n,k)`; `density_sf = sf / total`; `rows = 2**m`. Densidade = contagem/(triângulo de N = 2^m linhas), N(N+1)/2 pares. É a razão que `RES-T-286` §6 propôs; agora vem do código, não de hipótese.

### 3.3 O que não foi feito

- **O script Python legado não foi executado.** O Python do ambiente (3.11.9, `C:\Users\guilh\AppData\Local\Programs\Python\Python311\python.exe`) não tem `numpy` nem `matplotlib` (`ModuleNotFoundError: No module named 'numpy'`), que o script importa e usa; instalar pacote é baixar arquivo sem autorização. A reprodução é por **contagem independente em JS (`C`) contra o CSV que o script gravou**, o que cobre `total`, `SF` e `bound`; não cobre a parte de gráfico. `python` e `python3` do PATH são o atalho da Microsoft Store, e `py` aponta para `C:Python313python.exe`, que não existe.
- **Rota `fontes-tNNN/`** (`FONTES-E-ESCRITA.md` §8, item 7) para congelar o script, a prova e o CSV vindos de git: era da etapa 0, não foi feita (o bundle ficou com os blobs em `Exclusões`). Proposta em `outbox/propostas.md`.
- **O PDF de Granville–Ramaré não foi aberto nesta tarefa** (fora do bundle). A profundidade vem de `RES-T-286` §2 e de `RC-T-286` (releitura independente das pp. 2–4).
- **Corolário 1: o fator `k < n` no enunciado** é o deslize de impressão já tratado em `RES-T-286` §2 e `RC-T-286` achado 3.

## 4. Onde aplicar

Norma: `research/governanca/FONTES-E-ESCRITA.md` §2 ("legado: sem reescrita; apenas overlay/relação") e `research/migracao/propriedade.md` (C-073 e C-094 em fase `preparada`, cópia em `research/evidencias/brain/`; origem autoritativa `fontes-legadas/brain/REGISTRY.md` linhas 205 e 210, **que não se edita**). Modelo: T-233 em `research/evidencias/brain/C-081/evidencia.md`, seção "Nota datada 2026-10-11", inserida entre o último parágrafo de `## Limitações` e `## Proveniência e reprodução`.

Em **cada** dossiê (mesma estrutura, medido com `grep -n '^## '`): a seção `## Limitações` está na linha 42; o parágrafo "Equivalente em fase `preparada`…" é a linha 44; a linha 45 é branca; `## Proveniência e reprodução` é a linha 46; o arquivo tem 48 linhas. Digest dos dossiês no estado em que foram lidos: C-073 `ce792e79373cee78613fafdaf25e4c1655652b4cc5e85bd2aad8d62fb07f3f46`; C-094 `66108f50d2b8abd9108bf24747f90acd6b9de532906faaa8d24c7f4b9cfa1cb5`.

| dossiê | inserir | `atualizado_em` | nada mais muda |
|---|---|---|---|
| `research/evidencias/brain/C-073/evidencia.md` | a nota N1, como seção de nível 2, **entre a linha 44 e a linha 46** (uma linha em branco de cada lado) | `2026-08-31` → `2026-11-22` | `estado_epistemico: confirmado_no_escopo`, `rigor: R3`, `tipo_enunciado`, o enunciado (`^A-BRAIN-C-073`), `legado_*` e `relacoes` ficam |
| `research/evidencias/brain/C-094/evidencia.md` | a nota N2, na mesma posição | `2026-09-06` → `2026-11-22` | `estado_epistemico: apoiado_parcialmente`, `rigor: R2`, `tipo_enunciado`, o enunciado (`^A-BRAIN-C-094`), `legado_*` e `relacoes` ficam |

Histórico (`AGENTS.md` §2.8): `evidencia.log.md` de cada dossiê recebe uma entrada, `npm run research:historico`, papel `revisor-integrador`, tipo `extensao`, origem `T-287`. Motivo sugerido para C-073: *"nota datada 2026-11-22 (T-287, OP-977): o 1,44 é a inclinação de dois pontos d(40), d(120) de 25_densidade_nula_3d.py, reproduzida em 1,4359 por alfa-dois-pontos.js; o mesmo estimador dá cerca de 2 em N maior; expoente-limite 2 condicional a Granville–Ramaré 1996; enunciado, estado_epistemico, rigor e legado_* intocados"*. Para C-094: *"nota datada 2026-11-22 (T-287, OP-977): o 0,415 é log2(4/3), expoente da cota analítica da Rota 23 do legado, não ajuste; densidade do script 19 = squarefree/(N(N+1)/2); expoente-limite 1 pelo Corolário 1 de Granville–Ramaré 1996; enunciado, estado_epistemico, rigor e legado_* intocados"*.

As duas notas ficam dentro de cercas por serem texto pronto; a cerca não faz parte da nota. Os wikilinks apontam só para arquivos que existem hoje.

### 4.1 N1: C-073

```markdown
## Nota datada 2026-11-22 — de onde vem o 1,44 e qual é o expoente-limite (T-287)

`T-287`, origem `OP-977`, base `RES-T-286` e `RC-T-286`. Não toca o enunciado de C-073, nem
`estado_epistemico`, `rigor` ou `legado_*`: só registra o que o 1,44 é, o que o mesmo estimador
dá em N maior e o que se pode dizer do expoente-limite.

- **O que o 1,44 é.** É a inclinação log–log de **dois** pontos, d(40) e d(120), de
  `25_densidade_nula_3d.py` (`research/tarefas/T-144/outbox/codigo/`, linhas 59 e 66), com
  d(N) = fração dos trinomiais x+y+z ≤ N cujo multinomial é squarefree. Não é ajuste sobre as 12
  escalas. `node research/labs/crivagem-kummer-altas-dimensoes/experimentos/alfa-dois-pontos.js 1800`
  reproduz o valor (1,4359) e as densidades 7,4305 % (N=40) e 1,5343 % (N=120), com saída idêntica
  byte a byte à guardada. O script Python em si não foi executado (o ambiente não tem `numpy`); o
  que reproduz é o estimador reimplementado no lab, que usa o mesmo objeto e o mesmo teste de
  Legendre. [RES-T-287 §3.1, A1]
- **Não é o ajuste de `RES-T-286`.** O ajuste OLS em N = 10, 20, …, 120 (12 pontos) dá 1,3591, e
  esse número **não** reproduz o 1,44: é outro estimador. [RES-T-287 §3.1, A3]
- **O mesmo estimador, em N maior, sobe até cerca de 2.** alpha(N, 3N): 1,0933 (N=10); 1,4021
  (20); **1,4359 (40)**; 1,7839 (60); 1,8017 (100); 1,8151 (200); 2,0391 (300); 2,0005 (400);
  2,0782 (500); 2,0568 (600, o último com N ≤ 1800). A subida **não é monótona** (1,7839 → 1,7007 de
  N=60 a N=80; 2,0391 → 2,0005), e passa de 2 em N=500: para N ≥ 300 oscila entre 2,00 e 2,08. A
  hipótese do lab para as oscilações (a contagem depende dos dígitos de N em base p) não foi
  testada. [RES-T-287 §3.1, A1]
- **Por que o 1,44 fica abaixo (medido).** A contagem A(N) de trinomiais squarefree dividida por N
  vale 22,9 em N=40 e 38,7 em N=120: nessa janela ela ainda cresce, e o alpha de dois pontos lê
  esse crescimento como decaimento mais lento da densidade. O 1,44 é, portanto, o valor que o
  estimador de dois pontos tem em N = 40..120; não é o expoente da densidade. [RES-T-287 §3.1, A2]
- **O expoente-limite é 2, condicional.** A Proposição de `RES-T-286` (Teoremas 2, 6 e 7 de
  Granville–Ramaré 1996 [LIDO — enunciados, pp. 2–4; provas não lidas]) dá A(3,2,N) = Θ(N) e, com
  C(N+3,3) ≈ N³/6, a densidade Θ(N⁻²). A prova de `RES-T-286` depende dos três teoremas e não
  tem N₀ efetivo; é R2 condicional. As medições acima são coerentes com o limite 2 e **não o
  provam**.
- **O que fica de pé.** O enunciado `O(N^-1.44)` segue verdadeiro **como cota**, sob a mesma
  condição (N⁻² ≤ N⁻¹·⁴⁴ para N ≥ 1, a menos de constante); é cota frouxa. Os quatro valores
  legados (41,6084 / 7,4305 / 3,1007 / 1,5343 em N = 10, 40, 80, 120) foram regenerados; os
  outros oito dos 12 pontos não foram impressos aqui, e a monotonia entre eles não foi conferida.
- **O que cai.** A leitura de `P-008`, citada pela nota do lab, de que o expoente "converge a
  1,44" (`P-008` não foi lida nesta tarefa; a frase é a que a nota do lab lhe atribui): o
  estimador que gerou o 1,44 passa de 1,7 já no par (60, 180) e fica perto de 2 a partir de N ≈ 300.
- **O que a nota NÃO faz.** Não prova Θ(N⁻²) (condicional a três teoremas cujas provas nenhum papel do
  fluxo conferiu; um revisor exploratório relata ter lido partes, sem verificação); não estende o resultado a K ≥ 3 (`OP-978`); não declara originalidade (os
  teoremas são de Granville e Ramaré, e a precedência do caso multinomial não foi buscada a fundo).
  A cópia de Granville–Ramaré não foi aberta por `T-287`: a profundidade acima vem de `RES-T-286`
  §2 e `RC-T-286`.
- **Se a Proposição de `RES-T-286` cair** (um dos Teoremas 2, 6, 7 não valer com a uniformidade
  usada, ou erro no Passo 3), esta nota cai no que diz do expoente-limite; o que ela diz do 1,44
  como estimador de dois pontos, e das medições, fica.

Fontes: [[research/tarefas/T-286/outbox/resultado.md]] (`RES-T-286`, `sha256`
`42927be2fee63d33403f89cc52309cf14920742f8b11b03cf622d524ce2cbf66`);
[[research/revisoes/RC-T-286-t-286-a-prova-sobrevive-nota-de-escopo-de-c-073-e-c-094-afir.md]]
(`RC-T-286`, achados maiores 1 e 2); [[research/labs/crivagem-kummer-altas-dimensoes/experimentos/alfa-dois-pontos.js]]
e sua saída `alfa-dois-pontos.saida.txt` (`sha256` `5450c441…1946`);
`research/tarefas/T-144/outbox/codigo/25_densidade_nula_3d.py`; [[research/tarefas/T-287/outbox/resultado.md]].
```

### 4.2 N2: C-094

```markdown
## Nota datada 2026-11-22 — o que o 0,415 é e qual é o expoente-limite para D=2 (T-287)

`T-287`, origem `OP-977`, base `RES-T-286` e `RC-T-286`. Não toca o enunciado de C-094, nem
`estado_epistemico`, `rigor` ou `legado_*`, nem a linha do REGISTRY: só registra o que o 0,415
é e o que o Corolário 1 de Granville–Ramaré diz do expoente da densidade.

- **O que o 0,415 é.** É `log2(4/3)` = `2 − log2 3` = 0,415037: o expoente da base da cota
  superior analítica `N_4(2^m)/[2^m(2^m+1)/2]` = `(3/4)^m (1+(m−1)/9) · 2/(1+2^−m)`, onde
  `N_4(2^m) = 3^m (1+(m−1)/9)` conta os `C(n,k)`, `0 ≤ k ≤ n < 2^m`, não divisíveis por 4. A
  conta está em `23_Rota_Teorema_Densidade_Nula_Squarefree_Kummer.md` do legado (recuperada de git; a
  Rota 16, que prova o `N_4`, não foi lida), e traz o fator `ln N`: `O(ln N · N^−0,415)`. **Não é
  ajuste, nem estimador sobre dados, nem valor pré-assintótico**, e nenhum dado do script legado dá
  0,415. [RES-T-287 §3.2, `C`]
- **O script não mede expoente.** `19_squarefree_binomial_density.py` (git, blob `50f813f2…`) imprime,
  para `m = 1..10` (N = 2^m linhas, até 1024), a contagem squarefree, a cota, a razão e a
  densidade; não calcula inclinação, ajuste nem erro (zero ocorrências em 1 arquivo, com controle
  positivo). A contagem exata independente reproduz as colunas `total`, `SF` e `bound` do CSV que
  ele gravou, 10 de 10 linhas, e confere `N_4 = 3^m(1+(m−1)/9)` e `SF ≤ N_4` para m = 1..10. O
  script Python não foi executado (o ambiente não tem `numpy`). [RES-T-287 §3.2, `C` e `L`]
- **A definição de densidade, dentro da nota (achado maior 2 de `RC-T-286`).** No script, a
  densidade é `squarefree / total`, com `total = N(N+1)/2` e N = 2^m: contagem de binomiais
  squarefree no triângulo de N linhas, dividida pelos N(N+1)/2 pares `(n,k)`. É a quantidade que o
  Corolário 1 controla (número de binomiais squarefree com n ≤ N, dividido pela área do triângulo);
  a diferença `n < N` contra `n ≤ N` não muda o expoente. Isto vem do código, não de hipótese.
  [RES-T-287 §3.2, comando `L`]
- **O expoente medido da densidade squarefree sobe para 1.** Expoente local entre `m−1` e `m`:
  0,7605 (m=5); 0,5646 (6); 0,8505 (7); 0,7596 (8); 0,9564 (9); 1,0436 (10). OLS em m = 7..10:
  0,9235. A contagem squarefree por linha fica em 10 a 12 (m = 7..10: 10,08; 11,86; 12,20; 11,82).
  Esses valores são pré-assintóticos (N ≤ 1024) e **não** provam nada sobre o limite. [RES-T-287
  §3.2, `C`]
- **O expoente-limite para D=2 é 1, pelo Corolário 1.** Granville–Ramaré 1996, Corolário 1: há
  `~ τ₇ N` binomiais squarefree até N, `τ₇ ≈ 10,66` [LIDO — enunciado, p. 4; prova não lida]. Com
  ~N²/2 binomiais no triângulo, a densidade é `~ 2τ₇/N`: ordem exata N⁻¹. **Isto vem do Corolário
  1 publicado em 1996, não da Proposição de `T-286`**: D=2 não é novo, e a condição "se a Proposição
  passar a barra" não se aplica a C-094. A transcrição do enunciado traz `k < n` e `τ₇ = 2Σc_k`,
  que só casa com `0 ≤ k ≤ n`; `RC-T-286` (achado 3) trata o `k < n` como deslize de impressão e
  esta nota não depende do valor de `τ₇`.
- **O que fica de pé.** `O(N^−0,415)` segue verdadeiro **como cota superior**: a Rota 23 do legado
  o dá com o fator `ln N` extra, e o Corolário 1 o dá sem ele, porque N⁻¹ ≤ N⁻⁰·⁴¹⁵. É cota
  frouxa: o expoente da densidade é 1, não 0,415.
- **O que esta nota diz da etiqueta do REGISTRY.** O REGISTRY e a proposta `P-012` chamam o 0,415
  de "fit empírico sem forma fechada". Com o texto da Rota 23 e o script 19 à frente, o 0,415 **tem**
  forma fechada (`log2(4/3)`) e não é ajuste: é o expoente de uma cota. Não é uma correção do
  REGISTRY (que não se edita) nem uma retratação; é a descrição do que os artefatos lidos mostram.
  A frase da proposta `P-012` sobre "erro < 0,01" e "N ≤ 10⁷" não corresponde ao que o script 19
  recuperado calcula (registrada à parte, `RES-T-287` §5).
- **O que a nota NÃO faz.** Não muda o `apoiado_parcialmente` nem o `R2`; não afirma que a
  prova de `N_4` da Rota 16 vale (conferida só para m ≤ 10); não afirma o limite 1 sem a
  condição de que o Corolário 1 valha como transcrito (a prova dele não foi conferida por papel algum do
  fluxo); não declara originalidade.

Fontes: Granville–Ramaré, Mathematika 43 (1996) 73–107, Corolário 1 [LIDO — enunciado, p. 4; provas
não lidas; profundidade herdada de `RES-T-286` §2 e `RC-T-286`; o PDF, `sha256` `2fc57e71…ad63`, não
foi aberto por `T-287`];
[[research/tarefas/T-286/outbox/resultado.md]] (`RES-T-286` §2 e §6);
[[research/revisoes/RC-T-286-t-286-a-prova-sobrevive-nota-de-escopo-de-c-073-e-c-094-afir.md]]
(`RC-T-286`, achados 2 e 3); script legado `19_squarefree_binomial_density.py` e texto
`23_Rota_Teorema_Densidade_Nula_Squarefree_Kummer.md` (git, pai de `329f324e`, blobs `50f813f2…` e
`314909bf…`); [[research/tarefas/T-287/outbox/resultado.md]].
```

## 5. Anomalias e oportunidades

- **A proposta `P-012` descreve evidência que o script 19 não produz.** `PROPOSTA.md` (C-094, §5): "convergência estável para a lei de potência … com erro < 0.01" e, no Red Team, "N ≤ 10⁷". O script recuperado vai até 1024 linhas e não calcula expoente nem erro (`script19-busca.saida.txt`). Pode vir de outro script não localizado: só um arquivo foi varrido. Registrado em `outbox/propostas.md`.
- **O REGISTRY chama de ajuste empírico o que é expoente de cota analítica** (§3.2). Não é defeito do script: é rótulo.
- **Estimador não monótono** (§3.1, anomalia i).
- **Falta de numpy** impediu rodar o script legado (§3.3).

## 6. Números e comandos

| valor | quantidade exata | comando |
|---|---|---|
| 1,4359 e a série alpha(N,3N) | inclinação log–log de dois pontos, `−(ln d(3N) − ln d(N))/ln 3` | `A1` |
| 7,4305 % / 1,5343 % | `A(3,2,N)/C(N+3,3)` em N=40 / N=120 (razão, em %) | `A1` |
| 41,6084 / 7,4305 / 3,1007 / 1,5343 | idem, N = 10, 40, 80, 120 | `A3` |
| 1,3591; 1,4359; 1,3281 | OLS em N=10..120 (12 pontos); dois pontos (40,120); dois pontos (10,120) | `A3` |
| 22,925; 38,692; 1,4764; 2,9124 | `A(N)/N` (contagem sobre N) em N=40, 120; expoente local de A; expoente local de `C(N+3,3)` | `A2` |
| 0,415037 | `log2(4/3)` | `C` |
| 10/10; `N_4` = fórmula; `SF ≤ N_4` | linhas do CSV legado reproduzidas; igualdade e desigualdade em m=1..10 | `C` |
| 0,7605 … 1,0436; 0,6264; 0,9235; 0,3312; 0,2533 | expoente local e OLS log–log das densidades (SF e cota) | `C` |
| 10,08; 11,86; 12,20; 11,82 | `SF / 2^m` (contagem, não densidade) em m=7..10 | `C` |
| 0 / 17 | ocorrências de ajuste/erro / de linhas de controle no script 19 | `S` |

Comandos, da raiz do repositório (saídas em `research/tarefas/T-287/outbox/tabelas/`):

- `A1`: `node research/labs/crivagem-kummer-altas-dimensoes/experimentos/alfa-dois-pontos.js 1800 > research/tarefas/T-287/outbox/tabelas/alfa-dois-pontos.saida.txt`. `sha256` da saída `5450c441162b337499eef9077681f94c0a8b6e7407326c2532a9169fc4971946` (LF; sem CR, `tr -d '\r' | sha256sum` dá o mesmo).
- `A2`: `node research/tarefas/T-287/outbox/codigo/decomposicao-alfa.js research/tarefas/T-287/bundle/arquivos/research/labs/crivagem-kummer-altas-dimensoes/experimentos/alfa-dois-pontos.js 360`. `sha256` do script (LF) `6d6dfbfa8114ae260f82be2a6ac00aa67069f3da96b6c1573888066facc8b6fa`; da saída `5bfda8c7b448da536a8c59ccb4b291b1b95253013c801b68b9889b47465ce072`.
- `A3`: `node research/tarefas/T-287/outbox/codigo/ols-janela-legada.js <o mesmo arquivo do bundle>`. Script `29daa6f63db95fa992bac1d2035917f6258b48bf87efcca086d93beee59bd514`; saída `c2995dcf9ca07aeedd6cf059462432c357794ad63935c9e52a81b4cf79095569`.
- `C`: `node research/tarefas/T-287/outbox/codigo/c094-conferencia.js` (usa `git rev-parse 329f324e^` e `git show <pai>:<caminho>` por `execFileSync`, e confere os três blobs: `confere=true` em todos). Script `c9f2f8a1792b4e9025518954f9d6ba1295c3b7368a196ce6e3db826bcc31f79a`; saída `4e996ef25e51b9db32c51a620740cf6538d13dd61a76bc6cf2244f59eef0e646`.
- `L`: as linhas do script 19 que fixam a definição, impressas ao fim da saída de `C` (`total_count`, `range(rows)`, `density_sf = sf / total`, `rows = 2**m`, `bound = ...`).
- `S`: `grep -c -E` com os padrões da §3.2 sobre o blob recuperado do script 19 (GNU grep 3.0; **sem** `-i` e **sem** `-F`); `outbox/tabelas/script19-busca.saida.txt`, `sha256` `03e0d91427177f34477c1a7591ad37cc91a6a9962518407f63fade1f8073657f`.

A ausência (zero ocorrências em `S`) tem o motor (GNU grep 3.0), o denominador (1 arquivo, 165 linhas) e o controle positivo (17 linhas de `total_count|density_sf|bound = `) declarados; não vale para outros scripts do lab legado.

Valores citados de `RES-T-286` (não regenerados aqui, exceto o que `A3` e `C` reproduzem): `A(120)=4643` (V3; reproduzido em `A2`); contagem/N em N=1000..8000 (G1; `RES-T-286` §4).

## 7. Buracos abertos

- **B1.** Script 19 não executado (§3.3); reproduzido por contagem independente contra o CSV. A parte de gráfico não foi conferida.
- **B2.** A prova de `N_4 = 3^m(1+(m−1)/9)` (Rota 16 do legado) não foi lida; conferida por contagem exata só até m = 10.
- **B3.** Os Teoremas 2, 6, 7 e o Corolário 1 de Granville–Ramaré: enunciados lidos por `RES-T-286` e `RC-T-286`, provas só em parte por um revisor exploratório, relato não verificado (`RES-T-286` §2), e por nenhum papel do fluxo. O PDF não foi aberto aqui. Os expoentes-limite 2 (D=3) e 1 (D=2) dependem disso.
- **B4.** O estimador de dois pontos foi medido só até N = 1800; a oscilação é descrita, não explicada.
- **B5.** A Rota 23 do legado e o CSV vêm de git, sem `fontes-tNNN/` (proposta).
- **B6.** Precedência do caso multinomial: não buscada (herdado de `RES-T-286` B4). Nenhuma originalidade é afirmada.
- **B7.** Estado da máquina e razão CPU/parede de `A1` não medidos (papel §5); o tempo de 3 min 49 s não serve de base de custo.

## 8. Transferência

A estrutura abstrata (um expoente publicado no dossiê é, na verdade, a inclinação de dois pontos em pequena escala, ou o expoente de uma cota analítica, e o comando que o produziu mostra qual) **se aplica a outra frente?** `sim`: a qualquer claim do REGISTRY do tipo "decai como `O(N^-x)`" ou "converge a x" que tenha sido lido de um script; candidatos a verificar são os que citam expoente sem a janela de ajuste. Custo de testar: baixo (ler o script e rodar o mesmo estimador em N maior, como `A1`). Risco de falsa analogia: alto, porque cada script define estimador e densidade de modo próprio; aqui os dois casos deram respostas diferentes (dois pontos em C-073, expoente de cota em C-094).

## 9. Etapa 0 e limites do bundle

Bundle em `research/tarefas/T-287/bundle/` (`bundle:24933432-2950-4900-9138-c1e11e7f7e83`, `totalBytes` 654673, decomposição em `bundle/prova-contexto.md`). Entradas: `RES-T-286`, `RC-T-286`, a nota do lab, `alfa-dois-pontos.js` e sidecar, `25_densidade_nula_3d.py`, os dossiês de C-073 e C-094 (e logs), o dossiê de C-081 e `RES-T-233` (modelo), `FONTES-E-ESCRITA.md`, a proposta `P-012`, `OP-977`. **Exclusões com motivo**: `alfa-dois-pontos.saida.txt` (dado sem `id`; `sha256` do sidecar, e regenerado em `A1` com igualdade byte a byte); as saídas `.txt` de `T-286` (idem; valores transcritos em `RES-T-286`); os três artefatos de git do legado de C-094 (blobs em `Exclusões`). Referência não resolvida: o script 19, achado só em git. Julgamento sobre exclusões: não vejo exclusão que mude a conclusão; a única que entra na conclusão é o script 19, e é lida e conferida por blob em `C`.
