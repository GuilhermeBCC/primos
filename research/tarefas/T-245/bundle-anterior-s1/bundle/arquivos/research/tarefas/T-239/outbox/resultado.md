---
id: RES-T-239
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-12
atualizado_em: 2026-10-12
tarefa_id: T-239
gerado_por: agente-cientifico
---

# RES-T-239 — a guarda corrigida leva `a_p` de 1319 para 1605 acertos em 1609; a desambiguacao leva a 1607; dois primos (13 e 181) seguem sem resposta, e o criterio de morte pre-registrado dispara

## 0. Estado de execucao e rigor

- **Estado: `falhou`** quanto ao criterio de morte do sucessor (divergencia de `a_p` na celula final, depois da unica
  tentativa 2 permitida pelo pre-registro). **Isto nao e hipotese refutada em geral:** a hipotese da guarda
  (OP-899) foi apoiada (§3); o que falhou e a exigencia de zero divergencias na faixa. A auditoria (parte B) **nao**
  disparou o seu criterio de morte (§6). Conforme as Instrucoes §4, o executor entrega em `resultado_entregue`
  declarando que a medicao disparou; a transicao terminal e do `revisor-critico` (`--por-criterio-de-morte`).
- **Rigor alcancado: R2** (verificacao exaustiva contra um metodo independente, na faixa declarada; sem prova formal; nada vale fora de `13 <= p < 30000`; `p < 100000` e informativo).
- **Autoria:** a hipotese e do Guilherme (OP-899 nasce de RC-T-235); aqui estao o teste computacional e a classificacao do executor, nao uma descoberta.
- Pre-registro congelado ANTES da primeira contagem: `outbox/tabelas/preregistro.txt` (`sha256` bruto `c495e08d19cadf7c...`, arquivo sem CRLF; hash completo por `sha256sum outbox/tabelas/preregistro.txt`).

## 1. Hipotese, predicao, criterios (copiados do pre-registro, nao reescritos)

- **Hipotese:** trocar `if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;` por `if(i>0&&c[i]==c[0])continue;` em `compute_ap_fast` (`m2_ec_fast.cpp` l.122) faz a funcao devolver o `a_p` verdadeiro de `y^2=x^3+7` em todo `p = 1 mod 3`, `13 <= p < 30000`, porque `c[1] = -c[0]` sempre e a guarda original exclui `-c[0]`.
- **Predicao:** P1 ~1319/1609 (original); P2 ~1605/1609 (guarda corrigida, cornacchia original); P3 >= 1605 na celula final, e residuo com causa distinta da guarda; P4 a ordem de `(s,t)` nao altera a celula corrigida; P5 `a_p=0` em `p = 2 mod 3`, Hasse, `a_p` em `{c}`.
- **Sucesso:** 0 divergencias na celula final (guarda corrigida + cornacchia_v2). **Morte:** qualquer divergencia na celula final depois de ate uma tentativa 2 (desambiguacao com mais pontos).

## 2. Ground truth do instrumento (no output, antes de qualquer contagem)

Fonte: `outbox/tabelas/medicao-ap-30000.txt`, gerado por `outbox/codigo/gera-medicao-ap.js` + `main-medicao-ap.inc` (comandos em §9).

| controle | resultado medido |
|---|---|
| G1 `pi(10^6)` por crivo proprio | 78498 (esperado 78498) OK |
| G2 forca bruta por tabela de quadrados == por criterio de Euler, todo primo `11 <= p < 30000` | 3241 primos, 0 discordancias OK |
| G3 Hasse `|a_p| <= 2 sqrt(p)` | 0 violacoes OK |
| G3 `a_p = 0` em `p = 2 mod 3` | n = 1632, 0 violacoes OK |
| G3 `a_p` em `{2s+t, -(2s+t), s+2t, -(s+2t), t-s, -(t-s)}` de `cornacchia_v2` em `p = 1 mod 3` | n = 1609, 0 violacoes OK |
| G4 primos `p = 1 mod 3`, `13 <= p < 30000` | 1609 (OP-899 afirmava 1609: reproduz) |

**O que o ancoramento exercita (OP-447):** G1 valida o crivo, G2 a contagem de pontos (dois simbolos de Legendre independentes). Nenhum dos dois toca em `compute_ap_fast`; a validade do **oraculo** (forca bruta) e o que esses controles sustentam, e a de `compute_ap_fast` e o que a matriz mede.

## 3. Matriz antes/depois (parte A, tentativa 1: so a guarda)

Fonte: `medicao-ap-30000.txt`, secao MATRIZ; `N = 1609`. Cada celula usa a mesma funcao textualmente derivada da original (sem edicao da original); `c0/c1` = ordem de `(s,t)` como devolvida / trocada antes de montar `c`.

| guarda | cornacchia | ordem `(s,t)` | celula | acertos | erros | dos quais devolve 0 |
|---|---|---|---|---:|---:|---:|
| original | original | c0 | OO0 (= `compute_ap_fast` verbatim) | 1319 | 290 | 287 |
| original | original | c1 | OO1 | 1349 | 260 | 257 |
| original | v2 | c0 | OV0 | 1330 | 279 | 276 |
| original | v2 | c1 | OV1 | 1338 | 271 | 268 |
| corrigida | original | c0 | FO0 | 1605 | 4 | 0 |
| corrigida | original | c1 | FO1 | 1606 | 3 | 0 |
| corrigida | v2 | c0 | **FV0 (celula final, tentativa 1)** | **1605** | **4** | 0 |
| corrigida | v2 | c1 | FV1 | 1606 | 3 | 0 |

- **P1 e P2 confirmadas:** 1319 e 1605 sao exatamente os numeros de OP-899. O criterio de OP-899 (sair de 1319 e chegar ao limiar 1600, de 1609) foi atendido: 1605 >= 1600.
- **A guarda e o efeito dominante:** trocar so `cornacchia` por `cornacchia_v2` com a guarda original ganha 11 acertos (1319 -> 1330); trocar so a guarda ganha 286 (1319 -> 1605).
- **Os 4 erros de FV0 e FO0** (`p, verdade, obtido`): `(181, -26, 26)`, `(11833, -122, 122)`, `(12721, 209, -178)`, `(28807, -260, 260)`. Nenhum devolve 0.
- **Anomalia declarada (papel §7), P4 refutada em parte:** com a guarda corrigida a ordem de `(s,t)` ainda muda **1** primo (FO0 vs FO1 e FV0 vs FV1: 4 -> 3 erros), nao zero como predito. Hipotese de trabalho (nao medida qual primo): e o primo cujos dois candidatos aceitos nao sao `+-` um do outro (`p = 12721`, candidatos `-178` e `209`), onde vence o primeiro da lista, e a lista muda com a ordem. Com a guarda original a ordem muda 544 primos (OO0 vs OO1 e OV0 vs OV1).
- **Diagnostico dos 4 erros** (`DIAGNOSTICO celula final FV0`, mesma saida): em cada um **dois** candidatos passam em `[N]P = O` para o ponto unico `P` da funcao (`Px` = 2, 1, 1, 1): `p=181`: `26` e `-26`; `p=11833`: `122` e `-122`; `p=12721`: `-178` e `209`; `p=28807`: `260` e `-260`. Causa: o teste usa **um** ponto `P`; a ordem de `P` divide as duas ordens candidatas. Distinta da guarda, como P3 predizia.

## 4. Tentativa 2 (desambiguacao), pre-registrada como unica permitida

`compute_ap_fast_v2` (`outbox/codigo/compute-ap-sucessor.cpp`): guarda corrigida (so duplicata e pulada) + `cornacchia_v2` + testa **todos** os candidatos distintos contra pontos sucessivos da curva (ate 24) e so devolve quando sobra exatamente um; senao devolve 0.

| funcao | acertos | erros | devolve 0 | maximo de pontos usados |
|---|---:|---:|---:|---:|
| `compute_ap_fast_v2` | 1607 | 2 | 2 | 24 |

Erros: `p = 13` (verdade `7`, obtido 0) e `p = 181` (verdade `-26`, obtido 0).

**Diagnostico (mesma saida, linhas `diagnostico p=`):** `p=13`: sobrevivem `a=7 (N=7)` e `a=-7 (N=21)`, `mdc = 7`, `N` verdadeiro 7 (o grupo e cíclico de ordem prima 7, e todo ponto mata `N = 7` e `N = 21`); `p=181`: sobrevivem `a=26 (N=156)` e `a=-26 (N=208)`, `mdc = 52`, usou os 24 pontos. Em ambos, nenhum teste do tipo `[N]P = O` separa os candidatos se o expoente do grupo divide o `mdc` das ordens candidatas; mais pontos nao ajudam nesse caso (para `p = 181` isso e **hipotese**: nao medi o expoente de `E(F_181)`).

**Nenhuma resposta errada nao-nula:** `compute_ap_fast_v2` nunca devolve um `a_p` incorreto na faixa; devolve 0 ("ambiguo") em 2 de 1609. Isto nao altera o criterio, que conta divergencia de `a_p` (0 e divergencia).

## 5. Veredito de parte A contra o criterio de morte

Celula final: tentativa 1 (FV0) 4 divergencias; tentativa 2 (`compute_ap_fast_v2`) 2 divergencias, ambas "devolve 0". **O criterio dispara** (mais de 0 divergencias depois da tentativa 2). Pela regra pre-registrada nao itero. Proposta de tentativa 3 em `outbox/propostas.md`. O criterio de OP-899 (limiar 1600) passa em FV0 e em FV1.

**Extensao informativa** (nao e criterio; `EXTENSAO` na saida): forca bruta em `13 <= p < 100000`, N = 4783: FV0 4 erros (os mesmos 4 de acima: nenhum erro novo entre 30000 e 100000); `compute_ap_fast_v2` 2 erros.

**Tamanho do efeito** (informativo; `EFEITO` na saida): ate `10^6`, `pi = 78498`, `p = 1 mod 3` = 39231; `a_p` da funcao original difere da `compute_ap_fast_v2` em 6593 primos; `S2_orig = 10089.4039`, `S2_suc = 189.4375`; `mu_orig = 0.12853071`, `mu_suc = 0.00241328`, razao `53.2598`. (Ate `10^6` sem forca bruta: a verdade de `S2_suc` na escala vale o que vale a extrapolacao de "0 respostas erradas nao-nulas" ate `10^5`.) Denominador: a razao e de `mu` sobre TODOS os primos `p <= 10^6`, nao so os 1 mod 3.

## 6. Parte B — auditoria dos consumidores de `a_p` de `compute_ap_fast`

Instrumento e regra: `outbox/tabelas/varredura-consumidores.txt` (tokens `m2_ec_fast`, `m2fast`, `compute_ap_fast`, `m2_ec_logdetrend`, `6433402.87`, `resultados_m2_ec`; motor `git grep -n -F` sem `-i`, `git version 2.47.1.windows.2`; denominador 21860 arquivos rastreados; controle positivo `m2_ec_fast.cpp` reencontrado por `compute_ap_fast`: true; 1024 arquivos com hit, 778 excluidos por classe de caminho, 246 candidatos, dos quais 63 de classe OP/RC fora da lista) e `outbox/codigo/classifica-consumidores.js` (classificacao por regra de caminho + evidencia escrita; caminho sem regra aborta). Resultado em `outbox/tabelas/classificacao-consumidores.csv` (183 linhas):

| classe | n | quem |
|---|---:|---|
| afetado | 74 | ver abaixo |
| nao-afetado | 103 | leitura estatica, cornacchia, varreduras, indices, normas, `verify_r09_wall` |
| indeterminado | 6 | ver abaixo |

**Programa:** `m2_ec_logdetrend.cpp` (copia recuperada por T-211, no bundle) contem a **mesma** guarda (`T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp` l.116). Logo o universo de consumidores nao e so `m2_ec_fast.cpp`.

**Afetados, por grupo (cada um com o trecho que o sustenta no CSV):**
- documentos: `resultados_m2_ec_2026-05-14.md` e `resultados_m2_ec_2026-05-16.md` (theta 1.10 e 0.894 de 50.8M primos, atribuidos a `m2_ec_fast.cpp`), `resultados_m2_ec_logdetrend_2026-05-17.md` (`S2_final = 6433402.87`, `mu_linear = 0.12652340`; `S2` e `mu` identicos aos de `T-087/outbox/tabelas/saida_m2_ec_fast.txt`) e os tres espelhos `research/linhagens/psq/PSQ-resultados-m2-ec-*` correspondentes; a linha `C-013` de `REGISTRY.md` (l.101, `0.894`, ja retratada/incoerente por outro motivo, l.22; fora da contagem de 183, que lista arquivos);
- execucao de theta/S2/mu: T-087, T-089, T-090, T-093, T-094, T-096, T-097, T-104 (56 arquivos): scripts que compilam e rodam copias com a guarda;
- que medem o defeito, sem ser invalidados por ele: T-091 e T-092 (10 arquivos), que portam `compute_ap_fast` verbatim para medir divergencia e `mu`. O numero deles descreve o defeito;
- os dois programas (`m2_ec_fast.cpp`, `m2_ec_logdetrend.cpp` recuperado).

**Indeterminados (6):** `m2_ec_psiE.cpp` (tem `compute_ap_fast` propria, OP-152; fonte nao esta no bundle); `resultados_m2_ec_logdetrend_v2_2026-05-17.md` e seu espelho PSQ (programa `m2_ec_logdetrend_v2.cpp` ausente do bundle); `P-009 PROPOSTA.md` e seu espelho PRP (variante `scale10` ausente; cita theta 0.41/0.44); `T-058/tarefa.md` (resultado nao esta no bundle). A linha `C-012` de `REGISTRY.md` nao entrou como linha propria: o documento-base (`resultados_m2_ec_2026-05-16.md`) mistura as linhas afetadas (0.894/1.10) com as linhas S1/psi_E/S3 de 5.76M primos (10^8), cujo produtor nao e nomeado ali; as RETRACTIONS atribuem R-09 a `m2_generic_run.cpp` (fora do bundle). Estado de `C-012`/`C-013` no registro: retratados (`REGISTRY.md` l.22); nenhum e alterado aqui.

**Tentativa de refutar os `nao-afetado` (instrucao 7):** procurei, nos trechos de varredura e nos textos integrais do bundle (T-235, T-211, `verify_r09`), prosa que atribua numero a execucao do programa. Achados: T-045 L250 diz que rodar `m2_ec_fast.cpp` e o que **faltaria** medir; `verify_r09` L21 obtem `a_p` por contagem de pontos, e cita theta 0.41/0.44 como relato de P-009; T-235 L111-114 declara a troca de Cornacchia nao-drop-in. **Limite da refutacao:** para T-045, T-049, T-056, T-061, T-066, T-084, T-085, T-088 e T-033 so vi 1 a 4 linhas de hit por arquivo e os titulos (o resultado integral dessas tarefas nao esta no bundle por teto de bytes, ver Exclusoes do manifesto); a classificacao `nao-afetado` desses vale o que um trecho vale, e uma prosa de execucao fora dos trechos nao e excluida.

**Criterio de morte da auditoria:** disparava se TODOS os candidatos ficassem indeterminados: 74 afetados e 103 nao-afetados determinados. Nao disparou.

## 7. Onde o integrador coloca o sucessor

Nada foi escrito fora da `outbox/`. Sugestao de destino: `research/evidencias/compute-ap-fast-v2.cpp` = `outbox/codigo/compute-ap-sucessor.cpp` (bytes identicos; `sha256` bruto, arquivo sem CRLF, `5642275fe52d5c55...`), com `research-meta` ja no cabecalho e o comentario "Sucessor de `compute_ap_fast`..."; depende de `cornacchia_v2` (`research/evidencias/cornacchia-v2.cpp`) e dos simbolos de `m2_ec_fast.cpp`. **Aviso:** como a tentativa 2 deixa `p = 13` e `p = 181` em "devolve 0", o integrador deve ler o sucessor como "guarda corrigida + desambiguacao", **nao** como correcao completa; a decisao de integrar um sucessor com o criterio disparado e do revisor.

## 8. Limitacoes e fora do escopo

- Forca bruta ate `p < 30000` (criterio) e `p < 100000` (informativo); fora disso o sucessor nao esta provado. O tamanho do efeito ate `10^6` e `S2`/`mu` sem oraculo proprio na escala.
- Nao rodei `m2_ec_fast.cpp`/`m2_ec_logdetrend.cpp` a `10^9` com o sucessor; a leitura de que o "drift" publicado e artefato da guarda e **hipotese** (proposta registrada).
- Nao medi `m2_ec_psiE.cpp` nem `m2_ec_logdetrend_v2.cpp` (fontes fora do bundle).
- Tempo: informativo. Maquina com 79 % de carga no momento (`Get-CimInstance Win32_Processor`), 9401 MB livres de 24280 MB; execucao final: parede 32.882 s, cpu 32.882 s, `cpu/parede = 1.000` (monothread). Nao usar como base de custo (`OP-440`).
- A classificacao e do executor (por regra de caminho + evidencia); nao ha segundo ator nesta etapa.

## 9. Como regenerar

```
S=$(node -e "console.log(require('os').tmpdir())")/t239; mkdir -p $S
B=research/tarefas/T-239/bundle/arquivos
node research/tarefas/T-239/outbox/codigo/gera-medicao-ap.js \
  $B/fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp \
  $B/research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp \
  research/tarefas/T-239/outbox/codigo/main-medicao-ap.inc $S/medicao-ap.cpp \
  research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp > research/tarefas/T-239/outbox/tabelas/gera-medicao-ap-saida.txt
g++ -O2 -std=c++17 -o $S/medicao-ap.exe $S/medicao-ap.cpp
$S/medicao-ap.exe 100000 > research/tarefas/T-239/outbox/tabelas/medicao-ap-30000.txt
node research/tarefas/T-239/outbox/codigo/classifica-consumidores.js > research/tarefas/T-239/outbox/tabelas/classificacao-consumidores.csv
```
`g++ (MinGW-W64 x86_64-ucrt-posix-seh, built by Brecht Sanders, r7) 15.2.0`. O `medicao-ap-30000.txt` foi gerado duas vezes com programa identico nas celulas da matriz (a rodada 1, so a guarda, esta em `tabelas/medicao-ap-rodada1-so-guarda.txt`; ela precede o `compute_ap_fast_v2`). Fonte do gerador: bytes brutos de `m2_ec_fast.cpp` `sha256 = 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e`; trecho verbatim (LF) `sha256 = 51bcb184b1bf301965eff75c6d514a7c740d7fbb98f30487bf2fa8af6c1b1559` (`tabelas/gera-medicao-ap-saida.txt`).

**Errata (2026-10-13):** `varredura-consumidores.js` e `classifica-consumidores.js` foram embrulhados em `main()` com `module.exports`/`require.main` para passar o portao CODIGO_SEM_INTERFACE; a logica e identica. A copia congelada no bundle e a versao anterior (sha256 `a6e07e066b384944...`); a saida `varredura-consumidores.txt` e o registro congelado de HEAD=50618b6c e nao foi regerada (reexecutar hoje difere ao menos na linha de HEAD). `classifica-consumidores.js` reexecutado reproduz o CSV byte a byte (`cmp`).

Pins (sha256 bruto, arquivos sem CRLF; `classifica-consumidores.js` agora `56cd24d882bd14fa...`, `varredura-consumidores.js` `85578c3b4fb31724...`): `gera-medicao-ap.js` `1a51803dd7ef4d2b...`, `main-medicao-ap.inc` `827afb0dfc0cac99...`, `compute-ap-sucessor.cpp` `5642275fe52d5c55...`, `classifica-consumidores.js` `a604fe8e386343b4...`, `medicao-ap-30000.txt` `702412f76552b6a5...`, `classificacao-consumidores.csv` `704d50b311a53c3e...`.

## 10. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: um teste de candidatos "multiplica o ponto pela ordem candidata" decide entre classes de ordem que compartilham divisor com a ordem verdadeira (ambiguidade de um unico elemento de teste), e uma guarda que remove um candidato por simetria sem checar se a simetria vale para o valor verdadeiro. Frentes candidatas: qualquer calculo de `a_p` por candidatos CM (outras curvas `y^2=x^3+D` em `m2_ec_*`), `compute_ap` de `m2_ec_detrended.cpp` (comparado em T-091), e o fallback que devolve 0 como "falha" (OP-152 trata 0 como sentinela). Custo de testar: baixo (o oraculo por forca bruta e o programa desta tarefa, trocando `D` e o conjunto de candidatos). Risco de falsa analogia: a ambiguidade depende de `D=7` e do grupo pequeno; em `p` grande o desvio e raro (nenhum erro novo de 30000 a 100000), logo nao inferir taxa de erro assintotica.
