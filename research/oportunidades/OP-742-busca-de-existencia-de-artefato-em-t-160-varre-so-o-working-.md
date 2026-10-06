---
id: OP-742
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: sem_desfecho
origem: T-160
papel_alvo: diretor
criado_em: 2026-09-15
atualizado_em: 2026-10-06
---

# OP-742 — busca de existencia de artefato em T-160 varre so o working tree e nunca git history: C-083 e C-044 tem artefato recuperavel em 329f324e^ e a entrega declarou os dois claims sem evidencia localizavel

## Oportunidade

A busca de existência de T-160 (`find` no working tree + `busca-literal.js`/ripgrep sobre os
arquivos hoje presentes) nunca consulta o histórico do git, e por isso os quatro artefatos que
sustentariam C-083 e C-044 — todos removidos pelo mesmo commit `329f324e` ("legacy/ excluída") e
recuperáveis com `git show 329f324e^:<caminho>` — foram declarados "não existem em nenhum lugar
do repositório hoje" quando na verdade existem no repositório, só não no working tree atual.

**Medido nesta rodada (revisor-crítico, `T-160`):**

```
git show 329f324e^:legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md
```
devolve 212 linhas com `### Teorema (Identidade da Variância de Extensão)` + `*Prova*` completa,
`## 2. Verificação Numérica de Alta Precisão (E2b)` e uma seção intitulada literalmente
`Validação Multiescala (Nível de Rigor R3)` — exatamente o que decidiria `modo_sustentacao` e
`rigor` de C-083, os dois campos que a entrega de T-160 marcou `NÃO-DERIVÁVEL`.

```
git ls-tree -r --name-only 329f324e^ | grep -E "entropia_salto_quadratico|horizonte_eventos_primos|obj_5_fisica_termodinamica"
```
devolve os três artefatos-fonte de C-044 (`entropia_salto_quadratico.js`,
`obj_5_fisica_termodinamica/README.md`, `analises/horizonte_eventos_primos.md`), todos no mesmo
commit-pai, nunca consultados pela busca de T-160.

**Isto não é achado novo em substância — é uma recorrência não consertada.** `RC-T-127` achado 1
(bloqueante, 2026-09-06) já tinha medido exatamente isto para C-083 e registrado, no próprio
fechamento do parecer, que "o conserto que o achado 1 prescreve para C-083 é integralmente o
conteúdo de T-160 ... e portanto não repete o erro de medir só sob `fontes-legadas/`". A previsão
falhou: `T-160` ampliou o escopo do `find` para "todo o repositório" (working tree), mas
"repositório" e "working tree" não são a mesma coisa quando um commit já apagou o caminho — e
nenhuma das duas buscas de T-160 (nem a montagem, nem a execução) rodou `git log --all
--diff-filter=ADR` ou equivalente. O bundle de T-160 nem incluiu `RC-T-127` como fonte (a tabela
de exclusões de `prova-contexto.md` está vazia — o parecer não foi nem considerado e nem
excluído com motivo), apesar de `RC-T-127` ser a origem declarada da própria tarefa.

## Por que vale

Sem isto, qualquer tarefa de migração que classifique claim a partir de "artefato ausente do
disco" pode estar classificando um artefato que só foi movido pelo git, não que deixou de
existir — e a conclusão (`NÃO-DERIVÁVEL`, `evidência não localizável`) fica sistematicamente
tendenciosa para o lado errado sempre que uma reorganização de repositório (como o próprio
`329f324e`, que moveu 3.695 entradas) precedeu a tarefa. `OP-576` já registra o mesmo fenômeno
para outros dois artefatos (`m2_ec_logdetrend.cpp`, `m2_generic_run.cpp`); este OP soma C-083 e
os três de C-044 e generaliza a causa: a ferramenta/procedimento de resolução de referência não
tem um passo de busca em `git log --all --diff-filter=ADR -- <padrão>` antes de declarar
ausência.

## Custo estimado

Baixo para o conserto imediato de C-083/C-044 (reabrir T-160, ler os quatro artefatos recuperados
via `git show`, derivar os campos). Médio para o conserto estrutural (acrescentar um passo de
busca em `git log --all --diff-filter=ADR` ao protocolo/ferramenta de resolução de referências
usado por quem monta bundle de tarefa de migração, e reexecutar contra os 80 claims do REGISTRY
para contar quantas das pendências "artefato ausente" são na verdade "artefato só apagado do
working tree").

## Critério de morte

Se `git log --all --diff-filter=ADR -- <padrão-do-artefato>` não devolver nenhum commit para
nenhum dos quatro artefatos nomeados (ou devolver commit mas `git show <rev>^:<caminho>` falhar),
esta oportunidade não se sustenta e deve ser retirada — mas já reproduzi as duas buscas nesta
rodada (2026-09-15) com resultado positivo para as quatro, então o critério não disparou.

## Busca de duplicata

`OP-576` (mesma classe: método de resolução de referência reporta "ausente do disco" sem checar
git, medido em `m2_ec_logdetrend.cpp`/`m2_generic_run.cpp` por `RC-T-127` achado 2). Este OP
não duplica — soma instância nova (C-083, C-044) e generaliza a causa para o passo de ferramenta
que falta, em vez de listar mais dois arquivos. Ver também `RC-T-127` achado 1, cujo fechamento
já previa e nomeava esta recorrência caso T-160 não adicionasse busca em git history.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`.** Encaminhada para `T-193`.

1. **Critérios vivos?** Sim. Rodei `git show 329f324e^:legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md | wc -l` (212) e `git ls-tree -r --name-only 329f324e^ | grep -E ...` (os três de C-044). A evidência sustenta a oportunidade e não decide os campos por si.
2. **Critério de morte?** O da OP mede a própria OP (se os artefatos não existissem); reescrevi no escopo da tarefa derivada: bytes recuperados com `sha256`, campo sem linha citada, escrita fora da outbox.
3. **Artefato?** Existe no histórico git (comandos acima).
4. **Duplicata?** `OP-743` está `encerrada` como duplicata desta (histórico dela, entrada 3). `T-160` está `falhou` (`grep estado_operacional`), não há reentrega. Nenhuma tarefa cita `OP-742` (grep em `research/tarefas/*/tarefa.md`).
5. **Menor conserto?** Sim para a parte imediata (ler e derivar). A parte estrutural (busca de existência olhar o histórico git) **fica fora**: a OP só a nomeia como custo médio, sem conserto definido.
6. **Cabe num ciclo?** A parte imediata sim; por isso fatiei.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## Consolidação da OP-743 — 2026-09-15

OP-743 registra a mesma tarefa, claims e causa (busca limitada ao working tree)
e declara que não verificou a fila por duplicata antes de abrir. Seu escopo
fica absorvido aqui, incluindo o requisito de **destino citável vigente para
C-083**, a decisão de destino dos artefatos de C-044 e a consulta ao histórico
antes de declarar ausência. Recuperar bytes não autoriza restaurar diretórios
aposentados nem classificar mérito sem o rito da tarefa. A OP-742 permanece aberta.

**Errata da divergência entre os registros.** O título/corpo da OP-743 afirma
que a cópia só existe em `91101954` e não em `329f324e^`. O comando que ela
relata como falho usa `docs/CONJECTURA_REPULSAO_FORMAL.md`, não o caminho
completo `legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md`
nomeado nesta OP. A comparação dos caminhos completos deu duas cópias
byte-idênticas: 14299 bytes e SHA-256
`c7f9aa6ea6e5e73f2a0a83a709a65a1c5d98b4e42d4d9d1cff66135133ea6cd5`.
O caminho curto falhou com status 128. Comando regenerável, só leitura:

```powershell
node -e 'const {spawnSync}=require("node:child_process"),c=require("node:crypto");for(const ref of ["329f324e^:legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md","91101954:obsidian/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md","329f324e^:docs/CONJECTURA_REPULSAO_FORMAL.md"]){const r=spawnSync("git",["show",ref]);console.log(JSON.stringify({ref,status:r.status,bytes:r.stdout.length,sha256:r.status===0?c.createHash("sha256").update(r.stdout).digest("hex"):null,stderr:r.stderr.toString()}));}'
```

`git ls-tree -r --name-only '329f324e^' | Select-String
'entropia_salto_quadratico|horizonte_eventos_primos|obj_5_fisica_termodinamica/README'`
localizou os três caminhos de C-044: sob `legacy/brain/codigo/shared/algoritmos/em_validacao_3/`
(`entropia_salto_quadratico.js`) e `legacy/brain/objetivos/obj_5_fisica_termodinamica/`
(`README.md` e `analises/horizonte_eventos_primos.md`). Essa enumeração prova
presença na árvore Git, não execução ou suficiência científica dos artefatos.
