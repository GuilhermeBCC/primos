---
id: T-174
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-174
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 0
criterio_de_morte: A tarefa **falha** se qualquer um destes disparar, cada um medido com comando e hora na entrega: 1. `npm test` não voltar verde depois do conserto. A linha de base desta árvore, medida em 2026-09-08T13:55:17Z, é `tests 319 / pass 317 / fail 0 / skipped 2`, saída 0; qualquer `fail` acima de 0, ou saída diferente de 0, reprova; 2. qualquer teste novo de E3 **não** reprovar na árvore sem o conserto: teste que passa dos dois lados não trava nada, e a entrega tem de mostrar as duas saídas; 3. com o arquivo da frente ausente, a saída de `selecionar` nas fixtures diferir, por igualdade estrutural, da saída do código anterior nas mesmas fixtures; 4. em fixture com a frente em `criada` e uma tarefa de manutenção em `em_conformidade`, a frente não ser servida; 5. em fixture com a frente em `bloqueada` com causa viva, o `diretor` não ser servido, ou, com a frente terminal, o lab não ser servido ao `diretor`; 6. a entrega alterar qualquer arquivo em `research/governanca/`, criar `piloto-frente-admitida.md`, ou mudar o array `PRIORIDADE` ou a linha 0 da zeladoria; 7. a implementação introduzir contador de vez, alternância ou qualquer estado persistido fora do diretório da tarefa da frente; 8. as rondas desta tarefa, contadas pela heurística de `node research/avaliacoes/fluxo-ciencia-2026-09-07/contar-rondas.js` aplicada aos eventos dela, passarem de 12, que é a cota de preparação do item 4 de DEC-008: nesse caso o piloto encerra como não viabilizado e a tarefa falha.
criado_em: 2026-09-08T14:02:46.909Z
atualizado_em: 2026-09-23T18:58:45.806Z
---

# T-174 — Implementar DEC-008 — frente primeiro se elegivel em despertar.js, sem estado global

## Objetivo

Fazer `research/ferramentas/despertar.js` servir, na rodada de qualquer ator e antes da zeladoria e de todas as faixas de estado, a próxima etapa elegível da frente declarada em `research/governanca/piloto-frente-admitida.md`: a tarefa admitida em qualquer estado, inclusive `bloqueada`, ao papel que o estado pede; e o lab dela ao `diretor` quando a tarefa estiver terminal. Sem etapa elegível para o ator, registrar recusa com motivo no `tentativas.jsonl` da tarefa e seguir a escada atual. Sem contador de vez nem alternância. Com o arquivo ausente, o comportamento é idêntico ao atual, provado por teste.

## Instrucoes

### Fonte e limite

Esta tarefa implementa o item 1 de `research/governanca/DEC-008-piloto-de-frente-cientifica.md`. Leia a decisão inteira antes de tocar em arquivo: os itens 1, 2, 3, 7 e 8 são restrições de contrato, não contexto. A proposta que a decisão executa é `research/avaliacoes/fluxo-ciencia-2026-09-07/proposta-final.md`, §6 e §7, e o parecer `revisao-adversarial-proposta-final.md` na mesma pasta, achados B2 e M1, explica por que o modo vinculado `--tarefa` não basta.

Esta tarefa é a **preparação** do piloto. Ela tem cota própria de 12 rondas de ator responsável (DEC-008, item 4) e recebe atendimento dirigido por subatores vinculados (DEC-008, item 8; `DESPERTAR.md` §5.6). Não é a frente científica: não admite frente, não cria `piloto-frente-admitida.md`, não escolhe caso.

### E1. O arquivo da frente

`research/governanca/piloto-frente-admitida.md` é escrito só pelo dono. Defina e documente no código o formato mínimo que o seletor lê: front matter com `tarefa: T-NNN` e `lab: LAB-...`, mais campos livres que o seletor ignora. Ausência do arquivo, arquivo ilegível ou `tarefa` inexistente na raiz significam **sem frente**, com aviso em `console.error` no caso ilegível, e o seletor segue exatamente como hoje. Nunca crie esse arquivo nesta tarefa; os testes usam fixture.

### E2. Seleção: frente primeiro se elegível

Antes da verificação de zeladoria em `selecionar`, e só quando houver frente:

- **tarefa não terminal:** servir a próxima etapa elegível da tarefa da frente ao ator, qualquer que seja o estado, com as guardas de separação, lease, congelamento e montagem que valem hoje. Para os estados do array `PRIORIDADE`, reaproveite a filtragem que o modo `tarefaAlvo` já faz. Para `bloqueada`, reaproveite `bloqueadasElegiveis` e `servirBloqueada`, tanto com causa caída quanto com causa viva, com a guarda que recusa o ator que produziu o bloqueio;
- **tarefa terminal:** servir o lab da frente ao `diretor`, na forma da ordem "lab aberto sem tarefa viva" que já existe, mesmo que o lab tenha outras tarefas vivas, com `porque` dizendo que é a decisão de continuidade do piloto. Enquanto o arquivo existir e a tarefa estiver terminal, essa ordem é a etapa elegível da frente;
- **sem etapa elegível para este ator:** registrar recusa com motivo pelo mesmo mecanismo de `registrarRecusa` no diretório da tarefa da frente, e seguir para a escada atual sem nenhuma alteração nela;
- **ordem servida à frente:** anexar uma linha a `<diretório da tarefa da frente>/piloto.jsonl` com `ator`, `estado`, `papel` e hora, para que a contagem de rondas do DEC-008 item 3 tenha fonte exata.

Nada de estado global: nenhum contador de vez, nenhuma alternância, nenhum arquivo fora do diretório da tarefa da frente. O modo `--tarefa` de subator não muda. A linha 0 da zeladoria e o array `PRIORIDADE` não mudam; a tabela de `FLUXO.md` é do dono e ele a atualiza depois da integração.

### E3. Testes, com fixture e sem tocar na fila viva

Cada critério abaixo vira um teste em `research/testes/`, e a entrega mostra a saída do teste **com** e **sem** o conserto, com comando e hora:

1. frente em `criada` e tarefa de manutenção em `em_conformidade`: a frente é servida;
2. frente em `em_revisao`: o crítico distinto do executor recebe; o executor é recusado com motivo registrado;
3. frente sob lease viva: não é duplicada;
4. frente sem etapa elegível para o ator: recusa registrada em `tentativas.jsonl` e a fila ordinária é servida como hoje;
5. frente em `bloqueada` com causa viva: servida ao `diretor`, exceto ao ator que produziu o bloqueio;
6. frente terminal: o lab é servido ao `diretor`;
7. arquivo ausente: a saída de `selecionar` é idêntica à do código anterior nas mesmas fixtures, comparada por igualdade estrutural;
8. modo `--tarefa` de subator: saída idêntica à anterior.

### E4. O que não fazer

Não edite nada em `research/governanca/`. Não crie `piloto-frente-admitida.md`. Não reescope T-149 nem qualquer tarefa. Não implemente cotas, relógio, alternância ou relatório final: a cota é conferida pelo relatório, não pelo seletor. Não mude `AGENTS.md` nem o preflight. Se descobrir que o mínimo exige reforma ampla, entregue o diagnóstico com medição e pare: esse é o desfecho "não viabilizado" que a decisão previu.

### E5. Entrega

Diff completo, lista das funções tocadas com linha no commit-base, saída de `npm test` antes e depois, saída dos oito testes dos dois lados, e uma nota dizendo o que **não** foi coberto. A integração segue o rito normal e o item 6 de DEC-008: com o portão de rodada vermelho por causa alheia, a entrega fica como rascunho revisado, sem integrar, e a rodada registra o impedimento.
