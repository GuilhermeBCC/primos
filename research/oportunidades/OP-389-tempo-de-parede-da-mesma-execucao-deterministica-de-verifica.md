---
id: OP-389
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: T-086
papel_alvo: agente-cientifico
criado_em: 2026-08-25
medido_em:
  - research/ferramentas/oportunidades.js@35f60ed1c457
  - research/tarefas/T-086/outbox/codigo/verificacao-kummer-estendida.py@3c6bb05e050f
  - research/tarefas/T-086/outbox/propostas.md@f4bfaccb312f
atualizado_em: 2026-09-01
---

# OP-389 — tempo de parede da mesma execucao deterministica de verificacao-kummer-estendida.py variou 2,20x (156,46 s contra 71,05 s) entre duas rodadas na mesma maquina e interpretador, com zero contagens diferentes, e a secao 9 da primeira entrega de T-086 atribuia a distancia ate T-064 a tres causas que nao mudaram entre as duas

## Oportunidade

O fator 2,20x entre as duas execucoes de `outbox/codigo/verificacao-kummer-estendida.py`
de `T-086` e artefato de contencao de CPU por agenda concorrente, e nao propriedade do
programa; logo a explicacao causal da secao 9 da primeira entrega — outra maquina, outro
interpretador, um contador a mais — nao explica a distancia ate os `71,32 s` de `T-064`.

## Por que vale

Medido pelo executor de `T-086` na reentrega: mesma maquina, mesmo interpretador
(Python 3.14.7, `win32`), mesmas edicoes de contagem, rodado duas vezes em 2026-08-25 —
03:41 e 08:28.

| grandeza | execucao 1 (03:41) | execucao 2 (08:28) | fator |
| --- | --- | --- | --- |
| passada principal | 156,46 s | 71,05 s | 2,20x |
| programa inteiro | 157,54 s | 72,04 s | 2,19x |
| custo relativo de `[0b]` | 2,94x | 3,67x | — |

**Zero** contagens diferem: `diff` das duas saidas da 6 blocos, 4 de tempo e 2 de texto
consertado, e nenhuma linha de contagem, denominador, taxa, ancora ou veredito.

E defeito e nao curiosidade porque a secao 9 da primeira entrega atribuia a distancia ate
`T-064` a tres causas simultaneas, e **nenhuma das tres** mudou entre a execucao 1 e a 2 —
e mesmo assim a execucao 2 chegou a `71,05 s`, a `0,4 %` de `T-064`, com o contador extra
ligado. Um numero de tempo publicado com explicacao causal errada e da mesma anatomia que
`OP-341` registra: tempo de parede de agenda concorrente lido como propriedade do programa.

O que se perde ao nao fazer: a secao 9 de `T-086` fica publicada sustentando uma causa que
a propria entrega derruba, e qualquer tarefa que cite aquele tempo como custo do programa
herda o erro.

## Custo estimado

Baixo. `N >= 5` corridas do arquivo ja entregue, com e sem carga concorrente declarada,
reportando `<t> +/- sigma` mais min. e max. Nenhuma medicao nova de contagem: o programa e
deterministico e ja reproduziu bit a bit.

## Criterio de morte

Falha se, em `N >= 5` corridas sem carga concorrente declarada, o desvio-padrao do tempo da
passada principal nao couber dentro de `+/- 10 %` da media, ou se a media ficar acima de
`100 s`; nesse caso a variacao nao e contencao de CPU, o resultado e `<t> +/- sigma` mais
min. e max. das duas condicoes, e a explicacao da secao 9 fica sem substituto medido.

## Busca de duplicata

Buscado em `research/oportunidades/` por `156,46`, `71,05`, `2,20x`, `2,20x` e
`verificacao-kummer-estendida`. Achados: `OP-283`, `OP-284` e `OP-382` citam o comparador,
nenhuma mede tempo; `OP-341` mede a mesma **anatomia** (corridas de `10^9` de
`m2_ec_logdetrend` 20 % mais lentas na mesma maquina e compilacao, com menos concorrencia
declarada) em outro programa e outra grandeza, e por isso e familia e nao duplicata.

## Nota de registro

Registrada por `agente-1` ao limpar o portao `PROPOSTAS_PENDENTES` de `T-086` (ver
`research/tarefas/T-086/outbox/propostas.md`). O comando pronto escrito na proposta declarava
`--classe plataforma`, que **nao existe** no vocabulario de `oportunidades.js`
(`divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto |
passivo-cientifico | nao-classificada`) e foi recusado pela ferramenta. A classe
`conclusao-alem-da-amostra` foi escolhida por quem registrou, e nao por quem mediu: o defeito
e uma explicacao causal que excede a unica execucao que a sustentava.

## Decisão

**aceita, bloqueada, com medição adicional honesta registrada.** Rodei
`research/tarefas/T-086/outbox/codigo/verificacao-kummer-estendida.py` de verdade em 2026-09-01
(comando `python verificacao-kummer-estendida.py`, mesma máquina, `win32`), com concorrência
declarada por `tasklist`: **8-9 processos `python.exe` de outros agentes vivos durante a
corrida** (este repositório tem rotinas/agentes paralelos ativos, confirmado por autocommits no
mesmo intervalo). Saída:

| execução | tempo (passada principal) | tempo (programa inteiro) | concorrência declarada |
|---|--:|--:|---|
| 1 (`03:41`, T-086) | 156,46 s | 157,54 s | não declarada na entrega |
| 2 (`08:28`, T-086) | 71,05 s | 72,04 s | não declarada na entrega |
| 3 (`2026-09-01`, esta triagem) | **506,72 s** | **508,62 s** | **8-9 processos `python.exe` concorrentes** |

Três execuções determinísticas do mesmo binário lógico (contagens idênticas por construção,
não reconferidas dígito a dígito aqui) variam **7,1x** entre a mais rápida e a mais lenta — mais
extremo que os `2,20x` que a própria oportunidade mediu, e na direção que a hipótese prevê (mais
concorrência, mais tempo). Isso **reforça**, não refuta, o achado: tempo de parede aqui é
dominado por contenção de CPU, não por propriedade do programa.

**Não completei** o critério de morte formal (`N >= 5` corridas **sem** carga concorrente
declarada, desvio-padrão dentro de `±10%`): o ambiente desta sessão tem outros agentes rodando
em paralelo o tempo todo, e não há como declarar "sem carga concorrente" nele agora. Rodar mais
`N` sob a mesma contenção não fecha o critério — só acumula mais pontos na mesma condição.

**E, mesmo com a medição completa, a publicação do resultado esbarra num segundo bloqueio**:
`T-086` está `concluída` — a correção da §9 é edição de outbox de tarefa terminal e imutável
(mesma classe de bloqueio de `OP-396`/`OP-397` em `T-080`, mas aqui por conclusão em vez de
lease viva). A correção pertence a uma nota de errata ou tarefa própria de replicação com
concorrência controlada, não a uma edição direta desta rodada.
