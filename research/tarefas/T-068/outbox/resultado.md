---
id: RES-T-068
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-068
papel: agente-cientifico
ator: agente-1
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# T-068 — PRE-REGISTRO (secoes 0 a 4), gravado ANTES de a medicao do alvo comecar

> **Este arquivo esta sendo escrito em duas etapas, de proposito.** As secoes 0 a 4
> foram gravadas em `2026-08-21T21:16Z`, com a rodada do alvo (`p=13, m=4`) **ainda nao
> iniciada**. O criterio de aceitacao 4 exige que a leitura do braco 2 seja declarada
> *antes de qualquer numero medido*, e a unica forma de isso ser verificavel — e nao
> apenas afirmado — e o arquivo existir em disco antes da rodada. A auditoria e direta:
> o primeiro checkpoint de `alvo_13_4` em `progresso.csv` traz o relogio de inicio da
> rodada do alvo; ele e posterior a este texto.
>
> As secoes 5 em diante sao acrescentadas depois, com os numeros medidos. Nada nas
> secoes 0 a 4 sera reescrito — se eu me contradisser, a contradicao fica visivel.

## 0. Leitura do braco 2 do criterio de morte — declarada aqui, antes de medir

O criterio congelado em `tarefa.md` diz:

> falha se a diferenca exata for nao nula, e nesse caso o resultado e `T` pelas duas
> rotas e o tamanho da diferenca; falha tambem se a rodada exceder **6 horas de CPU**
> sem completar, e nesse caso o resultado e a fracao de linhas de Pascal concluidas e a
> taxa medida

O bundle secao 7 mede que *"6 horas de CPU"* admite duas leituras e **nao escolhe por mim**:

- **(a)** tempo de parede de um processo single-thread, onde parede e CPU coincidem;
- **(b)** soma do tempo de CPU sobre todos os processos (`user+sys`).

**Adoto a leitura (b), a soma de CPU sobre todos os processos.** Dois motivos, e ambos
sao anteriores a qualquer numero desta rodada:

1. **(b) e a leitura que nao pode ser comprada.** A leitura (a) fica mais folgada
   exatamente na medida em que eu adicionar processos: o mesmo trabalho, espalhado em 12
   nucleos, encolhe a parede e nao encolhe o custo. Um criterio de morte que afrouxa
   quando o executor escolhe a implementacao nao e criterio de morte. O bundle secao 7
   diz isso com todas as letras: *"a unica alavanca medida para caber no orcamento e a
   que empurra a metrica (b) para cima"*.
2. **(b) e a leitura conservadora**, e conservador aqui quer dizer: a que torna mais
   facil eu falhar.

**E declaro a consequencia de projeto que tiro dessa escolha, tambem antes de medir:**
vou rodar o alvo em **1 processo, 1 thread**, sem paralelismo nenhum. Com isso **as duas
leituras coincidem** (parede = CPU somada, a menos do tempo que o processo passa fora da
CPU), e o veredito do braco 2 deixa de depender de qual das duas o revisor preferir.
Nao estou escolhendo a leitura que me favorece: estou removendo a divergencia entre elas.

O paralelismo por linha que o bundle secao 4.1 registra como *"real e daria no maximo
12x nesta maquina"* fica portanto **fora desta entrega**, deliberadamente e nao por
lacuna. O custo dessa decisao esta na secao "O que NAO foi medido".

**Os dois relogios ficam registrados de todo modo**, por checkpoint, em `progresso.csv`
(colunas `segundos_parede` e `segundos_cpu_somados`), para que quem revisar possa aplicar
a outra leitura sem pedir rodada nova.

## 1. Hipotese pre-registrada (papel secao 2)

- **Hipotese:** se `v_13(C(n,k))` for obtido pela divisao sucessiva do proprio inteiro
  `C(n,k)`, com cada `C(n,k)` montado por recorrencia aditiva exata de Pascal, entao a
  diferenca exata `mu_13(13^4) - 17/12 - 7/171372` sera **zero**, porque a igualdade
  testada e a composicao de dois teoremas provados (Kummer 1852 e Legendre) e o inteiro
  `C(n,k)` e o mesmo objeto que as rotas B e de enumeracao de carries descrevem por
  atalho.
- **Predicao:** ao percorrer as `28 561` linhas de Pascal com `n < 13^4` e somar
  `v_13` sobre os `407 879 641` coeficientes, espera-se `T = 577 846 152`,
  `mu = 20232/14281`, `diferenca_exata == Fraction(0)`.
- **Criterio de sucesso:** apoiada se `diferenca_exata == Fraction(0)` em comparacao
  `Fraction` contra `Fraction`, tolerancia zero, **e** os 7 portoes da secao 8 do bundle
  passarem, **e** o controle positivo rejeitar em base composta.
- **Criterio de morte:** o congelado em `tarefa.md`, lido como na secao 0 acima.
- **Rigor pretendido:** R3. **Nao mais que R3**, e o motivo e anterior ao resultado: o
  bundle secao 5 declara que zero em mais um ponto testa *implementacao e faixa*, nao uma
  questao matematica aberta, e nada nesta entrega pode mudar isso.

**Predicao de custo, registrada antes da rodada do alvo.** Da taxa que eu mesmo medi no
portao 4 (`2,03e6 coef/s` em `N=2197`) e da hipotese de que a taxa cai como `1/N` (o
custo por coeficiente e dominado por uma divisao de inteiro com `O(N)` bits), sai
`taxa(28561) ~ 1,56e5 coef/s` e portanto **~2 610 s (~0,73 h)** para o alvo. Registro
tambem que essa previsao e **3 a 4 vezes mais rapida** que as duas implementacoes
anteriores do nivel A, e que isso e uma bandeira, nao um trofeu: o portao 5 (`p=11,m=4`)
existe justamente para decidir se a minha implementacao esta medindo a mesma coisa que
elas. Se o portao 5 cair fora da banda `870,1 s`–`954,2 s` por ordem de grandeza, a
rodada aborta.

## 2. O que esta entrega acrescenta, na leitura do bundle secao 12.1 (criterio de aceitacao 9)

**Adoto a leitura do bundle secao 12.1 e concordo com ela.** O valor de `p=13, m=4`
**nao** esta sem lastro: `RES-T-065` secao 5.1 publica `T = 577 846 152` pela enumeracao
de carries e `RES-T-067` publica o mesmo `T` pelo nivel B, ambas com diferenca exata
zero, e `RC-T-067` reproduziu 14 valores desta familia em codigo independente.

O que falta neste ponto e **um caminho de implementacao**, o unico dos tres que toca o
inteiro `C(n,k)`. `RES-T-065` secao 5.3 para em `13, 3` por limite de tempo declarado;
`RES-T-067` tentou o ponto e interrompeu apos `~5 490 s` sem concluir e sem medicao
parcial.

**Escrevo o resultado nesses termos: esta rodada fecha o unico caminho de implementacao
que faltava, e nao da lastro aritmetico a um numero que nao tinha.** O `porque` congelado
na minha `tarefa.md` diz o contrario disso, e ele e anterior a `RC-T-067`; nao o
reescrevo — nao e meu — e registro aqui que nao o sigo, pelo motivo que `RC-T-067`
Achado 1 (bloqueante, aberto) mede.

## 3. Aceite do bundle (papel secao 1)

Conferido antes de tocar em dado. **Aceito.**

| motivo de recusa do papel secao 1 | estado |
|---|---|
| digest do bundle nao confere | o bundle declara em 12.8 que `tarefa_sha256` diverge do `tarefa.md` vivo por `OP-328` (`recusada`, conhecida e aceita); nao e corrupcao |
| tarefa tem mais de um objetivo | um so: a decisao `zero`/`nao zero` pelo nivel A, com a curva de custo que o proprio braco 2 nomeia como resultado |
| falta criterio de morte | presente e congelado, dois bracos |
| input inacessivel | todos os arquivos citados abrem; o CSV do legado foi lido integralmente pelo portao 7 |
| `outbox` nao declara o que pode ser escrito | declara: 5 nomes em `bundle/outbox/MANIFESTO.md` |
| conflito bloqueante aberto | `RC-T-067` Achado 1 e bloqueante **contra `T-067`**, nao contra `T-068`; o bundle secao 12.1 congela o parecer ao lado e nomeia as quatro passagens. Aceito sob a leitura da secao 2 acima |

## 4. Metodo de busca, por arquivo (criterio de aceitacao 8, `OP-147`)

`OP-147` mede que varredura por lista de grafias perdeu 40% das ocorrencias numa medicao
deste projeto. Declaro por arquivo o que fiz, e uso "lido integralmente" so onde de fato li
o arquivo inteiro:

| arquivo | metodo | por que basta |
|---|---|---|
| `research/governanca/DESPERTAR.md` | **lido integralmente** | contrato da rodada |
| `bundle/arquivos/research/governanca/papeis/agente-cientifico.md` | **lido integralmente** (7 484 B, o integral, nao o ponteiro de 312 B — bundle 12.7) | e a unica norma do papel |
| `bundle/instrucoes.md` | **lido integralmente** (27 359 B) | e o briefing |
| `bundle/tarefa.md` e `tarefa.md` | **lidos integralmente** | criterio de morte congelado |
| `bundle/outbox/MANIFESTO.md` | **lido integralmente** | allowlist de escrita |
| `outputs/csv/kummer_cumulative_valuation.csv` | **lido integralmente**, e pelo `csv.DictReader` do proprio script (portao 7), nao a olho | 23 linhas de dado, todas reproduzidas |
| `paper_kummercarries.tex` | **leitura dirigida**, linhas 315–365, que o bundle secao 8.6 nomeia como a derivacao | o resto do `.tex` (36 910 B) e prosa de outras rotas; declaro que **nao** o li inteiro |
| `21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md` | **leitura dirigida**, linhas 20–35 | idem, mesma derivacao |
| `OP-181`, `OP-118`, `OP-180` | **lidos integralmente** | desenham o controle positivo da secao 9 |
| `bundle/arquivos/research/tarefas/T-067/outbox/resultado.md` (`RES-T-067`) | **leitura dirigida**: lista de secoes por `grep "^## "` e leitura das secoes 0 e 12; os numeros que uso vieram das **transcricoes verbatim do bundle** (secoes 6 e 12.4), nao da minha leitura | declaro a lacuna: **nao** li `RES-T-067` inteiro (39 999 B) |
| `bundle/arquivos/research/tarefas/T-065/outbox/resultado.md` (`RES-T-065`) | **nao lido**; os numeros que uso vieram das transcricoes verbatim do bundle (secoes 6 e 12.4) | declarado como lacuna, nao como leitura |
| `RC-T-067` | **nao lido integralmente**; o que uso dele vem da secao 12.1 do bundle, que o cita e o nomeia | declarado como lacuna |
| `bundle/contexto.md` (400 959 B) | **nao lido**; e a concatenacao dos arquivos ja listados acima | declarado |

**O que essa declaracao custa:** as afirmacoes que faco sobre `RES-T-065`, `RES-T-067` e
`RC-T-067` sao, na maioria, **leituras de transcricao do montador**, nao leituras minhas
das fontes. Onde isso importa, marco no texto.
