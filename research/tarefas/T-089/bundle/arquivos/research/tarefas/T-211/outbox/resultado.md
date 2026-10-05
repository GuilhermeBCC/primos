---
id: T-211-resultado
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-211
ator: agente-2
criado_em: 2026-10-02
atualizado_em: 2026-10-02
---

# T-211 — resultado: `m2_ec_logdetrend.cpp` extraido do blob git para a outbox, e `montar-contexto.js build` medido em fixture (OP-813)

**Estado de execucao: `passou`**, no sentido estrito: a execucao satisfez o criterio pre-registrado
(nenhum dos quatro itens do criterio de morte disparou; os tres controles negativos recusaram).
Nao e claim cientifico, nao promove nada e nao diz nada sobre o que o programa calcula: ele nao
foi compilado nem executado. Rigor alcancado: R1 (conferencia computacional de artefato). O
julgamento e do `revisor-critico` e do `revisor-integrador`.

Autoria intelectual de tudo que segue: Guilherme Farias Lima. Executor: `agente-2`, que tambem
montou o bundle (etapa 0), `bundle:78fd4aca-b36b-4a37-a765-ee80ab4b14f0`.

Datas em UTC. Todos os comandos rodaram a partir da raiz do repositorio.

## 1. O que foi entregue

| arquivo da outbox | o que e |
|---|---|
| `codigo-recuperado/m2_ec_logdetrend.cpp` | os bytes do blob git, inalterados |
| `codigo/extrair.js` | extrai, confere contra o criterio (1), as seis testemunhas e o criterio (2) |
| `codigo/fixture-build.js` | monta a fixture fora do repositorio e roda `plan` e `build` (criterio (3)) |
| `tabelas/pre-registro.txt` | hipotese, predicao e controles negativos, escritos antes de rodar |
| `tabelas/extracao-saida.txt` | saida literal de `extrair.js` |
| `tabelas/fixture-saida.txt` | saida literal de `fixture-build.js` |
| `propostas.md` | uma oportunidade proposta (secao 7) |

## 2. Extracao (passos 1 e 2 do contrato)

Comando: `node research/tarefas/T-211/outbox/codigo/extrair.js > research/tarefas/T-211/outbox/tabelas/extracao-saida.txt`
(2026-10-02T22:44:14Z, node v26.7.0, exit 0). O script le o git por
`execFileSync("git", ["cat-file", "blob", "7f3d13b21bc59742e64b9cf61d11fdd0bc10106c"])` devolvendo
`Buffer`, e grava com `fs.writeFileSync(destino, Buffer, { flag: "wx" })`. Nenhum shell, nenhum
redirecionamento e nenhuma conversao de texto no caminho dos bytes do programa (o `>` acima
redireciona so o JSON do relatorio).

| grandeza | valor | de onde sai (campo de `extracao-saida.txt`) |
|---|---|---|
| blob | `7f3d13b21bc59742e64b9cf61d11fdd0bc10106c`, tipo `blob` | `git cat-file -t <blob>` |
| o blob e o do caminho no commit pai | `true` | `git rev-parse 4dcad5c430476578a5aa6779f8776a7ff8592e62:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp` devolveu o mesmo blob |
| commit pai por extenso | `4dcad5c430476578a5aa6779f8776a7ff8592e62` | `git rev-parse 329f324e^` por `execFileSync`, sem shell; `pai_confere: true` |
| sha256 do blob | `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a` | `blob_perfil.sha256` |
| tamanho do blob | 13510 bytes | `blob_perfil.bytes` |
| sha256 do arquivo gravado | `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a` | `arquivo_gravado.sha256` (releitura do disco depois da escrita) |
| tamanho do arquivo gravado | 13510 bytes | `arquivo_gravado.bytes` |
| arquivo gravado identico ao blob | `true` | `Buffer.compare` == 0 |
| fins de linha | 337 LF, 0 CR | `arquivo_gravado.lf`, `.cr` |
| bytes fora de ASCII | 68; UTF-8 valido; sem BOM | `arquivo_gravado.naoAscii`, `.utf8Valido`, `.bom` |
| testemunhas iguais ao criterio | 6 de 6 (T-087, T-090, T-093, T-096, T-097, T-104), cada uma com 13510 bytes e o mesmo sha256 | `testemunhas[]`, `veredito.criterio_1_testemunhas` |

Reconferencia por ferramenta independente do script, depois da escrita:

- `sha256sum research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp` -> `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a`;
- `wc -c -l` sobre o mesmo arquivo -> 337 linhas, 13510 bytes;
- `git hash-object research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp` (so calcula, nao grava objeto) -> `7f3d13b21bc59742e64b9cf61d11fdd0bc10106c`, o mesmo blob de origem;
- `git check-attr text eol -- <o mesmo caminho>` -> `text: auto`, `eol: lf`; `git config core.autocrlf` -> `true`.

Leitura das duas ultimas linhas juntas: como o arquivo nao tem CR e o atributo e `eol=lf`, o git
calcula para ele o mesmo blob de origem; nao medi um checkout limpo em outra arvore.

**Criterio de morte (1): nao disparou.**

## 3. `artefatoOutboxConcluida` sobre o caminho real (passo 3)

Chamada dentro de `extrair.js`, com `research/ferramentas/montar-contexto.js` de sha256
`c0b00150502d5113080f4fdd848c130ae8bf08147d6105eb4bd87634da7130a4` (igual ao congelado no bundle).
Saida literal (`artefatoOutboxConcluida.retorno` em `extracao-saida.txt`):

```json
{
  "origin": "research",
  "file": "C:\\Users\\guilh\\projects\\javascript\\primos\\research\\tarefas\\T-211\\outbox\\codigo-recuperado\\m2_ec_logdetrend.cpp",
  "producerState": "executando",
  "mutable": true
}
```

Controle negativo N3, a mesma funcao sobre a testemunha
`research/tarefas/T-087/bundle/arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp`:
`null`.

**Criterio de morte (2): nao disparou** (objeto nao nulo; `mutable: true` porque a tarefa estava
em `executando`, como o contrato previa).

## 4. Fixture de `plan` e `build` (passo 4)

Comando: `node research/tarefas/T-211/outbox/codigo/fixture-build.js <scratchpad>/agente-2-T-211/fixture-1`
(2026-10-02T22:44:25Z, exit 0), saida literal em `tabelas/fixture-saida.txt`. A fixture fica em
pasta do scratchpad da sessao, fora do repositorio: `git rev-parse --show-toplevel` rodado nessa
pasta respondeu `fatal: not a git repository`, e o script recusa diretorio dentro da raiz.

A ferramenta exercitada e a viva, `research/ferramentas/montar-contexto.js`, com `--project-root`
na fixture; o script conferiu que o sha256 dela (`c0b00150...`) e igual ao da copia congelada no
bundle (`ferramenta.iguais: true`).

Linha acrescentada ao manifesto da consumidora sintetica `T-900`, no cenario positivo:

```
| artefato:T-211:m2_ec_logdetrend.cpp | research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp | bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a | programa recuperado do git por T-211 |  |
```

| cenario | produtora na copia | `plan` | `build` | `unresolvedReferences` | arquivo congelado |
|---|---|---|---|---|---|
| positivo | `concluida` | exit 0 | exit 0, 36 fontes | `[]` | existe, 13510 bytes, sha256 `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a` |
| N1 | `executando`, linha sem `origem_estado` | exit 0 | exit 0, 35 fontes | `outbox mutavel em executando; declare origem_estado=executando na linha do arquivo para congelar conscientemente` | nao existe |
| N2 | linha cita a copia sob `research/tarefas/T-087/bundle/arquivos/legacy/...` | exit 0 | exit 0, 35 fontes | `entidade ausente do manifesto de propriedade e caminho fora de legacy/ ou obsidian/: ...` | nao existe |

No cenario positivo o arquivo congelado e
`research/tarefas/T-900/bundle/arquivos/research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp`
(relativo a raiz da fixture), e a `prova-contexto.md` gerada registra a linha com origem `research`,
estado da produtora `concluida`, codificacao `utf-8`, e o mesmo sha256 nas colunas de bytes brutos e
de bytes congelados (campo `prova_contexto_linhas_com_o_arquivo`).

**Criterio de morte (3): nao disparou.** `build` nao recusou o caminho, nao o deixou como referencia
nao resolvida e congelou bytes de sha256 igual ao do criterio.

### O que a fixture tem de diferente do repositorio real

1. **Estado da produtora.** A copia de `T-211` e o `tarefa.md` congelado no bundle com
   `estado_operacional` trocado para `concluida` por substituicao de texto, so na copia. Nao ha
   ledger de eventos, parecer nem conformidade atras desse estado. Lendo `artefatoOutboxConcluida`
   no codigo congelado: a funcao le so `tarefa_id` e `estado_operacional` do front matter.
2. **Manifesto de propriedade minimo.** O `--ownership` da fixture e o manifesto congelado sem as
   linhas de tabela abaixo do cabecalho (635 linhas removidas, campo
   `linhas_de_propriedade_removidas`), porque as origens e destinos que elas declaram nao existem
   na fixture. Consequencia medida: o `plan` da fixture lista 35 arquivos e manda as tres
   entidades-nucleo `SRC-BRAIN-*` para exclusoes; o `plan` real desta tarefa listou 38.
3. **Raiz.** 43 arquivos copiados de `bundle/arquivos/` (campo `arquivos_copiados_do_bundle`);
   nao ha `research/revisoes`, `research/entregas` nem o resto de `research/oportunidades`, entao
   o cruzamento de registro nao tem o que cruzar. A fixture nao e repositorio git.
4. **Consumidora.** `T-900` e sintetica: front matter e duas secoes escritos pelo script. Nao e
   `T-089` nem `T-104`, e o manifesto dela nao tem as fontes que aquelas tarefas pedem.
5. **Dependencias da ferramenta.** `metadata.js`, `papeis.js`, `propriedade.js`, `tarefas.js` e
   `lib/legado.js` foram exercitadas por execucao na versao viva e nao estao congeladas no bundle.
   `sha256sum` delas no momento da corrida: `0d005579...` (metadata.js), `18e5294b...` (papeis.js),
   `593f4e70...` (propriedade.js), `6c7eebfd...` (tarefas.js), `718a8bad...` (lib/legado.js).

### Observacao lateral, medida na etapa 0, no repositorio real

O `build` do bundle desta propria tarefa
(`node research/ferramentas/montar-contexto.js build --task-dir research/tarefas/T-211 --manifest research/tarefas/T-211/manifesto-montagem.md`,
`unresolvedReferences: []`, 43 fontes, `totalBytes` 663166) congelou
`research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/auditoria_r_crivo.cpp`, que esta na
outbox de uma tarefa `concluida` de verdade; `sha256sum` da copia em `bundle/arquivos/` e do
original devolveu `62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968` nos dois. E o
mesmo ramo do codigo, no repositorio real, com outro `.cpp`: apoia a leitura da fixture e nao a
substitui.

## 5. Criterio de morte (4) e proibicoes

- `git status --short fontes-legadas research/migracao` -> nenhuma linha.
- `git status --short research/tarefas/T-211` -> `tarefa.md` modificado, eventos, `lease/` e
  `outbox/` novos; nada fora da pasta da tarefa vem desta entrega.
- Escrita fora da outbox, e so nela: `manifesto-montagem.md` e `bundle/` (etapa 0, pela
  ferramenta) e a fixture, no scratchpad, fora do repositorio.
- O programa nao foi alterado, compilado nem executado: os dois scripts so leem e copiam bytes.
- Nenhum cabecalho `research-meta` foi posto dentro do `.cpp` e nenhum sidecar foi criado; nenhum
  portao o pediu ate a entrega.
- Git usado: `cat-file`, `rev-parse`, `hash-object` sem `-w`, `check-attr`, `config` (leitura) e
  `status`. Nenhum comando que altere arvore ou historico.
- Todos os caminhos gravados passaram em
  `node research/ferramentas/montar-contexto.js validate-outbox --bundle research/tarefas/T-211/bundle --path <caminho>`.

**Criterio de morte (4): nao disparou.**

## 6. O que NAO foi medido, e o limite do que se afirma

- **`build` no repositorio real com `T-211` de fato `concluida`.** So existe depois do rito. A
  fixture mede o ramo `concluida` com uma copia; o repositorio real so mediu, para este arquivo, o
  ramo `executando` da funcao isolada (secao 3). A conferencia de verdade cabe a etapa 0 de
  `T-089`.
- **A etapa 0 de `T-089` e de `T-104`.** Nao foram tocadas. Esta entrega nao mede se o resto do
  manifesto delas resolve, nem se o contrato delas aceita o caminho da outbox.
- **O conteudo do programa.** Nao sei, por medicao, o que ele calcula nem se compila.
- **Checkout limpo.** Nao medi que outro clone entrega os mesmos bytes; so que `git hash-object`
  devolve o blob de origem nesta arvore.
- **Se `contexto_pronto` recusa bundle com referencia nao resolvida.** Ver secao 7.
- **Alteracao no pre-registro depois de escrito.** Uma linha de `tabelas/pre-registro.txt` recebeu
  o marcador `[hipotese]` e as palavras "(valor do criterio de morte)" depois da corrida de
  `extrair.js` e antes da corrida da fixture, por exigencia do gancho de numeros sem fonte. O
  conteudo da predicao nao mudou.

O que se afirma: os bytes na outbox sao os do blob (sha256, tamanho e `git hash-object`); a funcao
reconhece o caminho; e, numa raiz sintetica, `build` congela esse arquivo a partir da outbox de uma
produtora `concluida` e recusa os dois casos vizinhos. Nada alem disso.

## 7. Anomalia reportada

Nos dois controles negativos o `build` saiu com **exit 0**, gravou o bundle e so sinalizou a falta
no campo `unresolvedReferences` do JSON. Esperado por este executor: codigo de saida diferente de
zero. Observado: exit 0. O teste que distingue defeito de desenho e conferir se a transicao para
`contexto_pronto` recusa bundle com referencia nao resolvida; nao foi feito, porque a etapa 1 nao
le o repositorio. Proposta como oportunidade em `propostas.md`, sem juizo de valor.

## 8. Frase para o diretor

Para `--reason` ao transitar `T-089` e `T-104` de `bloqueada` para `contexto_pendente`, **depois**
de `T-211` chegar a `concluida`:

> m2_ec_logdetrend.cpp esta em research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp (13510 bytes, sha256 bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a, blob git 7f3d13b21bc59742e64b9cf61d11fdd0bc10106c), outbox de T-211 concluida; a etapa 0 cita esse caminho no manifesto e confere unresolvedReferences [] no build.

Este executor nao transita, nao desbloqueia e nao remonta `T-089`, `T-104` nem `T-193`, e nao
encerra `OP-576` nem `OP-813`.

## 9. A estrutura abstrata se aplica a outra frente?

**Sim, como hipotese de rota, nao como resultado.** Estrutura: arquivo que saiu da arvore e so
existe no git volta a ser fonte de bundle quando uma tarefa o extrai byte a byte para a propria
outbox e chega a `concluida`. Frente candidata: os quatro artefatos de `T-193`/`OP-768`. Custo real
de testar: uma tarefa como esta por lote, mais o rito de tres atores. Risco de falsa analogia: alto
— aqueles quatro sao citados por claim (`C-083`, `C-044`, segundo o contrato desta tarefa), e
material citado por claim e escolha que `RES-T-141` secao 6 deixa ao dono; alem disso o contrato de
`T-193` manda ler so por `git show`. A rota mecanica valer aqui nao decide se ela pode ser usada la.
