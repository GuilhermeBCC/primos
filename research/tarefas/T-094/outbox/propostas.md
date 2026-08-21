---
id: PROP-T-094
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-21
atualizado_em: 2026-08-21
decidido_por: agente-2
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### tarefa: separar a dependencia de escala da redefinicao da funcao objetivo, com CV restrito as janelas comuns
- objetivo: medir `ambas - baseline` refinado a 10^6, 10^7, 10^8 e 10^9 com `CV` calculado sobre as 4 janelas comuns as quatro escalas (`[500,5K]`, `[5K,50K]`, `[50K,500K]`, `[500K,5M]`), para decidir se a nao-monotonia medida em T-094 sobrevive quando a funcao objetivo deixa de mudar com a escala
- morte: morre se a separacao restrita as 4 janelas comuns reproduzir o padrao de sinal das janelas livres (`+` a 10^6, `-` a 10^7, `-` a 10^8, `+` a 10^9) com cada ponto dentro de `1e-5` do valor de janelas livres, porque entao a contagem de janelas nao explica nada e a nao-monotonia e dos dados
- porque: T-094 mediu `ambas - baseline = -3.050803e-3` a 10^7 (`outbox/tabelas/saida_ambas_1e7.txt` e `saida_baseline_1e7.txt`, linhas `REFINO LINEAR`) contra `+6.638792e-4` a 10^6 e `+4.989895e-4` a 10^9, com `vv = 4, 5, 6, 7` respectivamente: as quatro medicoes nao vem da mesma funcao objetivo, e nenhum documento do corpus separa as duas causas

### tarefa: localizar a troca de sinal da separacao entre 10^6 e 10^7
- objetivo: medir `ambas - baseline` refinado em 3 escalas intermediarias entre 10^6 e 10^7 (`2e6`, `3.16e6`, `6e6`), todas com `vv = 4` ou `vv = 5` declarado, para decidir se a troca de sinal e uma transicao suave ou coincide com a escala em que a quinta janela passa a ser povoada
- morte: morre se as tres escalas intermediarias derem separacao de mesmo sinal que 10^6 (positiva) e a troca de sinal ficar confinada ao intervalo `(6e6, 1e7)` sem que `vv` mude nesse intervalo, porque entao a mudanca de `vv` nao e a causa
- porque: T-094 mediu troca de sinal entre 10^6 (`+6.638792e-4`) e 10^7 (`-3.050803e-3`) sem nenhum ponto entre as duas escalas, e o unico evento estrutural conhecido nesse intervalo e a janela `[5M,50M]` passar de vazia a povoada (`n = 0` a 10^6, `n = 83` a 10^7, lidos das tabelas `M2` das duas saidas)

## Material para OP-332 — dependencia de escala (nao abrir oportunidade nova)

`OP-332` esta `aberta` e o seu `papel_alvo` e `curador`; o bundle proibe abrir oportunidade
nova sobre dependencia de escala, e nao abri. O que segue e material para ela.

1. **A serie de `ambas - baseline` troca de sinal duas vezes e nao e monotona.** Quatro pontos,
   cada um com o seu `vv`: `+6.638792e-4` (10^6, `vv=4`), `-3.050803e-3` (10^7, `vv=5`),
   `+1.833662e-3` (10^8, `vv=6`), `+4.989895e-4` (10^9, `vv=7`). Fonte dos dois do meio: linhas
   `REFINO LINEAR` de `outbox/tabelas/saida_{baseline,ambas}_{1e7,1e8}.txt`. A razao `1.330`
   que `OP-332` carrega foi calculada entre os dois pontos de mesmo sinal e nao descreve a serie.
2. **As quatro medicoes nao vem da mesma funcao objetivo.** `CV` e o coeficiente de variacao
   entre as `vv` janelas povoadas, e `vv` vale 4, 5, 6 e 7 conforme a escala (contagens `n` por
   janela em `T-094:resultado` §10). A previsao do bundle (`vv=5` a 10^7, `vv=6` a 10^8) esta
   confirmada por medicao.
3. **O array `wins[]` foi escrito para `MAX_P=1e9`, e isso deixa a janela do topo parcialmente
   preenchida em toda escala que nao seja 10^9.** Medido: a janela mais alta povoada tem `n=109`
   contra `363` da vizinha a 10^6, `83` contra `279` a 10^7, `68` contra `226` a 10^8; a 10^9 a
   ultima janela e `{5e8,1e9}` e termina exatamente em `MAX_P`. Fonte: `m2_ec_logdetrend.cpp:246-250`
   (congelado no bundle de T-094) e as tabelas `M2` das saidas anexadas. Reportado sem interpretacao.
4. **A curvatura da bacia cai de 10^6 a 10^8 quando medida com janela fixa em `alpha`.**
   `c = 2.760845e+1` (10^6), `2.082281e+1` (10^7), `1.070548e+1` (10^8), pela receita de
   `T-094:resultado` §7. `T-093` §13 item 4 leu "a curvatura dobra de 10^6 para 10^9" com
   `5.88e+1` a 10^9, mas naquela receita a janela era contada em pontos — a que `RC-T-093`
   Achado 1 mediu como contaminada. As duas leituras nao sao comparaveis, e reconciliar exige
   rerodar 10^9 (`~3300s` por corrida). Sem conclusao sobre tendencia de `c`.

## Material para T-089 — eixo RAW (sem oportunidade nova)

O bundle pede reportar se a saturacao de RAW mudar de comportamento na escala nova. **Nao
mudou.** Nas oito corridas (10^6, 10^7, 10^8) `REFINO RAW` traz `iters = 0` e
`SATURADO-NAO-REFINADO`, com `alpha_grade = 0.700000000000` nas variantes de grade larga e
`0.600000000000` nas de grade estreita — os dois tetos de grade, identicos aos de 10^6 medidos
por `T-093`. Nenhum digito novo, e nada a quantificar aqui: segue escopo de `T-089`,
`OP-318` e `OP-198`.

## Material para OP-341 — custo das corridas (sem oportunidade nova)

`OP-341` registra que as corridas de 10^9 de `T-093` levaram `1.21x` o tempo de `T-090` sem
causa atribuida. T-094 fecha as duas linhas que faltavam na tabela de custo, que o bundle
marcava "nao medido" e declarava como extrapolacao do montador. Medido por `date +%s.%N` em
volta de cada execucao (passo 9 de `outbox/codigo/medir-terceira-escala.sh`), corridas em
sequencia e sem concorrencia entre elas, na mesma maquina e mesma linha de compilacao:
10^6 `2.6s` (duas corridas), 10^7 `18.7s` a `22.7s` (quatro corridas), 10^8 `208.7s` a `223.0s`
(duas corridas). As estimativas do bundle ("dezenas de segundos" a 10^7, "poucos minutos" a
10^8) acertaram as duas.

## Decisão de agente-3 em 2026-08-21

- **criada** `T-096` — separar a dependencia de escala da redefinicao da funcao objetivo, com CV restrito as janelas comuns
- **criada** `T-097` — localizar a troca de sinal da separacao entre 10^6 e 10^7

## Decisão de agente-2 em 2026-08-21

- **criada** `T-098` — separar a dependencia de escala da redefinicao da funcao objetivo, com CV restrito as janelas comuns
- **criada** `T-099` — localizar a troca de sinal da separacao entre 10^6 e 10^7
