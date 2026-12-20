---
id: T-104:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-104
ator: sub-wf1210-12
estado_execucao: passou
rigor_alcancado: R1
criado_em: 2026-12-20
atualizado_em: 2026-12-20
---

# T-104 — resultado

## 0. Resposta em uma linha

**O criterio de morte NAO disparou: com `mu` lido por R2, a serie duplamente restrita fica fora de `1e-5` de `T-096:resultado` §6 em 3 de 4 escalas.**
`mu_R2` nao e so "as mesmas amostras restritas": e **outro estimador** que `mu_R1`. `mu_R1 = S2/total_p` (razao global desde 0, o `mu` de `T-096`);
`mu_R2 = (s2r_ultima - s2r_primeira)/(pi_ultima - pi_primeira)` (incremento entre os extremos da uniao de janelas;
`codigo/m2_ec_logdetrend_dd.cpp` linhas 232-252). A 1e6 a restricao de janelas e no-op para `A` e `B` (baseline 1e6 identico a `T-096` em
`tabelas/tabela_coeficientes.txt`) e ainda assim `mu_R2` difere de `mu_R1` em 0.150% a 0.209% (§5.1). Duas conclusoes, com forcas diferentes:
(a) **mais forte, medida:** no modo LINEAR, ajustar `A` e `B` nas 4 janelas move `alpha_refinado` em **0** (12 digitos); `A` e `B` nao entram no LINEAR.
(b) **mais fraca, so localiza:** o deslocamento de 9.9e-6 a 2.4e-3 vem de `mu` (R2 contra R1, controle da §4). **O efeito de restringir as amostras as janelas
ficou separado do efeito de trocar o estimador? Nao: nao foi medido** (faltaria a razao global `S2/total_p` restrita as janelas, que nao foi rodada). Nao se
atribui o deslocamento "ao residuo 3" nem "a restricao de janelas"; atribui-se a `mu`, onde a mudanca de estimador e a restricao estao confundidas.
O controle que troca `mu_R2` por `mu_R1` reproduz `T-096` em 12 digitos nas 8 corridas, o que e verdadeiro por construcao (`mu_R1` e o `mu` de `T-096`) e
confirma o aparato; nao e medicao independente. Sobre o modo LOGFIT nao ha conclusao (§7). A pergunta restrita x livre esta em §3.1.
Estado: `passou` (execucao satisfez o criterio pre-registrado); isto nao e hipotese provada.

Fronteira (`AGENTS.md` §2.13): **instrumento**, nao avanco. Mede o proprio aparato de `T-089`/`T-096`; nenhum numero do estado
da arte publicado se move.

## 1. Hipotese, predicao, criterios

- **Hipotese:** se `mu_linear`, `A` e `B` forem ajustados so sobre as amostras das 4 janelas comuns, entao a serie
  `ambas - baseline` muda em relacao a `T-096` §6, porque o residuo 3 (coeficientes ajustados sobre a faixa inteira) contribui.
- **Criterio de morte (pre-registrado em `tarefa.md`):** a serie duplamente restrita reproduz `T-096:resultado` §6 com
  cada um dos 4 pontos a `<= 1e-5`.
- **Rigor pretendido:** R1 (execucao unica deterministica, reproduzida em 6 corridas).

## 2. Ground truth e reproducao

- `total_primos` impresso por cada corrida: 78498 (1e6), 664579 (1e7), 5761455 (1e8), 50847534 (1e9), os valores tabelados
  de `pi(10^k)` (`tabelas/tabela_tempos_digests.txt`).
- Digests de montagem conferidos pelo script (`codigo/medir-duplamente-restrito.sh preparar`): fonte
  `bcedb551...5547a`, apos patch `f35f49b1...ac6`, `dd.cpp` `1f79b077...6bf9` (cabecalho de cada `saida_dd_*.txt`).
- Reproducao: as 6 corridas `_repro` (1e6, 1e7, 1e8; baseline e ambas) diferem da primeira em **0 linhas** apos retirar cabecalho
  e tempos (`tabelas/saida_diffs.txt`, gerado por `codigo/analisar-dd.js`). Uma versao anterior desse arquivo (`git show HEAD:research/tarefas/T-104/outbox/tabelas/saida_diffs.txt`) mostrava 1393
  diferencas a 1e8 porque foi gerada com a `_repro` ainda incompleta; foi regenerada hoje. 1e9 nao tem `_repro`.
- Controle positivo do aparato: a mesma cadeia com `mu = mu_R1` reproduz `T-096` em 12 digitos (§4), o que so aconteceria se
  patch, restricao de janelas e grade estivessem identicos aos de `T-096`.

## 3. Serie duplamente restrita (leitura de mu = R2)

Fonte: `tabelas/tabela_serie_dd.txt` (`codigo/analisar-dd.js`). Quantidade: `alpha_refinado` da linha `REFINO LINEAR`,
`ambas - baseline`, **diferenca absoluta em alpha**; `|dd - restrito|` e diferenca absoluta contra `T-096` §6.

| escala | ambas-baseline (dd, R2) | restrito T-096 | `abs(dd - restrito)` | veredito 1e-5 |
|---|---|---|---|---|
| 1e6 | -1.042896e-3 | 6.638792e-4 | 1.707e-3 | FORA |
| 1e7 | -3.108128e-3 | -3.118020e-3 | 9.892e-6 | DENTRO |
| 1e8 | 8.138862e-4 | -1.592786e-3 | 2.407e-3 | FORA |
| 1e9 | 1.049717e-3 | 1.326425e-3 | 2.767e-4 | FORA |

3 de 4 fora; o ponto 1e7 esta a 0.989 da tolerancia, i.e. dentro por margem de 1.1%, e a diferenca nos dois lados
vem de `mu` (§4), sem separar estimador de restricao de janelas. Criterio de morte: **nao disparou**.

### 3.1 Restrito x livre (a pergunta do objetivo)

Fonte: `tabelas/tabela_comparacao_t096.txt` (coluna "livre T-094 §11", ja no outbox) e diferencas calculadas por mim com
`node -e` sobre os seis valores tabelados; quantidade: diferenca absoluta no contraste `ambas - baseline` de `alpha_refinado` LINEAR.

| escala | dd (R2) - livre | restrito T-096 - livre | dd (R2) - restrito T-096 |
|---|---|---|---|
| 1e6 | -1.707e-3 | 0 | -1.707e-3 |
| 1e7 | -5.732e-5 | -6.722e-5 | 9.892e-6 |
| 1e8 | -1.020e-3 | -3.426e-3 | 2.407e-3 |
| 1e9 | 5.507e-4 | 8.274e-4 | -2.767e-4 |

Leitura: a 1e6 o contraste restrito de `T-096` e o livre **coincidem** (diferenca 0), e a restricao de janelas e no-op (todas as
amostras ate 1e6 estao em `[5e2, 5e6]`); entao o deslocamento de 1.707e-3 ali nao vem da restricao do conjunto de amostras. Vem
da leitura R2 de `mu` (outro estimador, incremento entre extremos, nao so restricao de amostras). Nas outras tres escalas `|dd - livre|` e menor que `|restrito T-096 - livre|` (1e7: 5.7e-5 contra 6.7e-5; 1e8: 1.02e-3 contra
3.43e-3; 1e9: 5.5e-4 contra 8.3e-4), e a 1e6 e maior (1.7e-3 contra 0). Isto e leitura de quatro pontos de execucao unica e de uma
diferenca que, a 1e6, nao vem da restricao; nao sustenta a afirmacao de que a restricao dupla aproxima o contraste do livre.

## 4. Controle de leitura de mu (pos-hoc, nao pre-registrado)

Motivo: a 1e6 todas as amostras ate 1e6 caem na uniao `[5e2, 5e6]`, entao restringir os coeficientes quase nao muda o conjunto; a
diferenca de 1.707e-3 ali so pode vir da leitura de `mu` (R2 em vez de R1, a de `T-096`). Rodei o mesmo `dd.cpp` trocando apenas
`double mu = mu_R2;` por `double mu = mu_R1;` (`codigo/controle-mu-R1.sh`, 8 corridas, 1e9 inclusive). `T-096` usou
`mu_linear = 0.12853071` a 1e6 e `0.12569862` a 1e7, que sao os `mu_R1` impressos aqui.

Fonte: `tabelas/tabela_controle_muR1.txt` (`codigo/tabela-controle-muR1.js`).

| escala | baseline R1 == T-096 (12 dig) | ambas R1 == T-096 (12 dig) | ambas-baseline R1 | ambas-baseline R2 |
|---|---|---|---|---|
| 1e6 | sim | sim | 6.638792e-4 | -1.042896e-3 |
| 1e7 | sim | sim | -3.118020e-3 | -3.108128e-3 |
| 1e8 | sim | sim | -1.592786e-3 | 8.138862e-4 |
| 1e9 | sim | sim | 1.326425e-3 | 1.049717e-3 |

Leitura do codigo (`dd.cpp` linha 267, `lin = s.s2r - mu*pi_x`), nao comando: o modo LINEAR usa so `mu`; `A` e `B` entram
apenas no modo LOGFIT. O controle e consistente com isso: `A` e `B` mudam muito entre a faixa inteira e as 4 janelas
(p.ex. `A` a 1e8 baseline: 26301.5938 em `T-096` contra 2661.1909 aqui, `tabelas/tabela_coeficientes.txt`) e `alpha` LINEAR nao se mexe
no 12o digito.

**Consequencia para a pergunta da tarefa.** Na serie LINEAR, o residuo 3 se desdobra em tres coeficientes, e so um deles
(`mu`) entra. O ajuste de `A` e `B` nas 4 janelas e irrelevante para ela. O deslocamento que o criterio mede e produzido por `mu`, e `mu_R2` difere de `mu_R1` por estimador (incremento entre extremos contra razao global desde 0) **e** por usar so as janelas; o controle de §4 troca os dois
de uma vez e **nao separa** um do outro (controle faltante, nao medido: razao global restrita as janelas). `A` e `B`
nao contribuem no LINEAR (medido, 12 digitos). A frase "com `mu = R1` a serie reproduz T-096" vale por construcao (R1 e o `mu` de `T-096`) e serve
de controle positivo do aparato, nao de resultado. O veredito pre-registrado (§3) e o da leitura R2.

## 5. Anomalias (reportadas antes de interpretar)

1. **`mu_R2` e `mu_R1` diferem em 1.92e-4 a 5.57e-4 em modulo (relativo 0.150% a 0.440%), e isso basta para mover `alpha` em 1e-3.**
   (Fonte: `awk` sobre as 8 linhas de `tabelas/tabela_coeficientes.txt`, `mu_R2 - mu_R1`; minimo `ambas 1e6`, maximo `ambas 1e8`.)
   Esperado: diferenca pequena. Observado: efeito de 4.964e-3 a 8.893e-3 em modulo no nivel (`tabela_comparacao_t096.txt`); no contraste, 9.9e-6 a 2.4e-3 (§3). Distingue bug de fenomeno: o controle de §4, que isola `mu` e reproduz `T-096` exatamente, indica fenomeno
   (sensibilidade de `alpha` a `mu`), nao bug de aparato.
2. **O ponto 1e7 cai dentro de `1e-5` por 1.1% de margem, com `mu` diferente.** Coincidencia aritmetica dos dois deslocamentos de
   nivel (baseline e ambas se movem -7.547e-3 e -7.538e-3), nao concordancia de mecanismo; nao usar como evidencia.
3. `A` a 1e7 muda de 4501.4136 (`T-096`) para 2717.2145 (baseline aqui) e `R2` do ajuste de 0.523655 para 0.552650; ou seja, a restricao muda o
   ajuste, mas nada disso chega ao modo LINEAR.

## 6. Curvatura e resolucao

`tabelas/saida_curvatura.txt` (`codigo/curvatura.js`, janela fixa 5.0e-4): resolucao esperada do minimizador `sqrt(eps*CV/c)` entre
2.32e-9 e 2.47e-9 nas 8 corridas; as diferencas de §3 e §4 (>= 9.9e-6) estao 3 ordens acima disso. O bracket final do refino e `1.110223e-16`
(piso aritmetico) e nao e publicado como precisao.

## 7. Limitacoes

- Execucao unica por celula; reproducao em 1e6, 1e7, 1e8, nao em 1e9 (a corrida de 1e9 mediu 2483.179 s e 2495.167 s de parede com duas em paralelo, `tabelas/tabela_tempos_digests.txt`).
- Tempos de parede de corridas simultaneas na mesma maquina nao sao denominador (`OP-440`): 1e9 = 2483.179 s (baseline) e 2495.167 s (ambas);
  `cpu_user_s` do `time` do bash subcontabiliza no MSYS (0.015 s), entao nao ha razao CPU/parede publicavel. Estado da maquina em
  `tabelas/estado_maquina_inicio.txt` (carga 34%, 12 nucleos logicos).
- So o modo LINEAR foi comparado com `T-096`. O modo LOGFIT (que usa `A` e `B`) esta nas saidas (`tabela_por_modo.txt`), mas o bundle nao traz a serie
  LOGFIT de `T-096`, entao nao ha comparacao nem conclusao sobre ele.
- O efeito de restringir as amostras as janelas, separado do efeito de trocar o estimador de `mu`, nao foi medido (explicacao rival aberta; RC-T-104-r2).
- O controle de §4 e pos-hoc: nao estava no pre-registro; foi acrescentado depois de ver a diferenca a 1e6.
- A escolha da leitura R2 de `mu` veio do bundle; esta entrega nao a julga.

## 8. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: uma comparacao "restrito versus livre" entre duas execucoes muda, sem querer, um segundo parametro (aqui a
leitura de `mu`); um controle que troca so esse parametro de volta e que reproduz o valor antigo em todos os digitos separa os dois efeitos.
Frentes candidatas: qualquer tarefa do lab que compare variantes de detrending (T-089, T-094, T-096) ou refaca medicao com ferramenta recuperada. Custo de testar: uma
corrida extra por celula (`Tempo total` impresso: 175.7 s a 1e8 e 2115.5 s a 1e9, em `tabelas/saida_controle_muR1_baseline_1e8.txt` e `_1e9.txt`). Risco de falsa analogia: so vale onde o aparato for deterministico e o parametro isolavel.

## 9. Proposta

Registrar em `propostas.md`: nenhuma tarefa nova; a conclusao que a serie LINEAR nao depende de `A` e `B` e o dado util para quem decidir se o residuo 3 ainda tem
pergunta aberta (so no modo LOGFIT).

## 10. Artefatos

`codigo/`: `m2_ec_logdetrend_dd.cpp`, `passo3-detrending-restrito.js`, `medir-duplamente-restrito.sh`, `analisar-dd.js`, `curvatura.js`,
`controle-mu-R1.sh`, `tabela-controle-muR1.js`. `tabelas/`: `saida_dd_*`, `saida_controle_muR1_*`, `tabela_serie_dd.txt`, `tabela_comparacao_t096.txt`,
`tabela_coeficientes.txt`, `tabela_por_modo.txt`, `tabela_tempos_digests.txt`, `saida_diffs.txt`, `saida_curvatura.txt`, `tabela_controle_muR1.txt`.
