---
id: RC-T-263
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-263
ator: critico-T263-s1
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-10-14T14:23:05-03:00
atualizado_em: 2026-10-14T14:23:05-03:00
---

# RC-T-263 — T-263 nulo com vies: criterio nao dispara, conclusao 'compativel' sustentada; resolucao do theta e plug-in de P pedem ressalva

## Contrato e execução

Prometido (tarefa e pré-registro): seis θ do psiE ORIGINAL contra nulo de sinais independentes com |a_p| e zeros do original e P(+)=pos/(pos+neg); critério de morte = θ_psiE 10^8 (1.5001) fora de [p2,5;p97,5] do FIXB (M=4000). Medido: [1.4783;1.5417], dentro; as seis células dentro. Conferi eu mesmo, com comando:

- Congelamento: `tr -d '\r' < arquivo | sha256sum` dos cinco arquivos (preregistro, nulo-t263.cpp, gera-copias-t263.js, roda-t263.sh, stats-t263.js) = os cinco hashes de `tabelas/congelamento.txt` (e26d42fa, ff2e76f1, 67d4cba0, 2426af93, 829ff05f). Iguais.
- Reexecução de `node codigo/stats-t263.js tabelas/out_nulo.txt` (node, B=10000, semente do pré-registro) e `diff` (CR removido) contra `tabelas/stats_t263.txt`: saída vazia, imprimiu IDENT. A estatística é regenerável a partir do bruto. NÃO recompilei nem reexecutei o nulo C++ (207 s + 56 s de a_p); o bruto `out_nulo.txt` é aceito como entregue.
- G2/G5 em `stats_t263.txt` (linhas `G2 RESULTADO`, `G5 CTRL(P=1/2)`): seis θ da semente 0 = T-248 em 4 decimais; CTRL 10^8 psi_E mediana 1.0377 / p2,5 0.8452 / p97,5 1.2381 contra T-259 1.0428 / 0.8403 / 1.2395 (conferidos também em `stats_t259.txt` linha FIX 10^8 theta_psiE, dentro do bundle). Tolerância 0.5 sd: ok.
- G3 (`out_nulo.txt`, linhas `G3`): FIXB z -0.133, razão var 0.9528; todos dentro dos limites pré-registrados.
- "59.9 sd": `node -p "(4760770089-3.903280e9)/Math.sqrt(2.050880e14)"` = 59.877. Razão real/esperado `4760770089/3903311000` = 1.2197. Confere (valores de `S1_FINAL_REAL`, `G3 FIXB`).
- Exclusão de `T-259/out_nulo.txt` do bundle: a linha G1b que ele continha está em `stats_t259.txt` (linha 3, G1b pos=1440485 neg=953387) e os quantis do nulo simétrico em `stats_t259.txt`/`resultado.md` de T-259, ambos no bundle. Não altera a conclusão. Exclusões de `prova-contexto.md` lidas (T-255/257/262/264, v2/cornacchia_v2, saídas brutas de T-258/T-256/T-248): nenhuma mediria o θ do original contra um nulo com viés por outro caminho; pergunta 10 sem achado. Perguntas 9: as ausências afirmadas são sobre o próprio experimento ("não varri P", "10^9 não medido"), declaradas.

## Achados

1. [menor] §6.1 de resultado.md escreve como fato que "um nulo ... com qualquer viés positivo ... tem soma dominada pelo termo de média" e o pedido ao crítico resume isso como "qualquer viés positivo dá θ~1.4–1.5". Isso não foi medido (só P=0.5 → mediana 1.04, G5, e P=0.6017/0.6241 → ~1.50). Conta mínima: o termo de média (2P-1)Σ|a| iguala o sd do ruído sqrt(Σa²)=1.498e7 em 2P-1 = 7.8e-4 (`node -p`), então para viés abaixo disso o termo de média NÃO domina; "qualquer" é falso na vizinhança de P=1/2. A frase seguinte do próprio §6.1 está marcada [juízo, não medido] e a proposta 1 (varredura de P) mede isto. Menor conserto: trocar "qualquer viés positivo" por "viés suficientemente maior que ~7.8e-4 em 2P-1". Não altera a conclusão "compatível", só a explicação de por que a resolução é baixa.
2. [menor] P estimado dos próprios dados (pos/(pos+neg) do original): declarado (pré-registro LIMITES; resultado §6.4 "não é independente ... não quantificado"). Direção: favorece "dentro" (o nulo é centrado no viés que o original tem), nunca "fora"; e o critério de morte era unilateral para morrer. Não é circularidade que invalide: a incerteza amostral de P é ~3.2e-4 (sqrt(0.24/2393872), 2393872 = pos+neg medido por node -p 1440485+953387), enquanto o θ do nulo só se afasta do atual por viés de ordem muito maior (G5 vs FIXB). O que é circular, e está dito, é G3 de FIXW (z 0.517 por construção, §6.2). Menor conserto: nenhum além do já escrito; opcionalmente citar a cota 3.2e-4.
3. [menor] §0/título dizem "compatível" e o §6.2 diz que o nível de S1 está a 59.9 sd, mas o 59.9 sd está só no §6. O leitor do §0 sai com "compatível" sem saber que o mesmo nulo erra o nível da soma bruta em 22% (1.2197). Além disso o "sd" é minúsculo (1.43e7 contra diferença 8.6e8); a quantidade substantiva é a razão 1.2197 (= (2P_w-1)/(2P_cnt-1) em essência, 0.2482/0.2035), não o z. Menor conserto: levar a razão 1.2197 e a frase "o nulo não reproduz o nível de S1" ao §0, e declarar que o 59.9 sd é erro de nível determinístico dividido por um ruído pequeno, não evidência independente além da diferença P_w−P_cnt (0.0223).

## Explicação rival

A rival mais barata para "os seis θ ficam dentro": o nulo reutiliza |a_p| do original, e com viés grande a soma é ≈ (2P-1)Σ_{p<X}|a_p|; então o θ do nulo é o expoente de Σ|a_p|, que é por construção o do original a menos de um fator de nível aproximadamente constante (1.22), invisível numa inclinação log-log. Logo "dentro" mede que o crescimento de |a_p| acumulado explica o θ, quase tautologicamente. Esta rival NÃO foi excluída e o resultado.md a declara como anomalia 1/2 ("θ não vê a estrutura sinal-módulo"); portanto a conclusão correta é a escrita (compatível, instrumento de baixa resolução), e eu a considero sustentada exatamente porque não diz "explica". Ela é a razão de o resultado não dever ser lido como suporte à tese de que o viés de contagem explica algo.

## O que não caiu

- O critério de morte, aplicado como escrito, não dispara: [1.4783;1.5417] contém 1.5001; todas as seis células dentro; MTB e FIXW dão a mesma posição.
- Reprodutibilidade: hashes do congelamento, estatística regenerada byte a byte, G2/G3/G5 conferidos.
- Linguagem: "compatível", "sobrevive não é explica", predição P1 declarada como não realizada; sem palavra-vazio. "Passou" tratado como estado de execução.
- Gate de tautologia (papel §3): não há fórmula fechada nova; é teste de nulo.
- Limites honestos: um modelo de viés, só psiE, sem 10^9, sem oráculo de sinal a 10^8.
Não invalida nada; os três achados são de redação/escopo.

## Oportunidades

As duas propostas de `outbox/propostas.md` (varredura de P em [0.5;0.6017] para o poder do θ; correlação sinal-módulo por permutação) nascem do resultado (anomalias 1 e 2), têm critério de morte e são desta pesquisa. A terceira (arquivo vazio `scratch_dummy` fora do repositório) é registro, não pesquisa.
