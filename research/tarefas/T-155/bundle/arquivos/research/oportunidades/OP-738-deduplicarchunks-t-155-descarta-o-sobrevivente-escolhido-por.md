---
id: OP-738
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: T-155, RC-T-155
criado_em: 2026-09-15
atualizado_em: 2026-09-23
---

# OP-738 — deduplicarChunks (T-155) descarta o sobrevivente escolhido por fase quando um terceiro duplicata coincidente aparece no mesmo grupo: 279 grupos e 583 decisoes ja divergem no corpus atual

## Oportunidade

Consertar `deduplicarChunks` (em `research/ferramentas/indexar-corpus.js`, promovido de
`outbox/codigo/indexar-corpus.js` de T-155) para que, quando um grupo de duplicatas tiver uma
ou mais decisões de fase, o sobrevivente escolhido seja um dos `ladoAutoritativo` decididos —
nunca `restantes[0]` por ordem alfabética de varredura, que hoje ignora a decisão sempre que o
grupo tem 3 ou mais membros.

## Por que vale

Medido em `RC-T-155`: reexecutando `deduplicarChunks` com os mesmos dados reais de
`medir-dedup-t155.js`, **279 dos 7.553 grupos com duplicata** (3,7%) têm decisão de fase e mais
de um membro restante depois dela — a condição que aciona o defeito. Nesses grupos, **583
decisões de fase** têm o `mantido` declarado em `meta.dedup.decisoes_por_fase` divergindo do
que de fato sobrevive no índice: o sobrevivente real vira um terceiro arquivo, sem relação com
`propriedade.md`, que por coincidência compartilha o mesmo texto. Exemplo verificável: entidade
`PSQ-PREPRINT-SCHOOF-M2` (`research/migracao/propriedade.md:233`, fase `validada`) — decisão de
fase escolhe manter `fontes-legadas/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md`,
mas o sobrevivente real é `artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md`
— nem o legado, nem o destino.

Sem o conserto: quando a primeira entidade em fase `migrada` cair em um destes padrões (ou em
um novo grupo com a mesma forma), o critério de morte 2 de T-155 — "nenhuma entidade migrada
aponta para `fontes-legadas`" — pode ser violado de um jeito que nenhuma medição feita em
T-155 detectaria, porque a medição de T-155 rodou inteira sobre entidades `preparada`/
`validada`, onde o defeito já existe mas passa despercebido (o critério só testa contra
`fase === "migrada"`). Além disso, a tabela de auditoria (`meta.dedup.decisoes_por_fase`) já
está incorreta hoje para 583 decisões, quebrando a promessa de `resultado.md` seção 3 de que
"a promoção futura para `migrada` de qualquer entidade seja auditável sem reler código".

## Custo estimado

Baixo. O conserto é local a `deduplicarChunks`: depois do laço que popula `descartados` e monta
`porFase` para o grupo, se `porFase` (do grupo) não estiver vazio, escolher o sobrevivente entre
os `ladoAutoritativo` decididos (por exemplo, ordenando por `arquivo` para manter
determinismo) em vez de `restantes[0]` incondicional; cair em `restantes[0]` só quando o grupo
não teve nenhuma decisão de fase. Não muda a contagem de `chunksDepois` nem o critério de
morte 1 (redução ≥30%) — só corrige qual arquivo específico sobrevive. Precisa ser replicado
nas duas cópias da função (`research/ferramentas/indexar-corpus.js` uma vez promovido, e
qualquer cópia futura tipo `medir-dedup-t155.js`), o que já é o padrão declarado em
`resultado.md` seção 3 para manter as duas em sincronia.

## Critério de morte

Falha se, depois do conserto, reexecutar a mesma instrumentação (comparar `ladoAutoritativo`
de cada decisão de fase contra o sobrevivente real de `mantidos`) ainda encontrar qualquer
grupo com decisão de fase cujo `mantido` declarado não seja o sobrevivente real.

## Busca de duplicata

Buscado por `T-155`, `deduplicarChunks`, `indexar-corpus` e `dedup` em
`research/oportunidades/*.md`: nenhuma oportunidade aberta cobre este mecanismo — T-155 é a
tarefa que introduziu `deduplicarChunks`, então não havia como o defeito ter sido registrado
antes desta revisão. `OP-736` e `OP-737` (confirmadas na mesma rodada desta revisão) tratam de
achados diferentes e não-sobrepostos: `OP-736` é sobre o critério de morte 2 nunca ter sido
exercitado contra caso real (vacuidade), e `OP-737` é sobre 622 chunks de duplicata
pré-existente sem relação com `research/linhagens`. Nenhuma das duas cobre a interação entre a
decisão de fase e o dedup genérico que este achado mede.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova. O defeito está no código da entrega de `T-155` (`outbox/codigo/indexar-corpus.js`); `grep -n deduplicar research/ferramentas/*.js` mostra que ele **não** foi promovido para `research/ferramentas/`, e `T-155` está `bloqueada` por esta OP (evento 000009). O conserto é a reentrega de `T-155` depois do reescopo pelo `diretor` (`FLUXO.md` §3-ter). Uma tarefa separada duplicaria `T-155`.

Seis perguntas: (1) critério vivo — lendo `RC-T-155` e esta OP, a divergência foi medida por `T-155/outbox/codigo/medir-dedup-t155.js`, que não reexecutei; (2) morte presente e observável; (3) artefato existe; (4) sem duplicata (`OP-737` trata dos 622 chunks pré-existentes, outro defeito); (5) conserto nomeado na §Custo; (6) cabe num ciclo.

`aceita` não trava o portão `BLOQUEIO_AINDA_ABERTO`, que só barra `aberta` (comentário de `despertar.js` perto da linha 658). Então o `diretor` pode reescopar `T-155`. Quem concluir a reentrega encerra esta OP.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
