---
id: RES-T-231
tipo_documento: estudo.relatorio
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: cientifico-T231-s1
tarefa_id: T-231
bundle_id: bundle:e0ddd11d-9fbd-411b-8d05-54b093a744d4
criado_em: 2026-10-11
atualizado_em: 2026-10-11
---

# T-231 — cabecalho, historico e portao para `fontes-t225/` (OP-881)

## 0. Pre-registro (escrito antes de gerar e de medir)

**Destino escolhido: o proprio `fontes-t225/`, no lugar, sem mover e sem alterar um byte dos 50
arquivos.** O que muda: cada um dos 50 ganha sidecar `<arquivo>.meta.md` (front matter com
`alvo`, `alvo_sha256`, `alvo_bytes`, procedencia), cada `.md` ganha `.log.md` (9 copias + 50
sidecars), e `validar.js` passa a varrer toda raiz de primeiro nivel com nome `fontes-tNNN`,
exigindo cabecalho e historico ali.

Por que este e nao os outros dois (fatos lidos do bundle, `instrucoes.md` 2-5):

| opcao | o que quebra | veredito |
|---|---|---|
| (a) `research/evidencias/externas/` (PREC-C093) | `validar.js` exige front matter em todo `.md` e `research-meta` em todo `.js` sob `research/` fora de bundle/outbox/harness: 9 `.md` e 3 `.js` teriam de mudar de bytes. Sete scripts de outbox de tarefa **concluida** (T-225..T-230, outbox imutavel) leem `fontes-t225/...` por caminho, T-229 e RC-T-225 por numero de linha. E e superficie de registro canonico (integrador), nao de copia bruta | rejeitada |
| (b) `research/tarefas/T-225/fontes-externas/` (T-079/T-080/T-226/T-229) | as mesmas duas quebras de (a): bytes de 12 arquivos e caminho dos sete consumidores | rejeitada |
| (c) manter `fontes-t225/` + sidecar + historico + portao | nada nos consumidores; o custo e uma raiz fora de `research/` sem classe em `FONTES-E-ESCRITA.md` 2 (declarado, proposta de norma em `propostas.md`) | **escolhida** |

Por que sidecar tambem nos 9 `.md` e nos 3 `.js`, contra a forma preferida de
`cabecalho.schema.md` 2: os bytes dessas copias **sao** a evidencia — `SHA256SUMS-repo.txt`, os
`raw_sha256` dos bundles de T-225..T-230 e as citacoes por numero de linha (front matter desloca
todas as linhas). E o mesmo motivo pelo qual `validar.js` ja isenta `bundle` e `harness` do
`research-meta` (l.460-465 do congelado), e o de `cabecalho.schema.md` 5 (cabecalho reescrito em
artefato historico apaga a proveniencia).

- **Hipotese:** se os 109 arquivos novos (50 sidecars, 50 historicos de sidecar, 9 historicos de
  copia) forem gravados e o `validar.js` candidato for instalado, entao a contagem do criterio de
  morte da 0 e todo arquivo sem cabecalho plantado sob `fontes-t225/` reprova o portao, porque o
  candidato aplica a `fontes-tNNN/` as mesmas exigencias (front matter / sidecar / `research-meta`
  e `.log.md`) que o vivo aplica so a `research/`.
- **Predicao:** na copia da arvore no scratchpad: contagem antes = 50 sem cabecalho, 9 `.md` sem
  historico; depois = 0 e 0; `validar.js` candidato PASSOU; com um `.txt`, um `.md` e um `.js`
  plantados sem cabecalho, o candidato FALHA e acusa os tres pelo nome, e o vivo PASSA (prova de que
  o patch e necessario); os 50 sha256 iguais antes e depois; os cinco `verifica-*.js` de T-225..T-229
  com stdout identico antes e depois; `npm test` com o mesmo conjunto de falhas sob o vivo e sob o
  candidato, e o teste novo reprova sob o vivo e passa sob o candidato.
- **Criterio de sucesso:** todas as predicoes acima.
- **Criterio de morte:** o de `tarefa.md` (contagem > 0, ou plantado que nao reprova o preflight),
  e ainda: qualquer sha256 dos 50 mudar; qualquer stdout de consumidor mudar; `npm test` ganhar
  falha sob o candidato que nao tenha sob o vivo. Uma tentativa; falhou, devolvo com o defeito.
- **Rigor pretendido:** R1 (medicao direta numa copia; nao ha estatistica).

## 1. Instrucao de aplicacao para o `revisor-integrador`

Raiz = raiz do repositorio. Cada passo confere sha256 **antes** de escrever; divergiu, para e
devolve — nao "conserta" o alvo. sha256 sobre os bytes do disco (os arquivos da outbox foram
escritos em LF; ver 6). Ordem obrigatoria: os 109 arquivos entram **antes** do `validar.js`
candidato (com o candidato e sem eles, o preflight reprova pelos 50 arquivos).

1. **Pre-condicoes.** `git status --porcelain fontes-t225` vazio; os 50 arquivos conferem o
   inventario (o passo 2 reconfere sozinho); `sha256sum research/ferramentas/validar.js` =
   `84c3fa4f6f13fe299200ea553ee97b7c513b0466b3dbd5e312d0d5a460caf767`; `sha256sum test/run.js` =
   `5d346f9c73c1d9e1fd989458f016cd4372b563e06ace0f93427992cb04110771`;
   `research/testes/fontes-externas-raiz.test.js` nao existe; os artefatos da outbox conferem 6.
2. **Sidecars e historicos (109 arquivos novos, nenhum existente tocado):**
   `node research/tarefas/T-231/outbox/codigo/gerar-cabecalhos-t231.js aplicar --raiz . --plano research/tarefas/T-231/outbox/tabelas/plano-cabecalhos-t231.json --plano-sha256 40827d6a10cae44054c430b01466d38862555563177add32c521c25ae519a558`
   — o script recusa sem escrever nada se o sha256 do plano divergir, se qualquer um dos 50 alvos
   divergir do inventario, se o plano regenerado dos alvos diferir do plano no disco, ou se algum
   dos 109 destinos ja existir; grava com `flag: "wx"` e reconfere. Esperado:
   `{"escritos":109,"divergentes":[],"alvos_mudaram":[]}`, exit 0.
3. **Contagem:** `node research/tarefas/T-231/outbox/codigo/contar-criterio-t231.js --raiz .` —
   esperado `arquivos 159`, `sem_cabecalho 0`, `sem_historico 0`, `sidecar_sha_errado 0`, exit 0.
4. **`validar.js`:** reconferir `84c3fa4f...767` no vivo; copiar
   `research/tarefas/T-231/outbox/codigo/validar.js` sobre `research/ferramentas/validar.js`;
   conferir `0f9fb6f842b3ea6b981d324f37f0cd4513f3de02f4fb02d9da2efc13c90a5c68`.
5. **Teste novo:** copiar `research/tarefas/T-231/outbox/codigo/fontes-externas-raiz.test.js` para
   `research/testes/fontes-externas-raiz.test.js`; conferir
   `fff10cc6842a97aace57f8aeb679c8e3cd83f79053c0fc7d18a85e6fda128e5f`.
6. **`test/run.js`:** reconferir `5d346f9c...0771`; inserir, logo depois da linha
   `  "research/testes/catraca-normativa.test.js",` (unica no arquivo), a linha
   `  "research/testes/fontes-externas-raiz.test.js",`; conferir
   `6739f1cdac0ed70bdd7ba033ac5f83b931a1c008ed35b720c0062eb323753df0`. (Conferido de novo ao fim
   da etapa 1: `run.js` foi commitado em `45b271fa` com o mesmo sha256 `5d346f9c...0771`.) Se
   `run.js` tiver mudado antes da aplicacao, a ancora e a mesma: insira e publique o sha256 novo no
   parecer em vez do esperado.
7. **Portao e controle plantado:** `npm run research:preflight` — esperado `PASSOU`, com o sufixo
   `, 118 em fontes-tNNN/` e IDs = documentos + 109 (na simulacao: `7714 documentos, 7823 IDs`;
   no vivo os documentos sao outros). Depois
   `node research/tarefas/T-231/outbox/codigo/contar-criterio-t231.js --raiz . --plantar` —
   planta `fontes-t225/zz-controle-t231-sem-cabecalho.{txt,md,js}`, roda o portao, exige
   `status != 0` com os tres caminhos acusados, apaga os tres no `finally`, confere a remocao e
   roda o portao de novo (tem de voltar a PASSOU). Esperado exit 0, `criterio_de_morte_disparou:
   false`. O plantio dura o tempo de dois preflights; nao rode durante um autocommit.
8. **Suite:** `npm test` — esperado: nenhuma falha que nao existisse antes do passo 4, e os 5
   testes `T-231:` passando.
9. **Historico:** `validar.js` e codigo (sem `.log.md`; `atualizado_em` do `research-meta` ja vai
   como 2026-10-11). Os 109 arquivos novos ja nascem com historico. OP-881: transicao e historico
   pelo rito do integrador.

## 2. Medicoes (simulacao numa copia da arvore, 2026-10-11)

Copia: `git ls-files -z --cached --others --exclude-standard`, menos `research/tarefas/T-231/`,
extraida por `tar` em `scratchpad/sim` (20933 arquivos, `wc -l` da lista) + `node_modules`. A copia
nao e repositorio Git. Inventario dos 50 na copia identico ao do bundle (`diff` vazio).
Saidas brutas em `scratchpad/med/` (nao versionadas; os comandos as regeneram).

| # | passo | comando | resultado |
|--:|---|---|---|
| 1 | contagem antes | `contar-criterio-t231.js --raiz .` | `arquivos 50`, `sem_cabecalho 50`, `sem_historico 9`, exit 1 |
| 2 | plantio com `validar.js` VIVO | `contar-criterio-t231.js --raiz . --plantar` | contagem com plantio 53 (controle positivo do contador: +3); portao `status 0`, `PASSOU: 7714 documentos, 7714 IDs`, **0 de 3 acusados** — o defeito de OP-881 reproduzido; exit 1 |
| 3 | plano | `gerar-cabecalhos-t231.js plano` sobre o vivo e sobre a copia | 109 arquivos (50 sidecars, 59 historicos); os dois planos `cmp`-identicos, sha256 `40827d6a...a558`; duas geracoes seguidas identicas |
| 4 | aplicar | `gerar-cabecalhos-t231.js aplicar ...` | `{"escritos":109,"divergentes":[],"alvos_mudaram":[]}`; segunda aplicacao recusada: `destinos ja existem (109); nada escrito`, exit 1 |
| 5 | contagem depois | `contar-criterio-t231.js --raiz .` | `arquivos 159`, `sem_cabecalho 0`, `sem_historico 0`, `sidecar_sha_errado 0`, exit 0 |
| 6 | bytes dos 50 | `find fontes-t225 -type f ! -name "*.meta.md" ! -name "*.log.md" \| sort \| xargs sha256sum` x inventario | `diff` vazio |
| 7 | `validar.js` vivo, depois | `node research/ferramentas/validar.js` | `PASSOU: 7714 documentos, 7714 IDs` (nao enxerga `fontes-t225/`) |
| 8 | teste novo sob o VIVO (controle) | `node --test research/testes/fontes-externas-raiz.test.js` | 5 testes: 2 pass, **3 fail** (os tres que exigem deteccao) |
| 9 | teste novo sob o CANDIDATO | idem, com o candidato | 5 pass, 0 fail |
| 10 | `npm test`, `validar.js` vivo | `npm test` | 390 testes: 380 pass, 2 fail, 8 skipped |
| 11 | `npm test`, candidato + teste + `run.js` | `npm test` | 395 testes: 385 pass, 2 fail, 8 skipped; conjunto de falhas identico (`diff` dos `✖` vazio) |
| 12 | `validar.js` candidato | `node research/ferramentas/validar.js` | `PASSOU: 7714 documentos, 7823 IDs, 118 em fontes-tNNN/` (7823 - 7714 = 109 ids novos; as 9 copias `.md` nao tem id) |
| 13 | plantio com CANDIDATO | `contar-criterio-t231.js --raiz . --plantar` | portao `status 1`, `FALHOU (4 erro(s))`, **3 de 3 acusados** (+1: `.md` plantado sem historico); removidos; portao depois `PASSOU: ... 118 em fontes-tNNN/`; `criterio_de_morte_disparou: false`, exit 0 |
| 14 | copia alterada (controle) | `printf x >> fontes-t225/git/brain-README.md`; validar; restaurar | `FALHOU (1 erro(s))`: `copia de fonte externa mudou de bytes — sha256 03b61df3... difere do 'alvo_sha256'`; restaurado, sha256 `1d12a42a...b139` |
| 15 | consumidores, raiz = copia | `node research/tarefas/T-22N/outbox/codigo/verifica-*.js <copia>` antes e depois | ver 3 |

As duas falhas de 10/11 sao `T-174 E3.7` e `T-174 E3.8` (`frente-cientifica.test.js`), que
exigem `git show 31a9b3fc:...` "neste checkout" (`128 !== 0`): a copia nao e repositorio Git. Elas
sao do ambiente da simulacao, nao do candidato — aparecem iguais sob o vivo.

**Criterio de morte (tarefa.md): nao disparou na simulacao** — contagem 0/0 (linha 5) e o plantado
reprova o portao (linha 13). Criterios adicionais do pre-registro: 50 sha256 iguais (6); `npm test`
sem falha nova (11); consumidores — 3.

## 3. Consumidores, anomalia e errata ao pre-registro

| consumidor (raiz = copia) | antes | depois | `cmp` |
|---|---|---|---|
| `T-225/outbox/codigo/verifica-trechos.js` | exit 0, 51 linhas | exit 0 | identico |
| `T-227/outbox/codigo/verifica-t227.js` | exit 0, 740 linhas | exit 0, 740 linhas | **difere em 1 linha** (l.736) |
| `T-228/outbox/codigo/verifica-trechos.js` | exit 2, 51 linhas | exit 2 | identico |

O pre-registro previa "os cinco `verifica-*.js`"; rodaram tres, porque os de T-226 e T-229 nao
aceitam raiz e so leem o bundle (errata abaixo) — rodar ambos so mediria o bundle, que nada aqui toca.

**Anomalia — o criterio adicional que eu pre-registrei disparou na letra.** Escrevi "qualquer
stdout de consumidor mudar" como criterio de morte. A unica linha que mudou em T-227 e o
denominador da varredura de arvore inteira: `arquivos varridos: 163203` -> `163313`
(`diff` dos dois stdouts); `ilegiveis 44124` e `linhas: 614` iguais, e as outras 739 linhas
identicas. 163313 - 163203 = 110 = os 109 arquivos do plano + `research/testes/fontes-externas-raiz.test.js`,
os unicos arquivos novos da copia. O que distingue bug de fenomeno: o conjunto de hits nao mudou;
esse denominador muda com qualquer arquivo novo em qualquer lugar da arvore (inclusive com a propria
outbox desta tarefa), entao nao mede `fontes-t225/`. Nao reescrevo o criterio depois de ver o
resultado: declaro que ele disparou na letra, e que o criterio de morte **da tarefa** (tarefa.md)
nao disparou. Cabe ao `revisor-critico` dizer se a letra conta.

**T-228 com exit 2 antes e depois** (pre-existente, nao desta tarefa): em modo raiz-viva, 2 de 36
trechos dao `DIFERE estrutura` em `artigos/_outros-do-legado/.../paper_primorial_dilation.md:16` e
`artigos/05_riemann_geometric_constraint/en/main.tex:101` — arquivos fora de `fontes-t225/`. O modo
padrao do script le o bundle de T-228, nao a arvore viva. Nao investigado.

**Errata ao pre-registro (0), sem reescrever o 0:** escrevi que "sete scripts de outbox de tarefa
concluida leem `fontes-t225/...` por caminho". Medido nos congelados (`grep -n "const B\|RAIZ\|process.argv\|__dirname"`):
os `verifica-*.js` de T-225, T-226, T-227 e T-228 leem por padrao a copia do **bundle**
(`bundle/arquivos/fontes-t225/...`) e so leem a arvore viva quando recebem a raiz em `argv[2]`; o de
T-229 le sempre do bundle (`const B = "bundle/arquivos/"`). Leem a arvore viva sem argumento:
`T-228/outbox/codigo/conferir-oam.js` (`path.join(RAIZ, "fontes-t225", ..., "SHA256SUMS-downloads.txt")`)
e `T-230/outbox/codigo/medir-t230.js` (`ROOT` = raiz do repo); e `T-225/outbox/como-regenerar.md`
manda rodar `node fontes-t225/scripts/*.js` e conferir `fontes-t225/SHA256SUMS-repo.txt` na arvore
viva. A pergunta 10 de RC-T-225 usa `integral/`, que **nao esta em bundle nenhum** (fora por teto).
A decisao (c) continua de pe pelas outras duas razoes do 0, que nao dependiam disto: bytes como
evidencia (front matter/`research-meta` exigidos sob `research/`) e os consumidores vivos acima.

## 4. Limites e o que fica fora

- **Licenca.** Os 10 integrais (2477564 B) continuam rastreados; o README congelado de openai/math
  nao declara licenca (`grep -c -i -E` = 0, controle `lean` = 2, GNU grep 3.0, 1 arquivo), e o
  LICENSE nao foi baixado (sem rede na etapa 1). Os sidecars gravam `licenca: nao_verificada`.
  Proposta em `propostas.md`; decidir se os integrais ficam e do dono.
- **Sidecar em `.md` e `.js`** contraria a forma preferida de `cabecalho.schema.md` 2 (front matter
  e `research-meta` no proprio arquivo). Desvio declarado, com motivo (0); o candidato aceita as
  tres formas em `fontes-tNNN/`.
- **Escopo do portao:** so diretorio de **primeiro nivel** com nome `fontes-tNNN` (teste 5 da suite
  nova). Uma copia de fonte externa sob outro nome na raiz (ex.: `T-181/`, `T-202/`, intocados)
  continua invisivel. A porta "nascido no repositorio" de `montar-contexto.js` nao muda (proposta).
- **Classe de superficie:** `fontes-t225/` continua sem classe em `FONTES-E-ESCRITA.md` 2
  (proposta de registro; norma nao e desta tarefa).
- **Data fixa** `2026-10-11` nos 109 arquivos: e a data em que o conteudo foi gerado; se o
  integrador aplicar noutro dia, a data do historico fica a da geracao (o plano e
  byte-deterministico e conferido por sha256, por isso nao le relogio).
- **Simulacao, nao aplicacao.** Nada foi escrito fora da outbox. O vivo tem outros documentos
  (`7719` no preflight de 2026-10-11, contra `7714` na copia sem `T-231/`).

## 5. Classificacao

- **Estado de execucao:** `passou` quanto ao criterio de morte de `tarefa.md` (contagem 0/0 e
  plantado reprovando o portao, na simulacao); o criterio adicional "stdout de consumidor
  identico" disparou na letra em T-227 por uma linha de denominador (3) — declarado, nao absorvido.
- **Rigor:** R1 (medicao direta numa copia; a aplicacao real e a recontagem sao do integrador).
- Isto nao promove nada: e conformidade de plataforma, sem claim.

**A estrutura abstrata deste resultado se aplica a outra frente? sim.** Estrutura: "copia cujos
bytes sao evidencia recebe cabecalho em sidecar com digest do alvo, e o portao confere o digest".
Frentes candidatas: `research/tarefas/T-080/fontes-externas/*.pdf` (PDFs sem sidecar sob
`research/`, que o `validar.js` vivo tambem nao cobra — leitura do congelado: so `.md` e codigo sao
conferidos); `harness`/`bundle` ja isentos por motivo igual. Custo: uma tarefa de plataforma
pequena por frente. Risco de falsa analogia: em `research/` a norma ja manda front matter em `.md`,
e estender sidecar para la afrouxaria a regra em vez de cobri-la.

## 6. Artefatos (sha256 dos bytes do disco; escritos em LF)

| artefato | sha256 | bytes |
|---|---|---|
| `outbox/codigo/validar.js` | `0f9fb6f842b3ea6b981d324f37f0cd4513f3de02f4fb02d9da2efc13c90a5c68` | 54384 |
| `outbox/codigo/fontes-externas-raiz.test.js` | `fff10cc6842a97aace57f8aeb679c8e3cd83f79053c0fc7d18a85e6fda128e5f` | 6219 |
| `outbox/codigo/gerar-cabecalhos-t231.js` | `7e072028da49d99a46c89d31df36452440c33a9137642e503eb3c5d93df5e6ea` | 23615 |
| `outbox/codigo/contar-criterio-t231.js` | `66063bbb3a8434230705a1343353afcbee0672a3164c0afbf8a4decd4f9ca932` | 6113 |
| `outbox/tabelas/plano-cabecalhos-t231.json` | `40827d6a10cae44054c430b01466d38862555563177add32c521c25ae519a558` | 162303 |
| `outbox/propostas.md` | `166dcd6410d6fa1410dc3e9a373949a5a4d691d1cb0e9d4ebde7361c7e09aa02` | 3304 |

Comando: `sha256sum` e `wc -c` sobre cada arquivo (zero `\r` em todos: `grep -c $'\r'`). Diff do candidato contra o `validar.js` congelado: 87 linhas acrescentadas, 3 trocadas (`diff ... | grep -c "^>"` / `"^<"`): data do `research-meta`, linha `PASSOU` com o sufixo `fontes-tNNN/`, e `externos` no retorno de `validateResearch`.

Nota da entrega: a primeira tentativa de `resultado_entregue` foi recusada com
`[CODIGO_SEM_INTERFACE] fontes-externas-raiz.test.js` (regra de `outbox/codigo`). Os cinco testes
passaram para dentro de `registrar()`, com `if (require.main === module) registrar();` e
`module.exports = { fixture, registrar }` (forma de T-230). Remedido depois da mudanca: sob o
candidato 5 de 5 passam; sob o `validar.js` congelado 2 passam e 3 falham; `node test/run.js` na
copia com o candidato: 395 testes, 385 pass, 2 fail (as mesmas duas de Git). Os sha256 acima ja sao
os da versao nova.
