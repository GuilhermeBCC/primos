---
id: bundle:ababe445-c9e5-4748-839d-d85fc36db733:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:ababe445-c9e5-4748-839d-d85fc36db733
---

# Instrucoes

Ordem direta do agente que despachou o cientifico (tarefa T-247, criada por proposta de T-239/RC-T-239 A2). Origem: OP-915 (no bundle) e RC-T-239 A2. fontes-legadas nao se edita: copias de trabalho so na pasta temporaria do sistema (os.tmpdir()/t247), nunca no repositorio. g++ existe; python nao. Edicao autorizada: somente research/tarefas/T-247/outbox/. Obrigatoria: resultado.md. Opcionais: codigo/*.cpp|js|sh, tabelas/*.txt|csv|json, propostas.md. NAO retratar claim, NAO promover, NAO escrever em fontes-legadas/.

### 1. NATUREZA E ESCOPO (montagem por `cientifico-T247-s1`, 2026-10-13, etapa 0)

Medicao de corretude de a_p de duas funcoes, mais classificacao de dois documentos. Nao afirma novidade matematica (portao de precedencia nao se aplica: contagem de pontos por forca bruta e tecnica publicada). O mesmo ator monta e executa; nao julga a entrega.

### 2. OBJETO (fatos do repositorio na montagem; cada um com o comando)

- `m2_ec_psiE.cpp` esta em `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/` (sha256 56570a3d12a9...; `sha256sum`), 313 linhas (`wc -l`); sua `compute_ap_fast` (grep -n: l.109-140) tem a guarda `if (i > 0 && (c[i] == c[0] || c[i] == -c[0])) continue;` na l.133 (leitura do montador; OP-915 diz o mesmo por grep). Procura o ponto P para x<200 e testa `[p+1-c]P=O` com UM ponto; `cornacchia` original. E a versao com o contador `g_ap_fail_count` de OP-152 (2026-08-31): `diff` contra o blob pre-exclusao de `legacy/` (commit 4dcad5c4 = git rev-parse 329f324e^) mostra so contador e printf; o fluxo de decisao de a_p e identico (leitura do diff). A copia pre-OP-152 (sha256 b8b6ea9a7fea...) esta em `outbox/codigo-recuperado/m2_ec_psiE.pre-OP-152.cpp` (blob git 44da368c...).
- `m2_ec_logdetrend_v2.cpp` NAO esta em `fontes-legadas/` (`find fontes-legadas -name 'm2_ec*'` lista so fast, psiE e detrended). Esta em git: `git log --all --name-only` lista `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend_v2.cpp`, `legacy/labs/curvas_elipticas_schoof/codigo/...` e as grafias `obsidian/...`; `git show 329f324e^:<caminho legacy/brain>` devolve 260 linhas, sha256 3308a384818070cc..., e as tres copias testadas (legacy/brain, legacy/labs, e a primeira versao em 91101954 sob obsidian/brain) tem o mesmo sha256 (sha256sum). Recuperada em `outbox/codigo-recuperado/m2_ec_logdetrend_v2.cpp` (blob git 37862e8c...), precedente T-211. Sua `compute_ap` (grep -n: l.59-77, guarda na l.74) tem a mesma guarda `if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;`, `cornacchia` original, P com x<200. O `main` roda ate 10^9 (nao reexecutavel aqui); mede-se so `compute_ap`.
- Linha de base: `m2_ec_fast.cpp` (no bundle) com a MESMA guarda; T-239 mediu `compute_ap_fast` original em 1319 de 1609 e a guarda corrigida em 1605 de 1609 (`research/tarefas/T-239/outbox/tabelas/medicao-ap-30000.txt`, no bundle). O harness de T-239 (`outbox/codigo/gera-medicao-ap.js`, `main-medicao-ap.inc`) e modelo.
- Documentos em questao (no bundle): `resultados_m2_ec_2026-05-16.md` (tabela S1/psi_E/S3, 5.76M primos ate 10^8; produtor NAO nomeado na tabela; secao final liga m2_ec_psiE.cpp ao theta=1.5) e `resultados_m2_ec_logdetrend_v2_2026-05-17.md` (lista `m2_ec_logdetrend_v2.cpp` em Arquivos). T-239 os classificou: o primeiro com a ressalva dessas linhas indeterminadas, o segundo indeterminado (`outbox/tabelas/classificacao-consumidores.csv`, no bundle).

### 3. O QUE O EXECUTOR FAZ

Parte A. Antes de contar, hipotese, predicao, criterio de sucesso e de morte em `outbox/tabelas/preregistro.txt` (papel §2), congelado ANTES da primeira corrida de contagem.
1. Gerador em `outbox/codigo/` (script, nao copia a mao) que, de cada fonte, extrai VERBATIM por texto: cabecalho/helpers ate a funcao (mulmod, powmod, modinv, cornacchia, eisenstein_bf, Pt/padd/smul, D) e a funcao `compute_ap_fast` (psiE) ou `compute_ap` (logdetrend_v2), sem editar; cada programa em seu proprio executavel; main de contagem comum.
2. Ground truth no OUTPUT, antes de qualquer contagem (papel §3): `pi(10^6)=78498` por crivo proprio; contagem de p=1 mod 3 em 13<=p<30000 (T-239 mediu 1609: reproduzir ou reportar o medido); forca bruta por tabela de quadrados conferida contra Euler em TODO primo da faixa; Hasse; a_p=0 em p=2 mod 3; a_p dentro de {c(s,t)}. CONTROLE POSITIVO do instrumento: `compute_ap_fast` de `m2_ec_fast.cpp` extraida pelo mesmo caminho tem de reproduzir 1319 de 1609 (T-239); se nao reproduzir, nada vale.
3. Contagem de acertos de a_p contra a forca bruta nos 1609 primos (p=1 mod 3, 13<=p<30000) para cada programa; erros, quantos devolvem 0, lista dos primeiros erros e classificacao do erro. Informativo: p=2 mod 3 (deve dar 0) e a faixa 13<=p<100000. Para psiE medir as DUAS copias (com e sem contador OP-152) e declarar se coincidem primo a primo.
4. Rodar cada programa uma vez (tentativa unica); nao iterar.

Parte B. Dizer, para cada documento, afetado / nao-afetado / indeterminado pela regra de T-239 (afetado = publica numero cujo produtor declarado ou comprovado tem a funcao defeituosa; nao-afetado; indeterminado = o texto nao permite decidir, com o que faltaria), pelo trecho e nao pelo nome. Para psiE: verificar por comando (busca-literal.js com controle positivo) quais trechos do documento nomeiam m2_ec_psiE e quais nao, e se o main de psiE computa S1, psi_E e S_sqrt numa so passagem (leitura do main, marcada como leitura). TENTAR REFUTAR a classificacao que sair: procure prosa que atribua o numero a outro programa. O efeito numerico nos numeros publicados (S1, psi_E, S3 ate 10^8; theta; mu) NAO e medido nesta tarefa (10^8 e 10^9 estao fora do alcance do bundle); diga isso e declare o que ficaria a medir. Claims nao se retratam; para afetado, proposta em `outbox/propostas.md` via `node research/ferramentas/propor.js iniciar --task-dir research/tarefas/T-247` com criterio de morte.

### 4. CRITERIO DE MORTE (pre-registrado no front matter da tarefa, transcrito)

A tarefa falha se AMBAS as funcoes acertarem 1609 de 1609 (os dois indeterminados viram nao-afetados e a proposta de nota de errata a eles cai); uma tentativa. Leitura operacional: acerto = a_p da funcao igual ao a_p da forca bruta; o criterio dispara so se as duas tiverem zero erros nos 1609. O criterio de OP-915 ("psiE acerta 1609 de 1609") e a metade psiE deste. Resultado negativo tambem passa por revisao.

### 5. LIMITES

Nao ha modelo nulo (nao e estatistica candidata) nem dado aleatorio. A forca bruta cobre 13<=p<30000 (100000 informativo): os numeros publicados chegam a 10^8 e 10^9 e a medicao nao os reproduz. a_p errado na faixa pequena e evidencia de defeito da funcao, nao do valor dos numeros publicados.

## Equivalencias de caminhos legados

- `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp` -> `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp` (sha256 `56570a3d12a93bceb86aed18fa55b28c4e571b5872bdc17ca21465e583706d9f`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
