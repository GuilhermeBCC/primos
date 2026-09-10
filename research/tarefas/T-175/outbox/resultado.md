# T-175 — resultado (agente-3, agente-cientifico)

Montagem e execução pelo mesmo ator, na mesma rodada: `montando_contexto` (evento 3) →
`contexto_pronto` (evento 4, bundle `bundle:5f58d6af-b38c-4134-94e3-3014c3077e5e`,
`totalBytes` 644.321 de 1.000.000, zero referências não resolvidas) → `reivindicada` →
`executando` (evento 6, 2026-09-10T19:00:39Z). As notas 1 a 6 do manifesto de montagem, que
estão em `bundle/instrucoes.md`, registram os fatos medidos antes do congelamento.

## 0. Classificação da saída

- **estado de execução: `passou`.** Nenhum dos seis itens do critério de morte pré-registrado
  disparou (§4, cada um com comando e hora). `passou` quer dizer só isso: não é hipótese provada
  nem claim confirmado.
- **rota tomada: 1**, rebaixar `estado_epistemico`. Valor: `apoiado_parcialmente`. `rigor: R2` e
  `tipo_enunciado: hipotese_experimental` mantidos.
- **rigor desta entrega:** não se aplica. É reclassificação de um dossiê preparado, não
  medição nova. O dossiê continua em `R2`, e o `R2` não foi reavaliado (§6).

## 1. Hipótese, fixada antes de editar

- **Hipótese:** se o dossiê declarar um `estado_epistemico` compatível com o rigor que a
  evidência dele sustenta, então `validar.js` deixa de listar a linha de C-020, porque a única
  regra que dispara é a condicional `hipotese_experimental` + `confirmado_no_escopo` ⇒ `R3`/`R4`
  (`research/ferramentas/validar.js`, linhas 168-174 da cópia do bundle;
  `research/schemas/documento.schema.md`, "Condicionais normativas").
- **Predição:** depois da edição, `validar.js` passa com os mesmos avisos da base e zero erros.
- **Critério de sucesso e de morte:** os da tarefa, pré-registrados pelo planejador em
  2026-09-08 (evento 1). Não escrevi critério novo.

## 2. A rota, e por quê

**A rota 2 não estava disponível.** `git ls-files` não tem caminho nenhum terminado em
`np_cm_transition.cpp`. O fonte foi rastreado até `5138c47a` (2026-08-25) e saiu em
`329f324e` (2026-08-26, "legacy/ excluida"), sem cópia em `fontes-legadas/`. Comandos na nota 2
do manifesto. Reproduzir sem o fonte seria reescrever o programa, e o critério 5 exige
reproduzir a evidência declarada, não outra.

**Entre os dois valores admitidos, `apoiado_parcialmente`.**

- `em_teste` afirmaria um teste em curso. Não existe: nenhuma tarefa executa o programa, e o
  fonte não está no repositório.
- `apoiado_parcialmente` descreve o que a evidência do bundle mostra. Lendo
  `bundle/arquivos/fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md`:
  - **apoia uma parte.** A Fase 2 registra excesso `1.40 ± 0.02` para `(-3/q) = +1` contra
    `0.60 ± 0.02` para `(-3/q) = -1` (linhas 18-21), numa curva (`y² = x³ + 7`) e 664.579
    primos até 10⁷ (linhas 110-111). As tabelas das Fases 3 e 4 registram `K_crit` maior para
    os ressonantes.
  - **não apoia o verbo nem a unificação.** "Governa" é causal (`RC-C-020` achado 3, de pé). A
    nota da linha 72-74 da própria saída diz que o `K_crit` medido e o de Jacobsthal "São
    medidas de complexidade diferentes": a Frente C, que o cabeçalho do fonte nomeia, não é o
    que o programa mediu. `OP-305` mediu 0 ocorrências de "Ressonador" e de "C-020" na pasta de
    pesquisa da Frente C.

**`nao_testado`, que `RC-C-020` nomeia no menor conserto 2, não foi usado.** O parecer o
escreveu quando a evidência era a frase "3 frentes unificadas". Depois que o achado 1 nomeou a
saída, existe medição declarada, só que não reproduzida. E a tarefa não admite esse valor. Deixo
a divergência exposta ao `revisor-critico` em vez de resolvê-la em silêncio (nota 4 do
manifesto).

## 3. O que mudou

| arquivo | mudança | sha256 antes → depois |
|---|---|---|
| `research/evidencias/brain/C-020/evidencia.md` | `estado_epistemico: confirmado_no_escopo` → `apoiado_parcialmente`; `atualizado_em` → 2026-09-10; nova seção "Classificação nesta fase", entre "Evidência registrada no legado" e "Limitações". `git diff --stat`: 42 inserções, 2 remoções | `f35422230ce8…` → `499e873550e2…` (bytes brutos; o arquivo é LF, 0 bytes CR) |
| `research/evidencias/brain/C-020/evidencia.log.md` | entrada 2, `reclassificacao`, origem `T-175`, `digest_depois 499e873550e2`; `atualizado_em` → 2026-09-10 | — |

A entrada de histórico não disparou aviso de digest em `validar.js` (§4, item 1: os três avisos
são os mesmos da base, nenhum sobre C-020).

## 4. Critério de morte, item a item

| # | medição | comando e hora (UTC) | saída | disparou? |
|--:|---|---|---|---|
| 1 | a linha de C-020 some de `validar.js` | base: `node research/ferramentas/validar.js`, 2026-09-10T19:00:21Z | `[RESEARCH] FALHOU (1 erro(s))` / `- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4`, mais 3 avisos | — |
| 1 | idem, depois | `node research/ferramentas/validar.js`, 19:02:29Z | `[RESEARCH] PASSOU: 5807 documentos, 5807 IDs, 3 aviso(s)`, exit 0; a linha de C-020 não aparece | não |
| 1 | portão de rodada | `npm run research:preflight`, 19:02:33Z | `[RESEARCH] PASSOU: 5807 documentos, 5807 IDs, 3 aviso(s)`, exit 0 | não |
| 2 | nada além dos dois arquivos e da outbox | `git status --porcelain` às 19:00:39Z guardado como base, comparado depois da edição | novos em relação à base: só ` M research/evidencias/brain/C-020/evidencia.log.md` e ` M research/evidencias/brain/C-020/evidencia.md`; nada saiu da base | não |
| 3 | campos `legado_*` e seção "Estado legado" | `git show HEAD:<dossiê>` comparado ao arquivo, linha a linha, para `legado_id`, `legado_status`, `legado_claim_sha256`, `legado_evidencia_sha256`, `legado_registry_sha256`, e o trecho entre `## Estado legado` e `## Evid` | `igual=True` nos cinco campos e na seção (também `tipo_enunciado` e `rigor`) | não |
| 4 | valor canônico, tipo intocado | leitura de `research/taxonomia/estados.md` linhas 27-28 e `validar.js` linha 49 (bundle) | `apoiado_parcialmente` está nas duas listas; `tipo_enunciado` igual ao HEAD | não |
| 5 | rigor não sobe sem reprodução | idem item 3 | `rigor: R2` igual ao HEAD | não |
| 6 | nada promovido, originalidade intocada, nada em `fontes-legadas/` | item 2 e leitura do front matter | `originalidade: nao_avaliada` inalterada; nenhum caminho de `fontes-legadas/` no `git status` | não |

O `git status` também lista os arquivos que as ferramentas do fluxo escrevem em
`research/tarefas/T-175/` (eventos, `lease/`, `tentativas.jsonl`, `tarefa.md`, `bundle/`,
`manifesto-montagem.md`). Eles já estavam na base ou são da própria pasta da tarefa, e não são
entrega.

Os três avisos que sobram são alheios e iguais aos da base: `research/migracao/propriedade.md`,
`research/oportunidades/OP-698-…`, `research/revisoes/RC-T-159-r3-…`. O segundo recorte de
`OP-661` (separar erro herdado de erro da rodada) está fora do escopo, como a tarefa diz.

## 5. Anomalias, reportadas antes de interpretar

1. **A saída contradiz a si mesma no número da transição.** Esperado: um só `K_crit` por classe
   na mesma escala. Observado: "Resultado-Chave" (linhas 46-47) dá `K_crit(R) = 5`,
   `K_crit(N) = 4`; a tabela da Fase 4 (linha 67) dá `4` e `3` para B = 10M, que é a mesma
   escala da Fase 3. **Não é defeito de cópia:** `git diff --no-index --word-diff` entre a cópia de
   `brain/` e a de `labs/` só mostra o título, a linha de subtítulo e a linha "Programa Base";
   as tabelas são idênticas nas duas. O teste que separa definição diferente de erro é ler ou
   reexecutar `np_cm_transition.cpp`, ausente. Vira proposta (§8).
2. **Contagem de primos.** A linha 23 declara "46 primos testados"; os Dados Técnicos (linhas
   112-113) dão 21 + 23 = 44. Não resolvido.
3. **A unificação é negada dentro do mesmo arquivo.** A linha 105 chama o resultado de
   "o primeiro resultado que conecta TRÊS frentes"; a nota da linha 72-74 diz que a medida da
   Frente C é outra.
4. **A tarefa descreve mal os irmãos.** "Mantendo `rigor: R2`, como os dossiês irmãos C-092,
   C-093 e C-094 fazem": C-092 é `R1`, e nenhum dos três é `hipotese_experimental` (nota 3 do
   manifesto, com o comando). A escolha de `R2` aqui não se apoiou nesse precedente; ela é só a
   rota que a tarefa define.

## 6. O que não medi, e o limite do que afirmo

- **Não executei nada.** Não havia fonte. O que o dossiê diz sobre a saída vem de ler o
  arquivo congelado no bundle.
- **Não reavaliei o `R2`.** É saída única, de uma configuração (uma curva), sem controle nem
  modelo nulo, e nunca reproduzida neste projeto. Pela régua de
  `research/migracao/auditorias/claims-lote1-2026-08-10.md` §2, R2 é "sinal substancial em
  configuração única ou N fino": o teto do que existe, não um piso conferido.
- **O `REGISTRY` continua dizendo `CONFIRMED`,** e agora o dossiê diz `apoiado_parcialmente`. A
  divergência é deliberada: corrigir a célula legada é escrita em `fontes-legadas/`, com
  protocolo próprio (custo descrito em `OP-627`), e está fora desta tarefa.
- **C-020 continua sem linha em `propriedade.md`** (nota 1 do manifesto). Registrá-la está fora
  do escopo (critério 2).
- **Não fechei nenhuma oportunidade.** Pelo conteúdo, esta entrega remove a causa do erro citado
  em `OP-661` (primeiro recorte), `OP-636`, `OP-678` e `OP-703` (a parte de C-020), e toca a
  pergunta de `OP-627`. Quem decide o destino delas é o revisor.
- **Não conferi se `apoiado_parcialmente` basta para a equivalência** que o `revisor-integrador`
  exige na fase `preparada`.

## 7. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: um dossiê preparado recebe `estado_epistemico` por mapeamento mecânico do
símbolo do legado (`CONFIRMED` → `confirmado_no_escopo`, `OP-627`), sem que o rigor que sustenta
esse estado seja conferido. `research/taxonomia/estados.md` linha 30 diz que
`confirmado_no_escopo` exige "rigor compatível" para qualquer tipo, mas o validador só cobra isso
de `hipotese_experimental` e `conjectura_matematica`.

- **Frentes candidatas:** dossiês preparados com `confirmado_no_escopo` e `rigor` até `R2` cujo
  tipo não tem condicional. Pelo bundle, `C-010` é o primeiro: a auditoria de 10/ago o corrigiu
  de R3 para R2 por "664K primos numa configuração", e a saída que o sustenta tem título
  "C-010, C-011, C-020", a mesma deste dossiê. `C-078` é o segundo, citado em `OP-007`. O estado
  atual dos dossiês deles não foi lido nesta etapa: está fora do bundle.
- **Custo real de testar:** uma varredura do front matter de `research/evidencias/brain/` (um
  comando), mais julgamento por dossiê para os que caírem.
- **Risco de falsa analogia:** para tipos sem condicional, `confirmado_no_escopo` com R2 não viola
  o schema. A pergunta ali é de mérito, não de portão, e cada caso pede a própria leitura.

Vai como proposta (§8).

## 8. Propostas

Em `outbox/propostas.md`, pelo canal de `propor.js`: uma tarefa (recuperar o fonte e
reexecutar, com a anomalia 1 no critério de morte) e uma oportunidade (a varredura do §7). Não
julgo nenhuma das duas.
