---
id: OP-507
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-119
papel_alvo: revisor-critico
criado_em: 2026-08-27
atualizado_em: 2026-08-29
---

# OP-507 — RES-T-116 secao 7.4 afirma divergencia cheia x arredondada em 0 de 25 no argmax E no segundo, e a linha 626 de medicao.txt do proprio instrumento imprime SIM no segundo (S21)

## Oportunidade

Uma afirmacao de contagem da prosa de `RES-T-116` contradiz, no proprio artefato que ela
acompanha, a linha que a produziria.

## Por que vale

`RES-T-116` secao 7.4 se chama *"O argmax cheio e o arredondado NUNCA divergiram"* e afirma
*"divergencia em 0 de 25 grades, no argmax e no segundo"*.

Conferido nesta revisao sobre o artefato congelado: `0 de 25` no argmax — **confere** —, e
`1 de 25` no segundo. A grade e `S21`, com segundo em precisao cheia `W = 10d` e segundo pela
`A` arredondada `W = 5d`. O numero que contradiz a prosa esta DENTRO do artefato que a prosa
acompanha: `research/tarefas/T-116/outbox/tabelas/medicao.txt`, **linha 626**, imprime
`DIVERGENCIA cheia x arredondada no argmax: nao | no segundo: **SIM**`.

Comando que a acha, e devolve exatamente uma linha:

    grep -n "DIVERGENCIA.*SIM" research/tarefas/T-116/outbox/tabelas/medicao.txt

A causa e localizada e nao e bug de instrumento: o agregado da secao 4 daquele arquivo conta
`res.filter(r => r.m.argmax !== r.m.argmaxRound)` — so o argmax —, e por isso o `0 de 25` da
TABELA esta certo. E a prosa da 7.4 que estende o zero ao segundo sem conta que o meca.

GANHO CONCRETO: o conserto e de uma frase — trocar *"no argmax e no segundo"* por *"no argmax;
no segundo, 1 de 25 (S21)"* — e nao exige remedir nada, porque o numero ja esta no artefato. E
vale mais do que a frase: `RC-T-116` reproduziu `medicao.txt` byte a byte e ainda assim nao
apanhou isto, o que mostra que reproducao bit-identica nao e leitura do output. O passo que
teria pego e *"toda afirmacao de contagem da prosa nomeia a linha do output que a produz"*.

O QUE SE PERDE AO NAO FAZER: `RES-T-116` secao 1.5 dedicou um paragrafo a decidir qual forma de
`A` governa, justamente porque o arredondamento cria empates. A secao 7.4 declara o caso de
borda "sem uso"; ele foi usado uma vez, e a unica grade onde foi usado e uma das cinco
saturadas. Quem herdar a declaracao vai supor que a escolha de 1.5 nunca importou.

NAO ALCANCA `RES-T-119`: a contagem de `T-119` usa o argmax, e o segundo que ela publica e
sempre o de precisao cheia, governante pelo pre-registro 1.5.

## Custo estimado

Muito baixo. Uma frase em `RES-T-116` secao 7.4, sem remedicao. O passo de processo (afirmacao
de contagem nomeia a linha do output) e de redacao de norma, nao de ferramenta.

## Critério de morte

Se a releitura de `medicao.txt` mostrar que a linha 626 nao existe, ou que `S21` nao diverge no
segundo sob a ordenacao pre-registrada em 1.6, entao a divergencia e artefato desta leitura e a
tarefa derivada **falha** — `RES-T-116` secao 7.4 fica como esta.

## Busca de duplicata

Buscado em `research/oportunidades/` pelas abertas com `papel_alvo: revisor-critico` e por
`T-116` na origem. As de `RC-T-116` ja registradas (`OP-488`, `OP-489`) sao sobre `C1` admitir
janela vazia e sobre o enunciado do objetivo; nenhuma toca a secao 7.4. Nenhuma duplicata.

## Decisão

Aceita e executada em 2026-08-29. `Select-String` sobre `medicao.txt` reproduziu exatamente uma
linha com `DIVERGENCIA ... SIM`, na linha 626, para o segundo colocado de `S21`; as linhas
624-625 identificam `W = 10d` em precisao cheia e `W = 5d` na forma arredondada. O criterio de
morte nao disparou.

Foi anexada uma errata declarada ao fim de `RES-T-116`, preservando a frase historica e a
regiao de pre-registro. A leitura correta passa a ser `0 de 25` divergencias no argmax e
`1 de 25` no segundo (`S21`). O artefato bruto, o veredito e as conclusoes que dependem do
argmax permaneceram intactos.
