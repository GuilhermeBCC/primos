---
id: OP-145
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: arquivada
origem: T-054
criado_em: 2026-08-17
medido_em:
  - research/tarefas/T-054/bundle/arquivos/obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/18_kummer_central_valuation_sum.py@4341d046db95
  - research/tarefas/T-054/outbox/propostas.md@ba6c1c4c9862
  - research/tarefas/T-054/outbox/resultado.md@76c217b93140
atualizado_em: 2026-12-10
---

# OP-145 — Rota 22 secao 4 declara validacao computacional para 1.5 citando 18_kummer_central_valuation_sum.py, cujo unico modelo e 2ln2 (linha 55 c1 = 2 - 2*math.log(2)) e cujas unicas ocorrencias de 1.5 sao linewidth=1.5

## Oportunidade

A secao 4 da Rota 22 afirma que a razao empirica "converge estavelmente para o limite teorico de $1.5$" citando `experiments/18_kummer_central_valuation_sum.py` como sua validacao, e o script nao implementa modelo `1,5` nenhum.

## Por que vale

Medido duas vezes de forma independente — pelo executor de `T-054` (secao 5) e por `agente-3` no parecer `RC-T-054`, cada um com seu proprio `grep` sobre a copia congelada. A linha 55 do script e `c1 = 2 - 2 * math.log(2)`; as tres curvas plotadas (linhas 93-95) sao `interval theory`, `2ln2*pi(n)*(1-1/ln n)` e `2ln2*pi(n)`; as **unicas** ocorrencias de `1.5` no arquivo inteiro sao `linewidth=1.5`. O script implementa exatamente o `modelo_2ln2` que `omega-central-binomial.c` computa.

O que se perde ao nao fazer: fica de pe, numa superficie do lab, uma afirmacao de validacao empirica cuja evidencia citada diz o contrario — genero de defeito pior que o erro analitico da secao 3.2 da mesma Rota, porque **parece verificado**.

## Custo estimado

Baixo para medir (ja esta medido, duas vezes). O custo real e de decisao: a correcao e anotacao em superficie canonica e quem atravessa a barra e o `revisor-integrador`. O texto ja esta redigido em `research/tarefas/T-054/outbox/resultado.md` secao 10.2, com os dois consertos que `RC-T-054` exige antes de ele ser aplicado.

## Critério de morte

A tarefa derivada falha se `18_kummer_central_valuation_sum.py` contiver, em qualquer linha que nao seja `linewidth=`, uma constante `1.5` ou `3/2` usada como modelo — isto e, se a secao 4 da Rota 22 estiver certa e as duas medicoes de `T-054` erradas.

## Busca de duplicata

Busquei na fila (306 arquivos) por `18_kummer_central`, `validacao` + `script` e `script` + `contradiz`. Alcanca `OP-008` (*"C-041 cita script que nao alcanca a escala que o claim afirma"*, estado `aberta`) — **mesma familia, objeto diferente**: la o script existe e nao chega a escala; aqui o script chega e implementa o modelo oposto. **Nao e duplicata.** Origem: proposta 3 de `research/tarefas/T-054/outbox/propostas.md`, aceita por `agente-3`.

## Decisão

**Recusada pelo planejador em 2026-08-31** (revertido no mesmo dia). O texto de correção já
está redigido em `research/tarefas/T-054/outbox/resultado.md` §10.2, pendente apenas de
aplicação em superfície canônica.

**Tentei aplicar em 2026-08-31, e não consegui — achado que muda o motivo.** O arquivo-alvo
(`22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md`) **não existe em nenhum caminho vivo do
repositório**: não está em `artigos/`, nem em `fontes-legadas/` (que só guarda origens
DECLARADAS no manifesto, `AGENTS.md` §"Onde esse conteúdo está"), nem citado em
`research/migracao/propriedade.md`. Só existe congelado dentro dos bundles de `T-054`/`T-059`/
`T-060` (cópias históricas de tarefa). Diferente de `OP-146`: ali os dois arquivos-alvo existem
ao vivo em `artigos/` e o bloqueio é outro (originalidade não decidida); aqui não há para onde
escrever a nota de superação — o documento em si não foi declarado como origem viva. `aceita`
registra isso como achado correto e conserto pronto (o texto do §10.2), bloqueado por ausência
do alvo, não por falta de vaga nem por prerrogativa de papel.

**Arquivada pelo planejador em 2026-12-10.** Alvo deixou de existir: 22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md (Rota 22) e 18_kummer_central_valuation_sum.py sairam do repositorio com legacy/ (commit 329f324e, 2026-08-26) e nao estao em fontes-legadas/; o preprint vivo 24 nao repete a afirmacao de convergencia a 1.5. Reexecutar: git ls-files | grep -v -E '^research/(tarefas|oportunidades|revisoes|avaliacoes)/' | grep -c -i -E '22_Rota_Teorema_Soma|18_kummer_central_valuation_sum' devolve 0 (controle: o mesmo comando com 24_Rota_Fatoracao_Central_Kummer_Preprint devolve 1); git log --diff-filter=D --format=%h -1 -- '*22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md' devolve 329f324e. Prova completa: bash research/tarefas/T-329/outbox/codigo/verificar.sh (secao OP-145).
