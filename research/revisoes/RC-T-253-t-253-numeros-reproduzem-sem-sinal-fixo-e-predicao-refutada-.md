---
id: RC-T-253
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-253
ator: critico-T253-s1
severidade: menor
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-10-14T00:54:20-03:00
atualizado_em: 2026-10-14T03:34:07-03:00
---

# RC-T-253 — T-253: numeros reproduzem; 'sem sinal fixo' e 'predicao refutada' lidos alem do que M=40 permite

## Contrato e execução

Prometido (tarefa.md): refazer p95 tipo 7 e a posição de mu(v2) com FIX, M>=1000, a 10^6/10^7/10^8; morte se mu(v2) > p95 FIX. Medido e **reproduzido por mim**: script próprio (`rc.js`, no scratchpad da sessão, `node rc.js` dentro de `outbox/tabelas`) lê `out_nulo_k.txt` e recalcula p95 tipo 7 (índice 0,95*(n-1)), sd e contagem acima de mu(v2). Resultados idênticos aos de `stats_prim_k.txt`: FIX M=1000 p95 5.59929e-3 / 2.06718e-3 / 6.66908e-4; acima de mu(v2): 261 / 734 / 392 de 1000; sd 3.40121e-3 / 1.21422e-3 / 4.10521e-4; secundária M=10000 p95 5.84625e-3 / 2.04320e-3 / 6.99617e-4 e acima 2534 / 7334 / 3686; MT p95 5.86475e-3 / 1.91707e-3 / 7.03553e-4. O sha256 (LF) do pré-registro (`tr -d '\r' < tabelas/preregistro.txt | sha256sum`) dá 6ccb7e82...f30, igual ao declarado. Critério de morte aplicado como escrito: não dispara. Estado `passou` correto.

Lacuna: não é de número, é de leitura de dois enunciados (achados 1 e 2).

## Achados

1. **menor — "predição refutada" compara estimativas de naturezas diferentes.** A predição pré-registrada era "p95 de T-245 cai dentro do IC95 bootstrap do p95 FIX". Esse IC é de um p95 com M=1000; o p95 de T-245 é de M=40 e tem IC próprio bem mais largo (`stats_prim_7.txt`: LEG IC [2.1479e-3 ; 3.2942e-3], quase contendo o FIX 2.067e-3; `stats_prim_8.txt`: LEG IC [6.3963e-4 ; 1.1013e-3], que contém o FIX 6.669e-4). A refutação é literal e honesta (critério não reescrito; registrada como anomalia), mas "fora do IC FIX" não demonstra deslocamento do p95 LEG: a 10^7 a razão 1.10 está dentro do ruído de M=40. Conserto: acrescentar ao resultado.md §4/§6 que o IC LEG de cada escala contém ou quase contém o p95 FIX, e que a refutação é da predição como escrita, não evidência de viés do p95 LEG.
2. **menor — "o defeito de semente não tem sinal fixo" (§4, §9) é leitura; só o mecanismo vem marcado como leitura.** Medido: LEG/FIX = 1.1008 (10^7) e 1.2512 (10^8) aqui, e abaixo do FIX a 10^9 em T-252 (p95 8.559e-5 contra 2.330e-4, citado pelo executor de RES-T-252, não rerrodado por mim). As razões usam as mesmas 40 sementes LEG 1..40, logo não são amostras independentes, e cada uma carrega ruído de M=40. "Sinal variável com a escala" é interpretação de três pontos correlacionados; o que se sustenta é "a direção do desvio do p95 LEG foi diferente em escalas diferentes". Conserto: reescrever essas frases nesse formato. Não derruba o que é robusto: a média do LEG é deslocada (mean/EP_prev 5.78 e 3.76 contra 1.37 e 0.09 de FIX, resultado.md §4 citando stats_prim_7/8).
3. **menor — âncora do pré-registro é interna.** A edição única antes do build (marcador `[juizo]` numa aritmética) é aceitável: mudou rótulo, não critério nem predição; o critério de morte do pré-registro coincide com o front matter de T-253. Mas o mtime do arquivo final (00:27:26) é posterior à transição de início (evento 000006, 03:26:24Z = 00:26:24 -03) e só o resultado.md, escrito pelo mesmo executor, fixa o hash. Não achei build anterior (`roda-t253.ps1` 00:27:51; saídas 00:48), mas "antes do build" não é verificável por terceiros. Sem conserto exigido; registrar como limite.
4. **Anomalia FIX x MT a 10^6 (razão de sd 0.9076).** Recalculado: sd FIX 3.40121e-3, MT 3.74752e-3, razão 0.9076, EP da razão ~3% (dois sd com ~2,2% cada), ~3 EP. Com FIX M=10000 o sd é 3.51842e-3 (sd/sigma_prev 0.987): a FIX M=1000 está ~2 EP abaixo. O p95 primário (5.599e-3) fica 4,2% abaixo do secundário (5.846e-3), dentro do IC. Não muda o veredito: mu(v2)=2.41e-3 está bem abaixo do p95 de qualquer família (primária, secundária, MT) e o critério não dispara. O texto acerta em registrar sem investigar.

Linguagem: "indistinguível do nulo; nem apoiada nem refutada; não promove claim nem retrata C-012/C-013" (§0, §3) — conforme, sem reabilitação. O critério é unilateral em mu positivo, com |mu| reportado à parte (a 10^7 mu(v2) é negativo, o critério não pode disparar ali); isso está no pré-registro e em §2.

## Explicação rival

Para "p95 LEG acima do FIX a 10^7/10^8": ruído de M=40 somado à média deslocada (o texto já diz que o mecanismo não foi testado). Para "mu(v2) dentro do nulo": nulo normal puro com sigma_previsto, que prevê ranks 25/73/38 por cento e o medido é 26,1/73,4/39,2; mu(v2) é um valor típico do nulo, e o texto assume isso sem superlativo.

## O que não caiu

Reprodução integral de p95, sd e ranks nas três escalas e três famílias; o pré-registro bate o hash; as predições de rank e de p95 normal foram escritas antes e se cumpriram; o controle LEG 40/40 e o SEED0 reproduzem T-245; a predição sobre T-245 foi registrada como refutada sem mexer no critério; a conclusão central (mu(v2) dentro do nulo, morte não dispara, conclusão de T-245 não muda de sentido, z muda e o sinal a 10^8 inverte) sobrevive. Exclusões do bundle (T-250, T-249, demais tabelas de T-245, 10^9 de T-252) não alterariam a conclusão; T-249 está declarado fora do escopo e a proposta não afirma nada sobre ele.

## Oportunidades

Nenhuma além das propostas do executor.
