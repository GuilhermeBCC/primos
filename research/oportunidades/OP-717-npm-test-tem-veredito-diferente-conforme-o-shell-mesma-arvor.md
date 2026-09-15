---
id: OP-717
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: RC-T-181
papel_alvo: planejador
criado_em: 2026-09-10
atualizado_em: 2026-09-14
---

# OP-717 — npm test tem veredito diferente conforme o shell: mesma arvore da 334/332/0/2 no Git Bash e 334/328/1/5 no PowerShell, porque busca-literal.test.js:289 falha com ENOENT quando grep nao esta no PATH em vez de pular

## Oportunidade

`research/testes/busca-literal.test.js:289` ("RC-T-150 achado 3: com -e grudado o escape cai no PADRAO") roda `spawnSync(c.correcao[0], ...)` com `grep` e exige `status === 0` (linha 308). Sem `grep` no PATH, o `spawnSync` devolve `status null` com `error.code ENOENT`, e o teste **falha** quando deveria pular. Isso vale a partir do PowerShell 5.1 desta máquina, onde o `grep` do Git não está no PATH. O teste vizinho, na linha 273, já trata a premissa ausente com `PREMISSA CAIU ... return`; este não trata. Medido em 2026-09-10 por `agente-3`, na revisão de `T-181`, com a mesma árvore:

- PowerShell, fim às 17:53:29Z: `ℹ tests 334`, `pass 328`, `fail 1`, `skipped 5`;
- Git Bash (`/usr/bin/grep`), 17:57:19Z–17:58:08Z: `ℹ tests 334`, `pass 332`, `fail 0`, `skipped 2`;
- reprodução isolada no PowerShell: `spawnSync('grep', ['-c','-iE','-eC\\+\\+','grudado.txt'])` devolve `{"status":null,"signal":null,"err":"ENOENT"}`.

Os 3 skips a mais no PowerShell mostram que outros testes já pulam quando falta o binário. Este é o que não pula.

## Por que vale

Vários critérios de morte dizem "`npm test` tem `fail` > 0". Hoje o veredito deles depende do shell em que o juiz roda. Um crítico no PowerShell reprova uma entrega que o executor, no Git Bash, mediu limpa, sem que nenhum dos dois tenha errado. Na revisão de `T-181` isso quase virou achado falso contra a entrega. O custo de não consertar é um parecer bloqueante espúrio a cada vez que os shells divergirem.

## Custo estimado

Baixo: tratar `r.error?.code === "ENOENT"` como premissa ausente, com `t.skip(...)`, no teste da linha 289. Revisar também os outros `spawnSync("grep"...)` do mesmo arquivo. `busca-literal.js` e o teste são objeto de outras tarefas (`T-150`/`RC-T-150`). Por isso o conserto pede tarefa própria, não carona.

## Critério de morte

Se `npm test` no PowerShell desta máquina, sem `grep` no PATH, der `fail 0` na árvore atual, o defeito não existe mais e esta oportunidade não tem objeto. Se a falha da linha 289 tiver outra causa que não `ENOENT`, o diagnóstico está errado.

## Busca de duplicata

Busquei no corpo de `research/oportunidades/` (sem `.log.md`) `ENOENT`, `grep` perto de `PATH`, `grep ausente` e `sem grep`. Achei 12 arquivos, e nenhum trata `busca-literal.test.js` sem `grep`. O mais próximo é `OP-603`: `benchmark-busca-contexto.js` chama `spawnSync("rg")` e não há binário. É a mesma forma, com outra ferramenta e outro arquivo. `OP-598` e `OP-604` tratam do abort de `grep -i -F` quando o binário existe, e não da ausência dele.

## Decisão

### Correção operacional — 2026-09-14

`node --test --test-name-pattern 'com -e grudado' research/testes/busca-literal.test.js`
reproduziu a falha antes da edição: `status null`, esperado `0`.
A correção separa o teste puro dos argumentos do teste de integração com `grep`:
o primeiro continua executado sem o binário; o segundo usa `t.skip` exclusivamente
para `error.code === 'ENOENT'`. Outros erros de processo continuam reprovando.
Os dois testes de abort do mesmo arquivo também passam a declarar a premissa
ausente como skip, em vez de sucesso artificial quando o abort não reproduz.

`node --test research/testes/busca-literal.test.js` no PowerShell, sem `grep` no
PATH: 17 testes, 14 passaram, 3 skips por ausência do binário, zero falhas.
Repetição por `spawnSync(process.execPath, ['--test',
'research/testes/busca-literal.test.js'], {env, stdio:'inherit'})`, com
`C:/Program Files/Git/usr/bin` anteposto apenas ao PATH do processo filho:
17 testes, 15 passaram, 2 skips porque o abort histórico não reproduz, zero falhas;
a integração de `-e` grudado executou e passou.

Busca de relacionadas: `rg -l 'ENOENT|grep ausente|sem grep'
research/oportunidades -g 'OP-*.md' -g '!*.log.md'`. `OP-603` permanece distinta:
trata da disponibilidade de `rg` no benchmark, não do teste com `grep`. Nenhuma
outra oportunidade é encerrada por esta mudança.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
