---
id: OP-678
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-123, rodada de 2026-09-08 de agente-1: npm run research:preflight
papel_alvo: zelador
criado_em: 2026-09-08
atualizado_em: 2026-09-14
---

# OP-678 — preflight FALHA desde 2026-09-06: research/evidencias/brain/C-020/evidencia.md nasceu com estado_epistemico confirmado_no_escopo e rigor R2, e validar.js exige R3 ou R4

## Oportunidade

`npm run research:preflight` **falha** com `[RESEARCH] FALHOU (1 erro(s))` e a mensagem
`research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4`.
O dossie declara `estado_epistemico: confirmado_no_escopo` com `rigor: R2`, e `validar.js`
recusa essa combinacao.

## Por que vale

**O portao de encerramento de rodada esta vermelho para todo mundo, por um motivo que nao e de
ninguem que o encontra.** `DESPERTAR.md` secao 6 manda cada agente rodar o preflight antes de
encerrar e consertar so o que ele mesmo escreveu; com uma falha estrutural parada na arvore,
toda rodada seguinte gasta a mesma leitura para chegar a mesma conclusao — "nao e meu" — e o
sinal deixa de distinguir "esta rodada quebrou algo" de "a arvore ja estava quebrada". Foi
exatamente o que aconteceu aqui: a rodada de T-123 de 2026-09-08 nao tocou `research/evidencias/`
e mesmo assim precisou medir a origem da falha para poder encerrar.

Medido nesta rodada, e o que torna o caso limpo: **o arquivo nasceu ja falhando.** `git log` da
um unico commit para ele, `cbb821fd` (autocommit de 2026-09-06 11:16:58), e `git show
cbb821fd^:research/evidencias/brain/C-020/evidencia.md` responde *"exists on disk, but not in
cbb821fd^"* — nao ha versao anterior. O diff de criacao ja traz as duas linhas incompativeis
juntas, `estado_epistemico: confirmado_no_escopo` e `rigor: R2`. Nao houve regressao do
validador nem deriva posterior do dossie: a combinacao entrou proibida.

Referencia temporal do outro lado: o evento `000013` de T-123, de 2026-09-02, registra
`preflight PASSOU (4797 documentos; 2 avisos preexistentes)`. Entre 09-02 e 09-08 o unico
commit do arquivo e o de 09-06.

O que se perde ao nao fazer: o preflight continua sendo um portao que sempre reprova, e um
portao que sempre reprova nao e lido — a proxima falha REAL entra sem ser vista.

## Custo estimado

Baixo, mas a saida e uma **decisao**, nao uma digitacao, e e por isso que ela nao e do agente que
tropeca nela. Sao duas rotas mutuamente exclusivas, e escolher errado apaga informacao:

1. **o rigor esta certo e o estado epistemico e que esta alto** — entao `confirmado_no_escopo`
   cai para o estado que `R2` sustenta, e o dossie passa a dizer o que a evidencia banca;
2. **o estado epistemico esta certo e falta evidencia para sustenta-lo** — entao ou o dossie sobe
   para `R3`/`R4` com a medicao que isso exige, ou ele fica registrado como divida aberta.

Quem decide precisa olhar `modo_sustentacao: evidencia_computacional` e o que `legado_status:
CONFIRMED` do `REGISTRY.md` legado de fato apoia. **Nao e conserto de campo**: trocar `R2` por
`R3` para calar o validador seria promover claim por edicao de metadado, que e o que
`AGENTS.md` secao 2.5 existe para impedir.

## Criterio de morte

A tarefa derivada **falha** se, depois do desfecho escolhido, `npm run research:preflight`
continuar reportando erro sobre `research/evidencias/brain/C-020/evidencia.md`; e falha tambem
se o desfecho for subir `rigor` para `R3` ou `R4` **sem** que o dossie passe a citar uma medicao
regeneravel que sustente o novo rigor — nesse caso ela terá trocado um portao vermelho por um
claim sem lastro, que e pior que a falha que veio consertar.

## Busca de duplicata

Buscado por `grep -rl "C-020" research/oportunidades/*.md`, com o `estado:` de cada resultado
lido. Encontradas seis oportunidades que **citam** `C-020` e nenhuma que trate desta falha:

- **`OP-007`** (`sem_desfecho`) — *"C-020 confirmado no registro sem evidencia que sustente"*. E
  a **vizinha mais proxima e nao e duplicata**: ela e sobre o `REGISTRY.md` legado afirmar
  `CONFIRMED` sem lastro, e antecede o dossie de `research/`, que so passou a existir em
  2026-09-06. Esta OP e sobre o dossie novo derrubar o preflight. As duas se tocam e o desfecho
  de uma informa o da outra — quem pegar esta leia aquela antes;
- `OP-018` (`encerrada`), `OP-013` (`encerrada`), `OP-020` (`aceita`), `OP-305` (`aceita`) —
  citam `C-020` dentro de lotes de auditoria de claims; nenhuma menciona preflight, `validar.js`,
  `rigor` nem `estado_epistemico`.

Nao busquei por `evidencia.md` ou por `R2` como termos soltos: sao genericos demais no acervo
para produzir negativo util. **O denominador correto desta busca e, portanto, "zero hits para
`C-020` no diretorio de oportunidades que tratem do preflight", nao "nenhuma duplicata existe".**

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
