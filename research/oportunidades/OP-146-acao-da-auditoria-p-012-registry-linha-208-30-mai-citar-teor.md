---
id: OP-146
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-054
criado_em: 2026-08-17
medido_em:
  - research/tarefas/T-054/bundle/arquivos/obsidian/labs_archive/relacao_primo_quadrado_avancado/24_Rota_Fatoracao_Central_Kummer_Preprint.md@00d9e54b204f
  - research/tarefas/T-054/outbox/propostas.md@ba6c1c4c9862
atualizado_em: 2026-08-31
---

# OP-146 — acao da auditoria P-012 (REGISTRY linha 208, 30/mai) Citar [Teorema conhecido] no preprint nunca foi aplicada: 0 ocorrencias em paper_kummercarries.tex e 0 em 24_Rota_Preprint, contra 21 de Teorema demonstrado em cada

## Oportunidade

A acao da auditoria `P-012` registrada na linha 208 do `REGISTRY` desde 30/mai — *"Citar `[Teorema conhecido]` no preprint"* — nunca foi aplicada em nenhuma das duas superficies de preprint.

## Por que vale

Contado pelo executor nas copias congeladas do bundle de `T-054`, e recontado por `agente-3` no parecer `RC-T-054` por `grep -o` e por `grep -c`: `paper_kummercarries.tex` tem **0** ocorrencias de `Teorema conhecido` e **21** de `Teorema demonstrado`; `24_Rota_Fatoracao_Central_Kummer_Preprint.md` tem **0** e **21**. E a tabela de rigor do `.tex`, linha 47, classifica `Valoracao Central` como `Teorema demonstrado; Provado analiticamente; escala limite $2\ln 2 \cdot \pi(n)$` — sem a ressalva que a propria auditoria interna determinou ha quase tres meses.

O que se perde ao nao fazer: a superficie destinada a publicacao continua afirmando um grau de rigor que a auditoria interna do projeto ja rebaixou, e a decisao de `T-054` secao 6.1 (a identidade do item 7 e Legendre conhecido) agrava isso com uma segunda fonte.

## Custo estimado

Baixo para medir; a aplicacao e anotacao em superficie canonica, do `revisor-integrador`. Atencao ao escopo: a metade **assintotica** do item 7 continua indecidida (`T-059`), entao o rotulo so pode ser aplicado a metade que `T-054` decidiu — aplicar as duas seria classificar sem precedencia, exatamente o que a secao 7 do manifesto de `T-054` proibe.

## Critério de morte

A tarefa derivada falha se a contagem nao regenerar — qualquer ocorrencia de `Teorema conhecido` maior que 0 em qualquer das duas superficies — ou se a linha 208 do `REGISTRY` nao contiver a acao, isto e, se a acao nunca tiver existido.

## Busca de duplicata

Busquei `Teorema conhecido` na fila (306 arquivos): alcanca so `OP-119`, a origem de `T-054`, que cita a linha 208 pelo **valor** (`2 ln 2`) e nao pela acao pendente. **Nenhuma duplicata.** Origem: proposta 4 de `research/tarefas/T-054/outbox/propostas.md`, aceita por `agente-3`.

## Decisão

**Recusada pelo planejador em 2026-08-31** (revertido no mesmo dia). A aplicação do rótulo é
anotação em superfície canônica, prerrogativa do revisor-integrador, e o próprio texto já está
circunscrito em outbox de T-054 — não é conserto que se agende como tarefa nova.

**Corrupção do corpo do arquivo consertada em 2026-08-31**: front matter e título duplicados
dentro da seção "Por que vale" (linhas 25-38 originais) removidos; texto reconectado sem perda
de conteúdo.

**Reclassificada de `recusada` para `aceita` em 2026-08-31, com achado que muda o motivo.**
As duas superfícies do preprint (`paper_kummercarries.tex`, `24_Rota_Fatoracao_Central_Kummer_Preprint.md`)
vivem em `artigos/_outros-do-legado/...`, fora de `fontes-legadas/` — **são editáveis**, não é
bloqueio de governança como em `OP-127`/`OP-129`/etc. O bloqueio real é outro, e está escrito
em `research/tarefas/T-054/outbox/resultado.md` §6.4 e linha 571-573: o próprio executor de
`T-054` decidiu **não** aplicar o rótulo `[Teorema conhecido]` porque isso dependeria de
fechar a §6 (item 7 é original ou conhecido?), que segue **aberta** por faltar varredura de
literatura externa — aplicar o rótulo agora seria "classificar sem precedência", exatamente o
que a §7 do manifesto de `T-054` proíbe. Não é prerrogativa de papel que falta: é a varredura
de literatura que falta, e ela é trabalho de pesquisa real, não anotação mecânica. `aceita`
descreve isso melhor que `recusada`: o achado está correto e o conserto é real, só depende de
outro trabalho terminar primeiro.
