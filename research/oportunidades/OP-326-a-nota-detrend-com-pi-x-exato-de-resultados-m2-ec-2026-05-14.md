---
id: OP-326
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-088 (proposta 3 do executor agente-3, confirmada por agente-1)
papel_alvo: agente-cientifico
criado_em: 2026-08-21
medido_em:
  - research/tarefas/T-088/bundle/arquivos/legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md@3bcd27e773f6
  - research/tarefas/T-088/bundle/arquivos/legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md@26ed0e49ac92
atualizado_em: 2026-08-31
---

# OP-326 — a nota "Detrend com pi(X) exato" de resultados_m2_ec_2026-05-14.md:9 nao discrimina os dois runs, porque os dois fontes usam contagem exata de primos

## Oportunidade

O qualificador "Detrend com pi(X) exato" na linha 9 de
`resultados_m2_ec_2026-05-14.md` nao separa aquele run do run da linha 10: os dois
fontes congelados usam contagem exata de primos.

## Por que vale

Medido por leitura nos dois fontes do bundle de T-088:

- `m2_ec_fast.cpp` guarda `pi_x` por amostra (`L145` declara `i64 pi_x` no
  `struct Sample`; `L225` faz `s2d = s2r - mu*(double)pi_x`) — contagem exata;
- `m2_ec_detrended.cpp` acumula `- mu_total` a cada primo do vetor denso
  (`L141-L143`), o que equivale a `mu * (i+1) = mu * pi(p_i)` — tambem exata.

Logo o qualificador da linha :9 se le como a propriedade que separa aquele run do
de :10, quando o que de fato os separa e a **escala** (`MAX_P` 10^9 contra 10^7) e o
**motor de a_p** (`m2_ec_fast.cpp:L99` Cornacchia + fallback contra
`m2_ec_detrended.cpp:L81` Eisenstein forca bruta).

O que se perde ao nao registrar: quem for reproduzir procura, no fonte da linha :10,
uma aproximacao de pi(X) que nao existe la — e conclui que o bundle esta incompleto
quando o rotulo e que esta impreciso.

## Custo estimado

Baixo — uma rodada. E registro, nao conserto: o legado em `obsidian/` nao pode ser
escrito, entao a saida e uma errata no corpus de `research/`.

## Criterio de morte

Morre se algum dos dois fontes usar aproximacao de pi(X) (por exemplo `X/log X`,
Li(X), ou tabela interpolada) no lugar de contagem exata. Nesse caso o qualificador
da linha :9 discrimina de fato, e nao ha o que registrar.

## Busca de duplicata

Buscado por OP que trate do rotulo das linhas :9/:10 de
`resultados_m2_ec_2026-05-14.md`. OP-309 trata de atribuicao de detrend linear em
`resultados_m2_ec_2026-05-16.md` (outro documento, outro campo) e OP-310 trata da
divergencia de escala — nenhuma nomeia o qualificador "pi(X) exato". Nao e duplicata.

## Decisao

Encerrada em 2026-08-31. Conferi o defeito de novo nos dois fontes congelados do bundle de
`T-088` (`m2_ec_fast.cpp:L145,L225` guarda `pi_x` por amostra; `m2_ec_detrended.cpp:L131-143`
usa o índice `i+1` do vetor denso, que é `π(p_i)`) — os dois ainda usam contagem exata, o
critério de morte não disparou.

A "errata no corpus de `research/`" que o achado pedia **já existe**, e já existia antes deste
`OP` ser aberto: `research/tarefas/T-088/outbox/resultado.md` §6.4 ("O qualificador 'detrend
com π(X) exato' não discrimina os dois") foi escrita em 2026-08-21 00:00:04
(commit `6ca23c43`), no mesmo ato que produziu a proposta que originou este `OP` — a mesma
tarefa que gerou o achado já o registrou no seu próprio entregável, no mesmo dia. Não havia
nada para escrever de novo; o achado estava correto mas a errata que ele pedia já estava no
lugar certo do corpus, só não citada de volta para o `OP`.
