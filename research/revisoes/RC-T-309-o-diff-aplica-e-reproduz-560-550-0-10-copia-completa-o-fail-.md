---
id: RC-T-309
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-309
ator: critico-t309
severidade: menor
estado: aberta
origem: T-309
criado_em: 2026-11-27T23:46:50-03:00
atualizado_em: 2026-11-27T23:46:50-03:00
---

# RC-T-309 — o diff aplica e reproduz 560/550/0/10 (cópia completa; o fail de T-242 é da cópia incompleta), 17 mutantes mortos, recusas sem rastro; 4 achados menores; nenhum bloqueante

## Contrato e execução

Prometido (`tarefa.md`): `create --oportunidade OP-NNN` grava o vínculo no `tarefa.criada` e leva a OP `aberta`/`aceita` a `em_tarefa` com a mesma marca e a mesma linha de histórico de `planejar.js`; recusas sem rastro; teste; texto de DEC-006 e protocolo; dizer se `planejar.js` converge. Medido: tudo isso, com a lacuna declarada de `planejar.criar` não passar pelo vínculo.

**Profundidade da leitura (AGENTS 2.11):** só fonte interna, lida inteira: `resultado.md`, os seis diffs, `mutar-criar.js`, `medir-criterio-de-morte.js`, `historico.js` (`appendHistory`), os consumidores de `payload.oportunidade` (`despertar.js`, `retrospectiva.js`, `tarefas.js`) e o leitor de terceiros `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js`.

**Comandos** (motor: node v26.7.0; nenhum `-i -F`; sem commit; nada escrito fora de `research/revisoes/` e dos eventos da tarefa):
- **Critério de morte.** `node research/tarefas/T-309/outbox/codigo/medir-criterio-de-morte.js <cópia> <tarefas.js de HEAD>` exit 0, saída `{"exit":0,"estado_da_OP_depois":"aberta","evento_tem_campo_oportunidade":false,"tarefa_criada":true,"restaurado":true}`. A base ignora a flag em silêncio; o critério não dispara.
- **Aplicação.** `git archive HEAD` (HEAD `da5913ce`, árvore inteira, com `artigos/` e `fontes-t225/`) em `scratchpad/rc309`; `sha256sum` dos seis `.diff.txt` igual a `diffs-sha256.txt` (6/6); `git -c core.autocrlf=false apply` aplicou os seis.
- **Suíte.** `node test/run.js < /dev/null` na cópia: **tests 560, pass 550, fail 0, skipped 10**. Não reproduz 560/548/1/11: a cópia do executor omitia `artigos/`, e com a árvore inteira o `T-242: a arvore real do repositorio passa nas tres guardas` passa. A diferença é da cópia, não do diff: o delta de +1 teste continua e o teste novo passa. Não rodei a base completa; o 559 da base é do executor, não conferido por mim.
- **Mutantes.** `T309_SCRATCH=<dir> node mutar-criar.js` (com `t309` apontando para a cópia): 17 mortos, `fail=1` cada (`planejar nao marca a OP` com `fail=4`), `restaurado: true`, exit 0. Reproduz.
- **Recusas por CLI** (`scratchpad/rc-recusas.js`, sha256 de OP e `.log.md` antes e depois, pastas `T-NNN` depois): formato `951`, formato `op-951`, flag sem valor, sem `--ator`, OP inexistente, `em_tarefa`, `encerrada`, `recusada`, `sem_desfecho` e segunda tarefa com a primeira viva: 10 de 10 saem com exit 1, **zero** pastas novas, OP e log com o mesmo sha256.
- **Rollback real** (sem mock): OP somente-leitura, exit 1 (`EPERM`), zero pastas de tarefa, OP e log com o mesmo sha256.
- **Validador.** `node research/ferramentas/validar.js` na cópia completa: **FALHOU, 10 erros**, todos em `fontes-t225/openai-math/integral/*.layout.txt` ("copia de fonte externa mudou de bytes"). Não é do diff: o sha256 do arquivo no disco vivo (`50b57907…`) é o do sidecar e o da cópia (`bdf3792d…`) não, efeito de EOL do `git archive` (`git ls-files --eol`: `i/lf w/crlf`). Nenhum erro cita os seis alvos; os únicos avisos deles são os dois esperados de digest (DEC-006 e `protocolos/oportunidades.md`), que o integrador resolve no histórico. O `PASSOU` do executor veio de uma cópia sem `fontes-t225`.

## Achados

Nenhum bloqueante. Não encontrei janela com tarefa existindo e OP marcada (ou o contrário) sem rastro dentro do que o código controla.

1. **menor — o rótulo "planejador" é gravado fixo e fica inexato quando outro cria.** `marcar-em-tarefa.js` grava `papel: planejador` no `.log.md` e "Aceita pelo planejador" no corpo da OP, e `create --oportunidade` aceita qualquer `--ator` livre. `aceitar` (T-308) exige `--papel planejador` e `--motivo` de 20+ caracteres; este caminho não exige nenhum dos dois. O ator verdadeiro fica em "triada por <ator>" no motivo, então a identidade não se perde, só o papel afirmado. É aceitável porque (i) a tarefa pediu o mesmo texto de `planejar.js`, de que terceiros dependem (`vinculosPorCarimbo` lê "Encaminhada para `T-NNN`" no corpo e no log, e o texto é byte a byte o mesmo, travado pelo bloco 6 do teste); (ii) a ferramenta não autentica papel em nenhum dos dois caminhos. **Menor conserto:** `--papel` declarado ou segunda marca; é decisão de norma, vira oportunidade, não bloqueio.
2. **menor — a guarda "OP já tem tarefa em curso" é cega ao passado e à outra rota.** Só vê tarefa cujo `tarefa.criada` carrega `oportunidade`; `medir-vinculo.js` mediu 0 de 309, e `planejar.criar` não passa pelo vínculo (a sonda reprova 4 de 4). Para as demais vale só a guarda de estado. Declarado no resultado (3.6 e §5). **Menor conserto:** tarefa própria para convergir `planejar.criar`, como o executor já recomenda.
3. **menor — janela de concorrência e restauração por bytes.** A conferência roda sob a lease de alocação de tarefas, mas `oportunidades.js aceitar/encerrar` e `planejar.js` não tomam essa lease. Entre a conferência e a escrita (milissegundos) outro ato sobre a mesma OP seria sobrescrito por `marcarEmTarefa`; se a escrita falhasse depois, o rollback restauraria `opAntes` (lido depois do evento) por cima. Não reproduzi a corrida; é leitura do código. **Menor conserto:** reler o estado da OP imediatamente antes de escrever, ou declarar o limite.
4. **menor — `.log.md` ausente deixa a OP marcada sem linha de histórico.** Reproduzido por CLI: OP sem `.log.md` dá exit 0, `estado: em_tarefa`, tarefa criada, aviso em stderr, sem linha. Antes (`planejar.js`) era silencioso; agora avisa. Declarado no resultado (3.1a). **Menor conserto:** nenhum necessário se o validador pega OP sem log.

Texto de norma: a nota de DEC-006 cita a resposta do dono literalmente, limita a autorização a este ato, declara aberto o gancho de saída (§6d) e a faixa `falhou`/`cancelada` (§6b), e diz que a frase de 2026-09-07 não se reescreve. O bullet do protocolo repete o limite. Nenhum toca a AGENTS 2.5, e o diff não toca `README`, `AGENTS`, `validar.js` nem `catraca-normativa.js`. Resíduo pequeno: a lista de arestas no topo da §5 do protocolo não ganhou `aberta → em_tarefa`, que `planejar.js` já fazia e o bullet novo afirma; incoerência de texto, já existente, não de decisão.

## Explicação rival

A rival mais barata é não fazer nada: `planejar.js --criar` já move a OP e tarefa criada à mão ficaria sem marca. O critério de morte mede o contrário (a base ignora a flag e deixa a OP `aberta` e candidata), então a entrega não é redundante. A segunda rival é a função em `oportunidades.js`, que o executor mediu e descartou (a suíte falhou com `CONTEXT_UNRESOLVED` por um gabarito de link no fecho estático); não a refuto e não a reproduzi.

## O que não caiu

- Critério de morte, aplicação, hashes, os 17 mutantes, as recusas sem rastro por sha256 e o rollback real (OP somente-leitura) reproduziram por comando.
- A ordem tarefa, OP, desfazer é segura onde o código controla: a OP só muda depois do evento, o `catch` apaga a pasta e devolve os bytes, e a falha da própria escrita da OP deixa zero tarefa. Corte de processo entre os atos deixa tarefa sem marca, que a guarda de tarefa em curso torna visível; não há comando de reparo (lacuna declarada).
- `planejar.js` mantém o comportamento: mesma marca, mesmo motivo, mesma assinatura e mesma resolução de caminho; `appendHistory` nem lê o `root` que o código antigo passava. Os consumidores de `payload.oportunidade` filtram por `tarefa.transicao` com destino `bloqueada`/`falhou`, então o campo novo no `tarefa.criada` não colide.
- Escopo da decisão do dono respeitado; AGENTS 2.5 intacta.

## Oportunidades

- Convergir `planejar.criar` ao vínculo `oportunidade` (já recomendado pelo executor; as fixtures de `planejar.test.js` põem a OP fora da pasta irmã).
- `--papel` ou segunda marca para `create --oportunidade` por não-planejador (achado 1; decisão de norma).
- Comando de reparo para tarefa criada com marca incompleta.
- Procedimento de cópia: `validar.js` na cópia completa por `git archive` falha por EOL em `fontes-t225`; o executor não via por excluir a pasta.
