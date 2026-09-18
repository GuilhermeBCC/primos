---
id: bundle:38ee403d-d367-4806-9274-54aa5827b73b:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:38ee403d-d367-4806-9274-54aa5827b73b
---

# Instrucoes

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

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
