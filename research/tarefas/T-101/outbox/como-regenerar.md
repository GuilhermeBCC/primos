---
id: T-101.como-regenerar
tipo_documento: operacao.protocolo
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-24
atualizado_em: 2026-08-31
---

# Como regenerar a entrega de T-101

Execute a partir de `research/tarefas/T-101/outbox/` com Node.js:

```powershell
node codigo/gate-tautologia-cli.js --regression | Tee-Object -FilePath tabelas/saida-regressao.txt
```

O comando executa e imprime as duas candidatas abaixo, ambas recebidas pelo mesmo parser de
JSON de monomios racionais usado pela CLI:

```powershell
node codigo/gate-tautologia-cli.js --candidate-json '{"name":"c3","target":"c3","terms":[{"coef":"1/48","q":3},{"coef":"-1/8","q":2},{"coef":"5/48","q":1}]}'
node codigo/gate-tautologia-cli.js --candidate-json '{"name":"c4","target":"c4","terms":[{"coef":"1/1536","q":4},{"coef":"-23/1536","q":3},{"coef":"103/1536","q":2},{"coef":"-81/1536","q":1},{"coef":"4/1536","q":2,"a":2},{"coef":"-4/1536","q":1,"a":2}]}'
```

Contrato do JSON:

- topo: apenas `name`, `target` e `terms`; `target` e obrigatorio e aceita somente `c3` ou `c4`;
- cada termo: `coef` racional como string e expoentes inteiros nao negativos `q` e/ou `a`;
- qualquer outra chave e variavel nao autorizada;
- denominador zero, JSON invalido ou argumento ausente terminam com codigo diferente de zero;
- nao ha `eval`, `Function` nem decisao por ponto flutuante.

O veredito usa semantica existencial declarada: para cada `q`, ao menos uma representacao
`(a,b)` deve reproduzir a contagem-alvo. A saida informa `match=<n>` em cada linha e resume
`match/reps` nos casos de representacao multipla. A regressao fixa esses casos como
`q=25,169,289`: `c3` produz `2/2` e `c4`, cuja candidata publicada depende da representacao
nao trivial, produz `1/2`. Concordancia entre todas as representacoes e informacao relatada,
nao requisito de aceitacao.

Controles negativos usados:

```powershell
node codigo/gate-tautologia-cli.js
node codigo/gate-tautologia-cli.js --candidate-json '{"name":"x","target":"c3","terms":[{"coef":"1","p":1}]}'
node codigo/gate-tautologia-cli.js --candidate-json '{"name":"x","target":"c3","terms":[{"coef":"1/0","q":1}]}'
```

Os tres comandos devem terminar com codigo `1` e mensagem acionavel.
