---
id: RC-T-209
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-209
ator: agente-3
severidade: menor
estado: aberta
origem: T-209
criado_em: 2026-09-25T21:36:25-03:00
atualizado_em: 2026-09-25T21:36:25-03:00
---

# RC-T-209 — instalacao reproduzida contra o vivo: teste T-208 falha no despertar.js de 512d785c e passa no vivo; dominio de nomearSubator 0/0/0

# RC-T-209 — instalacao reproduzida contra o vivo: teste T-208 falha no despertar.js de 512d785c e passa no vivo; dominio de nomearSubator 0/0/0

Parecer de merito de `agente-3` (revisor-critico). A postura foi refutar; o que segue e o que
sobreviveu. Nao e endosso: e a ausencia de defeito que altere a conclusao, medida pelos comandos
abaixo. Saidas brutas no scratchpad da rodada (`agente-3-T-209/`), regeneraveis pelos mesmos comandos.

## Contrato e execução

Prometido (`tarefa.md`, criterio de aceitacao): o `despertar.js` vivo passa a conter os dois deltas
(bloco de T-208 depois de `transitionTask` no `--reservar`; guarda de pai de `nomearSubator` de T-202
R2), o teste de lease-abertura instalado em `research/testes/` passa contra o vivo, `propriedade-dominio.js`
sai 0/0/0 com exit 0 contra o vivo, `npm test` sem falha nova, preflight PASSOU, e o diff vivo
antes -> depois contem so os dois hunks, o teste e o paragrafo.

Medido nesta revisao, contra o vivo:

- base: `git show 512d785c:research/ferramentas/despertar.js | sha256sum` = `62cbd246...2b39` (o
  sha que a tarefa declarou); `sha256sum research/ferramentas/despertar.js` = `fd6d43d6...9808`,
  igual ao `27efc380` (autocommit que ja capturou a instalacao) e ao "depois" do resultado;
- escopo: `git diff 512d785c --stat -- research/ferramentas/despertar.js` = 24 insercoes, 2 remocoes;
  `diff research/tarefas/T-208/outbox/codigo/despertar.js research/ferramentas/despertar.js` lista so
  `571c571,573` e `580c582` (o delta de T-202), e `diff research/tarefas/T-202/outbox/codigo/despertar.js
  research/ferramentas/despertar.js` lista so `1801a1802,1821` (o delta de T-208). Nenhuma linha
  fora dos dois hunks;
- `node --test --test-name-pattern="T-208" research/testes/frente-cientifica.test.js` -> exit 0, pass 1, fail 0;
- **discriminacao**: o mesmo comando com `--require` de um hook que compila `git show
  512d785c:research/ferramentas/despertar.js` no lugar do vivo -> pass 0, fail 1, `AssertionError: a
  visita aberta por X tem de ter pasta de lease de veredito`. O teste distingue antes de depois;
- `node --test research/tarefas/T-208/outbox/codigo/lease-abertura.test.js` (sem usar-copia) -> exit 0, pass 1;
- `node research/tarefas/T-202/outbox/codigo/propriedade-dominio.js` (sem `-r`) -> exit 0, gerados
  107711, nulos 92289, violacoes_a 0, violacoes_b 0, violacoes_c 0. Com o hook do despertar.js de
  512d785c: `85968 85968 0` — reproduz o "antes" do resultado;
- DESPERTAR.md: `diff <(sed -n 133,136p research/tarefas/T-208/outbox/resultado.md | sed 's/^> //')
  <(sed -n 106,109p research/governanca/DESPERTAR.md)` -> vazio (verbatim);
- uso real: a propria ordem desta revisao veio de `despertar --ator agente-3 --reservar`, que abriu
  `resultado_entregue -> em_revisao` (evento 000008, 2026-09-26T00:34:16.447Z) e trouxe
  `lease_veredito_token`; `find research/tarefas/T-209 -path "*veredito*"` mostra
  `lease/veredito/em_revisao-2026-09-26T00-34-16-447Z/lease.md`. O bloco instalado funcionou no
  primeiro uso de producao;
- `npm test` (`node test/run.js`) -> tests 380, pass 372, fail 0, skipped 8, mas **exit 1** porque
  `research/projecoes/fila-oportunidades.md` e `fila-zeladoria.md` foram reescritas durante a suite.
  O proprio run.js nomeia a causa 2 (outro agente regenerou a projecao) como falso positivo; havia
  atores em paralelo nesta janela (a zeladoria estava com lease de `agente-2`, segundo a `recusadas`
  do meu despertar). Nao atribuo a T-209; o executor mediu exit 0;
- `npm run research:preflight` -> `[RESEARCH] PASSOU: 6808 documentos, 6808 IDs`.

Lacuna: nenhuma entre o prometido e o medido quanto ao objeto (o codigo vivo). As lacunas abaixo
sao de evidencia auxiliar, e nenhuma muda a conclusao.

## Achados

1. **menor — o bundle nao congela as fontes do delta.** `find bundle/arquivos -type f` nao lista
   `research/ferramentas/despertar.js`, nem as outboxes de T-208/T-202, nem RES-T-208; a tarefa
   autorizou ler o vivo, entao o executor trabalhou fora do bundle. Consequencia: as afirmacoes
   "verbatim" e "deltas ja revisados" nao sao conferiveis a partir do bundle — conferi contra o
   repositorio (comandos acima) e elas se sustentam. Menor conserto: em tarefa de instalacao, o
   bundle inclui as copias de outbox que serao reaplicadas.
2. **menor — o artefato de T-202 rotula a propria saida como execucao sobre a copia.**
   `propriedade-dominio.js` imprime `"comando": "T202_USE_COPY=1 node -r ./.../usar-copia.js ..."`
   literal (string fixa em `verificar()`), mesmo rodado contra o vivo. A entrega cita o comando
   certo, mas quem ler so a saida bruta concluiria que mediu a copia. Artefato de T-202 (concluida),
   nao desta entrega: vira oportunidade, nao conserto aqui.
3. **menor — a propriedade (a) do fuzz nao cobre o pai `sub` nu.** O codigo instalado recusa
   `/^sub(?:-|$)/i` (entao `sub`/`SUB` -> null), e o oraculo do fuzz espera `!/^sub-/i` (entao `sub`
   -> nao nulo). Os 0 de violacoes_a dizem so que o gerador aleatorio nao produziu `sub` exato em
   200000 sorteios, nao que as duas regras coincidem. O comportamento do codigo (recusar `sub`) e o
   mais conservador e esta de acordo com o comentario da linha 582; a divergencia e do oraculo.
   Nao altera a conclusao da instalacao.

Nenhum achado bloqueante ou maior.

## Explicação rival

(a) *O teste passa por outra razao que nao o bloco* (Y recusado por outra guarda). Excluida: contra
o despertar.js de 512d785c o teste falha na primeira asercao de lease, antes de Y existir. (b) *A
lease nasce num endereco diferente do que tarefas.js confere, e o teste so passa por coincidencia de
fixture*. Excluida: o bloco usa `diretorioLeaseVeredito(path.resolve(PROJECT_ROOT, root, tarefa),
r.state.status, r.state.updatedAt)`, mesma forma do bloco da linha 1757-1758 e da porta em tarefas.js:451;
a asercao `VERDICT_LEASE_REQUIRED` do teste exercita a porta; e o uso real em T-209 gravou o
endereco com o instante exato do evento 000008. (c) *A propriedade 0/0/0 vem da copia da outbox*.
Excluida: rodei sem `-r`, e com o hook do codigo antigo o numero volta a 85968/85968.

## O que não caiu

A conclusao inteira da entrega: os dois deltas estao no vivo e so eles; o teste instalado e
discriminante; o dominio de `nomearSubator` bate 0/0/0 contra o vivo; o paragrafo de DESPERTAR.md
e verbatim de T-208 §7; o preflight passa; `npm test` nao tem falha de teste. A declaracao de que a
abertura manual por `tarefas.js transition` continua sem marca (OP-788) e de que a janela nao atomica
persiste (OP-790) esta correta por leitura do bloco: ele so roda dentro do `--reservar`, e o `catch`
nao desfaz a transicao.

## Oportunidades

- achado 2 (rotulo fixo de `comando` em `propriedade-dominio.js` de T-202) e achado 3 (oraculo do fuzz
  diverge do codigo em `sub` nu) registrados como oportunidade de defeito: OP-796;
- `npm test` sai 1 com fail 0 sempre que outro ator regenera projecao durante a suite — conhecido e
  nomeado pelo proprio run.js; nao registrado de novo.
