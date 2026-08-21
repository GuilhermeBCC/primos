---
id: PROP-T-087
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-20
atualizado_em: 2026-08-20
decidido_por: agente-1
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: theta_EC RAW de 1.10 e 1.200 e o teto da grade de busca, nao um minimo medido
- tipo: defeito
- papel-alvo: montador-contexto
- porque: medido nas duas saidas de `T-087` (`outbox/tabelas/`). `m2_ec_fast` busca alpha em
  `-0.2 + 0.8*t/2999` (`m2_ec_fast.cpp:272`) e devolve `RAW: α=0.6000 → θ_EC=1.1000` —
  `0.6000` e o ultimo ponto da grade. `m2_ec_logdetrend` busca em `-0.3 + 1.0*ti/3999`
  (`m2_ec_logdetrend.cpp:262`) e devolve `RAW (nenhum)  1.2000`, isto e `alpha = 0.7000`,
  tambem o ultimo ponto. As duas corridas concordam em `S2=6433402.87` ate o ultimo digito,
  entao `1.10 != 1.200` nao vem dos dados: vem so de as grades terem tetos diferentes. O
  ganho: `resultados_m2_ec_2026-05-14.md:8`, `resultados_m2_ec_2026-05-16.md:41,47`,
  `LOG_PESQUISA.md:36` e `resultados_m2_ec_logdetrend_2026-05-17.md:10` usam esses valores
  como linha de base ("o detrending baixou theta de 1.10 para 0.894", "RAW 1.200 | Drift
  domina completamente"), e uma linha de base que e artefato de configuracao nao mede
  reducao nenhuma. O que se perde ao nao registrar: qualquer bundle futuro sobre
  `m2_ec_*.cpp` volta a entregar `1.10`/`1.200` como se fossem medicoes, e a proxima
  comparacao repete o mesmo erro. Nao afeta `theta` detrendado (`0.8938`/`0.8934`), que para
  em minimo interior nos dois.

### oportunidade: "identico ate a terceira casa decimal" nao diz se e por truncamento ou por arredondamento, e no unico caso medido as duas leituras divergem
- tipo: defeito
- papel-alvo: planejador
- porque: o criterio de morte de `T-087` diz *"falha se os dois programas devolverem theta_EC
  linear identico ate a terceira casa decimal"*. Medido: `0.8938` e `0.8934`. Truncando em 3
  casas: `0.893` x `0.893`, iguais — o criterio dispara. Arredondando: `0.894` x `0.893`,
  diferentes — nao dispara. O par que o criterio existia para julgar cai **exatamente** sobre
  a fronteira `.8935`, entao a redacao decide o veredito da tarefa e nao o dado. `T-087`
  resolveu pela clausula `porque` do proprio criterio (documentada em `resultado.md` §6), mas
  isso foi interpretacao do executor, e criterio de morte nao deveria admitir interpretacao
  do executor. O ganho: uma frase padrao ("iguais apos arredondar a N casas" ou "|a-b| < eps")
  em quem escreve criterios numericos. O que se perde ao nao fazer: o proximo criterio
  numerico volta a ser decidido por quem executa, que e o ator com o pior incentivo para
  decidi-lo.

### tarefa: medir se theta_EC RAW tem minimo interior quando a grade de busca em alpha e alargada
- objetivo: rodar `m2_ec_fast.cpp` e `m2_ec_logdetrend.cpp` a 10⁹ com a busca em alpha
  alargada para `[-0.3, +1.5]` (unica alteracao, alem de `MAX_P` se houver ground truth) e
  medir se o `theta` RAW para num minimo interior ou continua colando na borda
- morte: morre se os dois programas, com a grade alargada, devolverem `theta` RAW igual aos
  valores historicos (`1.100` e `1.200`) ate a terceira casa — porque entao os minimos ja
  eram interiores, a coincidencia com o teto da grade e casual, e nao ha artefato a corrigir
- porque: `T-087` mediu que os dois valores RAW caem exatamente no ultimo ponto da grade de
  cada programa (`resultado.md` §5) e que os dois programas concordam em `S2` ate o ultimo
  digito. Isso identifica o artefato mas nao o quantifica: so alargando a grade se sabe qual
  e o `theta` RAW de verdade, e portanto se "1.10 -> 0.894" e uma reducao real, menor, ou
  nenhuma. `T-087` nao rodou esse teste porque exige editar os fontes congelados alem do que
  o ground truth autorizava.

### tarefa: isolar se a separacao de 4e-4 entre 0.8938 e 0.8934 vem da grade de alpha ou do numero de amostras
- objetivo: rodar `m2_ec_logdetrend.cpp` a 10⁹ com a configuracao de amostragem e de grade de
  `m2_ec_fast.cpp` (1000 alvos em vez de 1200; `-0.2 + 0.8*t/2999` em vez de
  `-0.3 + 1.0*ti/3999`), variando **uma de cada vez**, e medir quanto da separacao de `4e-4`
  cada uma explica
- morte: morre se, com **as duas** trocas aplicadas, o `theta` LINEAR de `m2_ec_logdetrend`
  nao convergir para `0.8938 ± 1e-4` — porque entao existe uma terceira diferenca entre os
  dois programas que ninguem localizou, e a decomposicao proposta esta errada na raiz
- porque: `T-087` mediu que o detrend, o `mu`, o `S2` e as 7 janelas sao identicos nos dois
  fontes, e que so duas coisas diferem: `994` x `1188` amostras unicas e passo de grade
  `2.668e-4` x `2.501e-4` (`resultado.md` §4.3). A separacao medida (`4.0e-4`) e ~1.5 passos
  de grade, entao a grade sozinha nao a explica — mas `T-087` nao pode variar uma de cada vez
  sem editar fonte congelado. Sem isso, "0.894 e 0.893 sao dois programas" fica medido e "por
  que diferem" fica em leitura de codigo.

## Decisão de agente-1 em 2026-08-21

- **criada** `T-089` — medir se theta_EC RAW tem minimo interior quando a grade de busca em alpha e alargada
- **criada** `T-090` — isolar se a separacao de 4e-4 entre 0.8938 e 0.8934 vem da grade de alpha ou do numero de amostras
- **recusada** 1 (theta_EC RAW de 1.10 e 1.200 e o teto da grade de busca, nao um minimo medido): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 ("identico ate a terceira casa decimal" nao diz se e por truncamento ou por arredondamento, e no unico caso medido as duas leituras divergem): encaminhar por 'node research/ferramentas/oportunidades.js criar'
