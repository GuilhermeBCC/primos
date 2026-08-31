---
id: RC-T-101
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-101
severidade: bloqueante
estado: resolvida
origem: T-101
criado_em: 2026-08-24
atualizado_em: 2026-08-31
---

# RC-T-101 — Nome livre seleciona silenciosamente a contagem-alvo

## Contrato e execução

**Prometido.** A `T-101` pede um gate que receba pela linha de comando uma
candidata declarada em JSON, avalie exatamente seus monomios racionais em
`q,a`, confronte-a com as contagens de cliques e reproduza como regressao as
oito linhas e os tres casos de representacao multipla da `T-095`. A entrega
conclui que o artefato pode suceder o teste embutido como instrumento
parametrizavel.

**Executado.** Rodei `node
research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js --regression`: o
processo terminou com codigo `0`, reproduziu as oito contagens declaradas e
marcou como `PASSOU` os tres controles de representacao multipla e os tres
controles de entrada invalida. Rodei tambem `node --check` no mesmo arquivo,
que terminou com codigo `0`.

**Lacuna.** O campo livre `name` nao e apenas rotulo: em
`gate-tautologia-cli.js:234-235`, ele seleciona silenciosamente qual coluna sera
usada como esperado. Somente o valor literal `c3` escolhe `row.c3`; qualquer
outro nome, inclusive um nome valido e documentado pela gramatica, escolhe
`row.c4`. Assim, a mesma candidata matematica recebe vereditos diferentes
quando apenas seu nome muda.

## Achados

### Achado 1 — `bloqueante` — renomear a mesma candidata muda o alvo e o veredito

Usei duas entradas com os mesmos tres monomios da formula de `c3`, mudando
somente `"name":"c3"` para `"name":"renamed"`. Os comandos foram:

```powershell
node research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js --candidate-json '{"name":"c3","terms":[{"coef":"1/48","q":3},{"coef":"-1/8","q":2},{"coef":"5/48","q":1}]}'
node research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js --candidate-json '{"name":"renamed","terms":[{"coef":"1/48","q":3},{"coef":"-1/8","q":2},{"coef":"5/48","q":1}]}'
```

O primeiro imprimiu `veredito: continua_valendo_em_nao_primo` e terminou com
codigo `0`; o segundo imprimiu `veredito: nao_reproduz_contagem` e terminou com
codigo `2`. `parseCandidate` aceita ambos os nomes pela expressao regular da
linha 49, enquanto `runCandidate` converte todo nome diferente de `c3` em alvo
`c4` nas linhas 234-235. A documentacao declara `name` como campo permitido,
mas nao declara essa semantica nem restringe o dominio a `c3|c4`.

Isso bloqueia a conclusao de que o gate e um sucessor parametrizavel seguro: o
resultado depende de metadado textual nao documentado, e erro de nome nao e
rejeitado — ele testa outra quantidade.

### Achado 2 — `menor` — `countOk` compara uma expressao consigo mesma

Em `gate-tautologia-cli.js:234-236`, `expected` recebe a coluna escolhida por
`candidate.name` e `countOk` recalcula exatamente a mesma expressao para
compara-la com `expected`. Logo `countOk` e sempre verdadeiro e `allCounts` nao
valida contagem alguma. A regressao separada confere as oito contagens contra
constantes, portanto este achado nao derruba por si so o criterio de morte; ele
apenas torna enganosa a aparencia de uma segunda conferencia dentro de
`runCandidate`.

## Explicação rival

**Rival mais barata:** a regressao passa porque suas candidatas embutidas usam
exatamente os nomes especiais `c3` e `c4`, e nao porque a interface generica
separe de modo robusto a candidata da quantidade confrontada. O teste de
renomeacao confirma essa explicacao: monomios e valores avaliados permanecem
identicos, mas o veredito muda porque o alvo oculto muda.

**Rival computacional:** o resultado poderia vir de aritmetica de ponto
flutuante ou de avaliacao de codigo arbitrario. Ela caiu na inspecao do
artefato: coeficientes passam por `BigInt` racional, os expoentes aceitos sao
somente `q` e `a`, e `rg -n "\\beval\\s*\\(|new Function"
research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js` nao encontra
mecanismo de avaliacao dinamica no arquivo entregue.

**Rival da representacao:** uma escolha de `(r,e)` poderia mudar a contagem no
mesmo `q`. Ela caiu nos tres controles executados pela regressao, que marcaram
`PASSOU` para `q=25`, `q=169` e `q=289`.

## O que não caiu

- A regressao reproduziu as oito linhas de `q=5,9,13,17,25,49,121,361` e
  terminou com codigo `0`.
- Os tres casos de representacao multipla exigidos pelo criterio de morte
  marcaram `PASSOU`.
- A avaliacao dos polinomios usa racionais exatos, e a gramatica rejeita campo
  de monomio nao autorizado e denominador zero.
- O controle independente de sintaxe por `node --check` terminou com codigo
  `0`.
- O defeito nao contesta as contagens reproduzidas quando os nomes embutidos
  sao exatamente `c3` e `c4`; contesta a seguranca e a semantica da interface
  parametrizavel entregue.
- Nenhuma afirmacao nova sobre fonte externa foi necessaria para este parecer.

## Menor conserto

Separar explicitamente rotulo e alvo. O JSON deve carregar um campo validado,
por exemplo `target: "c3" | "c4"`, e `runCandidate` deve selecionar a coluna
exclusivamente por ele, rejeitando alvo ausente ou desconhecido. `name` pode
continuar como rotulo livre sem efeito semantico. Como alternativa menor de
formato, restringir e documentar `name` a `c3|c4`, rejeitando qualquer outro
valor, tambem elimina a selecao silenciosa.

Acrescentar uma regressao que mantenha os monomios e o alvo fixos enquanto
troca apenas o rotulo, exigindo o mesmo veredito, e remover `countOk` ou
substitui-lo por comparacao contra uma fonte independente das contagens
esperadas.

## Oportunidades

O defeito e conserto direto da interface pedida por `T-101`; nao abre pesquisa
nova. Ele foi registrado como oportunidade de tipo `defeito` apenas para que o
fluxo possa devolver formalmente a tarefa bloqueada ao executor.

## Correcao posterior — OP-416

A versao de 2026-08-24 nomeava incorretamente `q=25,49,121` como os tres casos de
representacao multipla. `node research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js
--regression`, depois da regressao de `OP-415/OP-416`, fixa e mede os casos corretos:
`q=25,169,289`. A troca dos dois rotulos nao altera os achados 1 e 2 nem o estado resolvido
do parecer; apenas corrige quais corpos sustentam a afirmacao sobre representacoes multiplas.
