---
id: bundle:8fb40f13-40aa-4335-92e3-369647fa99d8:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:8fb40f13-40aa-4335-92e3-369647fa99d8
---

# Instrucoes

**O contrato que vale e o de `tarefa.md`: objetivo e `criterio_de_morte` do cabecalho.** Nao
sao seus para reescrever. O paragrafo de origem da tarefa vem logo abaixo, verbatim, e depois
dele as instrucoes desta montagem.

> Paragrafo de origem (verbatim de `tarefa.md`, secao Instrucoes):
>
> Proposta pelo executor de T-082, confirmada por agente-4. Motivo declarado: em T-082 secao 7.2 o modelo de p <= sqrt(nk), com pi exato, errou pouco em nove pontos e destoou no par de n = 50 com m = 1 (coluna pequeno: modelo_com_pi_exato-obs do bloco D5 de outbox/tabelas/diagnostico_saida.txt). A secao 2.3 supoe que k/p atravessa muitos periodos entre primos vizinhos, o que enfraquece para n grande perto de sqrt(nk). Um ponto nao sustenta conclusao; se o efeito for real, o termo de primos pequenos da previsao precisa de outro modelo exatamente onde o excesso e maior. CRITERIO DE MORTE: falha (o ponto de T-082 era flutuacao) se o desvio padronizado ficar abaixo de 2 em modulo em todos os pontos medidos, ou se nao houver tendencia monotona com n em pelo menos dois dos tres valores de k NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

**Objeto.** Para cada ponto `(n, m = 1, k)`, com `N = nk`, `M = k`, `R = (n-1)k`, os primos
`p <= sqrt(N)`. Tres grandezas por ponto, cada uma nomeada no output do programa:

- `obs(n,k)` — contagem exata dos primos `p <= sqrt(N)` que dividem `C(N, M)`, pela condicao
  (K) de `RES-T-082` secao 2.1 (carry em **alguma** posicao `j`, por Legendre em aritmetica
  inteira exata);
- `E(n,k)` — o modelo `P(x)` de `RES-T-082` secao 2.3 somado sobre os **mesmos** primos:
  `E = soma_{p <= sqrt(N)} P(p)`. E a leitura desta montagem, declarada como leitura, de
  "avaliado com pi exato": em `outbox/codigo/diagnostico.js` de `T-082` a coluna
  `pequeno: modelo_com_pi_exato-obs` do bloco D5 sai de `eprev.omegaPrevisto` com `piExato` no
  lugar de `li` (linhas 71 e 119 do arquivo congelado). Confira voce que as duas formas
  coincidem a menos de extremos de bloco e publique a diferenca maxima;
- `V(n,k) = soma_{p <= sqrt(N)} P(p)(1 - P(p))` e `z = (obs - E)/sqrt(V)`. "Desvio-padrao
  binomial do proprio modelo" lido aqui como o da soma de Bernoulli independentes de
  parametro `P(p)` (Poisson-binomial), que e a hipotese do proprio modelo. Se voce ler de outro
  jeito, declare antes de contar.

Atencao ao sinal: D5 publica `modelo - obs`; `z` acima e `obs - modelo`. Declare a convencao
em toda tabela. Calcule `J(p) = floor(log N / log p)` por comparacao inteira (`p^J <= N <
p^(J+1)`), nao por logaritmo em ponto flutuante: um `J` errado na borda troca `P(p)`.

**Ordem dos atos — a ordem e parte do contrato, nao estilo.**

1. **Aceite e hipotese escrita** (papel secoes 1 e 2), em `outbox/resultado.md`, antes de
   qualquer codigo: hipotese, predicao, criterio de sucesso, criterio de morte (o do
   cabecalho, verbatim) e rigor pretendido.
2. **Leitura do criterio fixada antes de contar.** O criterio tem dois pontos que o texto nao
   resolve: (a) "tendencia monotona com n" de qual grandeza — `z` com sinal ou `|z|`; (b)
   monotona estrita ou nao-decrescente, sobre todos os `n` da grade. Fixe uma leitura em
   `resultado.md` **antes** da contagem, e ao fim publique o veredito tambem sob a leitura
   alternativa, sem trocar de leitura depois de ver numero. Ambiguidade nao e licenca para
   escolher a leitura que passa.
3. **Grade pre-registrada.** Pelo menos quatro `n` com `m = 1` e tres `k` (objetivo). A grade
   e sua, mas: inclua `n = 50` em pelo menos um `k`, e `n` acima de 100 (a pergunta e o que
   acontece quando `n` cresce; `T-082` ja mediu `n = 4, 20, 50, 100` em `k = 10^6`, bloco D5).
   Grave a grade e, por ponto, `E`, `V` e `pi(sqrt(N))` em
   `outbox/tabelas/grade_pre_registrada.json`, calcule o `sha256` (convencao LF, papel secao 6)
   e registre-o em `resultado.md` **antes** de existir `obs` em qualquer ponto da grade. O
   programa de contagem recebe o caminho do arquivo, **imprime o `sha256` dele na primeira
   linha da propria saida**, e so depois conta. Depois da contagem a grade nao se edita.
   Viabilidade, leitura desta montagem: a tarefa so precisa dos primos ate `sqrt(N)`, nao ate
   `N`; `N` muito acima de `10^8` cabe sem crivo grande. Se usar `Number`, mantenha `N` abaixo
   de `2^53` e diga isso; acima, `BigInt`.
4. **Ground truth na saida do programa** (papel secao 3), antes de qualquer ponto da grade:
   (a) `pi(10^6) = 78498`, `pi(10^7) = 664579`, `pi(10^8) = 5761455` — e o crivo tem de
   **cobrir o maior primo que a medicao usa** (licao de `OP-277`, registrada em `RES-T-082`
   secao 4); se o maior `sqrt(N)` passar de `10^4`, confira tambem `pi` no valor tabelado
   imediatamente acima dele; (b) reproduzir de `T-082`, congelado: a coluna
   `omega_p<=raiz obs` dos dois blocos de diagnostico (i) de `RES-T-082` secao 7.2 (oito
   pontos) e as colunas `pi(sqrt N)` e `pequeno: modelo_com_pi_exato-obs` do bloco D5 de
   `diagnostico_saida.txt` (dez pontos), esta ultima com a tolerancia que voce declarar antes;
   (c) por **mecanismo independente**: para `N` pequeno (centenas a poucos milhares), montar
   `C(N, M)` como inteiro exato (`BigInt`), testar `p | C` por divisao, e comparar com o teste
   de Kummer/Legendre para todo `p <= sqrt(N)`. Qualquer conferencia que falhe invalida a
   rodada (`erro`, nao evidencia).
5. **Nulo** (papel secao 0.4 e secao 4, dado sintetico): simule o proprio modelo — para cada
   ponto, sorteie Bernoulli independentes de parametro `P(p)` nos mesmos primos — com **no
   minimo 20 sementes** (mais, se couber), reporte por ponto `<z> +- sigma`, min e max, e
   aplique os dois ramos do criterio de morte a cada realizacao do nulo: publique com que
   frequencia o nulo sozinho atravessaria cada ramo. Isto **nao** muda o criterio; mede quanto
   ele discrimina. Com `S` sementes o percentil extremo resolvivel e `1 - 1/S` (papel secao 4).
6. **Contagem e tabela de decisao:** por ponto `n, k, N, pi(sqrt(N)), obs, E, obs - E,
   sqrt(V), z`, e os dois ramos do criterio respondidos um a um sob a leitura fixada no ato 2.
7. **Tente refutar, e publique o que achar** (diagnostico, fora do criterio): (i) sensibilidade
   a `k` com `n` fixo — repita `n = 50` (e o maior `n` da grade) em alguns `k` vizinhos do
   pre-registrado: se `z` oscila de sinal entre `k` vizinhos, uma "tendencia com `n`" num
   unico `k` pode ser propriedade daquele `k`; (ii) decomponha `obs - E` por faixa `J`
   (`J = 2`, `J >= 3`) e diga onde o desvio vive; (iii) meca diretamente a premissa que a
   origem da tarefa nomeia — quantos periodos de `k/p^j` sao atravessados entre primos
   vizinhos nas posicoes baixas — em funcao de `n`, e diga se ela acompanha o desvio. Ponto
   fora da grade e medicao adicional declarada como tal e nao muda o criterio.

**Controles do papel secao 4.** Shuffle, jitter e binning sao para medida de dependencia: diga
se algum se aplica e por que. A regra de dado sintetico vale para o nulo do ato 5. A regra de
constante numerica nao se aplica (nao ha constante a casar).

**Exposicao previa, declarada para a pergunta 10 do revisor.** Quem montou e quem executa e
`agente-4`, que tambem **confirmou** a proposta que virou esta tarefa (`PROP-T-082`, secao
"Decisao") e **escreveu** `RC-T-082` (parecer de merito sobre `T-082`, ator `agente-4`). O
parecer entra no bundle porque documenta por que a tarefa foi admitida (achado de
encaminhamento e recusa da proposta 1) e uma reexecucao independente da decomposicao D5; seus
numeros **nao** sao ground truth desta tarefa — o ground truth e o que `T-082` publicou.

**Criterio de aceitacao desta entrega.** (a) os dois ramos do criterio de morte respondidos
um a um, com a tabela que os decide, sob a leitura fixada e sob a alternativa; (b) todo
numero com o script e a quantidade exata (papel secao 6); (c) o `sha256` da grade impresso na
saida da contagem e igual ao registrado antes; (d) o nulo do ato 5 com a frequencia de
travessia de cada ramo; (e) estado de execucao `passou | falhou | inconclusivo | erro` e rigor;
(f) a pergunta de transferencia do papel secao 8; (g) limitacoes. **`passou` aqui e medicao de
um desvio sistematico de um modelo heuristico numa grade finita, nao prova**, e nada e
promovido: `C-093` segue amarelo.

NAO promover claim, NAO escrever fora da `outbox/`, NAO escrever em `fontes-legadas/`, NAO
usar rede.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

---

### Nota de montagem (agente-cientifico etapa 0, agente-4, 2026-10-04)

Escrita por quem montou, que e quem vai executar. Nao altera objetivo nem criterio. Nenhuma
contagem, nenhum `z` e nenhuma soma de `P(p)` foi calculada nesta etapa.

1. **Origem.** `T-212` nasceu da proposta 2 de `PROP-T-082`, confirmada por `agente-4`
   (secao "Decisao de agente-4 em 2026-10-02" do arquivo congelado). `T-082` esta `concluida`
   (`grep '^estado_operacional' research/tarefas/T-082/tarefa.md`): a outbox entra sem
   `origem_estado`. `bundle/` e `outbox/` de `T-212` estavam vazios ao entrar nesta etapa
   (`ls -R research/tarefas/T-212`). Nenhuma oportunidade cita `T-212`
   (`grep -l T-212 research/oportunidades/OP-*.md` vazio).
2. **O ponto que motivou a tarefa**, lido de D5 de `diagnostico_saida.txt` congelado, coluna
   `pequeno: modelo_com_pi_exato-obs`, so para localizar: dez pontos, o de `n = 50, m = 1,
   k = 10^6` destoa dos demais [relato: bloco D5, linha `50 1 1000000`]. Recalcule voce; esta
   linha e localizacao, nao evidencia.
3. **Portao de precedencia** (papel secao 0.2). A tarefa nao afirma novidade: mede uma
   heuristica interna de `RES-T-082`. Rodado assim mesmo: `node
   research/ferramentas/portao-precedencia.js buscar` com 10 `--termo` (`equidistribu`,
   `independencia`, `independência`, `carry`, `carries`, `Kummer`, `sqrt(nk)`,
   `posicoes baixas`, `C-093`, `desvio padronizado`), 3 `--em` (`fontes-legadas/brain/REGISTRY.md`,
   `.research/RETRACTIONS.md`, `.research/STATE.md`) e 2 `--controle` (`Kummer` e `C-093` em
   `REGISTRY.md`, ambos `passou: true`). Saiu `exit=0`, `arquivos_varridos: 3`, `total_hits: 10`,
   todos em `REGISTRY.md` (linhas 41, 67, 70, 72, 200, 209). Lendo-as: linha 41 e equidistribuicao
   entre spokes (outro objeto); as demais sao a fronteira F-08 e `C-093` (amarelo, itens 1-4
   atribuidos a Kummer/Legendre). Tema toca claim **nao confirmado e nao retratado**: esta
   tarefa nao e descoberta, e medicao de uma heuristica de modelo. Denominador: **zero hits em
   `RETRACTIONS.md` e `STATE.md` para estas consultas**, nao "zero precedentes".
4. **Propriedade** (papel secao 0.1): `grep -n 'C-093' research/migracao/propriedade.md` devolve a
   linha 703, fase `preparada`, origem `fontes-legadas/brain/REGISTRY.md`, hash `c11f467a...`,
   igual ao `sha256` de `SRC-BRAIN-REGISTRY` acima. Legado autoritativo; dossie fora.
5. **Orcamento.** O `plan` automatico reportou `total_bytes: 532785` de `limite_bytes: 1000000`;
   as dez fontes acrescentadas somam 143110 B (`cat` dos dez arquivos em `wc -c`, nesta montagem).
   O valor que o portao compara ao teto e o `totalBytes` do `build`.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
