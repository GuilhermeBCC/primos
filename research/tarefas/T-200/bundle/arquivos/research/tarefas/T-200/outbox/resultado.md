---
id: RES-T-200
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-200
ator: codex-ator-b
criado_em: 2026-09-24
atualizado_em: 2026-09-24
---

# RES-T-200 — identidade nas saídas laterais e quórum no terminal de mérito

## Pré-registro anterior ao ensaio da cópia corrigida

**Hipótese:** se a guarda exigir identidade para `bloqueada` e `cancelada` antes da exclusão de separação, e incluir `falhou` na guarda de quórum, então transições sem ator e o fechamento pelo juiz de mérito serão recusados, enquanto o bloqueio por ator impedido continuará disponível.

**Predição:** a cópia original aceita as duas saídas sem ator e o `falhou` pelo mesmo juiz; a cópia corrigida devolve `ATOR_OBRIGATORIO` para as saídas, `QUORUM_INSUFICIENTE` para o juiz e mantém o bloqueio com ator.

**Sucesso:** essas quatro sondas, em cópias de tarefa de raiz temporária, produzem os códigos previstos; nenhuma aresta de `NEXT` muda. **Morte:** qualquer condição do `criterio_de_morte` da tarefa, incluindo regressão dos controles OP-081 e OP-714 ou falha nova em `npm test` frente ao controle. **Rigor pretendido:** R2 para o comportamento da guarda em fixture isolada; não é prova da instalação futura, que exige quórum de nível 3.

**Fontes e exclusões:** o bundle `bundle:284ec6db-81b3-45f9-9a55-8fd648a04cd2` congelou `tarefas.js`, `operacao.test.js`, catraca e OP-721/OP-639. A prova de contexto registra as dependências de runtime omitidas por teto. A execução dos comandos npm usará essas dependências no repositório como ambiente de teste, sem interpretá-las como nova fonte documental.

## Execução e resultado

**Estado de execução: `passou`; rigor alcançado: R2 para as portas ensaiadas.** Isso significa que os testes descritos abaixo passaram, não que o código já foi instalado ou que o quórum de nível 3 foi cumprido. A cópia corrigida está em `outbox/codigo/tarefas.js`; `outbox/codigo/operacao.test.js` traz uma fixture antiga ajustada para o terceiro ator e o teste novo T-200. Os IDs de cabeçalho das cópias são próprios da outbox; ao instalar, o integrador deve manter os IDs originais dos arquivos de destino.

`node research/tarefas/T-200/outbox/codigo/ensaio-tarefas.js` compilou os dois módulos com o mesmo caminho de resolução de dependências e criou tarefas em duas raízes temporárias separadas. O digest SHA-256 em bytes da cópia congelada de `tarefas.js` foi `c5e9933edffaeedf8b2544732f9abadb97cc6dbaa709bcce7670e9d055d43cf4`, e o da cópia corrigida foi `d14b2a350d1c84fcda62587d0a74d3f68ad9b4971a0956681f98a661f5466c5a`; o comando recalcula ambos. Cada célula abaixo é o resultado de uma chamada, não uma contagem populacional:

| sonda | congelada | corrigida |
|---|---|---|
| `contexto_pendente → bloqueada`, `--oportunidade`, sem ator, `dryRun` | `ok` | `ATOR_OBRIGATORIO` |
| mesma aresta, ator fornecido | `ok` | `ok` |
| `criada → cancelada`, motivo, sem ator, `dryRun` | `ok` | `ATOR_OBRIGATORIO` |
| `em_revisao → falhou`, ator que abriu revisão, `--por-criterio-de-morte`, `dryRun` | `ok` | `QUORUM_INSUFICIENTE` |
| guarda de `falhou` com terceiro ator | `ok` | `ok` |
| guarda de `bloqueada` com juiz já barrado para execução | `ok` | `ok` |

O ensaio usa `Module._compile` para testar a cópia de outbox contra as dependências do repositório, sem alterar `research/ferramentas/tarefas.js`. O teste da transição `falhou` é uma transição real em `dryRun` sobre tarefa temporária que percorreu montagem, reivindicação, execução, entrega e abertura de revisão. O terceiro ator foi sondado diretamente na função de separação; não houve parecer crítico escrito por ele nesse ensaio.

**Controle dos testes existentes.** `npm test` sem hook retornou `tests 373`, `pass 361`, `fail 0`, `skipped 12`. O primeiro `npm test` com a cópia corrigida e o teste antigo inalterado produziu **uma** falha: `operacao.test.js` esperava que o mesmo `critico-b` fechasse `T-700` em `falhou` (saída guardada em `outbox/tabelas/operacao-antes-ajueste.txt`). Isso era exatamente a conduta que T-200 proíbe. A cópia dos testes conserva a verificação de `FALHA_SEM_RASTRO`, agora com `integrador-c`, e acrescenta a recusa `QUORUM_INSUFICIENTE` para `critico-b`.

`node --require ./research/tarefas/T-200/outbox/codigo/usar-copia.js --test --test-name-pattern="T-200|OP-081|OP-714|proposta sem decisao" research/testes/operacao.test.js` passou **4/4** testes focados. `NODE_OPTIONS='--require ./research/tarefas/T-200/outbox/codigo/usar-copia.js' npm test` passou **365 de 377** testes, **zero** falhas, **12** pulados; saída integral em `outbox/tabelas/npm-test-copia.txt`. As contagens são de testes da suíte, geradas por `test/run.js` via `npm test`; a diferença de quatro testes entre os dois processos reflete a suíte que o hook carregou e não é usada como medida de cobertura do conserto. O último `npm run research:preflight` após as mudanças retornou `[RESEARCH] PASSOU: 6610 documentos, 6610 IDs` — contagem de documentos e IDs validada por `research/ferramentas/validar.js`.

## Limites e integração

O código vivo não foi alterado nesta etapa. A instalação de `tarefas.js` é ato do revisor-integrador, depois do parecer crítico e da verificação da catraca de nível 3. `NEXT` e as rotas de T-196 permanecem idênticos na cópia, conferido por `git diff --no-index` entre o fonte congelado e `outbox/codigo/tarefas.js`: as diferenças funcionais são a exigência de identidade antes do retorno para saídas laterais e a inclusão de `falhou` na condição do quórum.

**A estrutura abstrata se aplica a outra frente? Sim.** Saídas laterais devem registrar identidade sem herdar recusas de separação que causariam bloqueio operacional; estados terminais devem testar o quórum de quem participou da decisão. A frente candidata é outra transição terminal do mesmo grafo. Custo: uma inspeção de arestas, uma fixture temporária e a suíte; risco de falsa analogia: algumas saídas terminais podem ter regra deliberadamente diferente e exigem decisão própria.

## Errata operacional de 2026-09-24 após o evento 000007

O comando acima que define apenas `NODE_OPTIONS` corresponde à **primeira versão** de `usar-copia.js`, antes de adaptar sua interface ao portão `CODIGO_SEM_INTERFACE`. Na versão entregue, o hook só se instala quando `T200_USE_COPY=1`. Comando regenerável no PowerShell: `$env:T200_USE_COPY='1'; $env:NODE_OPTIONS='--require ./research/tarefas/T-200/outbox/codigo/usar-copia.js'; npm test`. A corrida final com esse comando, registrada em `outbox/tabelas/npm-test-copia-final.txt`, terminou com `tests 377`, `pass 365`, `fail 0`, `skipped 12`. O comando focado também requer `$env:T200_USE_COPY='1'` antes de chamar `node --require`.

O último `npm run research:preflight`, após a entrega, passou com `6620 documentos`, `6620 IDs` e **um aviso** de digest de histórico em `OP-782`, arquivo de outra rodada que esta tarefa não editou. O aviso não foi silenciosamente tratado como falha nem como correção de T-200.
