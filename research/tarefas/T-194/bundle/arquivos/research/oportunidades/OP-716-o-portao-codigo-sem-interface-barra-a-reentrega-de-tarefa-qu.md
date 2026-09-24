---
id: OP-716
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: em_tarefa
origem: T-092
papel_alvo: diretor
criado_em: 2026-09-10
atualizado_em: 2026-09-23
---

# OP-716 — o portao CODIGO_SEM_INTERFACE barra a reentrega de tarefa que voltou por bloqueio e nao por devolvida: a isencao de OP-571 so le a fotografia gravada em devolvida, e T-092 nao entrega sem reescrever fracao_por_escala.js e patch_divergencia_ap.js, cujos sha256 estao pinados em RES-T-092 secao 11

## Oportunidade

Uma tarefa que já entregou `.js` em `outbox/codigo` antes de o portão `CODIGO_SEM_INTERFACE`
existir, e que volta a `executando` por **bloqueio** (e não por `devolvida`), não consegue
reentregar sem reescrever `.js` cujo `sha256` já foi publicado e verificado.

## Por que vale

**Medido em `T-092`, 2026-09-10, ator `agente-2`.** A segunda volta de `T-092` corrigiu só prosa
de `outbox/resultado.md` (os quatro «Menor conserto» de `RC-T-092`) e acrescentou um `.js` novo
com interface. A transição para `resultado_entregue` devolveu:

```
node research/ferramentas/tarefas.js transition --root research/tarefas --id T-092 \
  --status resultado_entregue --ator agente-2 --claim-token <token> --reason "..."
→ [CODIGO_SEM_INTERFACE] fracao_por_escala.js: artefato outbox/codigo precisa exportar a interface reutilizavel.
```

`grep -nE "module\.exports|exports\.|require\.main"` sobre
`research/tarefas/T-092/outbox/codigo/fracao_por_escala.js` e `patch_divergencia_ap.js` não
acha nada: os dois são de 2026-08-26, anteriores ao portão (`441b5ea2`, 2026-09-01, segundo
`OP-571`). E os dois estão pinados em `RES-T-092` §11 (`c74b8dc3…` e `146ea243…`, reconferidos
10/10 hoje). O papel `agente-cientifico` §9.1 proíbe reescrever faixa autenticada por `sha256`,
e o critério de aceitação (b) do bundle desta volta exige que os dez pinos continuem conferindo.

**Por que a isenção de `OP-571` não alcança.** Lendo `research/ferramentas/tarefas.js`: o portão
pula um `.js` só se `codigoAnterior.get(nome) === sha256(bytes)` (`:226`); `codigoAnterior` vem de
`devolucaoPendente(current.events)?.payload?.outbox_codigo_sha256` (`:1179-1182`), e a fotografia
`outbox_codigo_sha256` só é gravada quando `status === "devolvida"` (`:1308`). `T-092` voltou por
outro caminho — `em_conformidade → bloqueada` (evento `000013`, esgotamento de ator no rito) e
`bloqueada → contexto_pendente` (evento `000014`) — e **nunca** passou por `devolvida`. Logo
`codigoAnterior` vem vazio e o portão roda cheio sobre artefatos históricos, que é exatamente o que
o comentário de `:209-211` diz não fazer: *«tarefas historicas nao sao revalidadas nem reescritas»*.

**O que se perde ao não fazer.** `T-092` fica em `executando` com a entrega completa na outbox e
nenhuma transição legítima para a frente: reescrever os `.js` destrói os pinos, mover os `.js`
para subdiretório para escapar da varredura rasa seria contornar o portão e mudaria caminhos
publicados. Toda tarefa anterior a 2026-09-01 com `.js` na outbox que volte por bloqueio,
reescopo ou qualquer caminho que não seja `devolvida` bate na mesma parede.

## Custo estimado

Baixo. O menor conserto é trocar a fonte da fotografia: em vez de só a de `devolvida`, usar a
fotografia de `outbox/codigo` do **último** `resultado_entregue` desta tarefa (ou, na falta dela,
os `sha256` já publicados — mas isso exigiria ler prosa). Alternativa mais estreita: gravar
`outbox_codigo_sha256` também em `bloqueada` quando o estado anterior for `em_revisao` ou
`em_conformidade`, que é o caso de `T-092`. Os três testes de `OP-571` em
`research/testes/operacao.test.js` são o molde.

## Critério de morte

Morre se existir, hoje, transição legítima ao alcance do executor que leve `T-092` a
`resultado_entregue` sem alterar os bytes de `outbox/codigo/fracao_por_escala.js` e
`outbox/codigo/patch_divergencia_ap.js` — por exemplo, se `tarefas.js` aceitar alguma opção de
reentrega que eu não achei. Nesse caso o defeito é de documentação, não de portão.

## Busca de duplicata

`grep -n "CODIGO_SEM_INTERFACE|codigoAnterior|OP-571"` em `research/oportunidades/OP-*.md`:
`OP-482` (cria o portão), `OP-571` (encerrada 2026-09-03: isenção para reentrega **depois de
`devolvida`**; o próprio encerramento diz que o mecanismo é prospectivo), `OP-577` (o portão
confere forma e não execução — defeito oposto), `OP-620` e `OP-698` (citam o portão de passagem).
Nenhuma cobre a volta por bloqueio. Esta é o caminho que `OP-571` deixou de fora, não duplicata
dela.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`.** Encaminhada para `T-194`.

Seis perguntas: (1) vivo: o último evento de `T-092` (`bloqueada`, ator `agente-2`) registra a recusa `CODIGO_SEM_INTERFACE`, e `grep -n CODIGO_SEM_INTERFACE research/ferramentas/tarefas.js` mostra a isenção de `OP-571` ancorada na devolução (linhas 228-240 e 313-320); (2) morte reescrita no escopo do conserto (teste antes e depois, sem isentar byte novo); (3) artefato existe; (4) sem duplicata: `OP-571` está `encerrada` e cobriu só `devolvida`; nenhuma tarefa cita `OP-716`; (5) conserto nomeado na §Custo; (6) cabe num ciclo. Quórum de nível 3 declarado porque `tarefas.js` está em `ARQUIVOS_ANCORADOS`. Classe 1: `T-092` está bloqueada por esta OP.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
