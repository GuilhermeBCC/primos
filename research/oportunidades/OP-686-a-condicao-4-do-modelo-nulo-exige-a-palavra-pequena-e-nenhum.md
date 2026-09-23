---
id: OP-686
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: recusada
origem: T-077 (revisao critica RC-T-077-r5, sub-agente-1-af)
papel_alvo: agente-cientifico
criado_em: 2026-09-09
atualizado_em: 2026-09-23
medido_em:
  - research/tarefas/T-077/bundle/instrucoes.md@linha 152
  - research/tarefas/T-077/outbox/tabelas/saida_analise.txt@67acced16292
---

# OP-686 — a condicao 4 do modelo nulo exige a palavra pequena e nenhuma fonte define o limiar: em T-077 o mesmo criterio classifica 3,2e-4 como pequena e 3,867e-2 e 0,0415 como nao pequena, e o placar de duas contra tres que a entrega publica depende inteiramente desse corte nao declarado

## Oportunidade

A condicao 4 do modelo nulo, como escrita no bundle, e um teste sem limiar. `instrucoes.md`
linha 152, verbatim: *"Se a fracao de alvos nulos com contagem `>= n_real` nao for pequena, o
rotulo achado NAO e estrutura, e o resultado tem de dizer isso com essa palavra."* A palavra
"pequena" nao recebe valor de corte nem no bundle nem no criterio de sucesso que o executor
pre-registra a partir dela (`outbox/resultado.md` secao 1, condicao 2, verbatim: *"fracao de
alvos nulos com contagem `>= n_real` pequena"*). `grep -n -iE "pequena|limiar|threshold"` sobre
`bundle/instrucoes.md` devolve a linha 152 e **nada mais**.

E o proprio papel congelado no bundle exige o contrario. `bundle/papel.md` linha 301, verbatim:
*"**Criterio de sucesso:** apoiada se [metrica] atingir [limiar]"*. O molde tem a lacuna
`[limiar]` e o pre-registro a preencheu com um adjetivo. O defeito tem, portanto, dois lados: o
bundle pede a palavra sem dar o corte, e o executor instanciou o molde sem fecha-lo.

Consequencia medida em T-077: a secao 8 da entrega publica uma tabela de **cinco** leituras da
condicao 2 com uma coluna de veredito por leitura, e o resumo executivo republica o placar
*"duas dizem pequena e tres nao"*. As fracoes classificadas sao, da saida congelada:

| fracao | fonte congelada | veredito que a entrega da |
|---|---|---|
| `8,421e-6` | `saida_analise.txt` linha 246 | pequena |
| `3,200e-4` | uniao restrita a censo <= 13, bloco regeneravel da secao 5.3 | pequena |
| `3,867e-2` | `saida_analise.txt` linha 248 | nao pequena |
| `0,0415` | `saida_analise.txt` linha 191 | nao pequena |

O corte que separa as duas colunas cai em algum ponto entre `3,2e-4` e `3,867e-2` — duas ordens
de grandeza de intervalo — e nenhuma fonte o fixa. Sob um corte de 5 por cento, convencao comum,
as quatro seriam "pequena" e o placar viraria cinco a zero; sob `1e-3`, tres a duas; sob `1e-4`,
uma a quatro. O placar publicado nao e medicao, e sim um julgamento posterior a medicao, e ele
nao esta declarado como tal.

Isto e distinto de `OP-653`, que mede que a condicao 4 agrega a UNIAO sobre `L` e nao distingue
especificidade. `OP-653` ataca **qual numero** entra na comparacao; esta ataca que **nao existe
numero contra o qual comparar**. Os dois defeitos sao independentes: consertar a especificidade
sem fixar o limiar continua devolvendo um veredito nao reproduzivel, e fixar o limiar sem
consertar a especificidade continua comparando o evento errado.

## Por que vale

O desenho de varredura de T-077 e herdado: `T-078` nasce dele, e a secao 11 da propria entrega
nomeia `T-050` e `T-053` como frentes com o mesmo formato. Enquanto a palavra "pequena" nao
tiver corte, qualquer varredura futura fecha com um veredito que outro ator, olhando os mesmos
numeros, pode inverter sem errar nenhuma conta — e a divergencia nao tem como ser resolvida por
medicao, que e exatamente a situacao que o fluxo existe para evitar. Ja custou voltas: a secao 8
de T-077 foi reescrita em tres passagens consecutivas em torno de qual leitura da condicao 2
governa, e nenhuma delas podia terminar, porque a pergunta "essa fracao e pequena?" nao tem
resposta no material pre-registrado.

Nao fazer mantem o custo: cada varredura paga de novo o mesmo ciclo de devolucao formal sobre
uma palavra.

Ganho concreto: o texto do bundle passa a exigir que o executor **declare o corte antes de
medir** (e nao um valor universal imposto de fora, que seria outro defeito), e a condicao 4 vira
verificavel por quem le a saida.

## Custo estimado

Baixo, e e de texto. Uma linha no gerador de `instrucoes.md` que obrigue o passo 4 a exigir
limiar declarado no pre-registro, mais a checagem correspondente em quem confere o rito. Nao
exige remedir nada: as saidas congeladas de T-077, T-053 e T-050 ja publicam as fracoes, e
reclassifica-las e aritmetica.

## Criterio de morte

Falha se, varrendo as tarefas ja entregues que rodaram condicao 4 (`T-050`, `T-053`, `T-077`), o
limiar estiver de fato fixado em alguma fonte pre-registrada — bundle, `AGENTS.md`, papel do
`agente-cientifico` ou `tarefa.md` — que eu nao encontrei, porque entao o defeito e de leitura
minha e nao do instrumento, e a correcao e apontar a fonte em vez de mudar o texto.

## Busca de duplicata

Busquei antes de criar, e registro o que achei e por que nao serve:

- `OP-653` (aberta, mesma origem T-077) — mede a **especificidade** do agregado da condicao 4
  (`E-nAvsNE` responde por 90,5 por cento da uniao), nao a ausencia de limiar. Distinta, e
  declarada acima;
- `OP-235`, `OP-258` (ramo de criterio inalcancavel por construcao) e `OP-259` (contaminacao do
  nulo por rotulo injetivo) — medem que o criterio **nao pode disparar**; esta mede que, quando
  ele dispara, nao ha regra que diga em que lado. Complementares, nao a mesma;
- `OP-194` (encerrada) — "criterio de morte de T-067 fala em faixa aritmetica sem nomear a
  coluna, e as duas leituras do mesmo texto dao vereditos opostos". E a mesma **classe** de
  defeito (texto normativo sem referente medivel), em outro alvo e ja encerrada; cito como
  precedente, nao como duplicata;
- `OP-104`, `OP-132`, `OP-167`, `OP-184`, `OP-190`, `OP-201`, `OP-226` — todas sobre criterio de
  morte, nenhuma sobre o limiar da condicao 4 do modelo nulo;
- `grep -ril "sem limiar|limiar numerico|palavra pequena|nao define limiar" research/oportunidades/`
  devolve so `OP-382`, que e sobre comparador de igualdade em verificacao Kummer. Nao serve.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: evidência movida desde a medição, e o conteúdo já está num parecer aberto.** `planejar.js` recusa na triagem de máquina: `research/tarefas/T-077/bundle/instrucoes.md` mudou depois do `medido_em` da OP (`node research/ferramentas/planejar.js --ator planejador-g1`, lista `recusadas`). Além disso, o corte não declarado de "pequena" é o objeto de `RC-T-077-r7` (`estado: aberta`, `severidade: maior`, título "a razão publicada do inconclusivo depende do corte de pequen..."), que fica com a reentrega de `T-077`. Para voltar: reler e rodar `oportunidades.js gravar-medicao --id OP-686`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
