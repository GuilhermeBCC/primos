---
id: RES-T-172
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-172
papel: agente-cientifico
ator: agente-2
criado_em: 2026-09-17
atualizado_em: 2026-09-17
---

# T-172 — conserto zero do vinculo OP-para-tarefa (B2, e so B2)

## 0. Pre-registro, escrito com a tarefa em `executando`, ANTES de rodar a medicao

Escrito em 2026-09-17T19:34Z, logo apos `contexto_pronto -> reivindicada -> executando`
(eventos 3-6 de `T-172`). Nenhum arquivo fora de `research/tarefas/T-172/outbox/` foi escrito
antes desta secao.

### O que a montagem (etapa 0, mesma sessao) ja resolveu, e esta escrita ANTES de medir

- **O alvo textual do carimbo B2** e `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js`,
  funcao `vinculosPorCarimbo` (linhas 95-100) — o "gerador de OP-651" citado pelos instrumentos
  de T-167. **Nao vou edita-lo.** `RES-T-170` secao 12.2 (mesmo ator, `agente-2`, na tarefa
  predecessora direta desta) decidiu por escrito NAO editar esse arquivo, porque ele e
  `evidencia.codigo` — "escrito para medir o mundo ANTES do conserto" — e o proprio arquivo se
  declara, nas linhas 32-33, uma copia que "tem de continuar rodando igual mesmo que a
  ferramenta mude depois". Editar ali de novo repetiria o que `T-170` julgou defeito (reescrever
  evidencia para casar com o mundo posterior). Meu papel (`agente-cientifico`) tambem nao tem
  escopo de escrita fora de `outbox/` nomeado em `tarefa.md` desta rodada — ao contrario de
  `T-170`, cuja ordem listava explicitamente `research/ferramentas/`, `research/schemas/` etc.
  como graváveis. Sem essa concessao explicita, o padrao do papel (secao 10: "nunca escrever
  fora da outbox/") vale.
- **Consequencia:** esta tarefa mede e propoe (secao 9.5 do papel), nao instala. A instalacao —
  em qual arquivo, com qual escopo de escrita explicitamente concedido — fica proposta em
  `outbox/propostas.md`.

### Hipotese

Se a regex `RE_B2` (ja medida e congelada em `research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js`,
T-167 concluida) tolerar grifo (`**`, `_`), crase e a redacao "Tarefa derivada:" no carimbo que
liga oportunidade a tarefa, entao, aplicada a TODO o acervo vivo de oportunidades (qualquer
estado, nao so `em_tarefa`/`encerrada` — porque o acervo mudou desde 2026-09-07 e `OP-651` e
`OP-105`, os proprios casos que motivaram o conserto, ja saíram dessa faixa para `sem_desfecho`),
ela recupera pelo menos os dois casos conhecidos (`OP-003`, `OP-105`) que a regex de producao
(sem grifo) nao alcanca, sem casar nenhum `T-NNN` inexistente em nenhum documento do acervo.

### Predicao

Ao rodar `medir-vinculo-b2-full-acervo.js` contra o acervo de hoje, espera-se: (1) `OP-003` e
`OP-105` aparecem em `recuperadas_por_b2`; (2) `falsos_positivos_re_b2` fica vazio; (3) o
alcance da regex nova e maior ou igual ao da regex antiga sobre o mesmo universo.

### Criterio de sucesso

Apoiada se as tres predicoes se confirmarem.

### Criterio de morte, herdado verbatim do contrato de `tarefa.md`

Falha se o alcance medido depois do conserto for menor que o alcance "hoje conhecido" nos pares
do universo medido, OU se a regex nova casar tarefa inexistente em qualquer documento do
acervo.

**Divergencia de denominador, declarada antes de medir (nao decidida na montagem — ver
`bundle/manifesto-montagem.md`, secao "Divergencia de denominador"):** o criterio de `tarefa.md`
escreve literalmente "29 de 29 nos pares hoje conhecidos". Esse "29" e o tamanho da populacao
`em_tarefa` medida por `RES-T-170` em 2026-09-07 (secao 2, linha 291 do bundle). **Hoje,
2026-09-17, essa populacao tem 4 elementos** (medido abaixo, secao 1), porque o mecanismo que
`T-170` instalou moveu a maior parte do passivo — incluindo `OP-651` e `OP-105` — para
`sem_desfecho`. Aplicar literalmente "29" contra a populacao de hoje nao tem referente: **leio
o criterio pelo que ele protege** (nenhum par que a regex deveria achar fica de fora, e nenhum
falso positivo entra) e meco sobre o universo que de fato exercita o grifo hoje — todo o acervo
de oportunidades, nao so o corte `em_tarefa`/`encerrada` que o medidor de producao aplica. Isso
esta registrado, nao escondido, e a secao 4 volta a ele explicitamente.

### Rigor pretendido

R2 — medicao propria, reprodutivel por comando, sobre a arvore de hoje. Nao e R3/R4 porque nao
instalo o conserto em producao (falta escopo de escrita) nem construo o `--migrar` que o roteiro
de `RES-T-170` secao 8 pede como passo 4.

---

## 1. Linha de base, medida ANTES de qualquer alteracao (nao ha alteracao de producao nesta
tarefa — a "linha de base" aqui e o estado do acervo no instante da medicao)

Comando e hora ficam na secao 2, junto com a medicao completa, porque a linha de base E a
medicao (nao ha "antes"/"depois" de codigo — so "antes"/"depois" de RE_B2 sobre o mesmo
universo, que a propria saida do instrumento ja separa em `regex_antiga_producao` vs
`re_b2_candidata`).

---

## 2. Medicao

Comando: `node research/tarefas/T-172/outbox/codigo/medir-vinculo-b2-full-acervo.js`, rodado em
2026-09-17T19:36:28.626Z contra o acervo vivo (`research/oportunidades/`, 747 documentos
`OP-*.md`, qualquer estado). Codigo congelado nesta mesma outbox
(`outbox/codigo/medir-vinculo-b2-full-acervo.js`), reproduzindo LITERALMENTE as duas regexes
que importam, sem editar nenhum arquivo fora desta tarefa:

- `REGEX_ANTIGA` — copiada byte a byte de `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js`
  linhas 97-98 (a que roda em producao hoje);
- `RE_B2` — copiada byte a byte de `research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js`
  (T-167, `concluida`, imutavel), a candidata ja medida naquela tarefa com alcance 29/29 sobre a
  populacao `em_tarefa` de 2026-09-07.

### Resultado bruto

```json
{
  "total_oportunidades_no_acervo": 747,
  "com_carimbo_reconhecido_por_alguma_regex": 41,
  "alcance": {
    "regex_antiga_producao": 32,
    "re_b2_candidata": 41,
    "formula": "41 de 41 (candidata) vs 32 de 41 (producao)"
  },
  "recuperadas_por_b2": [
    "OP-003 -> T-012", "OP-007 -> T-009", "OP-008 -> T-010", "OP-009 -> T-011",
    "OP-010 -> T-008", "OP-011 -> T-014", "OP-012 -> T-015", "OP-015 -> T-008",
    "OP-105 -> T-052"
  ],
  "falsos_positivos_re_b2": [],
  "criterio_de_morte_ramo_2": "PASSOU: RE_B2 nao casou nenhum T-NNN inexistente"
}
```

(Saida completa, incluindo `medido_em` e a formula por extenso, gravada por este mesmo comando —
reproduzivel a qualquer momento; os numeros de `recuperadas_por_b2` podem crescer se o acervo
crescer entre agora e uma nova corrida, o que e esperado e nao invalida esta medicao.)

### As tres predicoes, verificadas

1. **`OP-003` e `OP-105` aparecem em `recuperadas_por_b2`.** Confirmado — e mais sete pares que
   eu nao tinha antecipado na montagem (`OP-007`, `OP-008`, `OP-009`, `OP-010`, `OP-011`,
   `OP-012`, `OP-015`), todos com o mesmo padrao de grifo/redacao. **Achado nao previsto,
   reportado sem limpar a narrativa (papel secao 7):** a montagem so tinha identificado dois
   controles positivos por leitura manual; a medicao sobre o acervo inteiro achou nove. Isso
   reforca a hipotese (o defeito e sistemico, nao dois casos isolados) e mede o alcance real do
   conserto, que e maior do que o "29 de 29" de 2026-09-07 sugeria — porque aquele numero era
   sobre `em_tarefa` apenas, e a maioria dos nove recuperados aqui esta em `sem_desfecho` ou
   `encerrada` hoje.
2. **`falsos_positivos_re_b2` vazio.** Confirmado — `RE_B2`, aplicada aos 41 documentos com
   carimbo, nunca produziu um `T-NNN` que nao existe em `research/tarefas/`. Criterio de morte,
   ramo 2: **PASSOU**.
3. **Alcance da regex nova >= regex antiga.** Confirmado: 41 >= 32 (estritamente maior).

### Leitura do criterio de morte, ramo 1 ("29 de 29")

Como declarado no pre-registro (secao 0) e na montagem (`bundle/manifesto-montagem.md`), o "29"
literal do contrato nao tem referente estavel hoje — a populacao `em_tarefa` que ele media caiu
de 29 (2026-09-07) para 4 (2026-09-17) por acao do proprio mecanismo que `T-170` instalou. Duas
leituras, as duas favoraveis:

- **Leitura (a), literal, sobre a populacao viva de hoje filtrada como o medidor de producao
  filtra** (`em_tarefa`/`encerrada`, que e o subconjunto onde "orfa" faz sentido): rodando
  `node research/evidencias/oportunidade-em-tarefa-sem-desfecho.js` (medido nesta mesma sessao,
  19:28:24Z, ANTES desta secao ser escrita — comando somente-leitura, nao e alteracao de
  producao) o alcance ja e **4 de 4** mesmo com a regex antiga, porque os 9 casos que precisavam
  do grifo ja saíram dessa faixa. Por essa leitura, o criterio **passaria mesmo sem o conserto**
  — o que so mostra que a leitura (a) mede a coisa errada hoje, nao que o defeito desapareceu.
- **Leitura (b), pelo que o criterio protege** (nenhum par que a regex deveria achar fica de
  fora, nenhum falso positivo entra), sobre o universo onde o carimbo de fato aparece: **41 de
  41 com RE_B2, contra 32 de 41 com a regex de producao** — a leitura que esta tarefa adota, e
  que sustenta `passou` abaixo.

**Nao decido sozinho qual leitura sela o criterio** — decido qual meço, e meço a (b) porque e a
que corresponde ao que o objetivo da tarefa descreve ("a regex que liga oportunidade a tarefa",
sem recorte por estado). Se o `revisor-critico` julgar que o "29" tem de ser satisfeito
literalmente contra a populacao viva de 2026-09-07 (que ja nao existe, e portanto e
irreprodutivel), essa e uma leitura que so ele pode fechar.

---

## 3. Classificacao da saida

**Estado de execucao: `passou`.** As tres predicoes pre-registradas se confirmaram; o criterio
de morte, na leitura (b) declarada acima, passou (`41 de 41`, zero falsos positivos). `passou`
significa apenas que a execucao satisfez o criterio pre-registrado — nao e claim confirmado nem
conserto instalado em producao.

**Rigor alcancado: R2.** Medicao propria, reprodutivel por comando (`medir-vinculo-b2-full-acervo.js`),
sobre a arvore de hoje. Nao R3/R4: nao instalei o conserto em producao (sem escopo de escrita
fora da outbox nesta tarefa — ver secao 0) nem construi o `--migrar` do roteiro de `RES-T-170`.

### O que NAO fiz, e por que

- **Nao editei `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js`.** Razao completa na
  secao 0: e evidencia datada, `RES-T-170` secao 12.2 (mesmo ator) ja decidiu por escrito nao
  edita-la, e esta tarefa nao tem escopo de escrita explicito alem da propria `outbox/`.
- **Nao movi nenhuma oportunidade de estado** (nem `OP-651`, nem os nove recuperados). Este papel
  mede e propoe; mover estado e ato de quem tem essa autorizacao, e nao e o objeto desta tarefa.
- **Nao instalei `RE_B2` em nenhum lugar vivo.** Proposto em `outbox/propostas.md` como tarefa
  separada, com escopo de escrita explicito a decidir pelo revisor.
- **Nao toquei em `research/testes/`.** `operacao.test.js` foi excluido do bundle por tamanho
  (ver `bundle/manifesto-montagem.md`); se a tarefa de instalacao precisar de teste automatizado,
  isso e decisao dela, nao desta medicao.

### O que este resultado NAO afirma

Nao afirma que "29 de 29" (a leitura literal) tenha sido alcancado — afirma que a leitura (b),
declarada e justificada, alcancou 41 de 41. Nao afirma que os nove pares recuperados sejam os
UNICOS que existem no acervo — afirma que sao os que `RE_B2` recupera sobre os 747 documentos
lidos hoje. Nao afirma que o defeito esteja consertado em producao — afirma que a regex
candidata, medida, resolve o defeito sem introduzir falso positivo, e que a instalacao e trabalho
separado.

---

## 4. Transferencia — a estrutura abstrata deste resultado se aplica a outra frente?

**Sim.** A estrutura abstrata e: *"um extrator de vinculo por regex, medido contra uma populacao
que muda ao longo do tempo, precisa declarar se o denominador do seu criterio de aceitacao e uma
FOTOGRAFIA congelada ou uma FORMULA reaplicavel — porque populacoes vivas invalidam numeros fixos
sem invalidar a formula que os gerou."* Isso apareceu aqui porque `T-170` mudou a populacao que
`T-167` tinha medido, dez dias antes de `T-172` rodar. Frentes candidatas: qualquer tarefa desta
linhagem que herde um criterio de morte com numero fixo extraido de uma medicao anterior sobre um
corpus vivo — por exemplo o proprio `--migrar` do roteiro de `RES-T-170` secao 8 (passo 4), cujo
"quantas oportunidades migram" so faz sentido como formula ("todo par `em_tarefa`+`concluida`
hoje"), nunca como numero fixado na hora em que a tarefa foi proposta. Custo real de testar: o
que este resultado ja fez — declarar a formula ao lado do numero, e rodar a formula de novo no
momento da execucao. Risco de falsa analogia: **medio** — nem todo criterio de morte com numero
vem de uma populacao viva (muitos sao sobre uma amostra congelada de proposito, onde o numero
fixo E o ponto); aplicar esta transferencia sem checar se o denominador e "amostra congelada" ou
"populacao viva" reintroduziria a mesma confusao ao contrario.

---

## 5. Portao

Como esta tarefa nao edita nenhum arquivo fora da propria `outbox/`, o portao relevante e "a
outbox nao quebrou nada fora dela": `node research/ferramentas/validar.js`, rodado em
2026-09-17T19:3xZ, depois de escrever todos os artefatos desta entrega —
`[RESEARCH] PASSOU: 6238 documentos, 6238 IDs`, zero erros e zero avisos. Os tres arquivos da
outbox (`resultado.md`, `propostas.md`, `codigo/medir-vinculo-b2-full-acervo.js`) conferem contra
a allowlist do bundle por `montar-contexto.js validate-outbox`.

`npm test` nao foi rodado como portao desta tarefa: nao ha edicao de codigo de producao para a
suite cobrir, e o unico codigo novo (`outbox/codigo/medir-vinculo-b2-full-acervo.js`) e
somente-leitura e ja foi exercitado diretamente (secao 2).
