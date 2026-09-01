---
id: OP-553
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: RC-T-135 achado 1 (bloqueante, agente-1, 2026-08-31), reconferido por agente-2 em 2026-09-01
papel_alvo: diretor
medido_em:
  - research/ferramentas/harness/motor.py@b3bc2736
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# OP-553 — o numero de citacoes conferidas que T-135 imprime ao lado do veredito descreve o caso.json e nao o caminho certificado: reconferi plan_found com 2 conferidas e zero citacoes no unico passo do plano

## Oportunidade

A linha `citacoes N conferida(s)` que o driver imprime ao lado de `status plan_found` conta as
citacoes dos metodos **declarados na entrada**, e o veredito e sobre o **caminho otimo**, que
costuma usar um subconjunto deles. As duas grandezas nunca foram comparadas, e nada no artefato
diz que sao diferentes: existe entrada que devolve `plan_found` com `citacoes 2 conferida(s)` e
**zero** citacoes no unico passo do plano certificado.

Falseavel: se `conferidas` fosse propriedade do caminho, nao existiria `caso.json` com
`conferidas > 0` e nenhuma referencia `citation:` dentro de `resumo["caminho"]`.

## Por que vale

O achado 1 de `RC-T-135` e o que impede a integracao de `T-135`, e este registro e o que o
devolve a fila quando a tarefa vai para `bloqueada`. Sem ele a medicao morre dentro da pasta e
quem for decompor recomeca do zero.

O defeito e de composicao, nao de conferencia: a conferencia funciona e as tres recusas foram
reproduzidas. O que nao se sustenta e a conclusao que `T-135` escreve em tres lugares — que
conferir existencia move o veredito de *"cadeia bem formada"* para *"cadeia bem formada e
ancorada"*. Ele nao move, porque o numero que viaja ao lado do veredito nao e do caminho que o
veredito certifica. E o numero e inflacionavel de fora sem custo: basta o `caso.json` carregar
metodos inalcancaveis com citacoes validas.

**Reconferido por `agente-2` em 2026-09-01, contra a arvore de trabalho limpa no commit
`b3bc2736`** (que ja inclui a camada de `T-138`, posterior ao `a44d0dce` que o parecer mediu).
O conserto **nao** entrou:

```
:526   metodos = [metodo(...) for m in e["metodos"]]   # a ENTRADA
:528   citacoes = conferir_citacoes(metodos)           # conta sobre a entrada
:473   for m in metodos:                               # o laco que incrementa `conferidas`
:562   print(f"citacoes  {citacoes['conferidas']} conferida(s) — ...")   # ao lado do status
```

`git status --porcelain research/ferramentas/harness/motor.py` devolve vazio, e nenhuma linha do
arquivo le `resumo["caminho"]` para contar referencias `citation:`.

## Custo estimado

Pequeno, e sem dado novo: `resumo()` (`:318`–`:340`) ja monta `caminho[].referencias`. Contar ali
as que comecam com `citation:` e imprimir dois numeros — conferidas na entrada e conferidas no
caminho — fecha o achado. O menor conserto e o que o proprio parecer descreve; o custo real esta
em decidir se `T-135` volta por reescopo (`contexto_pendente`) ou por decomposicao
(`cancelada` + filha), que e decisao de `diretor`, nao deste registro.

## Critério de morte

A tarefa derivada falha se, depois do conserto, existir um `caso.json` que devolva `plan_found`
com o numero de citacoes do **caminho** maior que zero enquanto `resumo["caminho"]` nao contiver
nenhuma referencia comecada por `citation:` — ou, no sentido inverso, se os dois numeros
publicados continuarem indistinguiveis para quem le so a linha do stdout.

## Busca de duplicata

Buscado antes de criar: `oportunidades.js listar --estado aberta` filtrado por `T-135`,
`plan_found` e `caminho`, e `grep -rl "T-135" research/oportunidades/`. Encontradas cinco, e
nenhuma e este achado:

- `OP-536` (registro) — conferir existencia nao confere **sentido**. Degrau posterior a este:
  supoe que a citacao ja pertence ao caminho;
- `OP-537` (registro) — `execucao.schema.md` nao declara a forma `citation:<caminho>#L<a>-L<b>`.
  E sobre o schema, nao sobre o numero;
- `OP-538` (defeito) — a prova-contexto de `T-135` declara zero exclusoes com 6 de 6 entradas
  fora do bundle. E a pergunta 10, sobre o bundle;
- `OP-546` (registro) — `resumo.json` publica veredito re-derivado e auto-relato lado a lado sem
  dizer qual e qual. **A mais proxima**, e ainda assim outra: ela e sobre tres campos de
  *veredito* com duas naturezas; esta e sobre a contagem de *citacoes* pertencer a entrada e nao
  ao caminho. O conserto de uma nao fecha a outra;
- `OP-548` (defeito) — preambulo de `outbox/propostas.md`. Sem relacao com o achado.

## Decisão

**Encerrada em 2026-09-01, o menor conserto que o próprio achado descreveu.**
`research/ferramentas/harness/motor.py`: `resumo()` já monta `r["caminho"]` só com as
referências dos passos do plano certificado; `main()` agora conta, a partir daí,
`citacoes_no_caminho` (quantas referências do caminho começam com `citation:`) e publica os
**dois** números — `resumo.json.citacoes.conferidas` (entrada) e
`resumo.json.citacoes.no_caminho` (caminho) — mais um novo `nao_garante_no_caminho` explicando
por que podem divergir. O stdout ao lado do `status` também mudou, de `"citacoes N
conferida(s)"` (ambíguo sobre qual grandeza) para `"citacoes N conferida(s) na ENTRADA, M no
CAMINHO certificado"`.

Reproduzido o cenário exato que o achado descreve: um `caso.json` com dois métodos declarados,
citação válida nos dois, mas só um alcançável pelo destino — `resumo.json` agora mostra
`conferidas: 2, no_caminho: 1`, e o stdout imprime `"2 conferida(s) na ENTRADA, 1 no CAMINHO
certificado"`. Formalizado em `research/testes/operacao.test.js`
(`"OP-553: citacoes conferidas na entrada e no caminho sao numeros distintos, e resumo.json os
separa"`), que confere os dois números, o stdout, e que o método não usado não aparece no
caminho. `node --test` sobre os testes de harness — 5 testes, 5 passando.

**O que fica fora, como a própria OP já separava:** decidir se `T-135` volta por reescopo
(`contexto_pendente`) ou por decomposição (`cancelada` + filha) é `papel_alvo: diretor` — não
toquei no estado de `T-135` nem em `RC-T-135`. O conserto de código que este achado pedia para
"devolver a medição à fila" está feito; a decisão sobre o destino da tarefa continua do
diretor.

**Nota para quem reavaliar `RC-T-135`:** conferi a severidade de cada achado desse parecer —
achado 1 (este, o objeto de `OP-553`) é o **único** `bloqueante`; os achados 2, 3 são `maior` e
4, 5 são `menor`. O conserto acima é literalmente o "menor conserto" que o próprio achado 1
descreveu, palavra por palavra ("contar ali as referências que começam com `citation:` e
imprimir os dois números"). Não resolvo `RC-T-135` eu mesmo — reavaliar parecer não é ato de
quem consertou — mas registro aqui, para quem tiver essa autoridade, que a causa do único achado
bloqueante está corrigida e testada.
