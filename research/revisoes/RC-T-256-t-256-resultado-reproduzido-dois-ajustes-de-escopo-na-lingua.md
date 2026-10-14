---
id: RC-T-256
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-256
ator: critico-T256-s1
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-10-14T09:00:23-03:00
atualizado_em: 2026-10-14T09:00:23-03:00
---

# RC-T-256 — T-256: resultado reproduzido; dois ajustes de escopo na linguagem (poder e escalas nao independentes)

## Contrato e execução

Prometido (pré-registro, sha256 9b01d814…): seis θ de v2 contra o nulo FIX (M=2000), critério de morte "algum fora de [p2,5;p97,5]". Medido: nenhum fora. Lacuna: nenhuma entre contrato e medição; a lacuna está entre "compatível com o nulo" e o que isso autoriza dizer (achados 1 e 2).

Conferências próprias (script próprio em tmpdir do scratchpad, `rq.js`, node; motor: node, sem grep): (a) lendo `tabelas/out_nulo.txt` (linhas `TH FIX|MT`; 2000 e 1000 seeds distintas), recomputei quantis tipo 7 e frações: p2,5/p97,5 e fração(nulo≤v2) coincidem com `stats_t256.txt` nas 12 células (FIX 10^7 S1 0.6701/1.2696/0.6030; ψ_E 0.7608/1.3374/0.5065; S3 0.0889/0.8129/0.4780; 10^8 S1 0.7747/1.1681/0.4170; ψ_E 0.8486/1.2390/0.3550; S3 0.2099/0.7094/0.2250; MT idem). (b) falso alarme conjunto: FIX 0.151, MT 0.146, idem ao declarado. (c) G3: 2.752801e14/2.791867e14 = 0.98601, e S1 real 5386841 = 0.322 σ, batem. (d) Âncora: `sha256sum` (LF) de preregistro.txt, nulo-t256.cpp, gera-copias-t256.js e roda-t256.sh batem com `congelamento.txt`; mtimes 08:48 (pré-registro), 08:50 (código), 08:51 (congelamento), 08:53 (out_nulo): ordem correta. A errata .inc→.cpp / sem extensão→.sh altera só o nome; os hashes dos arquivos entregues são os congelados, então a âncora não é comprometida. (e) G2: seed 0 reproduz os seis θ e dois R² (`G2 RESULTADO`).

## Achados

1. **menor — a linguagem de "compatível" não carrega o poder no ponto onde é lida.** O título e o §0 dizem "compatíveis com o nulo"; o poder baixo (largura do intervalo 0,40 a 0,62; "juízo, não medido") só aparece em §6.2. Quem lê o título lê quase "v2 é só ruído". O resultado correto é: o critério não consegue separar v2 de um passeio aleatório; não é evidência de ausência de estrutura de sinal. Menor conserto: uma frase em §0 (ou no título) dizendo isso, com remissão à proposta de curva de poder (T-258).
2. **menor — as duas escalas não são duas confirmações.** As replicas de 10^7 são prefixo das de 10^8: medi a correlação entre θ(10^7) e θ(10^8) por replica FIX (`rq.js`): S1 0.651, ψ_E 0.646, S3 0.714. O §6.5 declara a origem comum, mas não que "6 células dentro" tem bem menos que 6 graus de liberdade independentes; não altera o critério (o 15,1% já é medido na amostra), só a leitura de "6 de 6". Menor conserto: citar a correlação ao lado do §6.5.
3. **menor — `stats-t256.js` fora do congelamento.** Declarado pelo próprio executor; os números dele foram recomputados por mim com código independente e coincidem, então o risco materializado é zero. Registro apenas.

Nenhum achado bloqueante nem "maior": pergunta 9 (ausência/ineditismo): a entrega não afirma ausência de fonte nem ineditismo; as afirmações de ausência são sobre medições próprias, com controle positivo (G2).

## Explicação rival

A mais barata: θ≈1 em ψ_E/S1 e ≈0,4–0,5 em S3 é o que qualquer passeio aleatório de passos |a_p| dá, com ruído de regressão em 28–37 snapshots de sd 0,10–0,19 em θ. O resultado confirma que v2 é compatível com isso e o executor a declara (§6.2, §6.3). Ela NÃO exclui estrutura real de sinal (correlação do caráter de Hecke) que desloque θ menos que ~0,2; a conclusão escrita não a exclui, portanto está dentro da evidência, com o ajuste de linguagem do achado 1. Predição P2 errada em parte foi relatada com honestidade (R² do nulo em ψ_E é 0,83/0,89, não baixo).

## O que não caiu

- Todos os números do §3 e §4 reproduzidos a partir de out_nulo.txt; critério de morte avaliado como escrito, não reinterpretado.
- Pré-registro anterior às corridas, hashes conferem; errata de nomes não toca a âncora.
- Controle positivo e calibração do gerador (FIX e MT) conferem; FIX e MT concordam.
- Multiplicidade declarada antes e medida depois.

## Oportunidades

- A proposta 1 (poder do critério, T-258) e a 2 (nulo com |a_p| do original, T-259) nascem do resultado e têm critério de morte: confirmadas por `propor.js confirmar`. A 3 (nomes de arquivo) foi recusada: já está em resultado.md §2 como errata, registrar de novo é ruído.
- Nenhuma oportunidade adicional.
