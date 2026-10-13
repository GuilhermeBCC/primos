---
id: bundle:0cce1a53-6bde-4419-8343-b7602f1602fc:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:0cce1a53-6bde-4419-8343-b7602f1602fc
---

# Instrucoes

### 1. ESCOPO (montagem por `cientifico-T248-s1`, 2026-10-13, etapa 0)

Entrega: (A) re-execucao de `m2_ec_psiE.cpp` (original e com `compute_ap_fast_v2`) a 10^6, 10^7 e 10^8 e comparacao de S1, psi_E e S3 com o publicado em `resultados_m2_ec_2026-05-16.md` (1%); (B) texto PROPOSTO, em `outbox/propostas.md` ou `outbox/resultado.md`, das notas datadas de errata para os tres documentos, a aplicar pelo revisor-integrador via `sobrepor-nota.js` nas copias `research/linhagens/psq/PSQ-resultados-m2-ec-*` (o cientifico nao escreve fora da outbox; fontes-legadas nao se edita). Linguagem: "consome a_p com erro", "efeito de v2"; proibido "retratado", "provado". Nao promove nem retrata claim.

### 2. FATOS (cada um com comando; o resto e leitura)

- O que o documento de 2026-05-16 publica sao os EXPOENTES theta (S1 1.423, psi_E 1.500, S3 0.918; tabela das 3 somas), nao as somas; a comparacao de 1% e feita sobre esses theta (regressao log-log de `m2_ec_psiE.cpp`) e tambem sobre os valores finais das somas que o programa imprime. Fonte: leitura do documento.
- `m2_ec_psiE.cpp` main: `MAX_P` por argv (padrao 10^8); imprime TABELA, REGRESSAO (theta psiE/S1/S_sqrt) e SENTINELA. Fonte: leitura (313 linhas).
- `compute_ap_fast_v2` exige `i64, mulmod, powmod, Pt, INF_P, padd, smul, D, eisenstein_bf` e `cornacchia_v2`; todos existem em psiE. Insercao antes de `int main(`.
- Controle positivo: o psiE ORIGINAL (mesmo gerador, sem v2) a 10^8 deve reproduzir os theta publicados (1.423/1.500/0.918 a ~1%); se nao reproduzir, a atribuicao do documento ao programa fica em duvida e a comparacao nao vale.
- Para os documentos de mu, vale T-245 (nao re-medir): mu(v2) = -0,00074189 (10^7) e 0,00013127 (10^8), dentro do nulo; mu(orig) 0,12569862 e 0,12655748; v2 NAO medido a 10^9 (OP-927); T-213 e precedente a 10^7 (diff_10e7.txt l.17-18, por relato de RC-T-245).
- T-239/T-247: 290 erros em 1609 primos p=1 mod 3, 13<=p<30000 (1319 acertos); v2 acerta 1607, devolve 0 em p=13 e p=181.

### 3. PROCEDIMENTO

Gerar copias em tmpdir do sistema por script em `outbox/codigo/` (nada editado a mao); compilar com g++ -O3 -march=native -ffp-contract=off -std=c++17; pre-registro em `outbox/tabelas/preregistro.txt` ANTES da primeira corrida longa; ground truth no output (pi(10^6)=78498, pi(10^7)=664579, pi(10^8)=5761455 pelo campo de primos de cada corrida); declarar carga da maquina (OP-440). Tentativa unica por escala.

### 4. CRITERIO DE MORTE (front matter da tarefa)

A tarefa falha se a re-execucao a 10^8 mantiver S1, psi_E e S3 dentro de 1% dos publicados; 10^6 e 10^7 antes de pivotar. Se disparar, entregue em resultado_entregue e declare; a transicao terminal e do revisor-critico.

### 5. AFIRMACAO SOBRE O REPOSITORIO

Nomeie o comando (AGENTS.md 2.10). Ausencia: motor com versao, denominador e controle positivo; grep -i -F proibido (use busca-literal.js).

Na entrega, responda: a estrutura abstrata deste resultado se aplica a outra frente? sim ou nao, com a razao.

## Equivalencias de caminhos legados

- `obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md` -> `fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md` (sha256 `26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae`)
- `obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md` -> `fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md` (sha256 `d0eaecbc0d3ef217b76c504c9edc4b7449298f9b0f2440013981a95a9eb2e3d3`)
- `obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md` -> `fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md` (sha256 `a05e0051a470d48a2ed6c5e44b0b6802a0500fad8fe10caa23a03d6fe16eda1a`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
