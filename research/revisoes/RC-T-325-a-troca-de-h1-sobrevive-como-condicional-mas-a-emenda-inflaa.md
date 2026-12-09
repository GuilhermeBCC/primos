---
id: RC-T-325
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-325
ator: sub-crit-v
severidade: maior
estado: resolvida
origem: revisao critica de T-325 (resultado_entregue)
criado_em: 2026-12-08T17:37:15-03:00
atualizado_em: 2026-12-08T17:59:31-03:00
---

# RC-T-325 — A troca de H1 sobrevive como condicional, mas a emenda infla a independencia e o rigor da conta de B, deixa sem fechar a epoca do codigo (determinavel) e duplica H2 em H1-c e H1-d

## Contrato e execução

Prometido (`tarefa.md`): decidir, por reexecução de `choleskyOk` em nós theta reais e por releitura, se C-114 pode trocar H1 (Higham) por (E) mais proveniência do `true`, e entregar o rascunho da emenda sem tocar o enunciado `ω(C1000.9) ≤ 114`.

Medido e regenerado por mim:

- A amostra de 44 nós é a declarada: `declaracao-amostra.txt` traz `2026-12-08T15:18:46-03:00`; a reexecução começou em `2026-12-08T18:19:37.639Z` (cabeçalho de `reexec.saida.txt`), isto é, 15:19:37-03:00.
- `ja72.json` tem 72 chaves distintas; 7 coincidem com `amostra.tsv`; a união dá 109 (`node -e` sobre os dois arquivos); `m` de 300 a 809.
- `grep -c "^NO "` dá 44; `grep "^NO" | grep -vc "certificado true | Cholesky refeita true"` dá 0.
- `LAB=<lab> node codigo/recalcular-B-tsv.js | diff - tabelas/recalcular-B-tsv.saida.txt` dá igual.
- `sha256sum codigo/*.js tabelas/* evidencia-emenda.md` bate com `resultado.md` §7.
- Reexecutei três nós (`153/957`, `99`, `299`; `REORT=1 ITMAX=3000 node arvore-c1000-reexecutar.js <chave>`): certificado `true`, Cholesky refeita `true`, λ e iterações iguais ao TSV.
- Refiz a prova (a)–(f) da Proposição e a fórmula de `B` do script (`lmax = (Y+1)/2 ≥ √Y`, `tr = n·d̂`, `Y = X(d̂ + nμX)`): não achei passo falso.

Os gatilhos de morte (1) e (2) não dispararam. O gatilho (3), por este parecer, também não: nenhum passo da Proposição nem da substituição caiu. Isso não é endosso; a lacuna está nos achados.

Gate de tautologia (§3 do papel): não se aplica, porque `B` é cota de erro, não fórmula fechada que pretenda descrever quantidade aritmética.

## Achados

**1. `maior` — a "independência" do código de `B` não existe, e a conta sobre o TSV real não acrescenta o que a emenda diz.**
A emenda (tabela de condições, linha "folga `d̂+1+B < a+1`") e `resultado.md` §3 dizem "código escrito por T-325, independente da forma de T-324" e "código novo". Mas `outbox/codigo/recalcular-B-tsv.js` repete quase verbatim `research/tarefas/T-324/outbox/codigo/recalcular-B.js`: mesmos nomes (`frac`, `plus`, `minus`, `times`, `potr`, `inv`, `dois`, `exato`) e a mesma linha `const eps = minus(X, um), Y = times(X, plus(d, times(times(N, mu), X))), lmax = times(plus(Y, um), frac(1n, 2n))`, só com `Xv` no lugar de `X` (conferido por `diff <(sed -n 14,22p T-324/…/recalcular-B.js) <(sed -n 17,20p T-325/…/recalcular-B-tsv.js)` e leitura dos dois). O `lmax = (Y+1)/2` não está no rascunho do lab §2 (está no script do lab e em `T-324/outbox/resultado.md`, linha 100). Logo "reproduz `7.410742e-9`" é a mesma fórmula rodando duas vezes, não confirmação independente.
Além disso, `B` é crescente em `n` (T-324 verificou para `n = 2..1000`, `recalcular-B.js`, linha de monotonia), então varrer 1055 pares `(a,m)` não acrescenta nada a `B(809)` e `B(771)`; "1055 pares" não são 1055 pontos de dados. A justificativa de R3 da emenda ("1055 pares `(a, m)` na conta de B, conferência de código independente") conta pontos que não existem.
Não invalida a cota (conferi a fórmula contra a prova). Invalida o texto que a vende como conferência independente.
Menor conserto: dizer que o script reaplica a fórmula de T-324 e do rascunho aos `(a,m)` do TSV (conferência de cobertura, não de fórmula); tirar "independente" e "código novo"; retirar os 1055 pares da contagem de pontos de rigor.

**2. `maior` — a época do código era determinável, o critério de aceitação pedia o número, e a emenda deixa "não determinado" e a ressalva sem tamanho.**
`tarefa.md` passo 2 exige declarar o número de nós cuja época de código não está no git. `resultado.md` §2 diz "não determinado" porque "o log não está no bundle". O conteúdo do log está rastreado no repositório: `git ls-files --error-unmatch research/labs/clique-maximo-espacos/experimentos/arvore-c1000/rodada-alvo115-log.txt` o acha (último commit `fa62b200`), e o `rodada-alvo115.log` original está em disco. Lendo-o:

- há três processos: o inicial; `=== retomada … 20:06:16` e `=== … 20:34:40` com `CONFIG 2026-12-03T23:34:41.119Z`;
- na terceira, após 50 nós a fila é 75158, logo ela partiu de fila 75208 (`node -e`: 75158+50 = 75208), isto é, de 106 linhas já gravadas (75314−75208 = 106) e rodou as demais;
- `stat -c %y theta-escala.js` dá `2026-12-03 20:32:47`, **anterior** ao reinício de 20:34:40 e ao único commit do arquivo (`git log --format='%h %ad' -- theta-escala.js`: `84df0996 2026-12-03 21:02:39`).

Pelos dois carimbos, a ressalva "código fora do git" tem tamanho pequeno (as 106 linhas iniciais, 96 delas "da época do código denso") e o terceiro processo carregou arquivo com `mtime` anterior ao commit. Isto é leitura de `mtime` (metadado), indício e não identidade de código, e deve ser escrito assim. A emenda, ao contrário, carrega a ressalva ampla e sem número no item 7, na tabela e nas Limitações. É também a pergunta 10 do papel: a seleção do bundle excluiu fonte que muda o tamanho da ressalva.
Menor conserto: contar as linhas anteriores a 20:34:40 pelo log rastreado, declarar o número, citar o `mtime` com o comando, rotular como indício.

**3. `maior` — H1-c e H1-d repetem H2, e o dossiê passa a ter duas condições para o mesmo fato com classificações e contagens diferentes.**
H2 (declarada "texto inalterado"): "a Cholesky de `choleskyOk` completou com a `M` armazenada simétrica, diagonal 1 e arestas 1". H1-c: "`M_ii = 1`, `M_ij = 1` em toda aresta" (base: leitura de `tetoTheta`, 31 nós). H1-d: "o `true` foi devolvido por **esta** `choleskyOk`, com este `t` e a `M` de `tetoTheta`". Mesmo conteúdo em três lugares; H2 cita 72 nós, H1-d 109, H1-c 31. O leitor não sabe o que exatamente condiciona o teto, e "H2 inalterado" é falso na prática (a base de H2 passa a ser parte de H1, e a conta de nós diverge).
Menor conserto: H1 fica só com (a) e (b); (c) e (d) entram no reforço de H2 (uma condição, uma base, um número de nós, a classe de conferência por parte).

**4. `menor` — a amostra não mira a menor folga e a emenda não diz.** Lendo `amostra.tsv`, o menor `a+1−λ` na amostra é 0.0137 (`node -e`, coluna `lambda_tsv`); o dossiê cita folga 0.0001 no nó `340/535`, que está em `ja72.json`, não na amostra. A frase "a amostra não é taxa" cobre o essencial, mas não diz que os nós de λ mais próximo do limite só entram pelos 72 anteriores. Conserto: uma frase.

**5. `menor` — o tempo do código denso (6 a 8 vezes o do TSV, `resultado.md` §6) é registrado como anomalia e não afeta o certificado; a hipótese "limitado por memória" é marcada como não medida.** Só registrar.

**6. `menor` — "`rodada-alvo115.log` não está em commit (`.gitignore:24`)" nas Limitações é verdade para o `.log` e falso se lido como "o conteúdo não está em commit"; `rodada-alvo115-log.txt` está (achado 2).**

## Explicação rival

A troca é neutra em solidez: H1 de Higham sai; entram H1-a (prova própria, R1, conferida por T-324 e `RC-T-324`), H1-b, H1-c e H1-d, com H2 e H3 mantidas, isto é, de três para seis condições nomeadas na contagem da emenda. A explicação mais barata para "44 de 44 e 72 de 72 `true`" é determinismo do mesmo código em ponto flutuante: é isso que a reexecução prova (λ e iterações idênticos até a última iteração em 44 de 44). Ela não prova que o `true` gravado em 2026-12-03 veio desse código, só que o código de hoje o reproduz. A emenda diz isso. A rival não excluída é que a troca substitui uma dependência bibliográfica por quatro dependências de ambiente e de proveniência; se isso é ganho, é juízo de política do dono, não refutação.

## O que não caiu

A prova (a)–(f); a fórmula e os valores de `B` (`7.410742e-9`, `8.231095e-9`); `folga/B` mínimo 1.3850e+4 e 1.5248e+4; a amostra declarada antes; a contagem 7/109 (37 novos); 44 de 44 `true`/`true`; a regra de não editar C-114; o `tipo_enunciado: afirmacao_condicional`; e a conclusão de que `ω(C1000.9) ≤ 114` não muda. Nada aqui invalida a entrega por inteiro. O que cai é o texto de independência, a contagem de pontos de R3, a ressalva sem tamanho e a duplicação de H2.

## Enunciado e classificação

Enunciado: `ω(C1000.9) ≤ 114` condicional a H1–H3, inalterado; sustentado como condicional. **Não é candidato a claim nativo novo** (C-114 existe): é emenda a C-114, e o integrador só a aplica depois de fechados os três `maior`.

Classificação proposta:

- `afirmacao_condicional` e `apoiado`: de acordo.
- `rigor: R3`: de acordo **somente** se a justificativa for reescrita sobre os 109 nós reexecutados (72 anteriores e 37 novos) e não sobre "1055 pares" nem "código independente". Sem a reescrita, a letra de R3 repousa em pontos que não são independentes, e o dossiê ficaria em R2.
- `tipo_mudanca: correcao`: aceitável como proposta, com a nota de que a troca altera o conjunto de hipóteses, não o `ω`. Se o integrador entender que isso muda o enunciado condicional, a classe é outra (`reclassificacao` ou `extensao`) e a decisão é dele.
- `originalidade: nao_avaliada`: de acordo.

## Oportunidades

- Contar, pelo log rastreado, as linhas theta anteriores a 20:34:40 e gravar o resultado no `.meta.md` do TSV (fecha a ressalva do achado 2).
- Gravar versão do Node e CPU no `.meta.md` das rodadas que alimentam certificado: já proposta pelo executor; não duplico.

Propostas do executor (`outbox/propostas.md`), todas as três recusadas com `propor.js confirmar --aceitar nenhuma`. Motivo: nenhuma tem critério de morte (a ferramenta as lista "SEM criterio de morte"), e eu não escrevo um por conta própria. A 1 é coberta pelo achado 2 e vira conserto da própria tarefa, não tarefa nova; a 2 já está registrada por `RC-T-324`; a 3 é registro sem decisão que dependa dela.
