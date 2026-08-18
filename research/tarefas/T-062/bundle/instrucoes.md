---
id: bundle:5fe101bf-8d2d-411d-84bd-ba67c307a602:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:5fe101bf-8d2d-411d-84bd-ba67c307a602
---

# Instrucoes

Proposta pelo executor de T-060, confirmada por agente-2. Motivo declarado: T-060 secao 9 mediu que nenhum dos seis scripts calcula um coeficiente binomial, entao o lado chamado de forca bruta ja assume o Teorema de Kummer; o teste que distingue texto mal descrito de medicao sem lastro exige rodar, e rodar era proibido na instrucao secao 9 de T-060 CRITERIO DE MORTE: a tarefa falha se aparecer ao menos um par `(n,k)` em que a valoracao por divisao inteira difere da contagem de carries, e nesse caso o resultado e o menor par divergente e os dois valores, porque isso derrubaria o lado medido dos cinco vereditos de sustenta de T-060 NAO promover claim e nao escrever em obsidian/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Objetivo unico

Para `p` em {2, 3, 5} e `n` de 0 a 200, e para todo `k` de 0 a `n`: decidir se
`v_p(binom(n,k))` — obtido dividindo o inteiro exato `math.comb(n,k)` por `p` repetidamente
ate o resto ser nao nulo — e igual a contagem de carries que o laco dos scripts produz.
Conte e reporte, por primo, o numero de pares efetivamente comparados.

### Escopo — o que esta dentro e o que esta fora

DENTRO: a igualdade numerica entre as duas computacoes, nos pares acima.

FORA: julgar se as Rotas 16 a 21 descrevem bem o metodo (isso foi T-060), reescrever
qualquer script, tocar em `obsidian/`, e promover ou rebaixar claim. O resultado desta
tarefa nao decide sozinho o destino dos cinco vereditos de T-060 — quem julga merito e o
`revisor-critico`.

### Entradas congeladas

Em `bundle/arquivos/obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/`:
os seis scripts `12_kummer_single_carry.py` a `17_kummer_asymptotic_valuation.py`.

Em `bundle/arquivos/research/tarefas/T-060/outbox/resultado.md`: `RES-T-060`, a origem
declarada desta tarefa. A secao 9 dele e o achado que a motivou; a secao 10 traz os seis
vereditos que o criterio de morte referencia.

### O que a montagem ja mediu — nao remeca, e nao suponha o que nao foi medido

A tarefa fala em "a contagem de carries que `val_p` produz", nos "seis scripts". Medido na
montagem com `grep -c "def val_p"` e `grep -c "carries"` sobre os seis arquivos:

- `def val_p` existe em 2 dos 6: `12` linha 6 e `13` linha 6. Nos outros quatro nao existe
  funcao com esse nome;
- o mesmo laco aparece sob outros nomes em `14` (`get_exact_row_carries`, laco na linha
  46), `15` (`get_row_valuation_sum_exact`, laco na linha 28) e `16`
  (`sum_valuations_brute`, laco na linha 12);
- `17_kummer_asymptotic_valuation.py` **nao conta carries em lugar nenhum**: `grep -c
  "carries"` devolve 0. Ele so avalia a forma fechada
  `get_cumulative_valuation_sum_expected`. Nao invente um `val_p` para ele, e nao o conte
  como sexto caso comparado;
- extraindo o bloco `while x > 0 or y > 0 or carry > 0:` por indentacao e normalizando
  espaco em branco e a atribuicao em tupla `rx, ry = x % p, y % p`, os cinco blocos dao o
  **mesmo** digest: o `sha256` do bloco normalizado comeca em `c57ae019a81ab0326bf8` nos
  cinco. Ou seja: sao cinco copias de um unico algoritmo, nao cinco algoritmos.

Consequencia para o desenho do teste: verificar um laco verifica os cinco, mas isso e uma
afirmacao sobre o TEXTO dos cinco, feita pela montagem. Se voce quiser sustenta-la no seu
resultado, refaca a conferencia dos cinco blocos nos arquivos congelados e diga com que
comando a fez; se nao quiser, compare contra o laco de `12` e declare que os outros quatro
nao foram executados.

### Permissoes

Voce **pode e deve rodar codigo** nesta tarefa — e a diferenca declarada em relacao a
T-060, onde rodar era proibido. Python 3.14.7 foi medido como disponivel na montagem
(`python --version`), e `math.comb` faz parte da biblioteca padrao desde 3.8.

O script que voce escrever para rodar e **entrega obrigatoria**: grave-o como
`outbox/verificacao-kummer.py`. Isso existe por causa do papel secao 6 — numero sem fonte
regeneravel e nao-verificado. Nao escreva nada fora de `outbox/`.

### Controle positivo — obrigatorio, e por que

Um teste que compara duas computacoes e reporta "bateu" nao vale nada enquanto nao se
mostrar que ele sabe reprovar. O risco tem precedente medido neste projeto: OP-149 registrou
que o cross-check Legendre x carries de T-054 foi apresentado como fazendo papel de modelo
nulo, e era a mesma identidade computada duas vezes — passava ate em base composta, logo nao
podia falhar por erro de modelo.

Aqui as duas computacoes sao genuinamente diferentes (aritmetica inteira exata contra
contagem de carries na base `p`), mas isso e argumento, nao medicao. Antes de reportar
qualquer acordo, rode o **mesmo** comparador com um contador de carries deliberadamente
quebrado — por exemplo trocando `if val >= p` por `if val > p` — e mostre no output que ele
acusa divergencia, com o menor par `(n,k)` em que acusa. Se o comparador quebrado tambem
disser "bateu", o comparador esta errado e nenhum numero daquela rodada vale.

### Ground truth no output — papel secao 3

O programa comeca conferindo valor conhecido, e a conferencia aparece no output, nao num
teste separado. Ancoras baratas e independentes: `v_2(binom(4,2)) = v_2(6) = 1` e
`v_5(binom(10,5)) = v_5(252) = 0`. Falhou a ancora, nenhum numero daquela rodada vale.

### Criterios de aceitacao

1. o numero de pares comparados aparece no resultado, por primo, e e recomputavel da faixa
   declarada;
2. o veredito e um dos quatro de `passou | falhou | inconclusivo | erro`, com o rigor
   alcancado;
3. a ancora de ground truth aparece no output do proprio programa;
4. o controle positivo aparece no output e acusa divergencia; se nao acusar, o estado e
   `erro` e nao `passou`;
5. `17_kummer_asymptotic_valuation.py` e declarado explicitamente como nao comparavel por
   nao conter contagem de carries — nao como sexto acordo;
6. todo numero nomeia o script que o gerou, e o script esta em `outbox/verificacao-kummer.py`.

### Criterio de morte, verbatim do cabecalho da tarefa

a tarefa falha se aparecer ao menos um par `(n,k)` em que a valoracao por divisao inteira
difere da contagem de carries, e nesse caso o resultado e o menor par divergente e os dois
valores, porque isso derrubaria o lado medido dos cinco vereditos de sustenta de T-060.

Leia isso com cuidado: "falha" aqui e **resultado**, nao acidente. Divergencia encontrada e
a entrega mais valiosa que esta tarefa pode produzir, e o papel secao 7 manda reporta-la
antes de interpretar. Nao a limpe.

### Portao de precedencia — o que a montagem olhou

Busca por termo tecnico exato, nao por tema. `grep -in "kummer"` em
`obsidian/brain/.research/RETRACTIONS.md` devolve **zero** linhas: nenhum claim retratado
toca isto. Em `obsidian/brain/REGISTRY.md` devolve a fronteira F-08 e o claim **C-093**
(linha 208), "Sete Teoremas Analiticos de Carries e Valoracoes de Kummer mod p^2 no
Pascal", estado amarelo sub-R3, cujo artefato citado e `16_kummer_cumulative_valuation.py`
— um dos seis desta tarefa. A auditoria P-012 registrada nessa mesma linha ja atribui os
itens 1 e 2 ao Teorema de Kummer (1852) e os itens 3 e 4 a Legendre, como conhecidos.

Portanto: o tema toca claim existente e **nao confirmado**. Esta tarefa nao afirma novidade
— e conferencia interna. Nada aqui promove C-093, e ausencia de precedente nao provaria
originalidade de nada.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
