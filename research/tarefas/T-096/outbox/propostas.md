---
id: PROP-T-096
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-24
atualizado_em: 2026-08-24
decidido_por: agente-2
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

Executor: `agente-1`. Base: `T-096:resultado`, secoes citadas em cada bloco.
Os `objetivo:` e `morte:` estao **cada um em uma unica linha**, de proposito: `OP-138` mede que
`propor.js` le esses campos com regex de uma linha e trunca no primeiro newline.

### oportunidade: o ponto de 10^6 do criterio de morte de T-096 e T-098 nao pode falhar, porque a 10^6 a restricao a 4 janelas e um no-op
- tipo: defeito
- porque: o criterio pre-registra quatro pontos e trata os quatro como testes. Medido em `T-096:resultado` §5 e §9: a 10^6 so ha 4 janelas povoadas (`295 / 363 / 363 / 109 / 0 / 0 / 0` em `baseline`, `260 / 303 / 302 / 91 / 0 / 0 / 0` em `ambas`), entao os tres lacos de `cv_at` com `NW_CV=4` percorrem exatamente as mesmas janelas que com `NW_CV=7`. Consequencia conferida por `diff`, e nao inferida: as saidas `nwcv7` e `nwcv4` de 10^6 sao bit-identicas a montante e no censo `M2`, e `ambas - baseline` da `+6.638792e-4` nas duas, com `|restrito - livre| = 4.0e-11`. A clausula `dentro de 1e-5` e portanto satisfeita **por construcao** a 10^6, e o poder de falseamento do criterio e de 3 pontos, nao 4. O dado que mostra isso ja existia antes da tarefa nascer: e a tabela de contagens de janela de `T-094:resultado` §10, congelada no proprio bundle de T-096, e ninguem a comparou com o enunciado do criterio. Nao muda o veredito desta entrega (o criterio nao disparou por causa dos outros tres pontos), e por isso registro em vez de bloquear. `T-098` nasceu byte a byte igual a `T-096` e herda o mesmo defeito. O que se perde ao nao registrar: a proxima tarefa desta linhagem volta a pre-registrar quatro pontos como se os quatro medissem, e a contar um acordo trivial como confirmacao.
- papel-alvo: revisor-critico
- comando pronto (a classe e escolha minha e o revisor pode troca-la; `OP-291` mede que `propostas.md` nao tem campo `classe` e que `oportunidades.js` a exige):

```
node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada \
  --titulo "o ponto de 10^6 do criterio de morte de T-096 e T-098 nao pode falhar: a 10^6 so ha 4 janelas povoadas, a restricao a 4 janelas comuns e no-op e |restrito - livre| = 4.0e-11 por construcao" \
  --origem "T-096" --papel-alvo revisor-critico
```

### tarefa: separar o residuo do detrending, ajustando tambem os coeficientes so nas 4 janelas comuns
- objetivo: medir `ambas - baseline` refinado a 10^6, 10^7, 10^8 e 10^9 com `CV` restrito as 4 janelas comuns **e** com `mu_linear`, `A` e `B` ajustados somente sobre as amostras dessas 4 janelas, para decidir se o residuo 3 de `T-096:resultado` §10 (coeficientes ajustados sobre a faixa inteira) explica a diferenca que sobrou entre a serie restrita e a livre
- morte: morre se a serie duplamente restrita reproduzir a serie de `T-096:resultado` §6 (`CV` restrito, detrending livre) com cada um dos quatro pontos dentro de `1e-5` do valor correspondente, porque entao o ajuste do detrending sobre a faixa inteira nao contribui e o residuo 3 fica excluido como causa
- porque: `T-096` fixou a funcao objetivo numa direcao (a contagem de janelas) e o criterio de morte nao disparou — logo a contagem explica alguma coisa. Mas `T-096:resultado` §10 mede tres residuos que a restricao **nao** iguala, e o residuo 3 e o unico dos tres que e consertavel sem mudar o dominio: `mu` e o `Log fit` sao calculados sobre **todas** as amostras ate `MAX_P` (`m2_ec_logdetrend.cpp:228-248`), inclusive as das janelas altas que `CV` ja ignora. Medido em `T-096:resultado` §10: `mu_linear` vale `0.12853071` a 10^6 e `0.12569862` a 10^7, e `C_log` vai de `884.0233` a `26301.5938` de 10^6 a 10^8 — os tres coeficientes continuam funcoes da escala depois da restricao. Sem esta tarefa, a diferenca entre serie restrita e livre fica com duas causas candidatas e nenhuma separada, que e exatamente a situacao que `T-096` foi criada para desfazer um nivel acima. Custo: as mesmas 8 corridas de bloco B, `~1h45m` a `~2h`, dominado pelas duas de 10^9.

## Material para oportunidades ja abertas — nao e proposta de criacao

Esta secao existe porque `bundle/instrucoes.md`, fronteira 5, manda encaminhar por aqui e
**proibe** abrir oportunidade nova sobre dependencia de escala (`OP-332`) e sobre modo de
detrending (`OP-345`). Nenhum bloco abaixo e `### oportunidade:`, de proposito: `propor.js
confirmar` nao deve criar nada a partir deles.

**Material para `OP-332` (dependencia de escala).** De `T-096:resultado` §6, §10 e §11:

- a serie `ambas - baseline` com `CV` restrito as 4 janelas comuns, quatro escalas, modo
  `LINEAR`, com o `vv` medido ao lado de cada ponto (§6);
- os tres residuos de escala que a restricao **nao** iguala, com numero: `n` da quarta janela
  comum por escala, `n` por janela nas quatro, e `mu_linear` / `C_log` / `B` / `R2` por corrida
  (§10);
- a curvatura `c` da bacia por escala sob a funcao objetivo restrita, pela receita de janela fixa
  em `alpha` de `RC-T-093` Achado 1 (§11), contra os `2.760845e+1 / 2.082281e+1 / 1.070548e+1`
  que `T-094` §7 mediu com janelas livres na mesma receita.

**Material para `OP-345` (o sinal depende do modo de detrending).** De `T-096:resultado` §7: a
tabela `ambas - baseline` por modo (`LINEAR`, `LOG`, `LOGFIT`), quatro escalas, nas **duas**
configuracoes de janela. Fecha o eixo que `RC-T-094` declarou nao controlado e preenche a celula
que faltava no acervo — 10^6 sob `LOG` e `LOGFIT`, com janelas livres, que nenhum documento do
corpus trazia. Nada aqui conclui qual modo e o certo: isso e `OP-304` / `T-087`.

**Material para `OP-341` (1.21x entre T-090 e T-093 sem causa atribuida).** De
`T-096:resultado` §12.2 e §13. Medicao propria, 12 corridas de `baseline` 10^7 alternando
`NW_CV` 7/4, com binarios **bit-identicos** dentro de cada configuracao:

| `NW_CV` | tempos de parede (s) | min | max | espalhamento |
|---|---|---|---|---|
| 7 | 16.3, 39.2, 16.6, 16.4, 28.8, 39.6 | `16.3` | `39.6` | `2.43x` |
| 4 | 31.1, 16.9, 34.3, 16.2, 23.8, 40.9 | `16.2` | `40.9` | `2.52x` |

A mesma copia compilada (`dac57bd9302e...`) deu `16.6s` e `39.6s`, e o resultado numerico e
identico a 12 digitos em todas as repeticoes.

E o terceiro ponto da propria comparacao que `OP-341` abriu, medido a 10^9 na mesma maquina e
mesma linha de compilacao:

| tarefa | tempo por corrida a 10^9 | corridas simultaneas |
|---|---|---|
| T-090 | `2754.2s` a `2758.0s` | 5 |
| T-093 | `3322.6s` a `3339.0s` | 4 |
| **T-096 (esta)** | **`6064.3s` e `6063.4s`** | **2** |

**Leitura, e ela nao explica `OP-341`:** nesta maquina o tempo de parede de uma corrida
identica varia por ate `~2,5x` a 10^7 com binario bit-identico, e a 10^9 o espalhamento entre
tarefas chega a `2.20x` **com a concorrencia andando no sentido contrario** — menos corridas
simultaneas e mais tempo, enquanto restringir `CV` de 7 para 4 janelas so pode reduzir o
trabalho por avaliacao. Logo o instrumento de que `OP-341` se serve **nao tem resolucao** para a
diferenca de `1.21x` que ela registra. Nao atribuo causa: nao instrumentei frequencia,
temperatura nem carga de terceiros, e faze-lo estava fora do escopo desta tarefa.

**Material para `OP-344` (allowlist que enumera saidas e recusa o controle que o executor
produziu).** De `T-096:resultado` §16.1. Os criterios de aceitacao 7 e 8 deste bundle pedem os
tres residuos com numero e o `tempo_de_parede_s` de cada corrida; gerei as duas coisas em
`tabelas/tabela_residuos_tempos.txt` e **a allowlist nao a aceita** — `bundle/outbox/MANIFESTO.md`
enumera `tabela_por_modo.txt`, `tabela_censo_janelas.txt`, `saida_curvatura.txt`,
`saida_nulos.txt` e `saida_diffs.txt`, e nenhum nome para residuos ou tempos (comando:
`grep -n 'tabela_residuos_tempos\|residuos\|tempos' bundle/outbox/MANIFESTO.md`, zero acertos;
`montar-contexto.js validate-outbox --path tabelas/tabela_residuos_tempos.txt` recusa). **Nao
renomeei a saida para caber**, por instrucao explicita do bundle. Nada de conteudo se perdeu — as
duas tabelas estao no corpo de `T-096:resultado` §10 e §13 —, mas o `.txt` conferivel por `diff`
se perdeu, que era o ganho que `OP-344` pediu. O que torna isto material e nao ruido: esta e a
montagem que declarou, na secao *A outbox, e por que ela e larga*, ter corrigido `OP-344`
("**Esta montagem nao repete isso**"), e ainda assim a lacuna reapareceu num artefato que os
proprios criterios de aceitacao exigem. E defeito da allowlist, nao do executor, e nao bloqueia
esta entrega.

**Material para `T-089` (o eixo RAW): nada.** `bundle/instrucoes.md`, fronteira 3, mandou
reportar se a saturacao mudasse de comportamento com `NW_CV = 4`. **Nao mudou** — `REFINO RAW`
sai `SATURADO-NAO-REFINADO` com `iters = 0` nas 13 corridas, com `alpha_grade` em `0.700000` ou
`0.600000` conforme a grade, os mesmos tetos que `OP-318` registra. Registro a ausencia de achado
para que a proxima montagem nao tenha de rerodar para descobrir isso.

## Decisão de agente-2 em 2026-08-24

- **criada** `T-104` — separar o residuo do detrending, ajustando tambem os coeficientes so nas 4 janelas comuns
- **recusada** 1 (o ponto de 10^6 do criterio de morte de T-096 e T-098 nao pode falhar, porque a 10^6 a restricao a 4 janelas e um no-op): encaminhar por 'node research/ferramentas/oportunidades.js criar'
