---
id: RES-T-187
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-187
ator: agente-1
lab: LAB-RAMSEY-PALEY-CLIQUE
criado_em: 2026-09-24
atualizado_em: 2026-09-24
---

# RES-T-187 — conserto de `Resultado esperado e obtido` do dossiê de `C-074` (`RC-T-126` achados 5 e 6)

**Estado de execução: `passou`.** Só no sentido do §8 do papel: a execução satisfez os critérios
de aceitação do bundle. Não promove `C-074`, não reclassifica nada; a aplicação no dossiê
canônico é ato do `revisor-integrador`.

**Rigor alcançado:** conserto de redação verificado mecanicamente contra a cópia congelada
(R0 como afirmação científica: não há medição nova sobre `c₄(P_p)`).

Toda linha e todo número abaixo sai de
`node outbox/codigo/aplicar-conserto.js` (rodado a partir de `research/tarefas/T-187`, exit 0),
cuja saída integral está em `outbox/tabelas/saida-aplicar-conserto.txt`. O script lê somente o
bundle e escreve somente `outbox/dossie/evidencia.md`.

## 1. O objeto mudou depois da criação da tarefa

O objetivo endereça L151–L153 e L158–L159 do dossiê `779bff69c036`. O objeto congelado no bundle
é o `78fbf07cc346…` (saída do script: pino bruto confere, 0 CRLF), posterior à integração de
`T-137` (histórico do dossiê, entrada 8). Os trechos foram localizados **por conteúdo**: cada
um ocorre exatamente 1 vez (saída: *"ocorrencias do trecho do achado 5: 1; do achado 6: 1"*).

## 2. Medição 1 — onde o dossiê lê `plan_found` ou justifica `R3`

Receita `/plan_found|\bR3\b|\brigor\b|\bR2\b/` sobre as 214 linhas do congelado (o script conta
215 elementos porque o arquivo termina em `\n`). Nove linhas:

| linha | seção | leitura | ação |
|---|---|---|---|
| L11 | front matter | `rigor: R3` | intocada (critério de morte) |
| L75 | Evidências | perna (2) `T-095` declarada R2 | intocada |
| L123 | Controles e ground truth | linha `caso` da tabela da corrida | intocada: registro da corrida, já lido como estrutura depois de `T-137` |
| L128 | Controles e ground truth | *"`plan_found` sozinho engana"* | intocada: leitura de estrutura |
| **L155** (trecho L154–L156) | **Resultado esperado e obtido** | `plan_found` listado como **obtido** | **achado 5 — consertado** |
| **L161** (trecho L161–L162) | **Resultado esperado e obtido** | *"O rigor `R3` … se apoia nessas duas pernas juntas"* | **achado 6 — consertado** |
| L179 | Limitações | corpus declarado por quem rodou vale para o `plan_found` | intocada: limitação, não obtenção |
| L191, L193 | Limitações | invariância do veredito (conserto de `T-137`) | intocada: é a linha que a L155 contradizia (`RC-T-137` achado 2) |

Tentativa de refutar o zero fora da receita: li integralmente `Resultado esperado e obtido`
(L148–L162) e `Limitações` (L164–L193) do congelado. Nenhuma outra frase lê o harness como
obtenção nem justifica `R3`. A única outra ocorrência de "harness" em `Resultado esperado e
obtido` é a própria L154.

## 3. As duas pernas, conferidas antes de escrever a frase de `R3`

- **medição própria R2:** `RES-T-095` L21 — *"Rigor alcançado: R2"* (saída do script). Confere.
- **referência não reexecutada:** a perna (1) é a célula legada, *"Evans+1981 reproduzido,
  `c5_frobenius_verify.js`, 147 primos"* (L64, L71). O próprio dossiê declara em L173 que o
  script e os 147 primos não foram reexecutados. `relacoes.cita` tem 1 entrada, o
  `SRC-BRAIN-REGISTRY-036C032F`, e nenhuma com `Evans` ou `1981` (saída do script): o artigo não
  está entre as fontes do dossiê. Confere.

A frase de `RC-T-126` (*"o `R3` herdado da fase `preparada` não foi reconferido…"*) foi seguida
em substância, com uma **divergência declarada**: não escrevi "herdado da fase `preparada`",
porque nenhuma fonte do bundle registra em que ato `R3` foi atribuído (a entrada 1 do
histórico diz "classificação explícita nos eixos canônicos" sem nomear o valor). Escrevi o que
se mede: *"não foi reconferido por este dossiê"*. E acrescentei o que a perna (1) é em concreto,
porque a L160 do dossiê chama essa perna de *"referência à demonstração publicada"* e um leitor
entenderia que o artigo foi lido.

## 4. O conserto

Achado 5 — a redação do parecer manda **mover** a frase para `Controles e ground truth`. Não
movi: essa seção já registra a corrida (L116–L124, com a tabela `caso`/`controle`) e a lê como
estrutura (L126–L146) desde `T-137`. Mover duplicaria o registro com a leitura antiga. A
frase sai de `Obtido` e fica um ponteiro para onde a corrida está e por que ela não é obtenção.

```
- L154 zero em 39/39 primos, e coincide termo a termo com a esperada. O harness, recebendo o estado da
- L155 arte como corpus e este claim como destino, devolveu `plan_found` em 3 passos sem passo
- L156 conjectural.
+ L154 zero em 39/39 primos, e coincide termo a termo com a esperada. A corrida do harness de
+ L155 2026-08-31 não entra aqui como obtenção: ela está registrada em `Controles e ground truth`, e o
+ L156 veredito dela não depende da fórmula (ver `Limitações`).
```

Achado 6:

```
- L161 referência à demonstração publicada. O rigor `R3` do front matter se apoia nessas duas pernas
- L162 juntas, não em nenhuma delas sozinha.
+ L161 referência à demonstração publicada. O `R3` do front matter não foi reconferido por este
+ L162 dossiê. As duas pernas aqui reunidas são uma referência não reexecutada — a célula legada, que
+ L163 declara EPS1981 reproduzido por `c5_frobenius_verify.js` em 147 primos, sem que o script tenha
+ L164 sido reexecutado aqui nem o artigo de 1981 esteja entre as fontes deste dossiê — e uma medição
+ L165 própria R2 (`T-095`, 39 primos).
```

O diff do script é ingênuo (prefixo e sufixo comuns) e por isso também lista L157–L160 como
`-`/`+`: essas quatro linhas são idênticas nos dois lados. Arquivo: 214 → 217 linhas.

## 5. Critério de morte e verificação mecânica

**Critério de morte não disparou, medido:** o conferidor compara o front matter byte a byte
(`atualizado_em` não foi movido) e exige `rigor: R3`, `estado_epistemico: confirmado_no_escopo`,
`originalidade: conhecida` → `OK`.

O conferidor também exige idênticas todas as seções exceto `Resultado esperado e obtido`
(inclui preâmbulo com o bloco `^A-BRAIN-C-074`, `Estado legado`, `Evidência registrada no
legado`, `Evidências`, `Controles e ground truth`, `Limitações`, `Proveniência e reprodução`), o
mesmo número de seções, e dentro da seção editada a ausência das duas frases antigas e a
presença de "recuperada por ajuste exato", "referência não reexecutada" e "medição própria R2".

**Discriminação:** 7 mutações, 7 reprovadas, 0 escaparam (saída do script): `rigor` R3→R2; 1
caractere em `Proveniência`, `Controles` e `Limitações`; cada frase antiga restaurada; "R2"
apagado da frase nova. **Limite:** o conferidor é lexical dentro da seção editada; uma frase
nova que voltasse a ler `plan_found` como obtenção com outras palavras passaria.

## 6. Para o integrador

- **pré-condição de aplicação:** `sha256` do dossiê vivo = `78fbf07cc346f35ad98f4767844d0908324bc31d65f5444c8bf4d821fe55baaa`.
  Se divergir — em especial se `T-188` (que edita `Proveniência e reprodução` do mesmo arquivo)
  for integrada antes —, o dossiê mudou depois da montagem e esta cópia não se aplica.
- **conteúdo a aplicar:** `outbox/dossie/evidencia.md`, byte a byte, em LF;
  `sha256` `8ef04f1a3af81a5c77de820ed0a4df9d4e1f2cff3a96b164b36bb4f3553fbf42`, 11995 bytes.
- **linha proposta para `evidencia.log.md`:** papel `revisor-integrador`; origem `T-187,
  integracao`; `tipo_mudanca` `correcao`; motivo: *"Resultado esperado e obtido deixa de listar o
  plan_found do harness como obtencao (RC-T-126 achado 5; a corrida segue registrada em
  Controles) e a frase de R3 passa a dizer que o R3 nao foi reconferido e que as pernas sao uma
  referencia nao reexecutada e uma medicao propria R2 (achado 6); front matter intocado"*;
  `digest_depois` só depois de aplicar.
- `RC-T-137` (aberto, `menor`) mede no achado 2 a contradição entre L155 e L193; este conserto
  remove o lado de L155. A outra contradição do mesmo achado é de `T-188`.

## 7. Separação

`agente-1` montou e executou esta tarefa; executou `T-137` (cujo executor propôs esta tarefa),
bloqueou `T-126` pelo rito e fechou `RC-T-126` como `revisor-critico` em 2026-09-04 — os
achados consertados aqui são desse parecer. O parecer de mérito desta entrega tem de vir de
terceiro. A execução foi interrompida por limite de API: a claim lease original expirou, e foi
readquirida por `lease.js acquire` com o mesmo dono antes de continuar; nenhum outro ator tocou
a tarefa no intervalo (6 eventos antes e depois).

## 8. Limitações

- conserto de redação: nenhuma afirmação sobre `c₄(P_p)` foi medida de novo;
- o conferidor não lê sentido (§5);
- a perna (1) cita um script cujo cabeçalho, segundo `OP-675`, declara `c₅`; isso está fora das
  duas frases do objetivo e virou proposta em `propostas.md`.

**A estrutura abstrata se aplica a outra frente?** Não: é conserto de redação de um dossiê
específico; o padrão geral (veredito de harness lido como resultado) já está registrado em
`RC-T-126` e `OP-528`.
