---
id: research.tarefas.T-205.outbox.resultado
tipo_documento: evidencia.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-09-25
---

# Resultado — T-205

Executor: `agente-3` (etapa 0 e etapa 1). Bundle `bundle:cac3b085-4c76-4f9e-b26e-7582fe371c0b`.
Estado de execucao: **passou**, com anomalia — os tres ramos do criterio de morte foram medidos e
nenhum disparou; mas a medicao achou dois caminhos de escrita que produzem ledger fora do que o gate
deveria garantir (secao 3). Nada foi instalado, e nada foi escrito em `research/migracao/`. Quem julga
o merito e o `revisor-critico`.

Interrupcao declarada: a rodada foi interrompida por limite de uso depois das medicoes de `medir-t205.js`
e da suite; a claim lease expirou e foi readquirida pelo mesmo ator (`lease.js acquire --owner agente-3`)
antes de escrever este arquivo. Nenhuma medicao foi refeita depois da retomada; o preflight da copia foi
rodado depois dela.

## Hipotese

**Hipotese (a de `OP-774`, lida no bundle):** se `preparar-linhagem.js` e `recertificar.js` forem
rodados sobre fixture numa copia isolada, entao o ledger resultante passa no gate corrigido de T-186 em
todos os casos, **porque** `linhaPropriedade` grava `r.origemRel` e `r.digest` e `recertificar` troca um
hash por outro.

**Predicao:** todos os cenarios de escrita terminam com `ok: true` no `propriedade-corrigido.js`.
**Criterio de sucesso da hipotese:** nenhum caminho exercitado grava linha que o gate recuse.
**Criterio de morte da hipotese (o de `OP-774`):** algum caminho produz linha com coluna vazia.
**Rigor pretendido:** R1 (medicao por fixture, denominador = cenarios listados).

## 1. Instrumento

- Copia isolada: `git archive HEAD | tar -x` em `<scratchpad>/agente-3-T-205/copia`, `HEAD` =
  `fcd5f4bc3d53fa8c208fa00a4fce6d208e04347c` (`git rev-parse HEAD` no instante da copia), mais `node_modules`.
- `outbox/codigo/medir-t205.js` (sha256 LF `ad47515dca1a0ee562f4f6f52e7c12a3c3c5a7c1fdaef81c0ae146616e3975ce`; a corrida foi feita com a versao anterior, `6c3e412e…`, que diferia so pela linha `module.exports = { main };` acrescentada depois, exigida pelo portao da outbox), rodado como
  `node research/tarefas/T-205/outbox/codigo/medir-t205.js <copia> research/tarefas/T-205/bundle/arquivos`.
  Saida integral em `outbox/tabelas/saida-medir-t205.json`. O gate corrigido e lido do bundle; o vigente,
  da copia. Cada cenario restaura `propriedade.md` e `propriedade.log.md` antes de rodar.
- Hashes (bloco `hashes` da saida): `preparar-linhagem.js`, `recertificar.js`, `propriedade.js`,
  `propriedade.md` e `propriedade.log.md` da copia batem byte a byte com o bundle (`bruto_igual: true`
  nos cinco).
- Ao fim, `restaurado: {"ledger": true, "roadmap": true}`: o ledger e a origem mudada voltaram aos bytes
  iniciais na copia.

## 2. Medicoes (fonte: `saida-medir-t205.json`, resumo impresso por `node -e` sobre ela)

| cenario | escritor / ato | status da ferramenta | linha gravada | gate corrigido | gate vigente |
|---|---|---|---|---|---|
| C0 | nenhum (controle) | — | — | ok, 635 linhas | ok, 635 |
| C5a | a mao: `SRC-BRAIN-REGISTRY` sem `Hash legado` | — | 1 | **recusa** ("hash_legado ausente(s)") | recusa (paridade) |
| C5b | a mao: sem as duas colunas | — | 1 | **recusa** | **aceita**, 635 |
| C1 | `preparar-linhagem.js` sem `--destino` (`registrarPropriedade`) | 0 | `TFA-A`, as duas colunas preenchidas | ok, 636 | ok, 636 |
| C1x-vazio | idem, `caminho: ""` | 1, `EISDIR` | nenhuma | ok, 635 | ok, 635 |
| C1x-inexistente | idem, origem inexistente | 1, `ENOENT` | nenhuma | ok, 635 | ok, 635 |
| C1x-sem-caminho | idem, item sem a chave `caminho` | 1, `Cannot read properties of undefined (reading 'split')` | nenhuma | ok, 635 | ok, 635 |
| C2 | `--destino` + `aplicar` | 0 e 0 | `TFE-B`, as duas preenchidas | ok, 636 | ok, 636 |
| **C2x-origem** | `aplicar` com pendente de `Origem legada` esvaziada | **0** | **`TFF-C` com `Origem legada` vazia** | **recusa** | recusa |
| C2x-hash | `aplicar` com pendente de `Hash legado` esvaziado | 1, "nao carrega digest de 64 hex" | nenhuma | ok, 635 | ok, 635 |
| C3-antes | origem `fontes-legadas/brain/ROADMAP.md` mudada, sem recertificar (controle) | — | 0 | recusa ("origem legada mudou") | recusa |
| C3 | `recertificar.js` depois da mudanca | 0 | `SRC-BRAIN-ROADMAP` com o hash novo | ok, 635 | ok, 635 |
| **C3x** | `recertificar.js` sobre linha com `Hash legado` vazio (a mao) | **0** | **digest prefixado antes do primeiro `\|`** | **ok, 634** | **ok, 634** |

Controle (criterio 5): C5a e C5b mostram que o gate corrigido foi exercitado — recusa as duas formas;
o vigente aceita a linha sem as duas colunas (C5b), que e exatamente o que T-186 conserta.

## 3. Anomalias (papel secao 7), reportadas antes de interpretar

**3.1 `aplicar` escreve a linha do pendente sem conferir as celulas.** Esperado: `aplicar` recusar
linha sem `Origem legada`. Observado (C2x-origem): status 0, linha
`| TFF-C | obsidian | research/linhagens/tff/TFF-c.md | preparada | | a7e37ce2…52f | 2026-09-25T00:00:00-03:00 |`
gravada, e so o gate, rodado depois, recusa. Por leitura do `preparar-linhagem.js` congelado: a
reverificacao de `aplicar` le origem e digest do **documento preparado** e procura um 64-hex **em
qualquer lugar** da linha do pendente (`r.linha.match(/\b([0-9a-f]{64})\b/)`), e grava `r.linha`
inteira; nenhuma celula e comparada. Por isso esvaziar o hash recusa (C2x-hash: o 64-hex some) e
esvaziar a origem passa. Precondicao: pendente adulterado ou gerado com defeito — o `preparar` que o
produz grava as duas (C2).

**3.2 `recertificar` apaga a entidade do ledger quando o hash esta vazio.** Esperado: preencher a
coluna ou recusar. Observado (C3x): status 0, "regravadas: 1 no ledger", e a linha virou
`860d15a2…c8c| SRC-BRAIN-ROADMAP | … | fontes-legadas/brain/ROADMAP.md |  | … |`. Por leitura:
`antes.includes("")` e verdadeiro e `antes.replace("", digest)` insere no inicio. A linha nao comeca
mais com `|`, `parseOwnership` a ignora, e os dois gates aceitam um ledger com 634 linhas. Precondicao:
ledger ja recusado pelos dois gates (linha com origem e sem hash, C5a). O defeito e que a ferramenta
transforma ledger recusado em ledger aceito removendo a entidade — o gate nao ve linha que nao parseia.

Teste que distingue bug de fenomeno: os dois sao comportamento deterministico do codigo congelado,
reproduzido pelo cenario nomeado; nao ha componente estatistico.

## 4. Veredito sobre a hipotese de `OP-774`

- **Caminhos normais** (C1, C2, C3): a hipotese sobrevive — as linhas gravadas passam no gate corrigido.
- **Entrada invalida no `preparar`** (C1x, 3 casos): a ferramenta aborta antes de gravar; nenhuma linha.
- **`aplicar` com pendente adulterado** (C2x-origem): a hipotese **cai** — um escritor grava linha que
  o gate corrigido recusa.
- **`recertificar` sobre linha sem hash** (C3x): nao grava coluna vazia, mas corrompe a linha e o gate
  deixa de ve-la; a hipotese nao cai na letra e o achado e pior que ela.

Denominador: 8 cenarios de escrita (C1, C1x ×3, C2, C2x ×2, C3x) mais C3; exercitados pela CLI das duas
ferramentas. **Nao exercitados:** `aplicar` com pendente de varias linhas, `--aceitar-multi-populacao`,
`recertificar --seco`, dossies com `legado_registry_sha256`, linhas em fase `migrada` (o ledger da copia
tem 0: `{"preparada":261,"validada":374}` por `parseOwnershipFile` na copia), `migrar.js` (medido por
T-186, fora do objetivo). O "nenhum caminho normal grava vazio" vale so para esses cenarios.

Consequencia para T-199 [juizo]: instalar o gate nao depende de consertar 3.1 e 3.2 — o gate corrigido
recusa 3.1 e o vigente tambem; 3.2 escapa dos dois igualmente. Os dois vao como oportunidades
(`propostas.md`), nao como bloqueio da instalacao.

## 5. Proposta de norma (criterio 6) — para quem instala T-199, no mesmo ato

Linha atual (`research/migracao/propriedade.md`, `## Regras da tabela`, linha 712 na copia, pelo `grep`
da secao 6):

> - `Hash legado` usa SHA-256 hexadecimal quando `Origem legada` for informada.

Texto proposto:

> - `Origem legada` e `Hash legado` sao obrigatorios em **toda** fase, e `Hash legado` e o SHA-256
>   hexadecimal dos bytes de `Origem legada`. Linha sem uma das duas colunas e recusada por
>   `validateOwnership`, em qualquer fase.

Conferencia contra as outras linhas da secao (lidas no `propriedade.md` do bundle, linhas 709-718): a
linha 711 (`Destino` vazio so em `legado`) nao conflita — trata de outra coluna; a linha 713-716
(`Hash legado` **informativo** em `legado`, deriva e aviso) continua valida: presenca obrigatoria e
deriva tolerada sao eixos distintos, e o gate corrigido faz as duas coisas (`faltando` em toda fase;
"origem legada mudou" vira `warnings` em `legado`). A redacao proposta nao admite linha sem `Origem
legada` nem sem `Hash legado` (ramo 2 do criterio de morte).

Entrada proposta para `research/migracao/propriedade.log.md` (proxima e a #38 se nada entrar antes; o
bundle termina na #37; `digest_depois` e calculado por quem instala, de preferencia com
`npm run research:historico`):

> `| 38 | <data da instalacao> | <papel de quem instala> | T-199, T-205, OP-772 | correcao | Regras da tabela: Hash legado deixa de ser condicional ("quando Origem legada for informada"); as duas colunas passam a obrigatorias em toda fase, no mesmo ato da instalacao do gate de T-186, para que norma escrita e portao nao se contradigam | <digest> |`

## 6. Ramo 3 do criterio de morte e verificacoes finais

- `grep -n "quando .Origem legada. for informada" research/migracao/propriedade.md`, rodado **na copia**
  (reflete `HEAD` `fcd5f4bc`): `712:- \`Hash legado\` usa SHA-256 hexadecimal quando \`Origem legada\` for informada.`
  A linha existe; o objeto da tarefa nao sumiu. Nao e leitura do repositorio vivo.
- `npm test` na copia (resumo em `outbox/tabelas/suite.txt`): 378 testes, 368 pass, 2 fail, 8 skipped.
  As duas falhas sao `T-174 E3.7` e `T-174 E3.8`, com "git show 31a9b3fc:… precisa funcionar neste
  checkout" e `128 !== 0`: a copia `git archive` nao e repositorio git. Nao tocam em ledger nem nos
  escritores. [relato: `PROP-T-186`, lido no `propostas.md` de T-186 na montagem] T-186 viu as mesmas
  duas falhas numa copia `git archive`.
- `npm run research:preflight` na copia (`outbox/tabelas/preflight.txt`): `[RESEARCH] PASSOU: 6681
  documentos, 6681 IDs, 233 aviso(s)`, exit 0. Os avisos sao "mudou fora do protocolo" de arquivos que
  nao sao desta tarefa; nao foram investigados (limite).

## 7. O que mediu, o que nao mediu, limite

- Mediu: os cenarios da secao 2, com comando e saida; o controle do gate; a linha 712 na copia.
- Nao mediu: os caminhos listados em "Nao exercitados" (secao 4); o repositorio vivo; o efeito de
  instalar o gate sobre a suite (isso e T-199).
- Limite: a proposta de norma e texto, nao decisao; a escrita no ledger e de quem instala T-199.
- O JSON da saida
  inclui caminhos absolutos da copia no scratchpad, que nao sao regeneraveis byte a byte em outra
  maquina — o que se regenera e o conteudo dos cenarios.

## 8. Transferencia

**nao.** O resultado e sobre dois escritores especificos de um ledger especifico; a licao geral
("ferramenta que grava tabela deve validar a linha que grava, e `replace` com agulha vazia insere no
inicio") ja e pratica de codigo, nao estrutura transferivel para outra frente de pesquisa.
