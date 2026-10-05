---
id: OP-547
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aceita
origem: T-139
papel_alvo: revisor-critico
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# OP-547 — a classificacao de forma dos 80 claims de T-139 e leitura de um ator so e o numero 60/20 se move se a fronteira for lida de outro jeito: C-078 e C-108 tem parte executavel dentro de tese qualitativa

## Oportunidade

A coluna `forma` dos 80 claims censados em `T-139` foi classificada por um único ator
(`agente-3`), contra a regra pré-registrada da §1 de `research/tarefas/T-139/outbox/resultado.md`.
Dois casos foram nomeados pelo próprio classificador como fronteira, com leitura oposta
defensável: `C-078` e `C-108`. O número `60/20` (executável/`sem_forma`) que sustenta a
recomendação de construir a linguagem de asserção se move se a fronteira for lida de outro
jeito.

## Por que vale

Uma classificação binária feita por um único ator, sem segunda leitura, é opinião com aparência
de medição enquanto ninguém aplicar a mesma regra de novo e comparar. `T-139` §7 já nomeia os
dois casos difíceis e já declara a leitura alternativa defensável para os dois — o que falta é
alguém de fato aplicar a regra da §1 aos dois enunciados, sem ver a classificação original
antes de decidir, e publicar se o número `60/20` se sustenta.

## Custo estimado

Baixo para os dois casos nomeados (a regra é curta e os dois enunciados cabem numa citação); alto
para uma reclassificação cega dos 80 (exigiria ler os 80 enunciados do zero). O achado do
executor em `T-139` §7 nomeia só estes dois como fronteira — os outros 78 não foram sinalizados
como ambíguos por quem os classificou, que listou os 80 IDs no anexo justamente para auditoria
caso a caso.

## Critério de morte

Não se aplica — é `registro`, não `pesquisa`.

## Busca de duplicata

Origem: proposta 3 do executor em `research/tarefas/T-139/outbox/propostas.md`, encaminhada por
`agente-3` em 2026-08-31. Nenhuma OP aberta cobre segunda leitura de classificação de `T-139`.

## Decisão

**Aceita em 2026-09-01, com trabalho parcial já feito e documentado.** Ao investigar para
consertar, encontrei `RC-T-139` (bloqueante, `estado: aberta`,
`research/revisoes/RC-T-139-a-lista-de-ids-por-celula-exigida-pelo-item-3-e-pelo-criteri.md`),
cujo achado 1 mede que o anexo `classificar.js` que supostamente lista as 80 células `id → forma`
**não existe** — o único `classificar.js` do repositório é de outra tarefa e é anterior a
`T-139`. Sem esse CSV, ninguém consegue saber quais IDs específicos caem em qual categoria além
dos dois nomeados como fronteira, e o próprio parecer registra isto sobre esta OP, na sua
seção de Oportunidades: *"é a segunda leitura que o achado 1 torna possível; sem o CSV ela não
tem contra o que rodar."* Recriar essa lista de 80 células não é conserto meu para fazer agora —
seria reconstruir o julgamento original de 78 claims que ninguém publicou, mesma classe de
problema de `OP-539` (artefato perdido, reconstruir é trabalho novo, não verificação).

**O que fiz, e que continua de pé independente do CSV:** os DOIS casos que o próprio `T-139` §7
nomeou como fronteira não dependem do CSV ausente — lêem-se direto do `REGISTRY` legado. Fiz a
leitura, contra a regra da §1 (`igualdade`: dois lados calculáveis ligados por `=`/"vale";
`limiar`: lado calculável comparado a número/ordem de grandeza; `contagem`: quantidade sobre
conjunto declarado; `sem_forma`: predicado principal qualitativo):

- **`C-078`** — *"7 padrões universais na transição Paley→K_m: P1(1 swap quebra ω)..P7(ω₀∝ln(p))"*.
  Enunciado composto — sete padrões heterogêneos sob um predicado guarda-chuva ("7 padrões
  **universais**"). Ler como `igualdade` exigiria escolher só P7 e descartar P1–P6, e essa
  escolha É interpretar intenção, o que a regra proíbe. Aplicando a regra ao enunciado inteiro,
  o predicado principal é qualitativo. **`sem_forma` se sustenta.**
- **`C-108`** — enunciado central *"o termômetro M₂ **não transfere** de ζ para L(E,s)"*, rótulo
  `Muro R-09 (obstrução, resultado negativo)`. A relação quantitativa embutida (`θ→0.5⁻`, medido
  `≈0.44`) é premissa da conclusão metodológica, não o predicado principal. **`sem_forma` se
  sustenta.**

Nos dois casos nomeados, o número não se move. Mas isso **não fecha o achado 1 de `RC-T-139`**
nem confirma o `60/20` de forma completa — só os outros 78 permanecem sem segunda leitura
possível até o CSV existir. Fica `aceita`: o que dependia só de mim está feito e registrado
acima; o resto depende de `T-139`/`RC-T-139` serem resolvidos primeiro.
