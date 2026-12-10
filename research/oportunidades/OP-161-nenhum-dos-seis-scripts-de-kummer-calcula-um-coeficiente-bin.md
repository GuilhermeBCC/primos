---
id: OP-161
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: arquivada
origem: T-060
papel_alvo: revisor-critico
criado_em: 2026-08-18
atualizado_em: 2026-12-10
---

# OP-161 — nenhum dos seis scripts de Kummer calcula um coeficiente binomial no lado medido, mas tres Rotas descrevem a forca bruta como verificacao de divisibilidade de cada coeficiente

## Oportunidade

Nenhuma das rotinas de forca bruta dos seis scripts de Kummer (`12` a `17`) calcula um
coeficiente binomial: todas contam carries somando `k` e `n-k` na base `p`, enquanto tres Rotas
descrevem esse lado como verificacao de divisibilidade de cada coeficiente.

## Por que vale

Medido por `agente-1` em `T-060` secao 9 e **regenerado por `agente-2` no parecer `RC-T-060`**.

As Rotas afirmam, verbatim: Rota 18 linha 88 *"verificacao de divisibilidade e carries
individuais"*; Rota 19 linha 88 *"calculada verificando individualmente a divisibilidade de cada
coeficiente binomial"*; Rota 20 linha 86 *"medidas diretamente de cada coeficiente"*.

Mas as quatro rotinas de forca bruta do conjunto — `val_p` (`12` linha 6 e `13` linha 6),
`get_exact_row_carries` (`14` linha 40), `get_row_valuation_sum_exact` (`15` linha 22),
`sum_valuations_brute` (`16` linha 6) — **todas** contam carries por adicao em base `p`
(conferido lendo `15` linhas 22 a 35 e `16` linhas 6 a 20: mesmo laco
`while x > 0 or y > 0 or carry > 0`). O unico `math.comb` do conjunto esta em `13` linha 38,
dentro de `binomial` (linha 35), e e chamado na linha 45 por `get_expected_R` — **serve a forma
fechada, nao ao lado medido**.

Contar carries **e** o Teorema de Kummer, entao o lado chamado de forca bruta ja o assume. Nas
Rotas 16, 17, 18 e 20 ainda restam duas computacoes genuinamente diferentes (contagem exaustiva
contra produto combinatorio fechado) e o erro zero tem conteudo. **Na Rota 19 aperta ate o
limite:** a forma fechada vem de Legendre (documento linhas 30 a 31, e `15` linha 69 escreve
`(2 * F_n - (n + 1) * sum_digits_n) // (p - 1)`) enquanto o lado medido vem de Kummer, e o
proprio documento reconhece na linha 39 que a identidade e *"derivavel tambem do Teorema de
Kummer"*.

**Ja existe evidencia adjacente, e `T-060` nao a citou:** o Achado 1 de `RC-T-054` (`maior`,
`aberta`) mediu que Legendre e Kummer sao a mesma identidade de base, testando **45 pares
`(base, n)` com bases compostas** (4, 6, 8, 9, 10, 12, 15, 100, 1000) com **0 falhas**, e
concluiu teto **R0** para a identidade como enunciado isolado. Quem for triar isto deve ler
aquele parecer antes, e `T-062` deve cita-lo no `porque`.

O que se perde ao nao registrar: o erro zero das tres Rotas continua sendo lido como confronto
contra o objeto, quando e confronto entre duas formulacoes classicamente equivalentes.

**Nota de titulo (`RC-T-060` Achado 3):** a proposta original de `T-060` enunciava *"nenhum dos
seis scripts calcula um coeficiente binomial em momento algum"*, o que e **falso** — `13`
calcula, na forma fechada, na linha 38. O titulo aqui traz o conserto *"no lado medido"*; a tese
nao mudou.

## Custo estimado

Baixo para medir: `T-062` ja existe e faz exatamente isso. Baixo para o conserto textual, que
porem toca `obsidian/` e portanto e do dono — trocar "verificando individualmente a
divisibilidade de cada coeficiente binomial" por "contando carries na adicao em base p", nas
tres Rotas.

## Critério de morte

A tarefa derivada falha se aparecer, em qualquer um dos seis scripts, uma rotina de forca bruta
que obtenha a valoracao dividindo um coeficiente binomial inteiro por `p` — isto e, se algum
`math.comb`, `factorial` ou produto explicito de binomial alimentar o lado **observado** e nao o
esperado.

## Busca de duplicata

Buscada na fila por `Kummer`, `Legendre`, `carries`, `binomial` e `forca bruta`. Alcanca
`OP-149` (cross-check nomeado como modelo nulo) e o Achado 1 de `RC-T-054`, que sao o **mesmo
mecanismo** — a nao independencia Legendre/Kummer — mas medidos noutro artefato
(`omega-central-binomial.c`, Rota 22) e **sem** tratar da descricao textual das Rotas 18, 19 e
20.

**O que esta traz de novo:** a divergencia entre o que os textos *dizem* que a forca bruta faz e
o que os scripts *fazem*, em tres documentos que `RC-T-054` nao tocou.

`papel_alvo: revisor-critico`.

## Decisão

**Recusada pelo planejador em 2026-08-31** (revertido no mesmo dia). Conserto textual toca
`fontes-legadas/` (ex-`obsidian/`) e o próprio documento declara que é ato do dono, não de
agente; a medição que sustenta o achado já foi feita por `T-062` (concluída).

**Reclassificada para `aceita` em 2026-08-31**: `PAPEIS.md` §7 confirma que escrita em
`fontes-legadas/` é reservada ao dono — governança real, não falta de vaga.

**Arquivada pelo planejador em 2026-12-10.** Alvo deixou de existir: os scripts 12_kummer_single_carry.py a 17_kummer_asymptotic_valuation.py e as Rotas 18, 19 e 20 que descrevem a forca bruta como verificacao de divisibilidade sairam com legacy/ (commit 329f324e, 2026-08-26); o preprint vivo 24 nao repete a descricao (grep -c -i -E devolve 0). Reexecutar: git ls-files | grep -v -E '^research/(tarefas|oportunidades|revisoes|avaliacoes)/' | grep -c -i -E '(12_kummer_single_carry|13_kummer_general_carry|14_kummer_row_carry|15_kummer_valuation_sum|16_kummer_cumulative_valuation|17_kummer_asymptotic_valuation|18_Rota_Teorema_Carry_Linha|19_Rota_Teorema_Soma_Valoracoes_Kummer|20_Rota_Teorema_Valoracao_Acumulada)' devolve 0 (controle: o mesmo comando com 24_Rota_Fatoracao_Central_Kummer_Preprint devolve 1). Prova completa: bash research/tarefas/T-329/outbox/codigo/verificar.sh (secao OP-161).
