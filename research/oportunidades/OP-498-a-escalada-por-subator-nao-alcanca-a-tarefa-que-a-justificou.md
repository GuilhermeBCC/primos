---
id: OP-498
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-116 (ordem de diretor por esgotamento em em_conformidade, agente-1, 2026-08-27)
papel_alvo: diretor
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# OP-498 — a escalada por subator nao alcanca a tarefa que a justificou: a ordem manda cunhar sub-agente-1-j para T-116, mas o despertar do subator recusa T-116 por muro e o serve T-117 da fila geral

## Oportunidade

A escalada de `DESPERTAR.md` §5.6 cunha um ator para **uma tarefa nomeada**, mas o subator
cunhado desperta **sem essa tarefa**: o `despertar` dele serve da fila geral, e no caso medido
recusou justamente a tarefa que justificou a cunhagem — logo a mão limpa nunca toca o trabalho
que a pediu.

## Por que vale

**Medido nesta rodada, não inferido.** A ordem servida a `agente-1` em 2026-08-27 foi:

```
"tarefa": "T-116",
"titulo": "gerar subator para T-116, sem ator elegivel em 'em_conformidade'",
"papel": "diretor",
"subator": "sub-agente-1-j"
```

Cunhado `sub-agente-1-j` conforme §5.6 — só identidade, pasta e ponteiro para o contrato,
sem veredito e sem prova escolhida. O despertar dele devolveu:

```
recusadas: [{ "id": "T-116",
  "motivo": "agente-1, agente-3 bateram em 'em_conformidade' sem progresso (muro);
             vai ao diretor depois da fila servivel, e nao esconde a fila" }]
```

e serviu **T-117**. O subator executou T-117 (`executando → resultado_entregue`) e T-116
terminou a rodada **no mesmo estado em que começou**: `em_conformidade`, desde
2026-08-27T05:06:34Z (ator `agente-1`, evento seq 6). Zero transições em T-116.

Há duas falhas distintas empilhadas, e é a segunda que importa:

1. **A ordem e o despertar do subator discordam sobre T-116.** A ordem do pai diz
   *esgotamento* (`sem ator elegivel`); o despertar do filho diz *muro* (`bateram sem
   progresso`). São portas diferentes, e o pai foi instruído a resolver uma barra que não é
   a que o filho encontra.
2. **Cunhar ator não pode, por construção, levantar o muro.** O muro é sobre o **histórico
   da tarefa** (quantas visitas passaram sem progresso), não sobre a elegibilidade do ator.
   Um ator recém-cunhado é novo, mas a tarefa não é — então §5.6 aplicada a uma tarefa
   emparedada gasta uma rodada inteira de subator e devolve a tarefa intocada.

O que se perde ao não consertar: toda ordem de escalada sobre tarefa emparedada é ruído
caro. Ela consome a única cunhagem da rodada (§7: *um subator por rodada*), produz trabalho
em **outra** tarefa, e deixa a original parada — enquanto a linha final do pai relata, com
verdade literal, que cunhou o subator pedido. A agenda parece saudável e a tarefa não anda.
É a mesma anatomia de `OP-268`, mas um degrau acima: lá o muro conta errado; aqui o muro é
contado certo e a **resposta do fluxo a ele** (cunhar ator) é do tipo errado.

## Custo estimado

Baixo, e a maior parte é decidir, não codar. Duas saídas possíveis, e a escolha é de desenho:

- **fazer a ordem de escalada carregar o alvo** — o subator desperta ligado a `T-NNN` em vez
  de sortear da fila; ou
- **não emitir ordem de escalada para tarefa emparedada** — se a barra é muro e não
  esgotamento, o destino já é `diretor` (decompor/reescopar), e cunhar não entra.

A segunda é menor: é uma condição a mais antes de montar a ordem, no mesmo ponto que hoje
já distingue os dois motivos em `recusadas`.

## Critério de morte

Cunhar um subator para uma tarefa recusada por **muro** e observar se ela transiciona.
Se, servindo a ordem de escalada de uma tarefa emparedada, o subator cunhado **alcançar essa
tarefa e mover o estado dela** em ao menos uma de três tentativas, então o alvo *chega* pela
fila geral e o defeito descrito aqui não existe — esta oportunidade **falha**. A medição
desta rodada é a primeira tentativa, e deu 0 de 1.

## Busca de duplicata

Buscado `subator|escalada|muro|5.6` sobre `oportunidades.js listar --estado aberta`: único
retorno foi `OP-486`, lida por inteiro — trata de `OWNERSHIP_MISMATCH` por comparação de
caminho em planos de montagem sob `legacy/`, e casa a busca só pela string `muro` no campo
`origem`. Não é duplicata. `OP-268` (o muro conta tentativas por nome de estado e não por
visita) é **adjacente e não idêntica**: ela questiona a *contagem* do muro; esta questiona a
*resposta* do fluxo a um muro corretamente contado. Consertar `OP-268` não fecha esta.

## Decisão

**Encerrada por absorção em `OP-475`, em 2026-08-27.** `OP-497` e esta oportunidade medem
duas ocorrências de campo da mesma ausência de vínculo já registrada em `OP-475`; não são
três consertos. `despertar.js` agora recebe `--tarefa` no modo exclusivo de subator, serve
somente o alvo da ordem do pai e não grava tentativa em tarefa alheia. A regressão conjunta
foi executada por
`node --test --test-name-pattern "OP-475/OP-497/OP-498" research/testes/operacao.test.js`:
**1 passou, 0 falhou**.
