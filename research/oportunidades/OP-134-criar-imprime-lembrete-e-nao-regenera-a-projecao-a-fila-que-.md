---
id: OP-134
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-044 (agente-2, revisor-critico), medido ao encaminhar as propostas do executor
papel_alvo: curador
criado_em: 2026-08-16
medido_em:
  - research/governanca/protocolos/oportunidades.md@9135522ec8d9
atualizado_em: 2026-08-16
---

# OP-134 — criar imprime lembrete e nao regenera a projecao: a fila que a triagem le estava 8 IDs atras do disco (OP-126..OP-133)

## Oportunidade

`oportunidades.js criar` escreve a oportunidade e o historico no mesmo ato, mas **so imprime**
*"preencha o corpo do documento antes de a fila ser triada"* — nada regenera
`research/projecoes/fila-oportunidades.md`, e nenhuma porta compara a projecao com o disco. A
fila que o planejador triaga fica atras, e a oportunidade recem-criada e invisivel ate que
alguem lembre de rodar `oportunidades.js fila`.

Falseavel: se algum comando do fluxo — `criar`, `preflight`, `despertar` ou a retrospectiva —
regenerar a projecao, este achado esta errado.

## Por que vale

**Medido em 16/ago/2026, antes de eu regenerar a projecao:**

| | |
|---|--:|
| `Total:` declarado no cabecalho da projecao | **125** |
| oportunidades no disco | **133** |
| ausentes da projecao | **8** (`OP-126`..`OP-133`) |

As oito nasceram **no mesmo dia**: `OP-126`..`OP-129` das propostas do executor de `T-043`,
`OP-130` do parecer `RC-T-043`, e `OP-131`..`OP-133` das propostas do executor de `T-044`. Ou
seja: duas rodadas de revisao critica seguidas encaminharam achado para uma fila que nao os
mostrava — e o proprio protocolo (`research/governanca/protocolos/oportunidades.md:106`) e o
`pulso-da-pesquisa` leem essa projecao como se ela fosse a fila.

**A forma ja foi consertada uma vez neste mesmo arquivo**, e o comentario do codigo registra
isso: *"Historico no MESMO ato, como manda o protocolo. Ate aqui a criacao so IMPRIMIA o
lembrete de criar o log depois, e o esquecimento derrubava o preflight — OP-017 nasceu assim"*.
A projecao esta hoje onde o historico estava antes de `OP-017`: dependendo de memoria humana,
com lembrete impresso no lugar do ato.

**O que se perde ao nao fazer:** a triagem decide sobre uma fila que nao contem os achados mais
recentes — exatamente os que acabaram de ser medidos e por isso deveriam pesar mais. O cabecalho
da projecao ja declara a regra que ninguem verifica: *"divergencia entre esta projecao e os
documentos e defeito da projecao"*.

## Custo estimado

Baixo. Uma chamada a `renderQueue()` ao fim de `createOpportunity` (a funcao ja e exportada e ja
e usada pelo comando `fila`), no mesmo padrao do `createHistory` que ja roda ali — inclusive com
o mesmo `try/catch`, porque falhar ao projetar nao pode desfazer a oportunidade escrita. A
alternativa, mais barata ainda e menos automatica, e o `preflight` comparar o `Total:` da
projecao com a contagem no disco e falhar na divergencia.

## Critério de morte

Criar uma oportunidade qualquer e, sem rodar nenhum outro comando, abrir
`research/projecoes/fila-oportunidades.md`. Se ela estiver la, o achado esta errado e morre. Se
o `Total:` continuar o de antes, esta de pe. A medicao acima foi feita assim, com `OP-131`,
`OP-132` e `OP-133` recem-criadas.

## Busca de duplicata

`grep -ril "projecao\|fila-oportunidades" research/oportunidades/*.md` devolve 10 documentos.
Os dois que nomeiam a projecao: `OP-028` — *despertar nao entrega ao montador as oportunidades
abertas* — mede **roteamento** de achado para a ordem (e ja produziu o campo `oportunidades` do
despertar), nao a atualizacao da projecao; `OP-052` mede a secao `Pulso da pesquisa` que a
retrospectiva nao emite. Nenhuma mede a divergencia entre projecao e disco, nem o lembrete
impresso no lugar do ato. Nenhuma duplicata encontrada.

## Decisão

Encerrada em 2026-08-25. `createOpportunity` agora chama a mesma operação `writeQueue` usada
pelo comando `fila`, depois de gravar o documento e seu histórico. Se a projeção falhar, o
erro é exposto sem apagar a oportunidade canônica. A regressão `OP-134: a escrita da fila
materializa a projecao no mesmo caminho reutilizavel pela criacao` passou pelo comando
`node --test --test-name-pattern "OP-134" research/testes/nucleo.test.js` (1 teste, 0
falhas).
