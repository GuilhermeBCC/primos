---
id: OP-115
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: T-050
criado_em: 2026-08-16
atualizado_em: 2026-08-31
---

# OP-115 — N_all_positive de c4(Gamma_e) zera em 4 dos 7 primos medidos

## Oportunidade

`N_all_positive(p)` — o numero de quadruplas de `D4` cujos 14 fatores de `c4(Gamma_e)` sao
todos residuos quadraticos — nao se comporta como o heuristico de independencia previa, e a
regra que separa os primos em que zera dos primos em que nao zera nao e nenhuma congruencia
de `p` ate modulo 32.

## Por que vale

Medido em T-050: `N_all_positive(p) = 0, 0, 0, 1680, 0, 1680, 2520` para
`p = 61, 73, 89, 97, 101, 109, 113`. O heuristico de independencia `|D4|/2^14` daria entre
667 e 8773 — logo os zeros nao sao ruido de amostra pequena. Todos os sete primos sao
`p == 1 mod 4`, e nem `p mod 8` nem `p mod 32` separam os casos.

O numero foi reenumerado do zero dentro de T-050
(`research/tarefas/T-050/outbox/codigo/reenumera_counts_controle.cpp`), com dois controles:
`d4_count` bateu a forma fechada `(p-2)(p-3)(p-4)(p-5)` nos sete primos, e 57/57 estratos
sairam identicos as tabelas congeladas do lab. Logo e fenomeno medido, nao artefato de
implementacao.

Ganho concreto: `N_all_positive` e o unico eixo de dependencia all-positive do gate — e a
quantidade de que os dois unicos fechamentos nao-triviais de T-050 dependiam. Uma estrutura
que zera em exatamente metade dos primos medidos e o tipo de sinal que a escada de Paley
existe para procurar. Os valores nao-zero (1680, 1680, 2520) sao todos divisiveis por
`24 = 4!` — 70, 70 e 105 conjuntos nao-ordenados — o que sugere contagem de orbitas e liga
esta oportunidade diretamente ao pivo de `T-053`.

O que se perde ao nao fazer: o gate continua consumindo `N_all_positive` como entrada opaca,
e qualquer fechamento que dependa dela fica sem explicacao de por que existe em uns primos e
nao em outros.

## Custo estimado

Baixo a medio. O enumerador ja existe e ja e parametrizado por primo: percorre `D4` para os
sete primos em 12,8 s. Estender a faixa de primos e barato; o que pode encarecer e a parte
teorica — decidir qual invariante testar contra a serie de zeros, se as congruencias simples
ja foram descartadas.

## Critério de morte

Estender a medicao a uma faixa maior de primos `p == 1 mod 4` e a serie de `N_all_positive`
nao admitir nenhuma regra alem de "ora zero, ora nao": nem congruencia, nem criterio de
decomposicao, nem contagem de orbitas que reproduza os multiplos de 24 observados. Negativo
limpo — o zero seria coincidencia de amostra de sete e a linha se encerra.

## Busca de duplicata

Buscado `all_positive` e `all-positive` em `research/oportunidades/`: zero ocorrencias fora
desta. Buscado `S1-309` e termos de bundle: os achados vizinhos (OP-095, OP-101, OP-104,
OP-113) sao todos sobre montagem de contexto, nao sobre a quantidade medida. Sem duplicata.

## Decisão

**Encerrada em 2026-08-31.** Criterio de morte exercido por medicao real, nao inventada. Estendi N_all_positive(p) para 26 primos p=1 mod4 de 13 a 277 (20 reaproveitados de research/tarefas/T-053/outbox/tabelas/hist_sinais_p*.csv, coluna mask=0/negs=0, ja conferidos contra forma fechada; 6 novos computados agora rodando o mesmo enumerador do T-050 -- research/tarefas/T-050/outbox/codigo/reenumera_counts_controle.cpp com a lista de primos trocada para {229,233,241,257,269,277}, g++ -O2, ~8m35s). Serie completa: zero em p=13,17,29,37,41,53,61,73,89,101 (10 primos, todos <=101); nao-zero em p=97,109,113,137,149,157,173,181,193,197,229,233,241,257,269,277 (16 primos, todos>=97, e nenhum zero a partir de p=109). Achado 1: nao e congruencia (mod4/8/16/32 misturam zero e nao-zero, confirmando o que a OP ja media) mas TAMBEM nao e 'ora zero ora nao' sem regra -- e um efeito de limiar: zero e finito e concentrado em p pequeno (ultima ocorrencia p=101), nao-zero para todo p testado a partir de 109 ate 277. Achado 2: todos os 16 valores nao-zero sao divisiveis por 24 (v/24 inteiro em todos, de 70 a 8890), estendendo de 3 para 16 pontos o padrao que a OP so tinha visto em 1680/1680/2520. Nenhuma das duas leituras do criterio de morte original (regra por congruencia ou by orbita explicando os multiplos de 24) foi encontrada, mas tambem nao e negativo limpo -- e um terceiro resultado, o limiar de finitude, que a formulacao binaria da OP nao previa. Registrado como medido e nao como teorema: nao provei que zero NUNCA mais ocorre para p maior, so que nao ocorreu em nenhum dos 26 primos testados. Dados brutos em scratchpad da sessao, reproduziveis pelo comando acima.
