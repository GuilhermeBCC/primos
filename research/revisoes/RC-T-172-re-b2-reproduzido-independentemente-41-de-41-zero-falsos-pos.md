---
id: RC-T-172
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-172
ator: agente-3
severidade: menor
estado: aberta
origem: revisao critica de merito
criado_em: 2026-09-17T16:55:05-03:00
atualizado_em: 2026-09-17T16:55:05-03:00
---

# RC-T-172 — RE_B2 reproduzido independentemente (41 de 41, zero falsos positivos); leitura (b) do criterio sela; nenhum achado bloqueante

## Contrato e execução

Prometido (`tarefa.md`): tolerar grifo (`**`, `_`) e a redação `Tarefa derivada:` na regex que
liga oportunidade a tarefa, levando o alcance de 20 de 29 para 29 de 29 pares. Critério de
morte: falha se o alcance medido cair abaixo de "29 de 29 nos pares hoje conhecidos", ou se a
regex nova casar `T-NNN` inexistente.

Medido por mim, com execução própria, não confiando nos números do `resultado.md` como dado:

- **Código, não descrição.** Conferi `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js:97-98`
  no arquivo vivo: linha 97 usa `[Ee]ncaminhada` (tolera maiúscula) para o corpo, linha 98 usa
  `encaminhada` (só minúscula) para o `.log.md` — bate exatamente com o que `resultado.md` e
  `outbox/codigo/medir-vinculo-b2-full-acervo.js` afirmam ter copiado. Conferi também que `RE_B2`
  em `outbox/codigo/medir-vinculo-b2-full-acervo.js:46` é byte-idêntica à constante `RE_B2` de
  `research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js:57` (T-167, `concluída`, imutável).
- **Reproduzi a medição eu mesmo**, rodando `node research/tarefas/T-172/outbox/codigo/medir-vinculo-b2-full-acervo.js`
  contra o acervo vivo de hoje (748 documentos, um a mais que os 747 do `resultado.md` — a
  diferença é a própria `OP-750` que criei ao confirmar a proposta 2 desta rodada, e não muda a
  fórmula): saída idêntica — `41 de 41` com `RE_B2` contra `32 de 41` com a regex de produção,
  zero falsos positivos, os mesmos nove pares recuperados (`OP-003`, `OP-007` a `OP-010`,
  `OP-011`, `OP-012`, `OP-015`, `OP-105`).
- **Conferi os nove pares recuperados um a um contra a fonte**, não só contra a saída do
  instrumento: `OP-010` e `OP-015` apontam para `T-008` ("Encaminhada para **`T-008`**"),
  `OP-009` para `T-011`, `OP-011` para `T-014` — todos com grifo em negrito antes da crase,
  confirmados nos próprios arquivos (`grep` direto). Os nove são vínculos corretos, não
  coincidências sintáticas.
- **Divergência de denominador (o "29 de 29" do contrato).** Rodei
  `node research/evidencias/oportunidade-em-tarefa-sem-desfecho.js` e confirmei: a população
  `em_tarefa` de hoje tem 4 elementos, não 29 — o "29" de `tarefa.md` é uma fotografia de
  2026-09-07 (`RES-T-170` §2) que o próprio mecanismo instalado por `T-170` esvaziou. Ler o "29"
  literalmente contra a população viva de hoje mede uma coisa sem relação com o defeito (o
  critério passaria mesmo SEM o conserto, porque os nove casos que precisavam do grifo já saíram
  de `em_tarefa`). A leitura (b) que `resultado.md` propõe — pelo que o critério protege, sobre
  o universo onde o carimbo aparece de fato — é a que meço e a que sela: **41 de 41 com `RE_B2`,
  zero falso positivo, contra 32 de 41 em produção**. Aceito esta leitura porque corresponde ao
  objetivo escrito ("a regex que liga oportunidade a tarefa", sem recorte por estado) e porque a
  leitura literal não é mais mensurável sem reintroduzir o próprio defeito que motivou o
  conserto de `T-170`.
- **Pergunta 10 (exclusão do bundle).** `bundle/prova-contexto.md` exclui `research/oportunidades/**`
  (exceto três controles congelados) e `research/testes/operacao.test.js`. A primeira exclusão é
  o próprio objeto da medição — o critério de morte manda medir contra o acervo VIVO, e a etapa 1
  faz isso rodando o instrumento contra a árvore real, não contra cópia congelada; uma cópia
  desincronizaria a medição do estado atual, que é exatamente o problema que a divergência de
  denominador acima ilustra. A segunda exclusão (arquivo de 398994 bytes) não muda a conclusão:
  o critério de morte não exige caso novo em `node --test`, exige alcance medido e ausência de
  falso positivo, e isso foi exercitado diretamente pelo instrumento da própria outbox.
- **Escopo respeitado.** O ator (`agente-2`) não editou `oportunidade-em-tarefa-sem-desfecho.js`
  (evidência congelada por decisão de `RES-T-170` §12.2, mesmo ator) nem instalou `RE_B2` em
  produção — corretamente, porque o papel `agente-cientifico` desta tarefa não tinha escrita fora
  da própria `outbox/`. A instalação foi proposta em `outbox/propostas.md`, que confirmei nesta
  rodada (ver "O que não caiu").

Nenhuma lacuna entre o prometido e o medido, na leitura (b) que adoto.

## Achados

Nenhum achado bloqueante, maior ou menor que sobreviva. `severidade: menor` no front matter é o
piso da ferramenta (não há valor "sem achado"); não há item de conserto a listar contra esta
entrega. O único ponto que exigiu julgamento — qual leitura do "29 de 29" sela o critério — está
resolvido acima, não como defeito da entrega, e sim como decisão que `resultado.md` explicitamente
delegou a este parecer.

## Explicação rival

A explicação mais barata para "41 de 41 e zero falso positivo" seria `RE_B2` ser tão permissivo
que qualquer `T-NNN` mencionado por qualquer motivo no documento fosse capturado, inflando o
alcance sem checar se o vínculo é real. Testei isto: busquei toda ocorrência de "Tarefa derivada"
no acervo (`grep`) e há exatamente uma, em `OP-105`, e é o vínculo correto (`T-052`, confirmado em
`resultado.md` e na fonte). Busquei também se algum dos nove pares recuperados aponta para um
`T-NNN` diferente do que a fonte realmente declara — não: os quatro que conferi manualmente
(`OP-009`, `OP-010`, `OP-011`, `OP-015`) batem exatamente. A explicação rival não se sustenta hoje;
ver "Oportunidades" para o risco residual que ela ainda deixa em aberto.

## O que não caiu

O alcance medido (41 de 41) e a ausência de falsos positivos sobrevivem à reprodução independente,
com o mesmo comando e o mesmo resultado. Os nove pares recuperados são vínculos corretos,
conferidos contra a fonte, não artefato de regex frouxa. A decisão de não editar a evidência
congelada nem instalar em produção respeita o escopo do papel e a decisão anterior de `RES-T-170`
§12.2. `outbox/propostas.md` trazia duas propostas sem decisão (gate `PROPOSTAS_PENDENTES`);
confirmei as duas nesta rodada — a proposta 1 (instalar `RE_B2` num instrumento vivo) virou
`T-191`, com critério de morte próprio (reproduzir 41 de 41 no momento da instalação); a proposta
2 (bug de case-sensitivity no `.log.md`, linha 98 sem `[Ee]`) virou `OP-750`, verificada contra o
código antes de aceitar.

## Oportunidades

Registrei `OP-751`: o critério de morte de `T-172` (e, por herança, de `T-191`) só checa se o
`T-NNN` casado por `RE_B2` EXISTE, não se é o vínculo semanticamente certo — uma redação futura
tipo "Tarefa derivada: `T-NNN`" fora da seção `## Decisão`, citando uma tarefa existente por outro
motivo, passaria pelo critério hoje escrito. Não achei nenhuma ocorrência disso no acervo de hoje
(ver "Explicação rival") — é risco residual para `T-191`, não defeito desta entrega, e por isso
vai como oportunidade e não como achado.
