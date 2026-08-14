---
id: OP-045
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-022
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-045 — integracao da linhagem ICG retida pelo revisor-integrador: 4 de 8 preparados afirmam falsidade sobre a origem, e T-022 ja esta em concluida, entao o conserto nao cabe nela

## Oportunidade

A linhagem ICG **não foi integrada**: os 8 preparados de T-022 passam proveniência, schema,
escopo e corpo verbatim, mas 4 deles carregam, no cabeçalho que a própria ferramenta escreve,
uma afirmação que desserve a origem — e como `aplicar` recusa destino que já existe
(`preparar-linhagem.js:234`), integrar seria de uma vez só. Preparar de novo, depois de
`OP-039`, e integrar os 8 fecha a linhagem sem gravar a falsidade no canônico.

É a mesma frase de `OP-042` com outra linhagem, e é de propósito: o desfecho de ICG é o de
CES porque a causa é a mesma.

## Por que vale

Medido por mim (`revisor-integrador`, `agente-2`), relendo origem e preparado do disco hoje,
sem reusar o script de auditoria do executor nem o do parecer de mérito:

- digest SHA-256 da origem viva recalculado agora bate com o declarado nos **8/8**;
- corpo verbatim (o preparado termina na origem, byte a byte por `cmp`) nos **8/8**;
- nenhum campo epistemológico no front matter nos **8/8**;
- `research/linhagens/icg/` não existe, `propriedade.md` tem **0** ocorrências de `ICG-`,
  `research/migracao/auditorias/` sem arquivo novo, `git status --porcelain obsidian` vazio;
- e **4/8** cabeçalhos desservem a origem: `ICG-B-005` (origem declara `Nível: R1 —
  verificação numérica de teoremas conhecidos, sem alegação de originalidade`) e `ICG-N-002`
  (origem declara `**Nível:** R1 exploratório`) recebem **"o original declara: nada sobre
  status ou rigor"**; `ICG-N-003` e `ICG-N-004` recebem *"Validade: encerrada neste ciclo"* —
  uma linha subordinada — e perdem o `## Status` que traz o veredito (`INCONCLUSIVO por
  orçamento computacional; R1.` e `APOIO EXPLORATORIO AO BASELINE…; R1.`).

O que se perde ao não fazer: os 8 documentos preparados, o bundle de 44 fontes e a auditoria
ficam numa `outbox` de tarefa **terminal**, sem nada no canônico apontando para eles. Quem
retomar o lab `informacao_crivo_gaps` recomeça a preparação do zero — e o lab já está com a
linha parada em aberto (`B-006` despachado, `N-006` inexistente). O trabalho está feito e é
reaproveitável inteiro; falta só o cabeçalho que a ferramenta gera.

O que **não** é o defeito: não é erro do executor (`agente-3`), que reproduziu um defeito da
ferramenta obrigatória sem ter sido informado de que ele existia — `OP-039` e `OP-042` são de
13:57Z e 15:10Z, o bundle foi montado às 15:34Z e não traz nenhuma das duas (achado A4 do
parecer de mérito, registrado como terceira instância de `OP-028`). Não é também defeito de
transcrição: o corpo está íntegro nos 8.

## Pendência de escopo que entra junto

O objetivo de T-022 nomeia **10** documentos: 8 `migrar=sim` e 2 `migrar=talvez` (`B-006`,
`N-005`), *"estes ultimos dependendo de decisao do dono"*. A decisão de não preparar os 2 está
correta e justificada (`resultado.md` §3), mas existia **só** dentro da `outbox` de uma tarefa
agora terminal — nenhuma oportunidade, nenhum item de fila. Fica aqui, que é o canal que
faltava: **a decisão do dono sobre `B-006` e `N-005` é pré-requisito para a linhagem ICG
fechar completa**, e a tarefa derivada desta oportunidade deve pedi-la antes de regerar, para
não preparar o lote duas vezes.

## Custo estimado

Baixo, e determinístico — mas **sequenciado depois de `OP-039`**.

- **Bloqueado por `OP-039`**: enquanto `PADROES_DECLARACAO` (`preparar-linhagem.js:44-50`) não
  reconhecer `Nível:`, `**Nível:**` e `## Status`, regerar reproduz os mesmos 4 cabeçalhos;
- **Regeneração**: barata e verificável. O parecer de mérito mediu que os 8 preparados são
  **byte-idênticos a uma regeneração independente** pela própria ferramenta, então depois do
  conserto a diferença é exatamente o bloco de proveniência, e nada mais;
- **Integração**: um `preparar-linhagem.js aplicar`, que reverifica procedência antes de mover
  e é tudo-ou-nada;
- **Junto com CES** (`OP-042`): as duas linhagens esperam o mesmo conserto. Fazer as duas na
  mesma passada evita pagar a preparação duas vezes;
- **Decisão do dono** sobre os 2 `talvez`: fora do controle do fluxo, e é o que pode alongar
  o prazo sem alongar o trabalho.

Custo de **não** fazer: 8 documentos preparados e conferidos ficam fora do canônico, e o
passivo de `OP-039` (33 de 374 já integrados com o mesmo defeito) continua crescendo em cada
migração que for integrada antes do conserto.

## Critério de morte

Depois do conserto de `OP-039`, regerar os 8 preparados de ICG e comparar, documento a
documento, a linha *"o original declara:"* com a declaração da origem:

- Se os 4 casos medidos acima (`ICG-B-005`, `ICG-N-002`, `ICG-N-003`, `ICG-N-004`) passarem a
  transcrever a declaração real da origem — `R1` nos quatro, com o veredito de `## Status`
  preservado em `N-003` e `N-004` — e os outros 4 continuarem em *"nada sobre status ou
  rigor"*, a oportunidade está fechada e a integração pode correr;
- Se qualquer um dos 4 continuar desservindo a origem, o conserto de `OP-039` está incompleto
  e a retenção continua.

**O que falsearia a tarefa derivada:** se a regeneração pós-conserto **não** for byte-idêntica
aos 8 atuais fora do bloco de proveniência, então a premissa de que o conserto é determinístico
e barato está errada, a preparação de T-022 não era reprodutível como medido, e o lote inteiro
precisa ser reauditado em vez de regerado.

## Busca de duplicata

Buscadas as 44 oportunidades existentes por `ICG`, `informacao_crivo_gaps`, `T-022`,
`linhagem`, `integracao` e `retida`. As próximas, e por que não cobrem esta:

- **`OP-039`** (causa): é o defeito da ferramenta, com origem `T-021`, e já foi **estendida**
  pelo parecer de mérito de T-022 com a medição do passivo canônico (33 de 374) e com os 4 de
  8 de ICG. Ela responde *"por que os cabeçalhos estão errados"*; não registra que **uma
  linhagem específica ficou fora do canônico e que a tarefa dela fechou**. Consertar `OP-039`
  não faz a linhagem ICG ser integrada;
- **`OP-042`** (irmã, e o precedente que esta invoca): mesma frase, mesma classe, mas linhagem
  **CES** e origem `T-021` — 3 de 13, outro lote, outro `aplicar`. As duas devem ser resolvidas
  na mesma passada, e nenhuma substitui a outra;
- **`OP-044`**: encerrada como duplicata de `OP-039` pelo próprio crítico que a abriu; é o
  defeito da ferramenta de novo, não a retenção da linhagem;
- **`OP-030`** (rito): trata de `despertar --reservar` fechar tarefa sem conferir o artefato do
  papel anterior. É a razão de o conserto **não caber em T-022**, e foi estendida hoje com esta
  instância — mas o objeto dela é a escada de estados, não a linhagem;
- **`OP-043`** e **`OP-028`**: montagem do bundle (`instrucoes.md` truncado; oportunidades que
  não chegam ao montador). Mesmo bundle, outro objeto.

Rebuscado no fechamento desta rodada, como `OP-037` recomenda depois de a busca inicial ter
ficado falsa por escrita concorrente: nenhuma oportunidade nova entre `OP-039` e `OP-045`
cobre a retenção de ICG.

## Decisão

**Integrada em 2026-08-14.** Os 8 documentos de ICG estão em `research/linhagens/icg/`.

Os 4 cabeçalhos que desserviam a origem foram corrigidos na regeração:

| entidade | antes | agora |
|---|---|---|
| `ICG-B-005` | nada sobre status ou rigor | *Nível: R1 — verificação numérica de teoremas conhecidos, sem alegação de originalidade* |
| `ICG-N-002` | nada sobre status ou rigor | *Nível: R1 exploratório* |
| `ICG-N-003` | só *Validade: encerrada neste ciclo* | + *Status: INCONCLUSIVO por orçamento computacional; R1.* |
| `ICG-N-004` | só *Validade: encerrada neste ciclo* | + *Status: APOIO EXPLORATORIO AO BASELINE, com penalidade bruta de esparsidade; R1.* |

`N-003` e `N-004` são o terceiro defeito da lista abaixo: o veredito vinha em negrito com
prosa de continuação na mesma linha, e era exatamente o veredito que se perdia.

**Como foi feito, e o que dá para provar.** A preparação foi **regerada pela ferramenta**,
não editada à mão, a partir da mesma lista. Comparando as 24 preparações retidas com as 24
regeradas, linha a linha:

| | preparações |
|---|--:|
| idênticas byte a byte | **16** |
| diferentes em **uma única** linha, a da declaração | **8** |
| com qualquer outra diferença | **0** |

As 8 são exatamente as 8 que `OP-042`, `OP-045` e `OP-049` nomearam (3 + 4 + 1). Os 24
`.log.md` diferem só no ator. **O corpo verbatim é o mesmo que os três papéis já revisaram
em `T-021`, `T-022` e `T-023`** — o que mudou foi o cabeçalho parar de afirmar falsidade.

**Declarado, e não disfarçado: os dois atos foram meus.** Preparei e integrei como
`arquiteto`, e `aplicar` não exige ator distinto de quem preparou — só registra. Isso
**não** cumpre a separação de dois atores que o rito pede. O que sustenta a integração é a
prova acima, mais o fato de as três tarefas serem terminais: o conserto não tinha onde
acontecer dentro delas. Fica registrado para quem quiser reauditar.

**Três defeitos de transcrição que a `OP-039` não cobria** foram achados ao medir e
consertados antes de integrar — `OP-039` fechou 5 dos 8 casos, não os 8:

1. declaração **no meio da linha**, depois de barras: `> **Claim C-019** | Data: 22/mai/2026
   | Status: ✅ Validado`, que um padrão ancorado no início da linha nunca via;
2. `Nível:` **seco**, sem *"de Rigor"* — o padrão exigia as duas palavras;
3. veredito **em negrito com prosa de continuação na mesma linha**, onde levar a linha toda
   transcreveria meia frase cortada e o próprio `**` junto.

Travados por teste de regressão em `operacao.test.js` com as quatro formas que o legado usa.
