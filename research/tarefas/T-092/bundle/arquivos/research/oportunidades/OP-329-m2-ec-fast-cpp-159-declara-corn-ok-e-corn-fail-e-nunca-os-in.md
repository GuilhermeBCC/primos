---
id: OP-329
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: RC-T-091 (parecer de merito de T-091), medido por grep no fonte congelado do bundle
criado_em: 2026-08-21
medido_em:
  - research/tarefas/T-091/bundle/prova-contexto.md@4018baef3254
atualizado_em: 2026-08-31
---

# OP-329 — m2_ec_fast.cpp:159 declara corn_ok e corn_fail e nunca os incrementa nem os imprime: o contador de falha cuja ausencia OP-288 registrou foi comecado e abandonado

## Oportunidade

`m2_ec_fast.cpp:159` declara `int corn_ok=0, corn_fail=0;` e essas duas variáveis **não
aparecem em nenhum outro lugar do arquivo** — nunca são incrementadas, nunca são lidas, nunca
são impressas.

Falseável: se `grep -n "corn_ok\|corn_fail"` sobre `m2_ec_fast.cpp` devolver qualquer linha além
de `159`, esta oportunidade está errada.

Medido no fonte congelado em
`research/tarefas/T-091/bundle/arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp`:

```
159:    int corn_ok=0, corn_fail=0;
```

e nada mais. Para contraste, `split_primes`, declarado na **linha anterior** (`L158`), aparece
quatro vezes: `158`, `167`, `198` e `214` (impresso).

## Por que vale

`OP-288` registrou que `compute_ap` devolve `0` em cinco caminhos de falha num codomínio onde
`a_p = 0` é o valor legítimo do primo inerte, **sem contador de falha na saída**. `RES-T-091`
§6.1 mede o outro lado disso e conclui: *"os dois imprimem `mu` e nenhum imprime contador de
falha"* — afirmação que conferi e é verdadeira (`m2_ec_fast.cpp:219` e
`m2_ec_detrended.cpp:134` imprimem `mu`; nenhum imprime contagem de falha).

O ganho é que isto **muda a leitura do defeito**. A ausência do contador não é lacuna de quem
nunca pensou nela: `L159` é a evidência de que o autor começou a instrumentar exatamente esse
caminho — `corn_fail` só pode significar *"quantas vezes `cornacchia` falhou"* — e parou antes de
ligar o fio. Um defeito abandonado no meio é mais barato de consertar do que um nunca pensado, e
localiza onde o conserto entra: o ponto de chamada de
`cornacchia`/`eisenstein_bf` em `compute_ap_fast`.

O que se perde ao não registrar: `RES-T-091` mede que `m2_ec_fast.cpp` publica
`mu = 0,12853071` contra um verdadeiro de `0,00241339` — erro de drift de 35,33 `sqrt(pi(X))` —
e que **nada na saída acusa isso**. Enquanto `L159` ficar como está, qualquer releitura do fonte
vai reencontrar as duas variáveis e ter de remedir se elas fazem alguma coisa. O compilador não
avisa porque `-O2` as elimina como código morto.

Note-se que `corn_fail`, mesmo se tivesse sido ligado, **não** pegaria o defeito que `T-091`
mediu: as 6.589 divergências saem da regra de pulo de `L122`, não de falha de `cornacchia` —
`decomp-falhou` é `0` nos dois motores em toda a faixa (`RES-T-091` §6.2d). O contador abandonado
mediria o caminho errado, o que é informação e não conforto.

## Custo estimado

Baixo — leitura, não execução. Confirmar o `grep` (segundos) e decidir entre remover as duas
declarações mortas ou ligá-las. Ligar corretamente é mais caro do que parece, porque o contador
útil não é o de `cornacchia` e sim o de `nenhum-candidato`, e essa decisão é de quem for
consertar `m2_ec_fast.cpp`, não desta oportunidade.

Não há custo de reexecução: `T-091` já produziu todos os números que dimensionam o efeito.

## Critério de morte

Morre se `grep -n "corn_ok\|corn_fail" m2_ec_fast.cpp` devolver qualquer ocorrência fora da
linha `159` — nesse caso as variáveis são usadas e o achado é falso.

Morre também se o fonte em `legacy/` divergir do congelado no bundle de `T-091`
(sha256 `4a367ad3…` declarado em `prova-contexto.md`), e nesse caso o resultado é que a medição
descreve uma versão que não é mais a corrente.

## Busca de duplicata

- `grep -l "corn_ok\|corn_fail" research/oportunidades/*.md` → **2 arquivos, e os dois são este
  OP-329** (o documento e o seu `.log.md`). Nenhuma oportunidade anterior nomeia as duas
  variáveis;
- `grep -il "m2_ec_fast" research/oportunidades/*.md` → **15 documentos** (fora os `.log.md`),
  contando este. Li os 14 anteriores pelo título. Treze deles são sobre `theta_EC`, `C-013`,
  `C-012`, grades de busca e documentos de resultado — citam o fonte como origem de número
  publicado, não como código com defeito. O décimo quarto é `OP-293`, sobre o critério de morte
  de `T-084`, também não sobre este fonte;
- `OP-288` e `OP-152` **não aparecem nessa lista** — são sobre `m2_ec_detrended.cpp`, o arquivo
  vizinho. Medem o **codomínio ambíguo** do retorno `0` e a ausência de contador na saída.
  Relacionadas por tema, não duplicatas: esta aqui mede uma **declaração morta em outro fonte**,
  e é evidência de que a ausência que `OP-288` registrou tem um começo abandonado;
- as duas oportunidades propostas por `T-091` e encaminhadas neste mesmo despertar (regra de pulo
  de `L122`; decisão de `a_p` contra um único ponto) medem **lógica que executa**. Esta mede
  código que **não** executa. Disjuntas.

Não é duplicata.

> Correção de rastro: a primeira redação desta seção dizia *"10 arquivos"* e *"nenhum
> resultado"*. Os dois números vieram de `grep` truncado por `head` e estavam errados; os
> corretos são 15 e 2, e estão acima. Registro em vez de silenciar, por `DESPERTAR.md` §7.

## Decisão

Aceita em 2026-08-31, bloqueada por razão real. Conferi de novo: `grep -n "corn_ok\|corn_fail"`
em `m2_ec_fast.cpp` continua devolvendo só a linha `159`, em `fontes-legadas/brain/codigo/…` e
no bundle congelado de `T-091` — o defeito segue de pé e a leitura do achado está correta.

O conserto que o próprio achado descreve (remover as duas declarações mortas, ou ligá-las ao
caminho de falha de `cornacchia`) exige editar `m2_ec_fast.cpp`, e as únicas cópias existentes
do arquivo são: (1) `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp`
— escrita reservada ao dono por `PAPEIS.md` §7 ("escrita em `legacy/`"); e (2) as cópias
congeladas dentro de `research/tarefas/*/bundle/arquivos/legacy/…` — imutáveis por construção
(`research/governanca/protocolos/historico-de-arquivo.md` §1, `bundle/` é isento e não se
reescreve). Não existe hoje uma terceira cópia editável em `research/` fora de bundle. O
achado é correto e o conserto de código é real, mas nenhuma superfície que este papel pode
escrever contém o arquivo a corrigir.
