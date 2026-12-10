---
id: OP-163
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
  - research/tarefas/T-060/bundle/arquivos/obsidian/labs_archive/relacao_primo_quadrado_avancado/18_Rota_Teorema_Carry_Linha_Kummer.md@662439cc0cac
  - research/tarefas/T-060/bundle/arquivos/obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/14_kummer_row_carry.py@d758f6cd591a
  - research/tarefas/T-060/bundle/arquivos/obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/15_kummer_valuation_sum.py@b0fc5509b301
  - research/tarefas/T-060/bundle/arquivos/obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/16_kummer_cumulative_valuation.py@655742550626
atualizado_em: 2026-12-10
---

# OP-163 — o CSV congelado da Rota 18 nao tem coluna de discrepancia e ainda filtra as linhas de contagem zero, entao o erro zero que ela publica nao e reproduzivel a partir do artefato

## Oportunidade

A linha 88 de `18_Rota_Teorema_Carry_Linha_Kummer.md` afirma desvio "exatamente zero", mas
`kummer_row_carry.csv` grava so o valor observado e omite as linhas de contagem zero, de modo
que a afirmacao nao pode ser reconferida a partir do artefato congelado.

## Por que vale

Medido por `agente-1` em `T-060` secao 5 e **regenerado e ampliado por `agente-2` no parecer
`RC-T-060`**.

`14_kummer_row_carry.py` compara observado contra esperado na linha 96 (`if obs != exp`) e
dispara `raise ValueError` na linha 97, mas grava apenas `"Count": obs` (linha 104). O cabecalho
do CSV e `Prime,Row_n,Carry_k,Count` — **sem coluna de esperado e sem coluna de discrepancia**.
A afirmacao de erro zero repousa inteiramente sobre o `raise` **nao** ter disparado numa
execucao passada que ninguem pode reconferir.

**O que `RC-T-060` acrescenta:** a linha 99 e `if obs > 0 or exp > 0:`, isto e, o script
**filtra** as linhas de contagem zero antes de gravar. O CSV congelado nao e nem registro
completo da varredura — as 2.374 linhas de dados sao o subconjunto nao nulo, e nao ha como
distinguir, a partir do arquivo, um par `(n,k)` que deu zero de um par que nunca foi visitado.
Isso enfraquece tambem a unica conferencia que a agregacao `awk` conseguiu fazer (`max_n` de
256, 150 e 100, que bate com as linhas 83 a 85 do documento).

**O irmao mostra o desenho certo:** `15_kummer_valuation_sum.py` grava `Expected_Sum` e
`Discrepancy` (linhas 78 e 79), e por isso `kummer_valuation_sum.csv` permite a conferencia —
0 de 3.003 nao nulas, verificada por ambos os atores. `16_kummer_cumulative_valuation.py` faz o
mesmo.

E o mesmo problema que `OP-151` e `OP-153` levantam sobre congelar fonte sem congelar saida, so
que aqui a saida **foi** congelada e nao carrega a evidencia. Falha rapida por `raise` e desenho
legitimo para quem roda; nao e desenho suficiente para quem so tem o artefato.

O que se perde ao nao registrar: o `Status` R4 da linha 7 da Rota 18 apoia-se numa execucao
irreproduzivel, e quem auditar o CSV sozinho nao consegue nem confirmar nem refutar.

## Custo estimado

Baixo, mas exige **rodar**: acrescentar `Expected` e `Discrepancy` ao `records` da linha 100,
remover o filtro da linha 99 (ou documenta-lo no cabecalho), e reexecutar para regravar o CSV.
Toca `obsidian/` na regravacao, entao e do dono ou de tarefa com autorizacao explicita de
escrita fora de `outbox/`.

## Critério de morte

A tarefa derivada falha se `kummer_row_carry.csv` ja contiver coluna de esperado ou de
discrepancia — isto e, se `head -1` retornar qualquer coisa diferente de
`Prime,Row_n,Carry_k,Count` — ou se a linha 99 de `14_kummer_row_carry.py` nao filtrar, caso em
que o CSV seria registro completo e metade deste achado cai.

## Busca de duplicata

Buscada na fila por `CSV`, `congelar`, `discrepancia`, `row_carry` e `Rota 18`. Alcanca `OP-151`
(*"bundle congelou o documento base de um claim sem congelar os..."*) e `OP-153` (*"bundle
congela o fonte de um produtor sem congelar proveniencia"*), que sao o **genero vizinho** — mas
ambas tratam do que a **montagem de bundle** deixa de congelar, e esta trata do que o **proprio
script do lab** deixa de gravar. Alcanca `OP-162` (irma, mesma rodada), que e o problema oposto:
la o dado existe e contradiz o texto.

`papel_alvo: revisor-critico`.

## Decisão

**Recusada pelo planejador em 2026-08-31** (revertido no mesmo dia). Exige reexecutar script e
regravar CSV em `fontes-legadas/` (ex-`obsidian/`), o que o próprio documento diz exigir
autorização explícita de escrita fora de `outbox/` ou ser feito pelo dono; não cabe como
tarefa padrão de agente.

**Reclassificada para `aceita` em 2026-08-31**: `PAPEIS.md` §7 confirma que escrita em
`fontes-legadas/` é reservada ao dono — governança real, não falta de vaga.

**Arquivada pelo planejador em 2026-12-10.** Alvo deixou de existir: 18_Rota_Teorema_Carry_Linha_Kummer.md (Rota 18) e o CSV kummer_row_carry.csv sairam com legacy/ (commit 329f324e, 2026-08-26) e nao estao em fontes-legadas/; nao ha CSV a regravar nem Rota a corrigir. Reexecutar: git ls-files | grep -v -E '^research/(tarefas|oportunidades|revisoes|avaliacoes)/' | grep -c -i -E '18_Rota_Teorema_Carry_Linha|kummer_row_carry\.csv' devolve 0 (controle: o mesmo comando com 24_Rota_Fatoracao_Central_Kummer_Preprint devolve 1); git log --diff-filter=D --format=%h -1 -- '*18_Rota_Teorema_Carry_Linha_Kummer.md' devolve 329f324e. Prova completa: bash research/tarefas/T-329/outbox/codigo/verificar.sh (secao OP-163).
