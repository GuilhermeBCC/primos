---
id: bundle:bee78fce-4235-4e9d-bfc5-de91ba75d6c9:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:bee78fce-4235-4e9d-bfc5-de91ba75d6c9
---

# Instrucoes

Proposta pelo executor de T-136 (`PROP-T-136`, congelada), confirmada por `agente-2`. Montagem (etapa 0 do
papel `agente-cientifico`) por `agente-2` em 2026-09-23, sobre o commit `7f9c7fecab840a6328e9d463e1a6e4a54173e290`
(`git log -1 --format=%H` no instante da montagem). Classe `plataforma`: o objeto e codigo de portao, nao
claim. Nada aqui promove claim, e nada se escreve em `fontes-legadas/`.

### 0. De onde vem a pergunta

`RES-T-136` §2.1–2.2 (congelado, `T-136` `concluida`) leu `propriedade.js`:134 (paridade) e :137 (conferencia
so de quem declara) e rodou `outbox/codigo/fixture-portao.js` contra o `validateOwnership` daquela data: as
fixtures A (`migrada`), G (`preparada`), H (`validada`) e I (`legado`) sem as duas colunas foram **aceitas**.
A §1 dela contou [relato: RES-T-136 §1] 635 linhas, 635 com as duas colunas, 0 em `legado`, 0 em `migrada`, com
`outbox/codigo/contar-propriedade.js`. **Esses numeros sao de 2026-09-11 e nao sao premissa desta tarefa**: o
`propriedade.md` congelado aqui e o de hoje, e a contagem tem de ser refeita contra ele (criterio 1).

Portao de precedencia ([relato: papel agente-cientifico, secao 0.2]): **nao se aplica** — a tarefa nao afirma novidade cientifica.

### 1. Objetivo (unico)

Produzir `outbox/codigo/propriedade-corrigido.js`: copia de `research/ferramentas/propriedade.js` (congelado
em `arquivos/`) em que `validateOwnership` recusa toda linha sem `origem_legada` **ou** sem `hash_legado`, em
**qualquer** fase (`legado`, `preparada`, `validada`, `migrada`), mantendo tudo o mais que o arquivo ja faz —
e medir que (a) as linhas reais do `propriedade.md` congelado continuam aprovando e (b) um teste com linha sem
as duas colunas reprova so por causa da mudanca.

### 2. Entradas (todas em `arquivos/`)

- `research/ferramentas/propriedade.js` — o objeto;
- `research/migracao/propriedade.md` — as linhas reais (criterio de morte, ramo 1);
- `research/migracao/propriedade.log.md` — historico do ledger, para explicar qualquer diferenca de contagem
  contra os 635 de `RES-T-136`;
- `research/testes/nucleo.test.js` — contem as duas fixtures com colunas vazias citadas pela proposta
  (linhas 258 e 316 no instante da montagem, busca de linha de tabela com as duas colunas vazias em `research/testes/*.js` → so `nucleo.test.js:258` e `nucleo.test.js:316`) e o caso `validateOwnership` da linha 119;
- `research/testes/operacao.test.js` — contem a fixture de propriedade de `montar-contexto` (~linha 258),
  o caso `OP-417` (~linha 4481, registro com `origem_legada: ""` e `hash_legado: ""` que espera erro de fase)
  e os testes de `recertificar`/`Z-073`;
- `research/ferramentas/migrar.js` — o unico escritor de linha nova do ledger conhecido pela montagem
  (`grep -n "const row" research/ferramentas/migrar.js` → linhas 128 e 253); o executor confere se ele grava
  as duas colunas sempre;
- `test/run.js` — o runner de `npm test` (lista dos arquivos de teste);
- `RES-T-136`, `PROP-T-136`, `fixture-portao.js`, `contar-propriedade.js` de `T-136` — origem e instrumentos
  anteriores, que podem ser reaproveitados (copiados para a outbox com cabecalho proprio).

### 3. Como medir (o instrumento)

O executor **pode** rodar a suite do projeto e o `validateOwnership` contra uma **copia isolada do
repositorio** criada no proprio subdiretorio de scratchpad (`<scratchpad>/<ator>-T-186/`), no commit acima ou
no `HEAD` do momento, declarando qual e conferindo que o `sha256` de `propriedade.js`, `propriedade.md`,
`nucleo.test.js` e `operacao.test.js` da copia bate com o `manifesto.md` do bundle — se nao bater, a
diferenca e declarada antes de qualquer resultado. Rodar a copia e usar o instrumento, nao ler fonte: o
executor nao abre arquivo da copia fora dos que estao no bundle, e le so a saida dos comandos. Nunca rodar
teste nem trocar arquivo no diretorio real do repositorio.

Deriva examinada na montagem: entre o `plan` e o `build`, `nucleo.test.js` mudou (`HASH_MISMATCH` do
`build`). `git diff` mostrou so a insercao de um teste `OP-755 (T-192)` sobre wikilink em arquivo append-only,
que nao toca as fixtures de propriedade; o arquivo foi autocommitado logo depois. O `sha256` do bundle e o
novo (`montar-contexto.js refresh`). O commit citado acima e anterior a essa insercao: para a copia isolada,
use o `HEAD` do momento e confira os hashes.

### 4. Criterios de aceitacao (cada um e medida, com comando e saida na entrega)

1. **Contagem refeita.** Contra o `propriedade.md` congelado: linhas de dados, linhas com as duas colunas,
   linhas com uma so, linhas com nenhuma, por fase. Se diferir de 635/635, explicar pela `propriedade.log.md`
   ou declarar sem explicacao.
2. **Ramo 1 do criterio de morte.** `validateOwnership` de `propriedade-corrigido.js` sobre o `propriedade.md`
   congelado, na raiz da copia: numero de `issues` e a lista integral. Compare com o `validateOwnership`
   congelado na mesma raiz (controle). Qualquer issue nova e a tarefa **falha**.
3. **Ramo 2 do criterio de morte.** Uma fixture por fase (`legado`, `preparada`, `validada`, `migrada`) x
   (sem as duas, so `origem_legada`, so `hash_legado`), rodada contra o congelado **e** contra o corrigido.
   Publicar a tabela ACEITA/RECUSA nas duas colunas. O teste novo so vale se ao menos a combinacao "sem as
   duas" em `preparada`, `validada` e `migrada` for ACEITA pelo congelado e RECUSADA pelo corrigido; se
   passar nos dois, a tarefa **falha** (o teste nao exercita o portao).
4. **Suite.** `npm test` (ou `node test/run.js`) na copia com o `propriedade.js` congelado (controle) e com
   o corrigido no lugar (tratamento). Publicar total/pass/fail das duas corridas e o **nome** de todo teste que
   mudar de estado. Para cada teste que passe a reprovar: dizer se a fixture dele usa colunas vazias (e entao
   propor a fixture corrigida, em `outbox/codigo/`, com a suite rodada de novo com ela) ou se e outra coisa
   (e entao reportar como anomalia, papel secao 7, sem esconder). Tentar refutar o "nada quebrou": se as
   fixtures de `nucleo.test.js` 258 e 316 **nao** reprovarem com o corrigido, explicar por que (por exemplo,
   filtro de `issues` por texto) em vez de declarar que elas nao precisam de ajuste.
5. **Escritores.** Conferir no `migrar.js` congelado se todo caminho que grava linha no ledger grava as duas
   colunas preenchidas. Se existir caminho que grava vazio, a regra nova o quebraria: reportar com linha.
6. **Fase `legado`.** A tarefa pede "toda fase". Declarar, medido, quantas linhas `legado` o ledger tem hoje e
   se exigir as colunas nessa fase conflita com algo do codigo congelado (por exemplo, `destino` ser opcional
   em `legado`). Nao mudar o escopo: se houver conflito, registrar e propor, nao decidir.
7. **Limite declarado.** A entrega nao instala nada em `research/ferramentas/` nem em `research/testes/`: a
   instalacao e ato de plataforma fora deste papel. A entrega diz o `sha256` (LF) de cada arquivo corrigido e
   o diff contra o congelado.
8. Fechar com a pergunta de transferencia (papel secao 8).

### 5. Criterio de morte (pre-registrado, copiado da tarefa)

A tarefa FALHA se alguma das linhas reais de `research/migracao/propriedade.md` reprovar sob a regra nova, ou
se um teste novo com linha `preparada`, `validada` ou `migrada` sem as duas colunas passar sem que
`propriedade.js` tenha mudado.

### 6. Oportunidade que a ordem trouxe

`OP-761` (papel_alvo `agente-cientifico`) trata de `registrarPiloto` em `despertar.js` e de `T-174`. Nao tem
relacao com esta tarefa e nao entra no bundle; lida pela montagem, registrada aqui.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)
- `obsidian/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)
- `obsidian/brain/ROADMAP.md` -> `fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
