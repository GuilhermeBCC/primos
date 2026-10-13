---
id: OP-921
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-245 etapa 0, cientifico-T245-s1, 2026-10-13: bundle/prova-contexto.md l.89 e l.95 (grep -n compute-ap bundle/prova-contexto.md)
papel_alvo: planejador
criado_em: 2026-10-13
atualizado_em: 2026-10-13
---

# OP-921 — montar-contexto build publica o bundle com fonte declarada em Arquivos fora do bundle quando falta origem_estado (T-245 congelou sem compute-ap-sucessor.cpp)

## Oportunidade

`montar-contexto.js build` publica e congela o bundle quando uma linha de `## Arquivos` fica sem `origem_estado` e a tarefa produtora está em estado mutável não-conforme (aqui `falhou`): a fonte vira linha em `Exclusões` e em `unresolvedReferences` do JSON de saída, o comando conclui e o diretório `bundle/` fica ocupado, de modo que a correção do manifesto não pode mais ser publicada (`OUTPUT_EXISTS`). Evidência em T-245: `grep -n "compute-ap" research/tarefas/T-245/bundle/prova-contexto.md` -> l.89 (`origem_estado ausente; atual falhou`) e l.95 (`declare origem_estado=falhou na linha do arquivo para congelar conscientemente`); o arquivo-objeto da tarefa (`compute-ap-sucessor.cpp`) não está em `bundle/arquivos/`. Contraste: uma fonte de entidade não resolvida (cornacchia-v2.cpp em `research/evidencias/`) fez o mesmo `build` abortar com `CONTEXT_UNRESOLVED` sem publicar. Hipótese de correção: tratar `unresolvedReferences` não vazio do tipo `origem_estado` como erro bloqueante antes de criar `bundle/`, como já ocorre com `CONTEXT_UNRESOLVED`.

## Por que vale

Sem a guarda, o montador só descobre que o objeto da tarefa ficou de fora depois do congelamento, quando o papel proíbe alargar o bundle: a tarefa T-245 precisou ir a `bloqueada` (FLUXO.md §3-ter) para remontar, e o montador fica impedido de remontar (separação). Custo observado: um ciclo diretor + novo ator. [juízo do executor] sobre a recorrência: o `build` imprime o aviso, mas quem o lê já está dentro de `montando_contexto` com o diretório ocupado.

## Custo estimado

Pequeno: uma checagem em `mountContext` de `research/ferramentas/montar-contexto.js` e um teste (manifesto com linha sem `origem_estado` sobre tarefa `falhou`). [juízo do executor] Não li o código de `mountContext` para estimar além disso.

## Critério de morte

Abandonar se, reproduzindo o manifesto de T-245 (linha de `compute-ap-sucessor.cpp` com `origem_estado` vazio, produtora `falhou`) numa cópia fora do repositório, `build` abortar sem criar `bundle/` (o defeito já estaria corrigido) ou se o cenário só ocorrer por erro de digitação do montador sem que o JSON de saída o destaque.

## Busca de duplicata

Não feita por constante e termo exato (o montador fechou a etapa 0 sem esta busca): zero hits registrados apenas para a leitura de `bundle/prova-contexto.md`; precedência não estabelecida. O planejador deve rodar `node research/ferramentas/busca-literal.js` com os termos `origem_estado`, `unresolvedReferences`, `OUTPUT_EXISTS` sobre `research/oportunidades/`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
