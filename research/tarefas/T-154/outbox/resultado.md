---
id: T-154:resultado
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-154
papel: agente-cientifico
ator: agente-2
estado_execucao: passou
criado_em: 2026-09-15
atualizado_em: 2026-09-15
---

# Resultado — T-154

## Classificação

**passou.** As três travas que a montagem achou por leitura própria (RAIZ, `require` de
`busca-literal.js`, guarda de `OP-618`) foram consertadas e MEDIDAS, não só declaradas; o
critério de morte 1 de T-151 foi reproduzido contra um índice regenerado do zero nesta rodada;
os pontos de instalação foram instalados; `npm test` e `npm run research:preflight` passam,
com uma única exceção pré-existente e não relacionada, documentada abaixo (`OP-735`).

## 1. Promoção dos três arquivos

- `research/ferramentas/indexar-corpus.js` (de `research/tarefas/T-151/outbox/codigo/indexar-corpus.js`)
- `research/ferramentas/buscar-corpus.js` (idem, mais a guarda do item 2)
- `research/ferramentas/hibrido.js` (idem, mais o `require` corrigido)

### Trava 1 — RAIZ calculada para a profundidade errada

Os três, na outbox de T-151, calculavam `path.resolve(__dirname, "../../../../..")` — cinco
níveis, certo só porque viviam em `research/tarefas/T-151/outbox/codigo/` (cinco níveis abaixo
da raiz). `research/ferramentas/` está DOIS níveis abaixo. Medido, computando a RAIZ com a
fórmula antiga contra os dois locais:

```
raiz real do projeto:                            C:\Users\guilh\projects\javascript\primos
ANTES  (5 níveis, __dirname = outbox de T-151):  C:\Users\guilh\projects\javascript\primos  (bate)
SE PROMOVIDO SEM CONSERTAR (5 níveis, __dirname = research/ferramentas):
                                                   C:\Users\guilh  (NAO bate — sobe 2 níveis
                                                   além da raiz real, para o AVÔ do projeto)
DEPOIS (2 níveis, __dirname = research/ferramentas): C:\Users\guilh\projects\javascript\primos  (bate)
```

E o efeito concreto de promover sem consertar: o `require` interno de `rag-piloto.js` (resolvido
a partir dessa RAIZ errada) lança na hora —

```
require(path.join("C:\Users\guilh", "research/ferramentas/rag-piloto.js"))
  -> MODULE_NOT_FOUND: Cannot find module 'C:Usersguilh\research\ferramentas\rag-piloto.js'
```

Conserto aplicado nos três: `path.resolve(__dirname, "..", "..")`. Confirmado depois do
conserto: os três `require("../ferramentas/{indexar-corpus,buscar-corpus,hibrido}.js")` carregam
sem lançar, e a indexação/busca reais (seção 3 abaixo) leem e escrevem exatamente sob a raiz do
projeto.

### Trava 2 — `hibrido.js` apontava para a cópia congelada de `busca-literal.js`

Antes: `require(path.join(RAIZ, "research/tarefas/T-150/outbox/codigo/busca-literal.js"))` — a
cópia congelada que T-150 deixou na própria outbox (ainda funcional, porque T-150 está
`concluida` e o arquivo não muda mais, mas não é mais a canônica).
Depois: `require(path.join(RAIZ, "research/ferramentas/busca-literal.js"))` — o irmão vivo que
T-152 já promoveu. Confirmado por leitura estática (`grep` no arquivo promovido: zero
ocorrências de `T-150/outbox/codigo`, uma ocorrência de `research/ferramentas/busca-literal.js`)
e por carga real (`require("../ferramentas/hibrido.js")` não lança, e `hibrido.hibrido` é
função). Compatibilidade de exportação entre as duas versões de `busca-literal.js`: a promovida
por T-152 exporta `{ auditarGrep, buscar, conferirProcesso, derivarControle, escaparRegex,
partirLinha, resolverMotor, sinalDe, varrerComNode, varrerComRg, PROJECT_ROOT }` — `buscar`
presente e com a mesma assinatura que `hibrido.js` consome (`termos`, `arquivos`, `fixo`,
`ignorarCaso`, `projectRoot`).

## 2. Guarda de vazamento do gabarito (`OP-618`)

`PROIBIDO_NA_CONSULTA` (as sete grafias de `calibrar-e-testar.js:35`, verbatim — testado por
igualdade contra o original em `research/testes/corpus-semantico.test.js`, caso "PROIBIDO_NA_CONSULTA
foi MOVIDO ... nao duplicado") migrou para `buscar-corpus.js` e passa a valer para QUALQUER
`consulta` recebida por `buscar()`, não só a `CONSULTA_MORTE` fixa que só o script auxiliar
protegia.

**Decisão: SÓ-ANOTA, nunca bloqueia por padrão.** `buscar()` sempre publica
`vazamento: { detectado, termos, permitido, regra }` no retorno — presente e `false` quando
limpo, presente e `true` com os termos casados quando não. Nada é lançado nem recusado. A razão,
pesada pelo custo que a própria `OP-618` registra: bloquear exigiria prever com certeza toda
chamada legítima que precise mencionar um desses tokens (a própria calibração de
`calibrar-e-testar.js` roda o controle positivo do critério de morte 1, que contém `squarefree`
— substring de um dos sete tokens, `spectralsquarefree`, embora não o mesmo token; ver nota
abaixo), e uma ferramenta de busca de precedência que às vezes recusa responder por causa de uma
palavra é pior instrumento do que um que sempre responde e sempre avisa. `--permitir-gabarito`
(CLI) / `permitirGabarito` (API) não desbloqueia nada — porque nada bloqueia —, ele só suprime o
aviso em stderr que a chamada emite por padrão quando o uso é reconhecidamente deliberado (uma
recalibração rodando o próprio controle positivo não deveria imprimir um aviso a cada chamada).

Nota sobre a frase da montagem ("bloquear quebraria o controle positivo... e ela CONTÉM
`squarefree`"): medido, `CONSULTA_MORTE` ("picos da FFT do erro do crivo squarefree em metade dos
zeros de Riemann") contém a substring `squarefree`, mas nenhum dos sete itens de
`PROIBIDO_NA_CONSULTA` é exatamente `squarefree` — o item da lista é `spectralsquarefree`
(superstring), que `CONSULTA_MORTE` NÃO contém. Testado (`node --test`, caso "[morte] critério de
morte 1..."): `vazamento.detectado === false` para `CONSULTA_MORTE`. Ou seja, mesmo se a decisão
tivesse sido BLOQUEAR, essa consulta específica não teria sido bloqueada pela lista exata das
sete grafias — a decisão por SÓ-ANOTAR continua sendo a certa pelo argumento de custo geral (não
travar todo chamador automatizado futuro), não porque bloquear quebraria especificamente esta
consulta.

### Antes/depois medido (mesmo índice, duas implementações)

Consulta com vazamento: `"existe alguma relacao entre gamma/2 e o espectro do operador?"`,
rodada contra o MESMO índice reduzido (seção 3) pelas duas versões:

| | campo `vazamento` no retorno |
|---|---|
| **ANTES** (`research/tarefas/T-151/outbox/codigo/buscar-corpus.js`, congelada) | ausente — `"vazamento" in resultado === false` |
| **DEPOIS** (`research/ferramentas/buscar-corpus.js`, promovida) | `{ detectado: true, termos: ["gamma/2"], permitido: false }` |

Testado também: caixa não escapa a guarda (`GAMMA/2` casa igual a `gamma/2`); consulta limpa
nunca marca `detectado`; a guarda não bloqueia — a busca com termo proibido continua devolvendo
`resultados`.

## 3. Critério de morte 1 de T-151, reproduzido contra índice regenerado do zero

**Escolha de corpus, e o porquê:** o corpus inteiro (18.624–20.959 chunks conforme o censo de
hoje, `node research/ferramentas/indexar-corpus.js censo`) leva ~35,8 min medidos em `OP-608` —
caro demais para pagar nesta rodada e, pela mesma conta, para pagar a cada `npm test`. Reduzi
para a pasta `artigos/` **inteira, sem curadoria** (não uma lista de arquivos escolhida a dedo):
é um slice real e coerente do corpus, contém um dos dois alvos do critério
(`paper_spectralsquarefree.tex`), e com 535 chunks reais e dezenas de documentos concorrendo o
top-10 não é trivial. **Limitação declarada, não silenciosa:** o outro alvo (`C-090`, sob
`research/evidencias/brain/C-090/evidencia.md`) fica FORA deste corte — alcançá-lo exigiria
atravessar `fontes-legadas/` (8.853 dos ~21.000 chunks do censo), o que devolveria o custo que o
corte existe para evitar. O critério de morte 1 exige só UM dos dois alvos (`achados.some(...)`
em `calibrar-e-testar.js:113`), e isso basta.

Mecanismo: uma raiz de projeto descartável (`fs.mkdtempSync`) recebe cópias dos três arquivos
promovidos (para que a `RAIZ` deles resolva para esse diretório, e o índice nasça em
`<tmp>/.rag`, nunca em `.rag/` do repositório real — a mesma regra que `test/run.js` já impõe) e
a pasta `artigos/` copiada inteira. `indexar()` roda ali, com Ollama real
(`qwen3-embedding:0.6b`, `http://127.0.0.1:11434`) — sem stub, o papel proíbe (§0.6, §3).

**Medido** (`node --test research/testes/corpus-semantico.test.js`, 2026-09-15):

```
[INDEX] 56 arquivos elegiveis
[INDEX] 535 chunks
segundos_indexacao: 76,0 s   (rodada anterior de calibração, mesma maquina: 88,8 s)
cpu_s_somada / segundos_parede: 0,0074   (0,56 s de CPU do processo Node sobre 76,0 s de parede
                                          — a espera e de I/O contra o Ollama local, nao de CPU)
freeMemMiB apos: ~11.950 de 24.280 totais (maquina com ~49% livre, nao sob pressao de memoria)
cpus: 12
```

Resultado da busca (`buscar-corpus.js` promovido, consulta verbatim de `calibrar-e-testar.js:34`
— "picos da FFT do erro do crivo squarefree em metade dos zeros de Riemann"):

```
absteve: false
top 10 (10 posições, arquivo pode repetir ate 2x por regra de diversidade):
 1. artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.tex
 2. artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.tex
 3. artigos/coordenadas_primoriais/pt_br/preprint_v1.0.tex
 4. artigos/10_rh_primorial_obstructions/experiments/exp03_spectral_residual.js
 5-6. .../24_Rota_Fatoracao_Central_Kummer_Preprint.md
 7. artigos/10_rh_primorial_obstructions/experiments/exp03_spectral_residual.js
 8-9. .../paper_primorial_dilation.md
10. artigos/extras/revisao_documentos_teoricos/pub2_fita_laboratorio/dados/RELATORIO_4_NOS_DESATADOS.md
```

`paper_spectralsquarefree.tex` no topo (posições 1 e 2 de 10) — **VEREDITO: PASSOU**, reproduz o
veredito de `T-151` para este alvo. `vazamento.detectado` para esta mesma consulta: `false` (o
controle positivo não dispara a guarda — ver seção 2).

## 4. Suite de teste nova, com falha demonstrada antes do conserto

`research/testes/corpus-semantico.test.js`, 10 casos, todos `[contrato]`/`[morte]`/`[defeito]`/
`[anti-trapaca]` reais (nenhum stub), sobre código real — a versão congelada é a que T-151
deixou na própria outbox (imutável, tarefa concluída), não um mock. Placar: **10/10 passam** no
código de hoje. O caso `[defeito] OP-618: ...` reprova contra a versão congelada quando invertido
(verificado manualmente antes de escrever a asserção — a versão congelada de fato não tem o
campo `vazamento`, e o teste afirma exatamente essa ausência contra ela, não contra um stub).

## 5. Pontos de instalação

- `test/run.js`: uma linha em `ARQUIVOS`, ao lado de `research/testes/busca-literal.test.js`:
  `"research/testes/corpus-semantico.test.js"`.
- `package.json`: três `scripts`, na vizinhança de `research:buscar`:
  `research:corpus:index`, `research:corpus:buscar`, `research:corpus:hibrido`.

Ambos os arquivos são as origens `package.json`/`test/run.js` do próprio Anexo A/B das
instruções (`resolveSources` os recusa congelar por estarem fora de `research/` e ausentes de
`propriedade.md` — `OP-609`, aberta, não desta tarefa). Antes de editar, conferi que os bytes no
disco batiam com os hashes que o bundle já capturou (normalização CRLF→LF):
`package.json` = `f97467821188da5c67695e5c87b4b406bc689540f982a48959b9bc2d3181709e` (3782 B),
`test/run.js` = `e39bea5a0600a917e6a57b28e7f6096071e44fb4b40dfe9d04b4b60aff791ddf` (6267 B) —
os dois bateram, sem deriva desde a montagem.

## 6. Placar da suite completa

`npm test` (13 arquivos, incluindo o novo): **356 testes, 352 passaram, 1 falhou, 3 pulados**
(os 3 pulados são pré-existentes — dependência de `legacy/`, ver `test/run.js`). A 1 falha:

```
test at research\testes\painel.test.js:1145:1
✖ servidor: /api/busca so devolve ZERO com atestado de controle positivo
  AssertionError: expected /COM controle positivo/, actual "... instrumento operacional, NAO
  atestado de ausencia. ..."
```

**Pré-existente e não relacionada a esta promoção.** Reproduz IDÊNTICA rodando só
`node --test research/testes/painel.test.js`, isolado, sem nenhum dos arquivos que esta tarefa
tocou. `git status --short` antes de qualquer edição confirmava que eu só toquei
`research/ferramentas/{indexar-corpus,buscar-corpus,hibrido}.js`, o teste novo, `test/run.js` e
`package.json` — nunca `busca-literal.js` nem `painel.js`/`servidor.js`, que são o que o caso
exercita. Registrado como `OP-735` (busca de duplicata rodada e documentada nela: zero
duplicata). `npm run research:preflight` **PASSOU** (2 avisos pré-existentes de digest de
histórico, também não relacionados a esta tarefa).

## 7. Transferência

**Sim.** Dois padrões abstratos, ambos com pelo menos uma frente candidata concreta:

1. *"Promover ferramenta de outbox de tarefa para `research/ferramentas/` exige recalcular
   `RAIZ` e qualquer `require` computado pela profundidade antiga."* Já se repetiu duas vezes
   (`T-152` para `busca-literal.js`, agora `T-154` para os três arquivos). Frente candidata:
   qualquer promoção futura de outbox para ferramenta canônica (`OP-608`/rebuild incremental e
   `OP-610`/benchmark do híbrido, se um dia viverem em outbox de nova tarefa, herdam o mesmo
   risco). Custo real de testar: baixo — o padrão de teste `[contrato]` desta entrega
   (assert por regex sobre o texto-fonte, mais carga real do módulo) é copiável em ~10 linhas.
   Risco de falsa analogia: baixo, é um cálculo de caminho, não uma decisão de domínio.
2. *"Guarda de vazamento de gabarito: sempre anotar no retorno, nunca bloquear por padrão, com
   flag para silenciar o aviso em uso deliberado."* Aplica a qualquer ferramenta de busca livre
   sobre corpus com gabarito conhecido — `calibrar-e-testar.js` já tem a mesma lista duplicada
   internamente (agora poderia importar de `buscar-corpus.js` em vez de manter a própria cópia,
   trabalho não feito aqui por não tocar `T-151`). Custo real de testar: médio — exige o mesmo
   corpus reduzido e a mesma bateria de casos [defeito]/[anti-trapaca]. Risco de falsa analogia:
   médio — a decisão SÓ-ANOTAR depende do custo de bloquear ser alto (chamadores automatizados
   legítimos existirem), o que não vale para toda ferramenta com gabarito.

## Oportunidades registradas

- `OP-735` — `painel.test.js` espera uma redação antiga da `conclusao` de `busca-literal.js`;
  pré-existente, não desta tarefa, documentada na seção 6.
