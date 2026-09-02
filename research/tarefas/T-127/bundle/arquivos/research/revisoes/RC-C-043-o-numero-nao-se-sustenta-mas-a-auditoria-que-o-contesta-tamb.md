---
id: RC-C-043
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: C-043
severidade: bloqueante
estado: resolvida
origem: decisao das oportunidades abertas
criado_em: 2026-08-11
atualizado_em: 2026-08-21
---

# RC-C-043 — o numero nao se sustenta, mas a auditoria que o contesta tambem erra a conclusao

> `estado: resolvida` em 2026-08-21 pelo arquiteto, por ordem do dono de destravar os
> pareceres bloqueantes abertos. **Os dois achados bloqueantes foram enactados, cada um na
> superficie que o parecer nomeia.**
>
> **Achado 1** — o enunciado de `C-043` em `legacy/brain/REGISTRY.md` deixou de ser
> `R_crivo = -0.034` e passou a ser, na forma que o proprio parecer redigiu:
> *R_crivo(x) < 0 em todo x medido em [10^9, 10^18], crescendo monotonicamente em direcao a
> zero; a extrapolacao `L + a/ln(x)` sobre os 9 pontos com x >= 10^10 da L = -0,0289 (RMSE
> 6,5e-4), condicionada a exclusao declarada de x = 10^9*. Rigor sustentado declarado na
> celula: **R2**. `C-043` **nao foi retratado**, pelo motivo que o parecer da: cai o numero,
> nao o sinal.
>
> **Achado 2** — a linha de conclusao de `auditoria_r_crivo.cpp` foi corrigida. Ela imprimia
> *"AMBOS contradizem 'R_crivo -> -0.034'"*, e isso e falso para o ajuste de 9 pontos, cujo
> -0,0289 tem o mesmo sinal e a mesma ordem de grandeza. Agora imprime que so o ajuste de 10
> pontos contradiz, e que ele e o pior dos dois por ~30x em RMSE. **Recompilado e reexecutado
> nesta rodada** (`g++ -O2 -std=c++17`): reproduz +0,0341 em 10 pontos com RMSE 0,019508, e
> -0,028887 em 9 pontos — os mesmos numeros que a tabela deste parecer registrou. A ultima
> linha (*"ERRO DE SINAL no limite"*) permanece, porque continua verdadeira.
>
> As 84 entidades que fixavam o digest do `REGISTRY` foram recertificadas por
> `research/ferramentas/recertificar.js`; `validar.js` passa.
>
> **O que este parecer NAO resolve, e segue de pe:** o achado 3 (`maior`) — a exclusao de
> x = 10^9 decide o sinal e nao foi declarada como criterio previo, e separar *"converge para
> -0,029"* de *"cresce devagar sem limite"* exige pontos em x >= 10^19, que e **medicao
> nova**. Isso esta agora escrito na celula e continua sendo tarefa, nao conserto de texto.
> `OP-015` (a linha errada da auditoria) esta enactada aqui e pode ser encerrada por quem
> cuida da fila; `OP-010` e `OP-177` incidem sobre a mesma linha e nao foram avaliadas.

## Contrato e execução

`C-043` afirma **`R_crivo = -0.034`**, status `CONFIRMED`, evidência
`auditoria_r_crivo.cpp`. A auditoria ajusta `R_crivo = L + a/ln(x)` sobre 10 pontos medidos
(x = 10^9 a 10^18) e conclui, textualmente, que *"AMBOS contradizem 'R_crivo -> -0.034'"* e
que *"O relatório original tinha ERRO DE SINAL no limite!"*.

**Reproduzi os dois ajustes com os dados do próprio fonte, fora do C++:**

| ajuste | L (limite) | RMSE |
|---|---:|---:|
| 10 pontos | **+0,034148** | 0,0195 |
| 9 pontos (sem x=10^9) | **-0,028887** | 0,00065 |
| 8 pontos (controle) | -0,027486 | 0,00058 |

A lacuna entre o que a auditoria afirma e o que ela mede é o achado principal deste parecer.

## Achados

**1 — `bloqueante`. O `-0.034` do claim é `+0.034148` com o sinal trocado.**
A coincidência de magnitude é de cinco casas: `|+0,034148| ~ 0,034`. O número do claim não é
uma medição — é o limite do ajuste de 10 pontos, reportado com o sinal invertido. Nenhum dos
10 pontos medidos vale -0,034 (o mais próximo é -0,048).
*Menor conserto:* não há conserto que preserve o enunciado como está.

**2 — `bloqueante`. A auditoria erra a própria conclusão, e erra a favor de si mesma.**
Ela imprime que **ambos** os ajustes contradizem -0,034. O ajuste de 9 pontos dá
**-0,0289**: mesmo sinal do claim, mesma ordem de grandeza, ~15% de diferença. Só o ajuste
de 10 pontos contradiz — e é o pior dos dois por **30x** em RMSE, porque x=10^9 (-0,153) é
um outlier evidente contra o resto agrupado em -0,064 a -0,048.
*Menor conserto:* corrigir a linha de conclusão da auditoria. Registrado como `OP-015`.

**3 — `maior`. A exclusão do outlier decide o sinal e não é declarada em lugar nenhum.**
Manter x=10^9 dá limite positivo; removê-lo dá negativo. O sinal do resultado depende
inteiramente de uma escolha de modelagem que nem o claim nem a auditoria declaram como
critério prévio.
*Menor conserto:* declarar o critério de exclusão **antes** de reajustar, e reportar os dois
ajustes lado a lado como a auditoria já faz.

## Explicação rival

**A rival mais barata é que não há efeito nenhum a extrapolar.** Os 9 pontos de 10^10 a
10^18 variam de -0,064 a -0,048: oito ordens de grandeza em x produzem 0,016 de variação. Um
ajuste com RMSE 0,00065 sobre um intervalo tão estreito descreve bem os pontos sem que isso
signifique que a forma `L + a/ln(x)` seja a certa — qualquer função lentamente crescente
ajustaria.

**Não foi excluída, e não pode ser com os dados que existem.** Distinguir "converge para
-0,029" de "cresce devagar sem limite" exige pontos onde as duas formas se separem, e eles
estão fora do intervalo medido. É por isso que o achado 3 é `maior` e não `menor`: a
extrapolação carrega mais peso do que os dados suportam.

## O que não caiu

**O sinal negativo sobrevive.** Os 10 pontos medidos são todos negativos, e o ajuste
defensável (9 pontos, RMSE 30x melhor) extrapola negativo. A leitura de que `R_crivo` é
negativa e cresce monotonicamente em direção a zero está sustentada pelos dados.

**Logo, `C-043` não é retratável.** A retratação exigiria que a evidência derrubasse o
enunciado, e ela não derruba: derruba o *número*, não o *sinal*. Retratar aqui seria tão
impreciso quanto o `CONFIRMED` atual — na direção oposta.

Vale nomear o que isso desfaz: `OP-010` chamou este de "o achado mais grave da migração" e
descreveu o script como refutando o claim. Refuta o valor; corrobora o sinal. A redação
anterior foi corrigida.

## Menor conserto

O parecer deixa de ser bloqueante quando o enunciado passar a dizer o que os dados
sustentam e a incerteza que carrega. A forma mais barata, sem medição nova:

> `R_crivo(x) < 0` para todo x medido em [10^9, 10^18], crescendo monotonicamente em direção
> a zero; a extrapolação `L + a/ln(x)` sobre os 9 pontos com x >= 10^10 dá `L = -0,0289`
> (RMSE 6,5e-4), **condicionada** à exclusão declarada de x=10^9.

Isso é afirmação diferente de `R_crivo = -0.034`, e mais defensável. Rigor compatível: **R2**
— um único conjunto de 10 pontos, uma configuração, sem método independente.

Para chegar a R3 é preciso medição nova, e ela está registrada como tarefa: pontos em
x >= 10^19 onde os dois ajustes divergem o suficiente para serem distinguidos, mais o
critério de exclusão fixado antes de olhar o resultado.
