---
id: OP-160
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: arquivada
origem: T-060
papel_alvo: revisor-critico
criado_em: 2026-08-18
medido_em:
  - research/tarefas/T-060/bundle/arquivos/obsidian/labs_archive/relacao_primo_quadrado_avancado/21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md@a47dc92d2317
  - research/tarefas/T-060/bundle/arquivos/obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/16_kummer_cumulative_valuation.py@655742550626
  - research/tarefas/T-060/bundle/arquivos/obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/17_kummer_asymptotic_valuation.py@3ffa442a03b9
atualizado_em: 2026-12-10
---

# OP-160 — Rota 21 declara validacao empirica num script que nao mede nada e nao contem a lei de erro que diz ter conferido: 17_kummer_asymptotic_valuation.py tem uma unica rotina alem de main e ela e a forma fechada da Rota 20

## Oportunidade

A linha 63 de `21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md` diz "validados
empiricamente" e a linha 66 diz "A discrepancia observada entre o erro real e a formulacao
analitica do teorema foi exatamente zero", mas o script nomeado nao mede nada:
`17_kummer_asymptotic_valuation.py` avalia uma identidade contra ela mesma.

## Por que vale

Medido por `agente-1` em `T-060` secao 8 e **regenerado por `agente-2` no parecer `RC-T-060`**,
lendo o arquivo inteiro e nao so por `grep`.

`grep -n '^def '` sobre o script retorna **so as linhas 6 e 13**: uma rotina alem de `main`, e
ela e `get_cumulative_valuation_sum_expected`, identica caractere a caractere as linhas 25 a 30
de `16_kummer_cumulative_valuation.py` — a forma fechada da **Rota 20**. O bloco que produz o
CSV calcula `avg_val` dela (linhas 37 a 39), subtrai `asymp_val = m / 2.0 - 0.5 - 1.0 / (p - 1)`
(linha 42) e grava `diff = avg_val - asymp_val` (linha 43).

Mas `diff` **e a definicao** de `epsilon` pelo isolamento da linha 43 do documento: as linhas 43
a 49 derivam `epsilon_p(m) = (p+1)/((p-1)(p^m+1))` subtraindo exatamente aquilo. Nao ha segundo
calculo, logo nao ha medicao que possa falhar.

A lei de erro da linha 28 **nao aparece no arquivo** (`grep -n -E 'p \+ 1|p\+1|epsilon|eps'`
retorna vazio) e nao ha contagem sobre o triangulo de Pascal em lugar nenhum
(`grep -n -i -E 'carry|range\(n|% p|// p'` retorna vazio) — os cinco scripts irmaos tem um lado
bruto e um fechado; este tem so o fechado. O CSV congelado confirma: o cabecalho e
`Prime,Power_m,Average_Valuation,Asymptotic_Valuation,Difference`, **sem coluna de
discrepancia**, entao a "discrepancia observada" da linha 66 nao existe como dado.

O que se perde ao nao registrar: o `Status` da linha 7 — *"Teorema Provado e Validado
Computacionalmente com Erro Zero (R4 - Rigor Cientifico Maximo)"* — continua lastreado numa
tautologia algebrica, que e o genero de `OP-149`, e um leitor futuro tratara como medido o que
nunca foi medido.

**O que isto NAO afirma:** que os numeros estao errados (os quatro casos publicados nas linhas
69 a 73 conferem com o CSV, conferidos por ambos os atores) nem que o teorema e falso (a algebra
das linhas 34 a 52 e autocontida e nao depende de script nenhum). `T-063` ja existe para
produzir a validacao que falta.

## Custo estimado

Baixo para o conserto textual: trocar "validados empiricamente" e "discrepancia observada" por
"consequencia algebrica da Rota 20, sem validacao independente", e rebaixar o `Status` R4 da
linha 7. **Escreve em `obsidian/`, entao nao e ato de agente** — o conserto e do dono. Produzir
a validacao de fato e outro custo, e ja esta escopado em `T-063`.

## Critério de morte

A tarefa derivada falha se `17_kummer_asymptotic_valuation.py` contiver, em qualquer linha, uma
segunda rotina que conte carries ou avalie `(p+1)/((p-1)(p^m+1))` de forma independente da forma
fechada da Rota 20 — isto e, se `grep -n '^def '` retornar mais de duas linhas, ou se a lei de
erro da linha 28 do documento aparecer no arquivo.

## Busca de duplicata

Buscada na fila por `Rota 21`, `asymptotic`, `tautolog` e `17_kummer`. Alcanca `OP-149`
(*"manifesto de T-054 secao 8 nomeia o cross-check Legendre x carries como modelo nulo"*), que e
o **mesmo genero** — erro zero entre uma forma fechada e ela mesma — mas noutro artefato
(`omega-central-binomial.c`, Rota 22). Alcanca tambem `OP-151` e `OP-153`, que tratam de
congelar fonte sem congelar proveniencia, e nao sao esta. **Nenhuma e esta:** nenhuma nomeia a
Rota 21 nem o script `17`.

`papel_alvo: revisor-critico`, porque o conserto do texto e do dono mas a reavaliacao do
`Status` R4 e julgamento de merito.

## Decisão

**Recusada pelo planejador em 2026-08-31** (revertido no mesmo dia). Conserto declarado pelo
próprio texto como ato do dono, não de agente: escreve em `fontes-legadas/` (ex-`obsidian/`),
fora do escopo de tarefa de `agente-científico`; a validação de mérito que falta já está
escopada em `T-063` (concluída).

**Reclassificada para `aceita` em 2026-08-31**: `PAPEIS.md` §7 confirma que escrita em
`fontes-legadas/` é reservada ao dono — governança real, não falta de vaga.

**Arquivada pelo planejador em 2026-12-10.** Alvo deixou de existir: 21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md (Rota 21) e 17_kummer_asymptotic_valuation.py sairam com legacy/ (commit 329f324e, 2026-08-26) e nao estao em fontes-legadas/; a premissa de bloqueio (escrita em fontes-legadas e do dono, PAPEIS.md) tambem caiu (DEC-009), mas o que decide e a ausencia do documento a corrigir. Reexecutar: git ls-files | grep -v -E '^research/(tarefas|oportunidades|revisoes|avaliacoes)/' | grep -c -i -E '21_Rota_Teorema_Escala|17_kummer_asymptotic_valuation' devolve 0 (controle: o mesmo comando com 24_Rota_Fatoracao_Central_Kummer_Preprint devolve 1); git log --diff-filter=D --format=%h -1 -- '*21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md' devolve 329f324e. Prova completa: bash research/tarefas/T-329/outbox/codigo/verificar.sh (secao OP-160).
