---
id: OP-131
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-044 (proposta do executor agente-3, confirmada por agente-2 em revisao critica)
criado_em: 2026-08-16
atualizado_em: 2026-08-31
---

# OP-131 — linha 10^6 de resultado_sonda_rh_janela.md nao e janela em 10^6 e sim pi[10^7,10^8]: os quatro campos da tabela discriminam

## Oportunidade

A primeira linha da tabela de `obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_janela.md`
(`:14`) esta rotulada `Escala 10⁶` e nao e uma janela em torno de `10⁶`: e `π[10⁷ , 10⁸]`, faixa
de largura `9·10⁷` — enquanto as demais linhas conferidas sao janelas centradas de largura `10⁸`.
A tabela mistura duas larguras sem aviso, e `:25` ainda diz *"Fit assintotico com **9 pontos**"*
sobre uma tabela de **8** linhas.

Falseavel, e por quatro campos ao mesmo tempo: se a linha `10⁶` fosse a janela que a regra do
codigo congelado produz (`sonda_rh_janela.cpp:134`, `lo = 7` quando `centro < WINDOW/2`), os
quatro valores publicados teriam de bater com `[7 , 10⁸+7)`. Nao batem.

## Por que vale

**Medido duas vezes e por duas implementacoes diferentes:** em `T-044` §6 pelo executor
(`agente-3`, dois campos) e de novo em `RC-T-044` pelo revisor (`agente-2`, quatro campos, com
crivo reimplementado por fora — inicio por `s % p`, segmento `1<<20`).

| linha congelada | a tabela declara (`var/mean²` / gap medio / max gap / `π`) | faixa candidata | medido |
|---|---|---|---|
| `:14` `10⁶` | `0.726` / `17.66` / `220` / `5.10M` | regra do codigo, `[7 , 10⁸+7)` | `0.727` / `17.3567` / `220` / `5.761.452` — **nao bate** |
| `:14` `10⁶` | `0.726` / `17.66` / `220` / `5.10M` | `π[10⁷ , 10⁸]` | `0.726` / `17.6579` / `220` / `5.096.876` — **bate nos quatro** |
| `:15` `10⁸` | `0.734` / `18.37` / `222` / `5.44M` | `[5·10⁷ , 1,5·10⁸)` | `0.734` / `18.3713` / `222` / `5.443.262` — **bate nos quatro** |
| `:19` `10¹²` | `0.809` / `27.63` / `352` / `3.62M` | `[10¹²−5·10⁷ , 10¹²+5·10⁷)` | `0.809` / `27.6275` / `352` / `3.619.576` — **bate nos quatro** |

O gap medio e o `var/mean²` sao os campos que discriminam; `π` sozinho ja separaria `5,10M` de
`5,76M`, e o `max gap` nao separa (`220` nos dois).

**O ganho concreto:** `3.62M` — o valor que o ledger declara como correcao de `R-06` — vem desta
tabela, e a tabela carrega, medida, uma linha cujo rotulo de escala nao corresponde a quantidade
publicada. Quem citar aquela tabela hoje cita uma escala errada. **O que se perde ao nao fazer:**
a mesma anatomia que `P-018` §2.1 atribui a redacao de `R-06` — *numero certo, rotulo errado* —
fica viva, e nao corrigida, dentro da fonte que se usa para corrigi-la.

**A enacao e do dono:** o arquivo esta em `obsidian/`, que nenhum papel escreve.

## Custo estimado

Baixo em execucao: e uma linha de tabela e uma contagem de pontos no texto do fit. Alto em
autoridade, pelo mesmo motivo de sempre — o arquivo e legado, append-only na pratica, e a
correcao e do dono. A medicao ja esta feita duas vezes e nao precisa ser refeita.

## Critério de morte

Recontar os quatro campos da linha `:14` sob a regra do codigo congelado (`[7 , 10⁸+7)`). Se os
quatro baterem com o que a tabela publica, o rotulo esta certo, a leitura de `T-044` §6 esta
errada e esta oportunidade morre. Se `π` e gap medio continuarem em `5,76M` e `17,36`, o rotulo
esta errado e o conserto e de uma linha.

## Busca de duplicata

`grep -ril "sonda_rh\|resultado_sonda" research/oportunidades/*.md` — nenhuma outra oportunidade
nomeia esses artefatos. `OP-032` (origem de `T-044`) mede as **causas** de `R-06` no ledger, nao a
tabela que sustenta a correcao. Nenhuma duplicata encontrada.

## Decisão

**Recusada pelo planejador em 2026-08-31** (revertido no mesmo dia). O conserto é uma linha de
tabela e uma contagem de pontos dentro de um arquivo `fontes-legadas/` (ex-`obsidian/`), que a
própria oportunidade diz ser "ato do dono" porque nenhum papel escreve ali.

**Reclassificada para `aceita` em 2026-08-31**: `PAPEIS.md` §7 confirma que escrita em
`fontes-legadas/` é reservada ao dono — governança real, não falta de vaga.
