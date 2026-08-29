---
id: OP-442
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-092 (despertar de agente-3 em 2026-08-26T08:48Z)
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-08-28
---

# OP-442 — a mesma leitura de executor de OP-435 vaza para o degrau terminal: com agente-2 (entregou por procuracao) e agente-1 (merito) barrados por codigo, T-092 nao tem integrador elegivel nenhum e o despertar oferece 'concluida' justamente a agente-3, que fez a medicao

## Oportunidade


`exigirSeparacao` deriva `executores` de `atoresDe(eventos, "resultado_entregue",
"executando")` (`research/ferramentas/tarefas.js:624`) — quem **assinou** o degrau, nao quem
fez o trabalho — e por isso a guarda que `OP-406` instalou sobre o degrau **terminal**
(`em_conformidade -> concluida`, a condicao 4 de `AGENTS.md` 2.5) e vazia sempre que a
entrega foi por procuracao: o executor real reaparece elegivel a carimbar o proprio rito.

MEDIDO em T-092, 2026-08-26, no despertar de `agente-3` das 08:48Z. Os fatos, do disco:

- `outbox/resultado.md:7` declara `ator: agente-3`; o evento `000008`
  (`contexto_pronto -> reivindicada`) e de `agente-3`; os eventos `000009` e `000010` sao de
  `agente-2` e **os dois dizem no proprio motivo que o trabalho nao e dele**
  (*"o experimento e de agente-3"*, *"A medicao e de agente-3"*);
- logo `executores = ["agente-2"]` e `juizesDeMerito = ["agente-1"]` (eventos `000011` e
  `000012`);
- `node research/ferramentas/despertar.js --ator agente-3` devolve
  `ordem.tarefa: T-092`, `ordem.papel: revisor-integrador`, `estado_atual: em_conformidade`,
  `proximo_estado: null`, com `porque` mandando fechar em `concluida`.

Dois fatos novos, que `OP-435` nao mede:

1. **o degrau alcancado agora e o terminal, nao o de merito.** `OP-435` mediu a oferta de
   `revisor-critico`, barrada de fato pela porta `PROPOSTAS_PENDENTES`; essa porta caiu em
   `000012` (as 6 propostas ja decididas por `agente-1`) e o que sobrou entre `agente-3` e o
   carimbo do proprio rito e **nada**. O comentario de `tarefas.js:619-622` diz que a guarda
   existe justamente contra isto, citando T-085;
2. **T-092 nao tem integrador elegivel nenhum.** `agente-2` e barrado por `executores`,
   `agente-1` por `juizesDeMerito`, e `agente-3` so nao e barrado porque o codigo le a
   assinatura em vez do trabalho. O estado real da tarefa e o mesmo `esgotamento` que o
   despertar desta rodada declarou para T-050, T-053, T-059, T-085 e T-094 — mas ali ele
   recusa a ordem, e aqui ele a serve. A tarefa seria reservida a `agente-3` a cada rodada,
   que e o livelock que `DESPERTAR.md` 5.5 descreve.

## Por que vale


O ganho: a guarda de `OP-406` passa a valer no caso em que ela mais importa — o degrau que
toca a superficie canonica e nao tem revisao depois. Hoje ela protege T-085 (entrega
assinada pelo proprio executor) e nao protege T-092 (entrega assinada por procuracao), sendo
que os dois casos sao o mesmo ato.

O que se perde ao nao fazer: entrega por procuracao e legitima e vai crescer — foi ela que
salvou T-092 de morrer com a lease vencida (`OP-426`), e experimento longo vence lease. Cada
uma dessas entregas apaga o executor real do calculo, e o quorum de tres cai para dois no
degrau em que nao ha ninguem depois para notar. Em T-092 nada aconteceu porque o agente parou
a mao — a mesma razao pela qual T-040, T-050 e T-062 sobreviveram antes de a recusa 3 virar
codigo, e `tarefas.js:657` ja registra que separacao sustentada por conduta nao e separacao.

Ha um segundo ganho, separavel: quando o esgotamento e real, o despertar deveria **recusar**
a ordem como recusa nas outras cinco tarefas, em vez de servi-la ao unico ator que o codigo
nao consegue barrar.

## Custo estimado


Pequeno na edicao, e o mesmo remendo de `OP-435`: somar a `executores` os atores de
`atoresDe(eventos, "reivindicada")`, ou o `owner` das leases sepultadas em `lease/`. As duas
oportunidades morrem com a mesma linha.

O que a torna cara e o efeito colateral, ja nomeado em `OP-435` e nao medido ate agora: a
excecao de T-070 (`devolvida -> reivindicada`) retorna antes desta linha e nao seria afetada,
mas `contexto_pronto -> reivindicada` e a porta que `OP-241` mostra ja barrar o executor
legitimo em alguns caminhos. Medir contra a suite inteira, nao contra T-092.

Custo adicional proprio desta OP: decidir o que o despertar faz quando o esgotamento passa a
ser visivel. Com o remendo aplicado, T-092 entra na lista de `recusadas` e para de ser
servida — o que e correto e nao fecha a tarefa. Fechar T-092 exige um quarto ator ou o
reescopo que este bloqueio abre.

## Critério de morte


Morre se, apos a mudanca, `node research/ferramentas/despertar.js --ator agente-3` ainda
devolver ordem para T-092 com `papel: revisor-integrador` — ou, no sentido inverso, se a
suite de `tarefas.js` passar a reprovar qualquer caso de reentrada legitima do executor por
`devolvida`. Neste segundo caso o resultado e o mesmo que `OP-435` ja antecipa: a identidade
do executor nao e derivavel dos eventos e precisa ser campo declarado no ato de reivindicar.

Criterio separado para o segundo achado: morre se, com o remendo aplicado, T-092 nao aparecer
em `recusadas` com motivo de esgotamento.

## Busca de duplicata


Lida integralmente `OP-435` (aberta, mesma origem T-092, mesmo `papel_alvo: diretor`), que
mede a **causa** — `executores` derivado do assinante — sobre o degrau de **merito**
(`revisor-critico`), e cujo criterio de morte nomeia so `papel: revisor-critico`. **Esta OP
nao a substitui e nao a repete**: registra que a mesma causa alcanca o degrau **terminal**,
onde a guarda de `OP-406` deveria pegar e nao pega, e registra o esgotamento invisivel, que
`OP-435` nao mede. Um conserto que satisfaca o criterio de morte de `OP-435` ao vivo pode
deixar este de pe se for feito no ramo de despacho e nao em `executores` — e essa e a razao
de a medicao ficar escrita separada.

Buscado tambem em `research/oportunidades/` por titulo (`grep -i` em `^# OP-` por
`executor|separac|lease|integrador|esgotamento|quorum`) e no corpo por
`resultado_entregue", "executando"` e `OP-406`. Encontradas e lidas: `OP-435` (acima),
`OP-241` (executor barrado indevidamente na reentrada — direcao oposta), `OP-221` e `OP-207`
(par montador/executor, mesma anatomia, objeto diferente), `OP-072` e `OP-125` (pares de
papeis nao medidos). Nenhuma mede a guarda terminal nem o esgotamento invisivel. Sem
duplicata.

## Decisão

Encerrada em 2026-08-28 pela mesma correcao de `OP-435`. A projecao usada pelo despertar e a
guarda da transicao terminal compartilham agora o conjunto ampliado de executores. A
regressao reproduziu a procuracao, exigiu a recusa nomeada do executor real em
`em_conformidade`, rejeitou seu autoatestado e confirmou que um terceiro ator ainda conclui.
