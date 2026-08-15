---
id: research.tarefas.t-039.resultado
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
ator: agente-1
tarefa: T-039
lote: sato-s3
prefixo: STV
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# T-039 — resultado do ato 1 (preparar), lote s3 da linhagem STV

## 1. O que foi feito

Ato 1 de 2. Rodei `preparar-linhagem.js --destino` uma vez e transcrevi para a fase
`preparada` os **70** documentos `migrar=sim` do lote, com prefixo **STV** (reusado dos
lotes irmaos s1-provas/T-037 e s2-auditoria/T-038). O ato 2 (`aplicar`) **nao** foi
executado — e do `revisor-integrador`, e e ele quem reverifica a procedencia contra o legado
antes de mover.

**Sete dos oito criterios de aceitacao conferem. O criterio 4 confere no numero e falha na
qualificacao**, e eu nao a assino — 4 abaixo. A conferencia completa, com a tabela documento
a documento, esta em `outbox/auditoria-fidelidade-stv-s3.md`; aqui so o que muda decisao.

## 2. Os 8 criterios

| # | criterio | medido |
|--:|---|---|
| 1 | 70 preparados, IDs exatamente os 70 da allowlist, sem renumeracao | **confere** — conjunto identico, sem sobra nem falta |
| 2 | corpo verbatim (`dest.endsWith(orig)`) contra as copias congeladas | **70/70** |
| 3 | digest SHA-256 da origem registrado e conferido | **70/70**, em quatro representacoes independentes; e as copias congeladas foram antes conferidas contra a origem **viva**: 70/70 identicas, nenhuma deriva desde a montagem |
| 4 | 185 declaracoes, nem perdidas nem promovidas, com o zero declarado como "verdade conferida" | **185 confere; a "verdade conferida" NAO** — a origem declara rigor em prosa. Ver 4 |
| 5 | nenhum campo epistemologico atribuido | **confere** — so `id`, `tipo_documento`, `estado_documental`, `autoria`, `criado_em`, `atualizado_em` |
| 6 | nada fora da `outbox/`, nada em `obsidian/` | **confere** — ver 6 |
| 7 | auditoria de fidelidade com destino canonico declarado | `outbox/auditoria-fidelidade-stv-s3.md`, declarando `research/migracao/auditorias/stv-s3-preparada-2026-08-15.md` |
| 8 | `resultado.md` declara o medido, o nao medido e o limite | este documento |

Entradas conferidas antes de rodar: `sato-s3.jsonl` com sha256
`4a416602afd8df183938bcf96f7d880e42629c78983be118838064a05db7875e` (46.322 B, 70 linhas,
**70 `sim`, 0 `talvez`**, 0 fora do lab — checagem OP-048 passa), e os 70 corpos legados
somando **199.304 bytes**. Os dois numeros batem com o pre-registro do bundle.

## 3. R-13, precedencia, e o limite do que isto afirma

**R-13 nao toca nenhum dos 70.** Varri os 70 corpos legados por termo exato, em ASCII e em
Unicode, com **38 termos cobrindo as 13 retratacoes** — nao so `R-13` —, porque `OP-074`
mediu que resultado negativo e propriedade da lista de termos. Trinta e seis dos 38 termos:
**zero ocorrencias**. Os dois que batem sao colisao de notacao, e as registro em vez de
calar:

- **`O11`, em 4 arquivos** — exatamente os 4 pre-registrados pela montagem. E rotulo de
  orbita em tabela de enumeracao (`O11 tamanho 3, rep 495`), nao o polinomio agregado `O₁₁`
  da identidade retratada. A confirmacao e independente: `O256`, `c5(Gamma)`, `14712` e
  `43560` tem zero ocorrencias no lote inteiro, entao os quatro nao podem estar montando a
  identidade;
- **`Selberg`, em 1 arquivo** (`prova_local_r5_r4_red_team`) — Selberg **finita**
  (Vandermonde/Selberg, expoentes `1/2`), objeto distinto da **Selberg Duplication** que
  `R-11` retratou. **Este nao estava pre-registrado**: apareceu por causa da extensao as 13,
  e e a segunda vez que a colisao `Selberg` aparece nesta linhagem (`T-038` achou a primeira).

**O portao de precedencia ja achou `C-075` confirmado cobrindo esta linha** (formula fechada
de `c₅(P_p)` via Frobenius). A consequencia vincula e eu a repito: **transcrever estes 70
documentos nao afirma novidade.** Eles entram como camada interna de derivacao e red-team de
uma linha ja confirmada, o legado segue autoritativo, e nada aqui vira claim ativo. As
promocoes internas a `R3` que varios originais registram sao **declaracao do original**,
transcritas como declaracao — a fase `preparada` nao as converte em claim. `C-097` tem
parecer bloqueante aberto e **nenhuma afirmacao desta entrega se apoia nele**.

**O limite:** a varredura e **lexical**. Exclui citacao e reuso de simbolo; nao exclui, por
si so, dependencia conceitual escrita em vocabulario disjunto. O criterio da tarefa dizia
"cite ou dependa" — medi a primeira metade por varredura, e a segunda por leitura do objeto
de cada documento, que e evidencia mais fraca.

## 4. Achado que muda leitura: o criterio 4 me pedia para assinar uma afirmacao falsa (OP-082)

O bundle pre-mediu **185 declaracoes** com **1** arquivo devolvendo zero
(`decomposicao_nucleos_x_par_grande_red_team.md`), e chamou esse zero de **"verdade
conferida"**. O criterio de aceitacao 4 exige que o executor o declare assim.

**O numero confere: 185, e 1 arquivo com zero.** A qualificacao nao. Fui conferir a origem, e
ela declara rigor — em prosa, nas linhas 44-45 de um arquivo de **47 linhas**:

> O red team nao refutou a decomposicao. Ela deve ser tratada como R2 beta:
> forte o suficiente para orientar prova, mas insuficiente para promocao R3 sem

O preparado afirma *"o original declara: nada sobre status ou rigor"*, e a negacao e falsa. O
corte de 80 linhas de `transcrever()` nao explica: o arquivo inteiro cabe nele. O que explica
e o vocabulario de rotulos — o defeito ja aberto **`OP-080`**, que a rota me entregou nesta
ordem e que aqui se reproduz.

Registrei **`OP-082`** (`papel_alvo: montador-contexto`, classe `conclusao-alem-da-amostra`)
para o que `OP-080` **nao** cobre: a montagem converteu uma varredura de cabecalho em
predicado sobre o arquivo inteiro e gravou o predicado num **criterio de aceitacao
vinculante**. Um executor que cumprisse o criterio ao pe da letra assinaria a afirmacao
falsa, e a revisao, conferindo criterio contra entrega, veria as duas metades casando e
aprovaria. Nenhuma porta do fluxo pega isto: nem digest, nem `endsWith`, nem contagem.

**Nao bloqueei, e digo por que:** o corpo dos 70 e verbatim, os digests conferem, o defeito
esta no bloco de citacao e o conserto e da ferramenta e da montagem, nao deste ato. E erra
na direcao conservadora — o preparado **nega** um rigor que o original afirma, nao promove
nada. Mas a decisao de como o criterio 4 deve ser lido nao e minha: 8 abaixo.

## 5. Segundo achado: OP-075 se manifesta em volume neste lote

Dos **132** cabecalhos casados nas primeiras 80 linhas das 70 origens, **33** tem o valor num
paragrafo de mais de uma linha fisica, e `transcrever()` leva so a primeira, **sem marca de
elisao**. Afeta **23 dos 70** preparados. `T-038` mediu **zero** casos — este e o primeiro
lote em que a classe aparece em volume.

O corte muda leitura. O pior caso: `mapa_complemento_512_masks_v2_beta`, rotulo
`## Nivel de Rigor`, transcrito como *"R2 para o mapa global de cobertura; R3 apenas para os
blocos explicitamente"* — o que some e **"provados e auditados"**, exatamente a qualificacao
que limita o `R3`. O fragmento le-se como frase completa e **mais forte** que o original.

`OP-075` **ja esta aberta; nao a reabri.** Esta e medicao nova sobre ela.

## 6. O que NAO foi feito, e por que

- **o ato 2 (`aplicar`) nao foi executado** — e do `revisor-integrador`;
- **nada foi escrito em `obsidian/`**, em `research/linhagens/`, em
  `research/migracao/propriedade.md` ou em `research/migracao/auditorias/`. A ferramenta
  confirma: *"propriedade.md NAO foi tocado"*. `git status --porcelain` confirma: as unicas
  mudancas na arvore estao dentro de `research/tarefas/T-039/`, mais os registros de fila que
  `oportunidades.js` cria por contrato ao abrir `OP-082`. O pedido de integracao esta em
  `outbox/propriedade-pendente.md` e a auditoria em `outbox/auditoria-fidelidade-stv-s3.md`,
  declarando o destino canonico pretendido;
- **nenhum claim promovido, nenhuma classificacao epistemologica atribuida**, nenhuma fase
  avancada para `validada` ou `migrada`;
- `--aceitar-multi-populacao` **nao** foi passado, e a lista nao precisou;
- **nao ha `talvez` neste lote** — nada ficou aguardando decisao do dono por essa via.

## 7. Oportunidades da ordem — o que fiz com cada uma

| id | o que era | nesta rodada |
|---|---|---|
| `OP-070` | allowlist nao preve o `.log.md` que a ferramenta emite | **reproduzida, 5a linhagem**: allowlist com **73** caminhos, **141** arquivos escritos (70 preparados + 70 `.log.md` + `propriedade-pendente.md`). Ja aberta, **nao reaberta** |
| `OP-071` | `criado_em` carimbado com a data da migracao | **70 casos novos**: **nenhuma** das 70 origens tem front matter, e os 70 preparados sairam com `criado_em: 2026-08-15`. A datacao original se perde nos 70. Ja aberta, **nao reaberta** |
| `OP-073` | inventario so cobre `.md`; o script que gera os numeros fica sem rota | **confirmada e medida**: os 70 citam **198** caminhos nao-`.md` distintos (`validacoes/*.py`, `resultados/*.txt`, `mapa_maquinas_complemento_512.txt`), nenhum em inventario algum. Fora do escopo deste ato |
| `OP-074` | varredura negativa e artefato da lista de termos | **aplicada**: estendi de `R-13` para as **13** retratacoes, 38 termos. Foi essa extensao que achou a colisao `Selberg` (3) — que a lista curta nao teria achado |
| `OP-075` | declaracao cortada na primeira linha fisica | **se manifesta em volume**: 33 cortes em 23 dos 70. Ja aberta, **nao reaberta** — 5 |
| `OP-079` | declaracao com valor vazio (rotulo em bloco cercado) | **nao se manifesta neste lote**: zero declaracoes de valor vazio nas 185. Continua real como classe |
| `OP-080` | ferramenta afirma "nada sobre status ou rigor" quando a origem declara em prosa | **reproduzida**, e e o eixo de 4. Ja aberta, **nao reaberta**; o que registrei em `OP-082` e o encadeamento montagem -> criterio, que `OP-080` nao cobre |

## 8. Para o revisor

O que vale reconferir por medicao independente, sem confiar nesta entrega: os 70 sha256
contra a origem **viva** (nao contra as copias congeladas), o `endsWith` dos 70, e a
contagem de 185 declaracoes.

**O ponto que decide o parecer e o criterio 4** (4). Ha duas leituras defensaveis e nao
escolhi a minha:

1. o criterio pedia o **numero** (185, com 1 zero), o numero confere, e a qualificacao
   "verdade conferida" era afirmacao **da montagem** — refutada, registrada em `OP-082`, e a
   entrega passa;
2. o criterio pedia numero **e** qualificacao, a qualificacao e falsa, e entao o criterio 4
   esta **reprovado** — a entrega vai a parecer com uma reprovacao, e o defeito e de
   montagem.

Deixo a leitura para o parecer de merito em vez de decidi-la a meu favor. Em qualquer das
duas, o corpo dos 70 documentos e verbatim e nada foi promovido.

## 9. Preflight

`npm run research:preflight` rodado antes de encerrar — resultado no evento de transicao.
