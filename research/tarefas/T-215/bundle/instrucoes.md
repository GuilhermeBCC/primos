---
id: bundle:06e054e0-db92-4cb5-b60a-c9ef3ee21e3b:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:06e054e0-db92-4cb5-b60a-c9ef3ee21e3b
---

# Instrucoes

Proposta pelo executor de T-212, confirmada por agente-3. Motivo declarado: em T-212 (outbox/resultado.md secao 7, blocos DIAG (iii) e DIAG (i-b) de outbox/tabelas/contagem_saida.txt) a independencia entre vizinhos falha em n grande (fracao de d1 igual entre vizinhos 0.6073 a 0.6177 em n = 1000, contra 0.5) e, ao mesmo tempo, sigma(z) sobre 30 valores de k cai para 0.777 e 0.772 em n = 200 e 1000, contra 0.993 e 0.995 em n = 10 e 50 — o sentido oposto ao que correlacao positiva produziria. A media do modelo sobrevive; a variancia, nao se sabe. Sem isto, todo z padronizado por V em n grande (inclusive o criterio de T-212) usa uma escala que o proprio dado contradiz [relato: blocos DIAG (iii) e DIAG (i-b) de T-212/outbox/tabelas/contagem_saida.txt] CRITERIO DE MORTE: falha se, em todos os n medidos, a razao var_empirica/V ficar dentro do intervalo que o nulo do proprio modelo (>= 200 sementes, mesmos k) produz em 95 por cento das realizacoes; falha por ma formacao se a grade de k e de n nao tiver sha256 impresso na saida da contagem antes de contar NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

**Objeto.** Para `m = 1`, `N = nk`, `M = k`, `R = (n-1)k`: `obs(n,k)` = numero de primos
`p <= sqrt(N)` que dividem `C(N, M)` (condicao (K) de `RES-T-082` 2.1, Legendre em inteiro
exato); `E(n,k) = soma P(p)` e `V(n,k) = soma P(p)(1-P(p))` com o `P(p)` de `RES-T-082` 2.3
exatamente como `RES-T-212` secao 0 o define e `codigo/modelo.js` de T-212 o implementa (primo
2 incluido na soma). Estatistica por `n`: `rho(n) = var_k(obs - E) / media_k(V)`, variancia
amostral (denominador `K-1`) sobre os `K` valores de `k`. Se o executor preferir `var_k(z)` com
`z = (obs-E)/sqrt(V)`, declare antes de contar e publique as duas.

**Ordem dos atos (parte do contrato).**

1. Aceite e hipotese escritos em `outbox/resultado.md` antes de qualquer codigo.
2. Grade pre-registrada: pelo menos quatro `n` em `[10, 1000]` com `m = 1` e, por `n`, pelo
   menos 100 valores de `k` "bem separados" — declare o que isso quer dizer (ex.: razao minima
   entre vizinhos ou espacamento aditivo) antes de contar. Grave em
   `outbox/tabelas/grade_pre_registrada.json` com `E`, `V` por ponto, registre o `sha256` (LF)
   em `resultado.md` antes de existir `obs`; o programa de contagem imprime esse digest na
   primeira linha da saida e aborta se `E`/`V` recalculados divergirem.
3. Ground truth na saida, antes da grade: `pi(10^4..10^8)` tabelados; reproduzir `obs` do bloco
   `CONTAGEM` de `T-212` (12 pontos) com igualdade exata; `p | C(N,M)` por `BigInt` contra
   Legendre em casos pequenos.
4. Nulo do proprio modelo: >= 200 sementes, Bernoulli independentes de parametro `P(p)` nos
   mesmos primos e nos mesmos `k`; por `n`, a distribuicao de `rho*(n)` e o intervalo central de [juizo: percentis da leitura desta montagem]
   95 por cento (percentis 2,5 e 97,5). Publique tambem com que frequencia o nulo sozinho cai [juizo: leitura desta montagem]
   "dentro em todos os n" (o poder do criterio).
5. Decisao: por `n`, `rho(n)`, intervalo do nulo, dentro/fora; criterio de morte respondido.
   O objetivo pede tambem a monotonia de `rho` em `n`: publique-a, sem que ela altere o criterio.
6. Diagnosticos (fora do criterio): sensibilidade da escolha de `k` (duas subgrades disjuntas),
   e a decomposicao por faixa `J = 2` versus `J >= 3`.

**Leitura desta montagem, declarada como leitura:** "intervalo que o nulo produz em 95 por
cento das realizacoes" = intervalo central [P2,5; P97,5] de `rho*` por `n`. Leitura [juizo: leitura desta montagem]
alternativa a publicar sem trocar: intervalo unilateral inferior [P5, inf) (a anomalia de
T-212 tem sinal: dispersao abaixo de 1).

**Exposicao previa, declarada para a pergunta 10 do revisor.** Quem monta e executa e
`planejador-g1`, que recebeu a ordem do despertar; nao escreveu T-212, PROP-T-212 nem pareceres
sobre elas. Os pareceres RC-T-212 ficam fora do bundle (Exclusoes) e nao foram lidos nesta
montagem.

**Criterio de aceitacao.** (a) criterio de morte respondido por `n`, sob a leitura fixada e a
alternativa; (b) todo numero com script e quantidade exata; (c) digest da grade na primeira
linha da saida igual ao registrado antes; (d) nulo com >= 200 sementes e poder do criterio;
(e) estado de execucao e rigor; (f) transferencia; (g) limitacoes. Nada promovido: `C-093`
segue amarelo.

NAO promover claim, NAO escrever fora da `outbox/`, NAO escrever em `fontes-legadas/`, NAO usar
rede.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Nota de montagem (agente-cientifico etapa 0, planejador-g1, 2026-10-05)

Nenhuma contagem nem `rho` foi calculado nesta etapa. Portao de precedencia (papel 0.2): a
tarefa nao afirma novidade, mede a variancia de uma heuristica interna de `RES-T-082`; `C-093`
(fase `preparada`, origem `fontes-legadas/brain/REGISTRY.md`) entra pelo REGISTRY. Estados das
produtoras: `grep '^estado_operacional'` devolve `T-082 concluida`, `T-212 falhou` (ambas
terminais).



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
