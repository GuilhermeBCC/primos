---
id: RC-T-250
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-250
ator: critico-T250-s1
severidade: menor
estado: aberta
origem: OP-927
criado_em: 2026-10-13T22:34:30-03:00
atualizado_em: 2026-10-13T22:34:30-03:00
---

# RC-T-250 — T-250: falhou esta certo; p95 de 40 replicas tem erro maior que a folga e o nulo tem media e desvio fora do previsto

## Contrato e execução

Prometido: perna (a) controle do original a 1e-6 e perna (b) mu(v2) > p95 do nulo mata a hipotese (tarefa.md front matter; preregistro.txt, sha256 ccd64ffd conferido, mtime 18:47 contra saidas copiadas 22:32, commit unico de autocommit; o pre-registro ja diz que (b) leva a estado falhou e lista (ii) como predicao). Medido: (a) passa (0.12652340, out_logd_orig.txt); (b) 0.00013099 > 0.000105632. Reproduzi o nulo de out_nulo_9.txt (comando: grep SEED [1-9] | awk sort + tipo 7): n=40, p95=0.000105632, media=-0.000067011, sd=0.000108215, z=1.830, tres maiores 0.00010466/0.00012410/0.00014301. Bate com stats_9.txt. Nao reroda 10^9.

## Achados

1. (menor) O criterio dispara como escrito e o executor nao amoleceu nem endureceu: manteve falhou, rotulou a leitura como juizo e nao reescreveu o criterio. Estado correto.
2. (menor) O p95 tipo 7 com M=40 tem erro-padrao de ~0.33 sd (formula assintotica sd*sqrt(p(1-p)/M)/phi(1.645), calculo meu, nao rodado como script) = ~3.6e-5, maior que a folga de 2.5e-5 entre mu(v2) e p95. Logo o estado falhou decide-se dentro do ruido do estimador. O pre-registro previu o piso (p97,5) mas nao o erro do p95, nem a taxa de falsa morte de 5% embutida num criterio unilateral p95 (se a hipotese vale, 1 em 20 execucoes falha). Deveria ter sido previsto; nao muda o estado porque criterio nao se reinterpreta depois. Conserto: rotular falhou como marginal (z=1.83, 1 de 40) onde o resultado e citado. A proposta de >=400 replicas e o conserto certo (custo marginal ~0.7 s/replica; os 3254 s de a_p pagam-se uma vez no mesmo processo), com a ressalva de que o criterio dela deve ser escrito antes e que 400 replicas fixam o p95 do MESMO nulo, nao validam o nulo.
3. (menor) Nulo fora do previsto, nao discutido no resultado: media -6.7e-5 = -3.9 erros-padrao da media de 40 replicas (calculo meu: -6.7e-5/(1.082e-4/sqrt40)), e sd empirico 1.08e-4 vs sigma_previsto 1.40e-4 (razao 0.77). A folga entre mu(v2) e o p95 depende disso: com media 0 e sigma_previsto, o p95 seria 2.3e-4 e mu(v2) ficaria dentro; com media e sd empiricos, mu+1.645 sd = 1.11e-4 e ainda abaixo de 1.31e-4. O resultado do criterio e sensivel a definicao do nulo. Conserto: registrar a diferenca como limite e investigar de onde vem o desvio de media e variancia (oportunidade).
4. (menor) Coerencia da leitura: nao ha contradicao entre falhou e queda de 3 ordens, porque testam coisas diferentes. O criterio testa se mu(v2) e indistinguivel do nulo; a magnitude mostra que a diferenca original-v2 (0.1265 -> 1.3e-4; z=1169.81 do nulo para o original, stats_9.txt) e >99.9% do valor publicado. A leitura correta e: o efeito de ordem 0.1265 desaparece com v2 a 10^9, resta residuo de ~1 sigma (z=+1.83, sinais trocando entre escalas -1.86/-0.32/+1.83, do resultado.md, nao reconferidos aqui), e o criterio pre-registrado marginalmente falha. Isso NAO isola a guarda (v2 inteiro, nao ablacao: OP-925), entao nem confirma a hipotese do defeito nem a refuta. Escopo declarado no resultado.md esta correto; nada mais forte e licito.
5. (menor) Nao sobreviveu como afirmacao de custo: CPU somada nao medida; o resultado declara isso. Sem consequencia para o mérito.

## Explicação rival

Rival 1: ruido amostral do p95 com 40 replicas (a favor do executor, nao excluida; decidida pelo criterio literal). Rival 2: residuo real pequeno de v2 (zeros de v2 em p=1 mod 3: 3 primos, ou outro vies pequeno) deslocando mu para cima de ~1e-4; nao excluida e nao distinguivel com este nulo. Rival 3: nulo mal-centrado (achado 3). Nenhuma das tres derruba a queda de 3 ordens, que e robusta a qualquer p95.

## O que não caiu

Controle do instrumento (original reproduz a 8 decimais, pi(10^9)=50847534 no output); controle positivo do driver (seed 0 = logd_v2); pre-registro anterior as corridas; estatistica do nulo reproduzida por mim; estado falhou; rigor R2 e limites declarados; propostas.md tem criterio de morte.

## Oportunidades

Origem do desvio de media (-3.9 SE) e variancia (0.77 de sigma_previsto) do nulo de sinais aleatorios: registrada como oportunidade.
