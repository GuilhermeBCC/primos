---
id: OP-693
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: DEC-011, licao 2 (teorema certo)
papel_alvo: planejador
criado_em: 2026-09-09
atualizado_em: 2026-09-09
---

# OP-693 — o gate de tautologia confere p nao-primo e nao confere se o teorema provado e o enunciado oficial do problema mirado: a disputa forcado vs nao-forcado de Navier-Stokes e o mesmo erro semantico em outra escala

## Oportunidade

**Enunciado falseável:** nenhum passo do rito de revisão crítica — `research/governanca/papeis/revisor-critico.md`
e `research/governanca/protocolos/revisao-critica.md` — obriga o crítico a **comparar o enunciado
efetivamente provado ou medido com o enunciado do problema que o claim diz atacar**, quando esse
problema tem enunciado externo oficial ou canônico. Falsifica-se exibindo o passo, com arquivo e
linha.

**Medido em 2026-09-09, a partir da raiz do repositório:**

```sh
grep -n -i "enunciado oficial\|problema aberto\|tautolog\|teorema errado\|enunciado exato" \
  research/governanca/protocolos/revisao-critica.md research/governanca/papeis/revisor-critico.md
# research/governanca/papeis/revisor-critico.md:78:## 3. Gate de tautologia — o que erro zero não protege
# (única linha; é o título do gate que testa p não-primo)

grep -n -i "enunciado" research/governanca/protocolos/revisao-critica.md
# 19 e 22 — a tabela de quando a revisão é obrigatória; nada sobre comparar com enunciado externo

grep -n -i "enunciado" research/schemas/evidencia.schema.md
# 24: alvo: <ID do enunciado>   25: tipo_enunciado: <valor canônico>   39: - `## Enunciado-alvo`
```

O schema de evidência tem a seção `## Enunciado-alvo` e o campo `alvo`, mas o alvo é um **ID
interno**, e nada exige que ele reproduza o enunciado externo verbatim nem que o crítico declare
**qual caso** dele foi atingido. São duas representações do mesmo fato — o que se provou e o que
se diz ter provado — que nada compara: daí a classe `divergencia-nao-comparada`.

**Por que esta é uma oportunidade e não um item de zeladoria, e foi criada com `--forcar-op`:**
o título nomeia arquivos de norma, e o roteador de `oportunidades.js` mandaria isto para a
zeladoria. Mas a zeladoria é de ator único e termina a rodada em zero, e mudar
`revisor-critico.md` é alteração de norma de governança — nível 2 do esquema de `T-176`
(`research/ferramentas/catraca-normativa.js:41-45`, entrega ainda em revisão) que responde à
direção de `DEC-010`, cobrado pelo rito de três rótulos distintos de `tarefas.js`. Só uma tarefa com parecer de mérito e
conformidade dá esse rito. O planejador tria; o conserto é de quem a tarefa designar.

## Por que vale

**Alinhamento à diretriz 1 (`DEC-009` §7), e é direto:** `DEC-011` §2.b define "resolvido" como
claim cujo `## Enunciado-alvo` **é** o enunciado oficial de um problema do milênio, ou um caso que
o enunciado oficial nomeia. Essa definição só é conferível se alguém, no rito, compara os dois
textos. Hoje ninguém é obrigado a fazê-lo, e a barra de `AGENTS.md` §2.5 não tem gaveta para
isso: a condição 1 regenera, a 2 olha bloqueantes, a 3 exige refutador que tentou — mas o
refutador não tem item de lista mandando conferir o enunciado — e a 4 é conformidade.

**O caso que motiva, em `DEC-011` §3 `[fonte externa]`:** o teorema da OpenAI atinge as
alternativas (C) e (D) do enunciado oficial de Navier–Stokes — alternativas que o próprio
enunciado nomeia e que **admitem** força externa suave. Pela letra, é caso nomeado. A disputa
"resolveu o problema errado" existe porque as manchetes disseram "resolveu Navier–Stokes" sem
nomear a alternativa, e o leitor comparou a prova com o espírito sem força de (A)/(B). O gate que
esta oportunidade pede produz exatamente as três linhas que faltaram: o enunciado oficial
verbatim; a alternativa atingida, (C) e (D); e o que o enunciado pede e a prova não dá — (A) e
(B) seguem abertas. Com essas linhas escritas não há disputa; sem elas, há.

**O precedente interno, que já custou um R3:** o lab `c7` caiu porque a "fórmula exata" valia em
`p` não-primo — identidade em `Z[p]`, não aritmética (`R-13`; `revisor-critico.md` §3 registra
*"custou um R3"*). O gate de tautologia nasceu disso e pega **esse** erro: a fórmula é vazia. O
erro desta oportunidade é o de um degrau acima: a fórmula é verdadeira e **responde a outra
pergunta**. Nenhum controle numérico pega isso, pela mesma razão que o §3 já escreveu: os dados
batem porque o objeto medido está errado.

**O que se perde ao não fazer:** um claim pode subir a barra dizendo "ataca RH" provando um
condicional, um caso, ou uma reformulação circular — que é o que `C-109` mediu sobre a rota de
entropia tensorial —, e o rito não tem o passo que o obriga a dizer o que falta.

**O menor conserto, para a tarefa avaliar e não para esta oportunidade decidir [juízo]:** um
*gate de enunciado* ao lado do gate de tautologia. Quando o claim nomeia problema externo, o
parecer `RC-*` traz três linhas: (1) o enunciado oficial **verbatim**, com fonte; (2) qual
caso, alternativa ou conjunto de hipóteses a prova atinge; (3) **o que o enunciado oficial pede e
a prova não dá**. O `## Enunciado-alvo` da evidência carrega (1) e (2). É um parágrafo de norma.
O risco é o de `DEC-009` §10 — virar recitação —, e o critério de morte abaixo existe para
medir isso.

## Custo estimado

**Pequeno em texto, médio em rito.** Um parágrafo em `revisor-critico.md` (e, se o integrador
quiser campo, uma linha em `evidencia.schema.md`), passando pelo rito de nível 2: executor,
crítico e integrador distintos. O que o torna caro é a **prova de que não é recitação**: aplicar
o gate a um claim existente que nomeia problema externo e obter uma linha (3) que diga algo — e
não "nada falta".

## Critério de morte

1. **Morre por refutação:** alguém exibe, com arquivo e linha, passo do rito que **já** obriga a
   comparação entre enunciado provado e enunciado externo. A medição acima devolve zero; se
   estiver errada, esta oportunidade encerra apontando a linha;
2. **A tarefa derivada falha** se o gate for acrescentado e, aplicado a um claim-teste que nomeia
   problema externo — o artigo 10 de `artigos/INDEX.md`, marcado *"NÃO SUBMETER"* porque o
   teorema-âncora já é conhecido, é candidato natural —, não produzir a linha (3). Gate que não
   acha diferença num claim que o próprio acervo já sabe que não resolve RH é recitação;
3. **A tarefa derivada falha** se o gate aceitar paráfrase do enunciado externo no lugar do
   verbatim com fonte. Paráfrase é onde a alternativa atingida desaparece: "resolveu
   Navier–Stokes" no lugar de "(C) e (D), com força suave".

## Busca de duplicata

Buscado em 2026-09-09:

```sh
grep -li -E "enunciado oficial|teorema provado|problema mirado|gate de enunciado|enunciado-alvo" research/oportunidades/OP-*.md \
  | grep -v '\.log\.md' | xargs -r grep -l -E '^estado: (aberta|aceita|em_tarefa|sem_desfecho)'
# OP-160  — casa na linha 50, que cita um campo "Status: Teorema Provado e Validado" de rota legada
#           num script que não mede; assunto diferente (validação empírica de script), não duplicata
# OP-691, OP-692 — mesma origem (DEC-011), complementares: prova formal e programa; não normam revisão
# OP-693 — esta

# vizinhas vivas do gate de tautologia, por "tautolog|Z\[p\]|identidade formal" (parecer de 2026-09-09):
# OP-350 [aceita] — o ramo (d) classifica teorema verdadeiro como tautologia quando o objeto existe fora dos primos
# OP-473 [aceita] — "não é identidade formal em Z[p]" é satisfeito por qualquer fórmula não-polinomial em p
# OP-286 [aceita] — o gate é obrigatório antes de R2+ e três entregas seguidas não o rodaram
# as três são sobre o gate de p não-primo; nenhuma sobre comparar com enunciado externo
```

`revisor-critico.md` §3 (gate de tautologia) é o vizinho, e é complementar: ele testa se a fórmula
é vazia; este gate testa se a fórmula responde à pergunta nomeada. `OP-691` (Lean) pega parte
disto por construção — o tipo do teorema obriga a escrever as hipóteses —, mas só para o que for
formalizado, e não dispensa o passo no rito.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
