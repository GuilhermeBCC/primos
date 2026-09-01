---
id: OP-124
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-042
papel_alvo: montador-contexto
criado_em: 2026-08-16
medido_em:
  - research/tarefas/T-042/bundle/arquivos/obsidian/brain/REGISTRY.md@ee1c03ccab36
  - research/tarefas/T-042/bundle/instrucoes.md@3cb8ec580e6b
  - research/tarefas/T-042/outbox/resultado.md@e085d1a333bc
atualizado_em: 2026-08-31
---

# OP-124 — a secao 6 do instrucoes.md de T-042 atribuiu a obj_6 um Status que e da fronteira F-04

## Oportunidade

A secao 6 do `research/tarefas/T-042/bundle/instrucoes.md` — o portao de precedencia — atribuiu a `obj_6` um bloco de `Status` que, no `REGISTRY.md` do bundle, pertence a fronteira `F-04` (Ponte Matematica ↔ Ciencia da Computacao, linhas 41-44). `F-03` aparece em `🟢 EM FOCO` na linha **27** (cabecalho em 26), e `obj_6` nao tem bloco de `Status` nesse intervalo. **Nota de quem registrou:** o `resultado.md` de T-042 cita a linha 31 para o `Status` de `F-03`; reconferido no arquivo congelado, 31 e `- **Artefatos**` e o `Status` esta em 27. O erro e de numero de linha, nao de conteudo — o texto citado e verbatim — e nao altera a conclusao desta oportunidade. Ver `RC-T-042` achado 2.

## Por que vale

Medido na secao 5.2 do `research/tarefas/T-042/outbox/resultado.md`. A conclusao operacional do portao — "esta tarefa nao e descoberta, e confronto documental" — **permanece de pe**, porque `F-04` e justamente a fronteira que `C-109` fechou; o defeito e de atribuicao, nao de veredito, e por isso o custo e baixo. O ganho concreto: o arquivo medido chama a si mesmo `fronteira3`, vive sob `obj_6_riemann_hypothesis/`, e `OP-024` fala em `F-03` — tres nomes que o bundle nao reconcilia. Um portao de precedencia que erra de quem e o `Status` pode, num caso menos benigno, liberar como "ja resolvido" tema que esta aberto. O que se perde ao nao fazer: a proxima montagem herda a mesma leitura sem que nada a contradiga.

## Custo estimado

Baixo. As linhas estao citadas verbatim em T-042 e o `REGISTRY.md` esta congelado no bundle. O trabalho e de reconciliacao de nomes (`fronteira3` / `obj_6` / `F-03` / `F-04`) na montagem, nao de conteudo cientifico.

## Critério de morte

Reler as linhas 31 e 41-44 do `REGISTRY.md` congelado em `research/tarefas/T-042/bundle/arquivos/obsidian/brain/REGISTRY.md`. Se o bloco de `Status` citado pela secao 6 do `instrucoes.md` de fato pertencer a `obj_6`/`F-03` — e nao a `F-04` —, nao ha erro de atribuicao, e o registro fica como leitura errada de quem abriu esta oportunidade.

## Busca de duplicata

Rodado `grep -ril` sobre `research/oportunidades/` para `F-04` e para `montagem|manifesto-montagem`. `F-04` retorna `OP-013` e `OP-022`; `montagem` retorna `OP-016`, `OP-017`, `OP-025`, `OP-027`, `OP-028` e `OP-043`. Nenhuma trata de atribuicao errada de bloco de `Status` no portao de precedencia: `OP-013` conta claims apontando para fronteira cujo documento nao os lista, `OP-025` e a divergencia norma-vs-codigo sobre entidade ausente do manifesto, `OP-027` e omissao de pareceres no bundle, `OP-028` e a rota de oportunidades ao montador, `OP-043` e truncamento do `instrucoes.md`. Nenhuma duplicata encontrada.

## Decisão

**Encerrada em 2026-08-31.** A atribuicao errada em si (secao 6 de instrucoes.md citando bloco de Status de F-04 como se fosse de obj_6/F-03) ja tinha sido corrigida em research/tarefas/T-042/outbox/resultado.md secao 5.2, que reconcilia fronteira3/obj_6/F-03/F-04 e mantem o veredito operacional de pe. Residuo corrigido agora: a propria secao 5.2 citava linha 30/31 para o header/Status de F-03 (dois lugares: paragrafo e tabela de citacoes), mas o REGISTRY.md congelado no bundle tem o header em 26 e o Status em 27 (31 e '- **Artefatos**') -- exatamente a divergencia que a nota da oportunidade ja apontava. Corrigido para 26/27 nos dois lugares.
