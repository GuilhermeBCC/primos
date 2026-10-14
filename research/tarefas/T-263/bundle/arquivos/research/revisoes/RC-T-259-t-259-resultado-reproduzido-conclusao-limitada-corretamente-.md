---
id: RC-T-259
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-259
ator: critico-T259-s1
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-10-14T10:10:54-03:00
atualizado_em: 2026-10-14T10:10:54-03:00
---

# RC-T-259 — T-259: resultado reproduzido; conclusao limitada corretamente; dois ajustes de linguagem (titulo e predicao P1)

## Contrato e execução

Prometido (pré-registro, sha256 435eac5a…): seis θ do psiE ORIGINAL contra nulo FIX (M=2000); critério de morte = θ_psiE 10^8 (1.5001) dentro de [p2,5;p97,5]. Medido: [0.8403;1.2395], 0 de 2000 ≥ 1.5001; não dispara. Sem lacuna entre contrato e medição; a lacuna está entre "fora do nulo de sinais simétricos" e "estrutura", e o §0/§6.2 a declaram.

Conferências próprias (comandos): (a) `tr -d '\r' < arquivo | sha256sum` dos 5 arquivos congelados (pré-registro, nulo-t259.cpp, gera-copias, roda, stats): os 5 hashes batem com `tabelas/congelamento.txt`. (b) `node codigo/stats-t259.js tabelas/out_nulo.txt` (motor: node, sem grep; B=10000 bootstrap) regenerou `stats_t259.txt` com `diff` vazio (50 linhas, diff=0). (c) `grep -c "^TH FIX"` = 4000 (2000 seeds x 2 escalas), `^TH MT` = 2000 (1000 x 2). (d) `node -p`: neg/pos = 0.6619 [node -p], viés líquido = 0.2035, 486644/2880517 = 0.1689, conferem com o §4-§5. (e) Controle positivo: `G2 RESULTADO` e linha `TH REAL 7 0` reproduzem os θ de T-248 (1.4180/1.5025/0.9113) e sentinela 486644. Não recompilei nem reexecutei o C++ (a fase a_p/nulo não foi refeita por mim).

## Achados

1. **menor — o título afirma "ficam fora do nulo" sem o limite que só aparece em §6.2.** O nulo destrói o viés de sinal (+0.2035; a_p>0: 1440485, a_p<0: 953387, G1b) e a magnitude real é a do original (com 0.5845 de zeros, 0.0845 dos primos >=5 sendo falhas [node -p] do sentinela). Logo "fora do nulo" mede "sinal+magnitude do original em conjunto" — o §6.2 diz isso corretamente, e o §0 também ("não separa censura de erro de sinal de erro de magnitude"); mas o título, que é o que circula, não carrega. Menor conserto: acrescentar ao título "(o nulo não separa viés de sinal de erro de magnitude)". Não altera a conclusão.
2. **menor — a P1 "0 de 2000 ≥" é declarada acertada a 10^8 e errada a 10^7 (2, 2, 19), honestamente; a P2 "neg muito menor que pos" está declarada errada (neg/pos 0.66) e o mecanismo [juízo] do pré-registro, retirado.** Isto sobrevive à tentativa de achado (pergunta 8 do papel): não há inflação. O ajuste é só que o resumo do front matter/título cite 10^7 como "fora de p2,5-p97,5" e não como "0 de 2000": já consta em §4, mas a célula S3 10^7 (19/2000, dentro de [p0,5;p99,5]) é a mais fraca e o título a trata como as demais. Menor conserto: título dizer "seis θ fora de [p2,5;p97,5]; três a 10^8 também de [p0,5;p99,5]".

## Explicação rival

Mais barata: o viés de sinal líquido positivo (0.2035) sozinho, mais as magnitudes do original, produz θ>1 (soma com drift ~X^θ), sem "estrutura de sinal" além de um desequilíbrio. O nulo simétrico não a exclui — e a entrega diz isso (§6.2, proposta 1/T-263 mede exatamente esse nulo com P(+) do original). A conclusão como escrita ("incompatível com o nulo de sinais independentes e simétricos com |a_p| do original"; "não separa a origem") NÃO exclui nem afirma a rival; portanto não é bloqueante. A leitura do critério de morte ("efeito de a_p com sinal/magnitude defeituosos, não de soma de média zero") é a própria que o nulo mede: soma de média zero = sinais simétricos.

## O que não caiu

- Reprodução: controle positivo (seed 0) e sentinela 486644 batem T-248; estatísticas regeneradas sem diff.
- Seeds FIX: splitmix64 mixado de `seed*constante`, não a família LEG; 2000 seeds distintas (G3: razão var/Σa² = 1.000971, |média| normalizada 0.0080). MT só como sensibilidade (razão 1.093 fora de ±0.08 é declarada e não primária; G4 dif/sd ≤ 0.114).
- Linguagem: sem "provado/demonstra"; "passou" definido como execução; §6.1 admite que a 10^7 o θ é instrumento fraco frente à soma bruta (317.7 σ). Números citam arquivo/linha/comando. Multiplicidade (0.1540) declarada.
- Pergunta 9/10: ausências declaradas ("não separa", "não medido") com base no que o nulo mede; exclusões do bundle (v2, cornacchia_v2) são justificadas — a tarefa mede o original.
- Gate de tautologia (§3): não se aplica (não há fórmula fechada).

## Oportunidades

- Proposta 1 confirmada pelo crítico como T-263 (nulo com viés de sinal P(+)=0.6017 do original [relato: 1440485/2393872, node -p]; critério de morte presente; nasce de G1b). Proposta 2 (θ fraco frente à soma bruta a 10^7) encaminhada como registro.
- Nenhum bloqueio; este parecer é `menor` e a tarefa pode seguir para conformidade.
