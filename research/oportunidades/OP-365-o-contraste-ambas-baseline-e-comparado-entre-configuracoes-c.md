---
id: OP-365
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: RC-T-096
papel_alvo: planejador
criado_em: 2026-08-24
medido_em:
  - research/tarefas/T-096/bundle/instrucoes.md@7f1b99fd7a43
atualizado_em: 2026-09-01
---

# OP-365 — o contraste ambas-baseline e comparado entre configuracoes cujos minimizadores estao a ate 0.1193 em theta (10^8): medir o contraste com theta casado para excluir que a mudanca do contraste seja consequencia da relocacao do minimo

> Aberta por `RC-T-096`, secao *Explicação rival*. E a explicacao rival que aquele parecer
> construiu e **nao** conseguiu excluir sem corrida nova — por isso vira oportunidade e nao
> bloqueio (papel `revisor-critico` §10).

## Oportunidade

`ambas - baseline` e a separacao entre duas curvas `CV` avaliada **no minimo** de cada uma.
`T-096` compara essa separacao entre duas configuracoes de janela cujos minimos estao a ate
`0.1193` em `theta` — logo a mudanca do contraste pode ser consequencia da **relocacao do
minimo**, e nao evidencia de que a contagem de janelas carregue informacao sobre a
nao-monotonia.

## Por que vale

**O que foi medido em `RC-T-096`**, recomputado das saidas anexadas a `T-096/outbox/tabelas/` e
da tabela congelada em `T-096/bundle/instrucoes.md`, secao *O que ja esta medido* — zero corrida
nova:

| escala | deslocamento do **nivel** `theta(baseline)` | deslocamento do **contraste** (`T-096:resultado` §6.1) | razao |
|---|---|---|---|
| 10^6 | `0` (no-op) | `4.000001e-11` | n/a |
| 10^7 | `+7.5110e-03` | `-6.7217e-05` | **112x** |
| 10^8 | `+1.1934e-01` | `-3.4264e-03` | **35x** |
| 10^9 | `+6.1464e-02` | `+8.2744e-04` | **74x** |

Nas **tres** escalas em que o criterio de morte de `T-096` marcou `FORA`, restringir `CV` as 4
janelas comuns deslocou o minimizador de 35 a 112 vezes mais do que deslocou o contraste. A 10^8
`theta(baseline)` foi de `0.836419593` (livre) para `0.955760474` (restrito).

**Por que isso e uma explicacao rival e nao so um numero a mais:** duas curvas proximas tem
separacoes diferentes em pontos diferentes do espaco de parametros. Comparar a separacao medida
em `theta = 0.8364` com a separacao medida em `theta = 0.9558` nao isola o efeito da contagem de
janelas — mistura-o com o efeito de estar noutro ponto da bacia. `T-096:resultado` §0 conclui que
*"a contagem de janelas explica alguma coisa"* a partir exatamente dessa comparacao.

**Por que nao se resolve com o que ja esta em disco:** as curvas densas guardadas nas saidas
cobrem `+/- 5.0e-4` em torno do minimo **restrito** (receita de curvatura de `T-094:resultado`
§7, janela fixa em `alpha` de `RC-T-093` Achado 1). O minimo livre de 10^8 esta `0.1193` fora
dessa janela, ou seja `~239` larguras de janela. Nao ha como avaliar la sem rodar.

**O que se perde ao nao fazer:** a linhagem segue lendo `ambas - baseline` restrito contra
`ambas - baseline` livre como se fossem a mesma quantidade medida sob duas condicoes, quando sao
a mesma quantidade medida em dois **lugares**. Toda tarefa que herdar a comparacao herda o
confundimento — e `T-098` ja nasceu byte a byte igual a `T-096`.

## Custo estimado

Ordem de grandeza: as corridas de `T-096` ja produzem o minimo restrito; o que falta e avaliar
`CV` (as duas variantes, os dois conjuntos de janelas) num `theta` **comum** por escala. Se a
avaliacao puder ser feita como varredura densa em torno de **ambos** os minimos, e uma corrida
por variante e escala com a janela de amostragem alargada — mesma ordem das 8 corridas do bloco B
de `T-096`, `~1h45m` a `~2h`, dominado pelas duas de 10^9. **O que a torna cara e so o 10^9**
(`6064.3s` e `6063.4s` por corrida, medidos em `T-096:resultado` §13); a 10^7 e 10^8 o custo e de
minutos, e ja decidiria o essencial, porque o 10^8 e onde a relocacao e maxima.

## Critério de morte

Morre se, com `theta` casado entre as duas configuracoes de janela, o contraste `ambas -
baseline` restrito reproduzir o contraste livre em cada escala dentro da resolucao numerica
medida por `T-096:resultado` §11 (`~2.5e-9`) — porque entao a diferenca de `T-096:resultado` §6.1
era inteiramente consequencia da relocacao do minimo, e a contagem de janelas nao contribui para
o contraste. Morre igualmente na direcao oposta se a diferenca sobreviver ao casamento de `theta`
com magnitude comparavel a de §6.1 (`3.4e-3` a 10^8, dentro de um fator 2), porque entao a
relocacao esta excluida como causa e a explicacao rival cai.

## Busca de duplicata

Buscadas as oportunidades abertas que tocam esta linhagem. `OP-332` (dependencia de escala) e
sobre a separacao entre `m2_ec_fast` e `m2_ec_logdetrend` cair por fator 2 entre 10^6 e 10^9 —
outro par de programas, outra causa, nao e esta. `OP-345` e sobre o sinal depender do modo de
detrending (`LINEAR`/`LOG`/`LOGFIT`) — outro eixo. `OP-339` e `OP-340` sao sobre a barra de erro
e o criterio de parada da secao aurea — instrumento, nao comparacao. `OP-364` e sobre o ponto de
10^6 do criterio de morte ser no-op — mesma entrega, achado distinto. `T-104` separa o residuo 3
(coeficientes de detrending ajustados sobre a faixa inteira) — e um dos tres residuos de
`T-096:resultado` §10, e nao toca a relocacao do minimo. **Nenhuma duplicata:** nenhuma delas
compara o **nivel** entre as duas configuracoes de janela.

## Decisão

**aceita, bloqueada.** Não é defeito de texto/registro consertável nesta rodada: é `tipo:
pesquisa` que exige corrida nova (varredura densa de `CV` num `theta` comum por escala, ordem de
1-2h de CPU dominada pelo caso 10^9, `T-096:resultado` §13) para excluir a explicação rival da
relocação do minimizador. Conferido em 2026-09-01: o achado (deslocamento do nível 35-112x maior
que o deslocamento do contraste nas três escalas em que `T-096` disparou `FORA`) está correto e
recomputado sem corrida nova a partir de `T-096/bundle/instrucoes.md`, mas a **oportunidade em si
só se resolve** gerando o dado que ainda não existe. Isso é trabalho de tarefa nova (pré-registro,
execução, revisão adversarial), fora do escopo desta rodada de conserto de defeitos — que não
cria tarefas nem roda `planejar.js`. Fica para o planejador avaliar a criação da tarefa.
