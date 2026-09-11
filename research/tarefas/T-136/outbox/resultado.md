---
id: RES-T-136
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-136
ator: agente-3
criado_em: 2026-09-11
atualizado_em: 2026-09-11
---

# RES-T-136 — o portão de `hash_legado` não é o único bloqueio, e é mais fraco do que se dizia

**Estado de execução: `passou`.** Recomendação: **a pasta fica.** É o primeiro ramo do
critério de morte ("se a decisão for que a pasta fica, a tarefa entrega isso escrito e
encerra"). O segundo ramo — mudar a regra deixando proveniência sem conferência — não foi
tomado: a única mudança proposta **aperta** o portão, não o afrouxa (§6).

**Rigor alcançado: R1.** Leitura do código congelado mais 11 fixtures rodadas sobre o próprio
`propriedade.js` congelado. Nada foi medido no repositório vivo.

**Autoridade.** A proposta de origem nomeou o dono como destino desta decisão. Isto é análise
medida e uma recomendação; não editei `propriedade.js` nem `propriedade.md`, e nenhuma regra
muda por esta entrega. Mudança de regra está em `propostas.md`, com critério de morte.

---

## 0. Hipótese, predição e critério — escritos antes de medir

Gravado às 13:00 (hora local) de 2026-09-11, depois de congelar o bundle e antes de rodar
qualquer contagem ou fixture. Não reescrito depois.

- **H1 (leitura do portão).** Se `validateOwnership` for lido literalmente, então a exigência
  "arquivo vivo e batendo" só vale para linha que **declara** `origem_legada`/`hash_legado`,
  porque a conferência de existência e digest está condicionada à presença das duas colunas e
  a única exigência incondicional é a paridade entre elas. **Predição:** num manifesto de
  teste, uma linha `migrada` com as duas colunas vazias passa; com só uma delas, reprova;
  com as duas apontando para arquivo ausente, reprova. **Morte de H1:** a linha `migrada` sem
  colunas reprovar.
- **H2 (redundância).** Se existe outra conferência que cobre a mesma garantia depois da
  pasta sair, ela está no dossiê (`legado_*_sha256`) ou no cabeçalho da linhagem (`digest da
  origem`). **Predição:** as duas conferências também leem o arquivo em `fontes-legadas/` no
  instante de conferir, logo nenhuma sobrevive à exclusão sozinha. **Morte de H2:** achar, no
  bundle, uma conferência que recompute a garantia sem ler o arquivo vivo.
- **Critério de morte da tarefa** (pré-registrado em `tarefa.md`): se a decisão for que a
  pasta fica, entregar isso escrito e encerrar; se a decisão mudar a regra, a tarefa **falha**
  se a mudança deixar qualquer proveniência sem conferência.
- **Rigor pretendido:** R1.

**Resultado: H1 confirmada. H2 confirmada, com um agravante que eu não previ (§3.3).**

---

## 1. A contagem (critério de aceitação 1)

Script: `outbox/codigo/contar-propriedade.js`, que usa o `parseOwnershipFile` congelado sobre o
`propriedade.md` congelado (sha256 `00803c02c067…`, no manifesto do bundle).

| medida | valor |
|---|--:|
| linhas de dados | **635** |
| ...com `origem_legada` **e** `hash_legado` | 635 |
| ...com só uma das duas | 0 |
| origens distintas | **547** (todas `.md`, todas sob `fontes-legadas/`) |
| `hash_legado` distintos | 537 (anomalia, §7.2) |
| origem citada por mais de uma linha | 1 (`fontes-legadas/brain/REGISTRY.md`, **89** linhas) |
| fase `preparada` | 261 |
| fase `validada` | 374 |
| fase `migrada` | **0** |
| fase `legado` | 0 |

**O `630` da proposta está desatualizado, e a diferença está explicada no bundle.** `RES-T-131`
§10 (2026-08-31) diz 630; o arquivo congelado hoje tem 635. A entrada #37 de
`propriedade.log.md` (2026-09-11, `Z-072`) registra que o commit `cbb821fd` de 2026-09-06
inseriu 5 linhas `preparada` — `C-043`, `C-092`, `C-093`, `C-094`, `C-112` — sem entrada de
histórico. 630 + 5 = 635, e 256 + 5 = 261 `preparada`. O `547` de `OP-573` bate.

---

## 2. O que o portão exige de verdade (critérios 2 e 5)

### 2.1 O código

`research/ferramentas/propriedade.js`, congelado:

- linha 134: `if (Boolean(record.origem_legada) !== Boolean(record.hash_legado))` → erro de
  paridade. **É a única exigência incondicional sobre as duas colunas.**
- linha 137: `if (record.origem_legada && record.hash_legado) { ... }` → **só aqui** o arquivo
  tem de existir (linha 140) e bater (linha 141). Divergência é erro fora de `legado` e aviso
  em `legado` (linhas 143–144).

### 2.2 As fixtures

Script: `outbox/codigo/fixture-portao.js`. Roda o `validateOwnership` **congelado** contra um
manifesto de uma linha por caso, numa raiz temporária. Saída integral:

```
ACEITA | A migrada, sem as duas colunas
RECUSA | B migrada, so origem_legada | fixture:3: origem_legada e hash_legado devem ser declarados juntos
RECUSA | C migrada, so hash_legado | fixture:3: origem_legada e hash_legado devem ser declarados juntos
RECUSA | D migrada, as duas, arquivo ausente | fixture:3: origem legada nao existe
ACEITA | E migrada, as duas, arquivo presente e batendo
RECUSA | F migrada, as duas, arquivo presente e divergente | fixture:3: origem legada mudou depois do hash registrado
ACEITA | G preparada, sem as duas colunas
ACEITA | H validada, sem as duas colunas
ACEITA | I legado, sem as duas colunas e sem destino
ACEITA | J legado, as duas, divergente | fixture:3: origem legada mudou depois do hash registrado (fase legado: esperado, snapshot desatualizado)
RECUSA | K validada, as duas, arquivo ausente | fixture:3: origem legada nao existe
```

**A predição de H1 bateu nos três casos que ela nomeou (A, B/C, D).**

### 2.3 As duas afirmações de terceiros, conferidas (critério 5)

`Exclusões` do bundle registrou duas afirmações em documentos de raiz que a ferramenta não
congela. Conferi cada uma no código congelado:

| afirmação | onde | veredito | trecho que decide |
|---|---|---|---|
| "uma linha `migrada` pode largar `origem_legada` e `hash_legado`, e o validador aceita" | `LEIA-ME-WORKTREE.md` 35 | **procede** | `propriedade.js`:134 e :137; fixture A |
| "só perde `origem_legada`/`hash_legado` ao chegar em `migrada`" | `FUNCIONAMENTO.md` 185 | **não procede como regra do código** | fixtures G e H: `preparada` e `validada` também largam as duas e passam. Nada no código amarra largar à fase |
| "cada linhagem carrega no próprio cabeçalho `origem legada:` e `digest da origem:`" | `LEIA-ME-WORKTREE.md` 32 | **procede para o que `preparar-linhagem.js` gera**, mas o digest é **truncado** | `preparar-linhagem.js`:298, `digest.slice(0, 16)` |

### 2.4 O que isso corrige na premissa da tarefa

`RES-T-126` §5 item 4 e `RES-T-131` §10 dizem que `propriedade.js` exige o arquivo vivo "em
toda fase, inclusive depois de `migrada`", e que "nenhuma migração solta um byte dali". **As
duas frases são verdadeiras só enquanto a linha declara as colunas.** O portão não proíbe
largá-las — em fase nenhuma. O que prende `fontes-legadas/` hoje não é a regra; são as 635
linhas que, de fato, declaram.

E `migrar.js promote` **não** larga as colunas: reescreve só `fase`, `origem_atual` e
`atualizado_em` (`migrar.js`:346–348). Logo o caminho que `LEIA-ME-WORKTREE.md` descreve
("promover, depois largar") exige, no passo "largar", **edição à mão** do ledger canônico —
sem comando, sem portão e sem histórico próprio. É exatamente o que `T-128` foi criada para
não deixar acontecer com a coluna `fase`.

---

## 3. Existe outra conferência que sobreviva à pasta? (H2, critério 2)

Procurei no bundle toda conferência que compare algo contra os bytes legados. Denominador:
os arquivos de código congelados que citam `hash_legado`, `origem_legada`,
`legado_*_sha256` ou `digest da origem` — `propriedade.js`, `migrar.js`, `recertificar.js`,
`preparar-linhagem.js`, `montar-contexto.js` e `evidencia.js` (este só num comentário, :21–24,
que usa o idioma para oportunidades e não confere origem legada) — mais `validar.js`, que
consome o portão. Não
procurei em código fora do bundle (a lista de exclusões dá zero ocorrência de `hash_legado`
nas 12 dependências excluídas; isso foi grep da montagem, não medição desta etapa).

| conferência | objeto conferido | lê o arquivo vivo? | vale em `migrada`? |
|---|---|---|---|
| `validateOwnership` (`propriedade.js`:137–149) | arquivo inteiro contra `hash_legado` | **sim** | sim, se a linha declara |
| `compare-claim` (`migrar.js`:379–393) | células do `REGISTRY` contra `legado_*_sha256` do dossiê; arquivo `REGISTRY` inteiro contra `legado_registry_sha256` | **sim** (`sha256File(registryPath)`, `parseRegistryFile`) | **não** — linha 386 reporta issue para fase fora de `preparada`/`validada` |
| `preparar-linhagem.js aplicar` (:419–441) | origem contra o digest pleno da linha do pendente | **sim** (:431–432) | só roda no ato de integrar, nunca depois |
| cabeçalho da linhagem (:297–298) | nada: é um valor gravado | — | é **prefixo de 16 hex**, e o próprio código diz (:424–426, :434) que prefixo não certifica |
| `montar-contexto.js` `resolveSources` (:379) | fonte congelada contra `hash_legado` | **sim** | só para a entidade que entra num bundle |

**H2 confirmada: nenhuma conferência do bundle recompõe a garantia sem ler o arquivo vivo.**
Tentei refutar por dois lados e não achei:

1. os digests do dossiê (`legado_claim_sha256`, `legado_evidencia_sha256`) são de **texto
   extraído** por `hashText`, não do arquivo; recomputá-los sobre a transcrição que o próprio
   dossiê carrega confere a transcrição contra ela mesma, não contra a origem — e o único
   comando que faz a comparação cruzada (`compare-claim`) se recusa em `migrada`;
2. o corpo da linhagem é o original verbatim (`preparar-linhagem.js`:324), então
   `sha256(corpo)` **poderia** reproduzir `hash_legado`. Mas nenhum código do bundle faz essa
   conta, e ela depende de o corpo nunca ter sido editado depois da preparação — o que é
   premissa não medida aqui (§5, opção a1).

### 3.3 O agravante: para 89 das 635 linhas, o portão pós-`migrada` não certifica o migrado

`recertificar.js` (:54–67, :103–111) regrava `hash_legado` de **toda** linha cuja origem é o
arquivo editado, **sem olhar a fase**. As 89 linhas de origem `fontes-legadas/brain/REGISTRY.md`
dividem um digest de arquivo inteiro. Quando uma delas chegar a `migrada`, a próxima edição do
`REGISTRY` por causa de **outro** claim vai, pelo caminho documentado, regravar o `hash_legado`
da entidade migrada para o digest do `REGISTRY` de hoje.

Consequência: para essas 89, o portão em `migrada` confere que "`fontes-legadas/brain/REGISTRY.md`
é o que o ledger diz hoje", e o ledger é mantido igual ao arquivo por construção. **Ele não
confere mais os bytes que foram migrados.** Não é bug de hoje — zero linhas em `migrada` — é o
ramo que só existe no estado futuro, a mesma estrutura que `RES-T-131` §11 descreve. Vai como
oportunidade em `propostas.md`.

---

## 4. `fontes-legadas/` não é só o portão (a premissa do título)

O título diz que o portão é "o único bloqueio real para excluir `fontes-legadas`". **O bundle
tem três contraexemplos independentes do portão:**

1. **É a sede viva do `REGISTRY`.** `migrar.js`:381 lê `caminhoLegado(projectRoot, "brain",
   "REGISTRY.md")`, e `RES-T-131` §10 mede 10 claims do `REGISTRY` sem dossiê. Enquanto um claim
   não migrar, o `REGISTRY` é autoritativo e mora ali.
2. **Guarda 110 arquivos por decisão do dono, fora do manifesto.** `fontes-legadas/README.md` §5:
   a biblioteca de referências do `sato_tate_vertical_cliques` (26 MB: 42 `.png` de escaneamento
   de 1956–1987, 23 `.pdf`, 27 `.md` de auditoria de precedência autoral) foi copiada "por
   preservação, não por proveniência". O portão não os confere; nada os substitui.
3. **Guarda código que tarefa viva executa.** `OP-576`: 5 arquivos de código não declarados
   sobrevivem ali, e `m2_ec_fast.cpp` é nomeado no objetivo de `T-089`.

`OP-573` soma 157 arquivos não declarados; os itens 2 e 3 explicam 115 deles. Mesmo com o
portão reescrito, excluir a pasta apagaria os três.

---

## 5. As saídas, uma a uma, contra o critério de morte (critério 3)

| saída | onde moram os bytes certificados | que conferência sobra | linhas sem conferência | critério de morte |
|---|---|---|---|---|
| **(a1)** coluna aponta para o corpo verbatim da linhagem | `research/linhagens/` (e, para as 89 do `REGISTRY`, na linhagem `SRC-BRAIN-REGISTRY`) | `sha256(corpo) == hash_legado` — **não existe código que faça isto** | **desconhecido**: 0 se todo corpo for byte a byte a origem, até 635 se não for. E o corpo de entidade `migrada` é, por desenho, o que passa a ser editado | **não aplicável sem medir**; e mesmo que meça 635/635, só **muda a pasta de nome**: os mesmos bytes, agora dentro de `research/` |
| **(a2)** coluna aponta para objeto do git | histórico do git | `git cat-file` do blob contra `hash_legado` | desconhecido: depende de todo `hash_legado` ser blob alcançável. O bundle só traz o antecedente — `OP-026` mediu 416/461 em 12/ago e, depois da regravação, 461/461 contra a árvore — e o limite do baseline (`propriedade.md`, nada antes de 14/jul/2026) | **não aplicável sem medir**; e troca a falha: clone raso ou exportação sem `.git` deixa de conferir, e `montar-contexto.js`:52–53 já trata git como "best-effort, nunca lança" |
| **(b)** regra vale só até `migrada` | lugar nenhum depois de `migrada` | **nenhuma** — §3: `compare-claim` recusa `migrada`, `aplicar` já passou, o cabeçalho é prefixo | **toda linha que migrar** | **dispara** |
| **(c)** a pasta fica | `fontes-legadas/` | `validateOwnership`, como hoje | 0 | primeiro ramo: resultado legítimo |

**Por que recomendo (c):**

- é a única saída com zero linhas sem conferência **medido**, e não condicionado a premissa;
- (b) dispara o critério de morte por construção;
- (a1) e (a2) dependem de uma medição que o bundle não contém; (a1), mesmo aprovada, não libera
  espaço nenhum, só reloca bytes;
- e o ganho que motivava a pergunta não existe: por §4, a pasta não sai nem com o portão
  resolvido.

**O que (c) não resolve, e fica dito:** o portão continua aceitando que qualquer linha, em
qualquer fase, largue as duas colunas (§2.2, G e H). Isso é a regra real hoje, e ela deixa
proveniência sem conferência **sem mudar norma nenhuma** — basta editar o ledger. Esse é o
defeito desta tarefa, e a correção aperta o portão (§6).

---

## 6. O que proponho (tudo em `propostas.md`)

1. **tarefa (plataforma):** exigir `origem_legada` e `hash_legado` em **toda** linha do
   manifesto, em toda fase. Hoje 635/635 já declaram (§1), então nenhuma linha real reprova;
   o que muda é que largar deixa de ser silencioso. As fixtures de `nucleo.test.js` que usam
   colunas vazias (linhas 258 e 316) acompanham. Se um dia o dono quiser (a1) ou (a2), a regra
   nova obriga a trocar a conferência **antes** de largar a coluna, e não depois.
2. **oportunidade (defeito):** `recertificar.js` regrava `hash_legado` sem guarda de fase —
   §3.3.
3. **tarefa (pesquisa, baixa prioridade):** medir se `sha256(corpo da linhagem)` reproduz
   `hash_legado` nas 635 linhas. É a premissa de (a1). Só vale a pena se o dono quiser um dia
   deduplicar os bytes; não libera a pasta.

---

## 7. Anomalias — reportadas antes de interpretar

### 7.1 O portão é mais fraco do que três documentos dizem

Esperado (por `RES-T-126`, `RES-T-131`, `fontes-legadas/README.md` §"Por que existe"): o
arquivo é exigido em toda fase. Observado: exigido só enquanto a linha declara; largar é
aceito em qualquer fase. Por que é estranho: três documentos de datas diferentes repetem a
forma forte sem fixture. Teste que distingue: as fixtures G e H — rodadas, e é fenômeno do
código, não bug de leitura.

### 7.2 547 origens, 537 digests

Script: `outbox/codigo/hashes-repetidos.js`. São **10 pares** de origens diferentes com bytes
idênticos, todos cópias que o próprio legado fez entre pastas: 4 entre
`brain/concluidas/motor_binario/` e `brain/pesquisas/ponte_mat_cs/resultados/`, 5 entre
`brain/pesquisas/primos_curva_eliptica/` e `labs/curvas_elipticas_schoof/`, 1 entre
`brain/pesquisas/ponte_mat_cs/teoria/` e `brain/shared/teorias/`, e 1 entre
`brain/propostas_arquivadas/P-003_*/RELATORIO_FINAL.md` e
`labs/curvas_elipticas_schoof/RELATORIO_FINAL_ECDLP_PATTERNS.md`. Não é defeito do portão:
cada uma é entidade própria com caminho próprio. Registro porque, sob (a1), um único corpo
serviria as duas — e porque quem contar "origens distintas" por digest acha 537, não 547.

---

## 8. As oportunidades que vieram na ordem

As 12 da ordem chegaram por `papel_alvo declarado` (`OP-522`, `OP-578`, `OP-593` a `OP-597`,
`OP-603`, `OP-605` a `OP-608`). Li os títulos: tratam de `medianaN` em C1, `RC-T-141-r2`,
`C-090`/`OP-591`, `rg` ausente, `busca-literal.js` e `rag-piloto.js`. Nenhum cita
`propriedade.js`, `hash_legado` ou `fontes-legadas/`. **Não li os corpos** e não agi sobre
nenhuma. As 60 omitidas da ordem também não foram lidas.

---

## 9. O que eu não fiz

- não editei `propriedade.js`, `propriedade.md`, `recertificar.js` nem teste nenhum;
- não escrevi em `fontes-legadas/`;
- não medi (a1) nem (a2) — as duas precisam do repositório, fora do bundle;
- não medi o tamanho em disco das 547 origens: o bundle não traz esse número, e ele não muda a
  recomendação (a pasta não sai por §4);
- não promovi nada.

---

## 10. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.**

**Estrutura:** *um portão descrito pelo seu caso forte, cuja invariante real é condicional à
declaração de quem ele deveria vigiar.* "Se declarar, confira" parece "confira", e as duas só
se separam quando alguém deixa de declarar — o caso que ninguém escreve em fixture.

**Frentes candidatas, todas neste repositório:** qualquer validação escrita como
`if (campo) { conferir(campo) }` sobre campo que o próprio ator preenche — por exemplo a coluna
`origem_estado` de `montar-contexto.js` para outbox mutável, ou os pares de campos que andam
juntos em schema.

**Custo real de testar:** baixo — uma fixture por campo, com o campo vazio, como G e H aqui.

**Risco de falsa analogia:** alto onde o campo vazio tem significado legítimo (ausência
declarada). Aqui não tem: 635 de 635 linhas declaram. Em outro portão, vazio pode ser o estado
correto, e endurecer seria defeito novo.
