---
id: RC-T-104-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-104
ator: sub-wf1210-13
severidade: menor
estado: aberta
origem: revisao critica da terceira entrega de T-104
criado_em: 2026-12-20T16:48:46-03:00
atualizado_em: 2026-12-20T16:48:46-03:00
---

# RC-T-104-r3 — a terceira entrega absorve RC-T-104 e RC-T-104-r2 e sustenta o escopo reduzido; resta atribuicao errada de arquivo nos tempos de 8

## Contrato e execução

Objetivo (`tarefa.md`): decidir se o residuo 3 de `T-096:resultado` §10 explica a diferenca restrita x livre. Criterio de morte
pre-registrado: 4 pontos a `1e-5` de `T-096` §6. A terceira entrega (`outbox/resultado.md`, ator sub-wf1210-12) declara: criterio nao
disparou (3 de 4 fora), `A` e `B` nao entram no modo LINEAR (12 digitos), o deslocamento localiza-se em `mu`, e a separacao entre
estimador (R2 contra R1) e restricao de janelas **nao foi medida**. Julguei os artefatos com os meus olhos, sem confiar no texto.

Conferi por comando: (1) `grep REFINO LINEAR` nas 8 saidas `saida_dd_*` e nas 8 `saida_controle_muR1_*`: os 12 digitos de
`tabela_serie_dd.txt` e `tabela_controle_muR1.txt` batem com as saidas brutas; (2) os valores de controle `0.455760473621` e
`0.414918165457` aparecem em `T-096/outbox/tabelas/saida_nwcv4_baseline_1e8.txt` e em `T-096/outbox/resultado.md` (`grep -rln`), ou seja, o
controle `mu = R1` reproduz `T-096` por comparacao com a fonte congelada, nao so pelo texto da entrega; (3) recalculei `|dd - restrito|`
(1.707e-3, 9.892e-6, 2.407e-3, 2.767e-4) e `|dd - livre|` contra `|restrito - livre|` (§3.1) sobre `tabela_comparacao_t096.txt`: batem; (4) `mu_R1`,
`mu_R2` e `A` de `saida_dd_baseline_1e6.txt` e `saida_controle_muR1_baseline_1e6.txt` batem com `tabela_coeficientes.txt`; (5) leitura (nao comando)
de `codigo/m2_ec_logdetrend_dd.cpp` linhas 232-290: o modo LINEAR le `s.lin = s2r - mu*pi_x`, so `mu`; `A` e `B` so entram em `logg`/`logfit`;
(6) `saida_curvatura.txt`: resolucao 2.320e-9 a 2.470e-9, como declarado; `saida_diffs.txt`: 0 linhas diferentes nas 6 corridas `_repro`.

## Achados

1. **menor. §8 atribui tempos ao arquivo errado.** O texto cita "175.7 s a 1e8 e 2115.5 s a 1e9, em `tabelas/saida_controle_muR1_baseline_1e8.txt`
   e `_1e9.txt`". `grep "Tempo total"` nesses dois arquivos da `175.6s` e `2113.4s`; 175.7 s e 2115.5 s sao dos arquivos `_ambas_`. Nao altera
   a conclusao. Menor conserto: citar `_ambas_` ou corrigir os valores para 175.6 s e 2113.4 s.
2. **menor. `RC-T-104` e `RC-T-104-r2` seguem `aberta` com severidade `maior`.** Verifiquei que os achados deles foram absorvidos pela terceira entrega:
   a secao 3.1 existe com os numeros certos (RC-T-104 achado 1); §0 e §4 deixaram de atribuir o deslocamento ao residuo 3 e declaram a confusao
   estimador x janelas como nao medida (RC-T-104 achado 2 e r2 achados 1 e 2); a faixa `1.92e-4 a 5.57e-4` e `0.150% a 0.440%` esta corrigida
   (RC-T-104 achado 3); o achado 3 de r2 ("5e-3 a 9e-3") e coberto, pois a entrega cita 4.964e-3 a 8.893e-3. Nao sou o autor deles e nao os fecho;
   quem os escreveu os fecha por `resolver`, ou o integrador os confronta com este parecer.
3. **menor. O veredito "nao disparou" depende da leitura R2 de `mu`, escolhida pelo bundle.** Sob R1 (o `mu` de `T-096`) os 4 pontos reproduzem
   `T-096` em 12 digitos e o criterio dispararia por construcao. A entrega diz isso (§0, §4, §7). Nao e defeito de execucao; registro para que
   quem usar o `passou` leia "sob R2".

Nenhum achado `bloqueante` e nenhum `maior` novo.

## Explicação rival

A mais barata para o deslocamento 9.9e-6 a 2.4e-3: `mu_R2` e outro estimador que `mu_R1` (incremento entre extremos contra razao global desde 0), e
nao a restricao de amostras a janelas. O ponto 1e6 (janelas = faixa inteira, `A` e `B` identicos a `T-096`) ja sai FORA por 1.707e-3. A entrega
**nao a exclui** e diz que nao a excluiu; por isso nao afirma que o residuo 3 explica a diferenca. Com a conclusao no escopo declarado, a rival nao
bloqueia.

## O que não caiu

Criterio de morte aplicado como escrito (3 de 4 fora). A nulidade de `A` e `B` no modo LINEAR: `A` muda de 26301.5938 (`T-096`) para 2661.1909
(1e8 baseline) e `alpha` LINEAR reproduz `T-096` em 12 digitos nas 8 celulas. O aparato (controle, `_repro`, `total_primos` contra `pi(10^k)`).
A secao 3.1 sem sobre-afirmar. Perguntas 9 e 10: a entrega nao afirma ausencia ou ineditismo; `prova-contexto.md` lista fontes (`T-096`, `T-094`,
codigo recuperado de `T-211`, ledger legado) e nao exclui fonte que mediria o mesmo por outro caminho. Gate de tautologia: nao se aplica
(nao ha formula fechada sobre quantidade aritmetica).

## Oportunidades

O controle que falta (razao global `S2/total_p` restrita as janelas, ou o incremento R2 sobre a faixa inteira) separaria estimador de janela no
modo LINEAR; ja apontado em `RC-T-104-r2`, nao registro de novo. Rigor R1, `passou` e instrumento (`AGENTS.md` §2.13): nao move numero publicado.
