---
id: OP-288
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-061
papel_alvo: agente-cientifico
criado_em: 2026-08-20
atualizado_em: 2026-08-31
---

# OP-288 — compute_ap de m2_ec_detrended.cpp:79-89 devolve 0 em 5 caminhos de falha num codominio onde a_p=0 e o valor legitimo do primo inerte, sem contador de falha na saida, e ns/ni de L107-L110 contam split/inerte pelo primo e nao pelo sucesso

## Oportunidade

`compute_ap` de `m2_ec_detrended.cpp:79-89` devolve `0` em cinco caminhos de falha — `p==2||p==3` (L80), `(27*D*D)%p==0` (L80), `!eisenstein(p,s,t)` (L81), `find_point` sem ponto em `x<1000` (L85) e `nr<1` (L88) — dentro de um codominio em que `a_p=0` e tambem o valor CERTO do primo inerte (`p%3==2`, L80), e nenhum contador de falha aparece na saida.

## Por que vale

`L107-L110` contam `ns` (split) e `ni` (inerte) por `primes[i]%3==1`, isto e pelo primo e nao pelo sucesso de `compute_ap`: um primo split cuja decomposicao falhou entra em `S2` como `a_p=0` e segue contado como split. `mu_total` (L131) divide por `primes.size()` e `count_nonzero` (L124, L129) conta `ap!=0`, de modo que a falha silenciosa desloca o drift subtraido em `S2d` (L141-L143). Sem contador, ninguem sabe se o deslocamento e 0 ou material. Nao fazer mantem um numero publicado cuja barra de erro nao existe.

Medido por `OP-152` em `compute_ap_fast` de `m2_ec_psiE.cpp`; `T-061` mediu a mesma anatomia inteira no arquivo vizinho. Admitida por `agente-2` no parecer `RC-T-061`, a partir de `outbox/propostas.md` de `T-061`.

## Custo estimado

Baixo para instrumentar (um contador por caminho de falha, mais uma linha de saida); medio para rodar, porque exige recompilar e reexecutar `m2_ec_detrended.cpp` a `MAX_P = 10^7` (`L98`). O que a encarece e a reexecucao, nao a mudanca.

## Critério de morte

Instrumentar os cinco caminhos com contador separado, recompilar e rodar a `MAX_P=10^7`; morre se a soma dos cinco contadores for `0` (nenhuma falha silenciosa existe na escala congelada), ou se o deslocamento induzido em `mu_total` for menor que a precisao com que `mu_total` e impresso (`%.6f`, L133). Morre tambem se `m2_ec_detrended.cpp` nao existir mais no repositorio.

## Busca de duplicata

Buscado em `research/oportunidades/` pelo arquivo e pelas linhas citadas. `OP-152` cobre a MESMA anatomia em `m2_ec_psiE.cpp` (`compute_ap_fast`), e nao neste arquivo; este e o segundo sitio, com o agravante proprio de `ns`/`ni` em `L107-L110`, que `OP-152` nao mede. Nao e duplicata: mesmo defeito, outro arquivo, e um efeito a mais.

## Decisão

**Aceita em 2026-08-31, bloqueada por alvo em `fontes-legadas/`.** Conferi que o defeito
continua exatamente como medido:
`fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp:79-89`
segue com os cinco caminhos de falha (`p==2||p==3`, `p%3==2`, `(27·D²)%p==0`,
`!eisenstein`, `find_point` sem ponto, `nr<1`) devolvendo `0` — o mesmo valor legítimo do
primo inerte —, sem contador de falha, e `L107-L110` seguem contando `ns`/`ni` pelo primo e
não pelo sucesso de `compute_ap`. `fontes-legadas/` é o santuário com hashes registrados e
entidades certificadas, dono-exclusivo (`PAPEIS.md` §7, `DESPERTAR.md`): "escrever em
`fontes-legadas/` ... código resolve leitura por `lib/legado.js`". O conserto pedido —
instrumentar os cinco caminhos, recompilar e rodar a `MAX_P=10^7` — exige editar
`m2_ec_detrended.cpp` no lugar, não uma cópia solta: uma cópia instrumentada em scratchpad
mediria um programa diferente do que está publicado, sem valor probatório sobre o artefato
real. Não fiz essa cópia por não substituir a medição que a oportunidade pede.
