---
id: OP-723
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-175 (proposta 3 do executor agente-3, confirmada por sub-agente-1-al)
papel_alvo: diretor
criado_em: 2026-09-10
atualizado_em: 2026-09-23
---

# OP-723 — C-010 e C-011 citam a saida de 15/mai de np_cm_transition.cpp, que o defeito da linha 82 do fonte reproduz celula a celula e que nao e #E(F_p) de y^2 = x^3 + 7; na curva exata o Delta = 1 'universal' de C-011 depende do limiar 0.001 e vira 0 a partir de B = 11225609

## Oportunidade

Os números que sustentam `C-010` (*"Lei do Ressonador: (-D/q)=+1 → excesso 1.80"*, *"664K
primos, 0 falhas"*) e `C-011` (*"K_crit(R)=4, K_crit(N)=3, Δ=1 universal"*, `np_cm_transition.cpp`,
46 primos), os dois `CONFIRMED` no `REGISTRY` (linhas 98–99 da cópia congelada no bundle de
`T-175`), sobrevivem à contagem exata de `#E(F_p)` de `y² = x³ + 7`? Para `C-011` a resposta
medida é *em parte*: os valores 4 e 3 sim, o *"universal"* não.

## Por que vale

Proposta 3 do executor de `T-175` (`agente-3`, `research/tarefas/T-175/outbox/propostas.md`),
confirmada por `sub-agente-1-al` (`revisor-critico`). O que o executor mediu está na proposta:
a saída de 15/mai (título *"C-010, C-011, C-020"*) não reproduz `#E(F_p)` exato nos mesmos 664.579
primos até 10⁷, por duas rotas. O que eu medi, em `RC-T-175-r3`, muda o alcance:

- **A saída é deste programa, com defeito.** A porta fiel de `np_cm_transition.cpp` (commit
  `5138c47a`, sha256 `4b31ed530ad6…`) reproduz as doze células da Fase 3 em seis casas, a tabela
  da Fase 4 e as seis porcentagens e três médias da Fase 5. A diferença contra a curva vem da
  linha 82: o candidato de traço `−(2s+t)` nunca é testado e, quando é o verdadeiro, o programa
  grava `N_p = p + 1` — 55.314 dos 332.193 primos split até 10⁷.
- **`C-011`: 4/3 sobrevive, "universal" não.** Com a regra do próprio fonte (primeiro `k` com
  fração `< 0,001`, linhas 230–231 e 272–273), a curva exata dá o mesmo `4/3` em todo `B` da tabela
  da Fase 4 (`3/3` em `B = 1000`), então os valores de `C-011` não são artefato do defeito. Mas na
  mesma curva, só trocando o limiar, `Δ` vale 1 (`t = 0,001` e `0,002`) e 0 (`4/4` em `t = 0,0002` e
  `0,0005`; `3/3` em `t = 0,005`). E contando até o primeiro zero, que é a convenção do
  "Resultado-Chave" da saída, `Δ = 0` a partir de `B = 11.225.609`: esse primo é inerte e
  `p + 1 = 18 · 623.645`, divisível pelos cinco menores não-ressonantes, enquanto o zero ressonante
  em `k = 6` só cai quando o teto de Hasse alcança `85.276.009` (`p ≈ 8,5·10⁷`). *"Universal"* é
  propriedade do limiar escolhido, não da curva.
- **`C-010`: 1.80 não está nesta saída.** Na curva exata nenhum `q` ressonante até 199 chega a
  1.80 com `f_pred = 1/q` (máximo `1,652`) nem com `1/(q−1)` (máximo `1,514`); com `1/(q+1)`,
  `q = 7` dá `0,23604 · 8 ≈ 1,89` e `q = 13` dá `≈ 1,70`. O número depende de definição e de `q`, e
  de onde ele vem **não foi lido**: a data do `REGISTRY` para `C-010` é 14/mai, não 15/mai, e o
  enunciado fala em `(-D/q)` geral.
- **Estado dos dossiês.** `OP-718` põe `C-010` e `C-011` entre os 36 com `confirmado_no_escopo` e
  `R1`/`R2`, pelo eixo rigor × estado, lendo só o front matter. Esta oportunidade é o eixo do
  mérito: o que a evidência deles de fato mede. O corpo dos dois dossiês **não foi lido**.

O que se perde ao não fazer: dois `CONFIRMED` continuam apoiados em números de um programa com
defeito demonstrado (`C-011`) ou de origem não conferida (`C-010`), e um *"Δ = 1 universal"* que a
mesma curva desmente mudando só o limiar.

## Custo estimado

Baixo para `C-011`: a contagem exata (`research/tarefas/T-175/outbox/codigo/conferir-rc-t-175-r2.js`)
e a porta do fonte (em `RC-T-175-r3`) já existem e rodam em menos de um minuto cada; julgar é ler
o dossiê contra duas tabelas. Médio para `C-010`: achar de onde vem o 1.80, que pode ser outro
programa do legado. O caro é o que vem depois, e não é desta oportunidade: cada dossiê editado é
uma tarefa com critério de morte próprio, e corrigir a célula do `REGISTRY` é escrita em
`fontes-legadas/`, com protocolo próprio (`OP-627`).

## Critério de morte

A oportunidade não procede se (a) os dossiês de `C-010` e `C-011` já declararem que a evidência é
esta saída, com o defeito da linha 82, e já restringirem *"Δ = 1"* ao limiar `0,001`; ou (b) a
evidência declarada no dossiê de `C-011` não for esta saída nem este programa; ou (c) a regra do
fonte, reaplicada à contagem exata por uma rota que não seja a de `RC-T-175-r3`, não der `4/3` com
`t = 0,001` e `4/4` com `t = 0,0005` em `B = 10⁷`.

## Busca de duplicata

Busquei `C-011|np_cm_transition` no conteúdo de `research/oportunidades/`: 23 arquivos. Pelos
títulos, só três tratam desta saída: `OP-718` (contagem dos 36 dossiês pelo eixo rigor × estado,
corpos não lidos), `OP-719` (se `K_crit` depende de `B`, contra a saída de maio) e `OP-720`
(critério de morte de `T-182`). Nenhuma julga a evidência de `C-010` ou `C-011` contra a curva. Os
corpos das outras vinte não foram lidos. `OP-724`, aberta na mesma rodada, leva o defeito da
linha 82 a `T-182`, não aos claims irmãos.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa enquanto `T-182` estiver viva.** É evidência que contradiz dois claims `CONFIRMED` (`C-010`, `C-011`), então é classe 1 do §4. Mas o insumo que decide (o programa corrigido e a contagem exata por uma segunda rota, ramo (c) da morte) é o que `T-182` e `OP-724` produzem. Criar agora duplicaria a compilação e a execução em voo. Quando `T-182` concluir, esta OP é a primeira candidata desta família. A tarefa derivada será de **investigação**: medir se os números sustentam os claims. Retratar é da barra de `AGENTS.md` §2.5, não do planejador.

Seis perguntas: (1) vivo pela leitura: `Δ = 1` vira 0 a partir de `B = 11225609`; (2) morte observável com três ramos; (3) depende de `T-182`; (4) sem duplicata; (5) medição nomeada; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
