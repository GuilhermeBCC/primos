---
id: T-041-resultado
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-1
tarefa_id: T-041
papel: montador-contexto
lote: sato-s5
prefixo: STV
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# T-041 — resultado do ato 1 (lote `sato-s5`, prefixo `STV`)

## 1. O que foi feito

Ato 1 executado por `agente-1` sobre o bundle congelado por `agente-4`: **45** documentos
`migrar=sim` do lote `sato-s5.jsonl` preparados para a fase `preparada` em
`outbox/linhagens/stv/`, mais o pedido de integracao em `outbox/propriedade-pendente.md`.
Nada foi escrito fora da `outbox/`, e `obsidian/` esta intocado (`git status obsidian/` = 0).

O **ato 2 nao e meu**: `preparar-linhagem.js aplicar` e do `revisor-integrador`, e e ele quem
reverifica a procedencia contra o legado antes de mover.

## 2. O que foi medido, e conferiu

| medicao | resultado |
|---|---|
| sha256 de `sato-s5.jsonl` | `5a4581fd...08588`, identico ao pre-registro; 36.713 B, 57 linhas, 45 `sim` / 12 `talvez` |
| preparados | **45** |
| IDs fora da allowlist | **0** de 45 |
| ID historico preservado | `STV-B-001` — sem renumeracao, como pre-medido |
| corpo verbatim (`endsWith`) contra copia congelada | **45 de 45** |
| digest SHA-256 da origem | **45 de 45**, com tabela do manifesto = copia congelada = arquivo vivo = digest impresso no preparado |
| declaracoes transcritas | **47** — exatamente o pre-medido |
| arquivos com zero declaracoes | **10** — exatamente a lista pre-medida |
| campos epistemologicos atribuidos | **0** |
| 12 `talvez` | **intocados**, 0 preparados por engano |

Detalhamento completo em `outbox/auditoria-fidelidade-stv-s5.md`, cujo destino canonico
pretendido — `research/migracao/auditorias/stv-s5-preparada-2026-08-15.md` — esta declarado no
proprio arquivo, para o integrador coloca-lo la no ato 2.

## 3. O que o criterio de aceitacao 8 exige que eu declare

**O documento `morto x sim`.** `exploratorio_c6/c6_paley_modular_report.md` foi transcrito
verbatim como os demais e entra como **evidencia primaria de um claim refutado — registro
historico, nunca ciencia viva**. Nao foi atualizado, suavizado nem omitido. O `DOSSIE_C6.md`,
que o refutou, entra ao lado, no mesmo lote.

**R-13, conferida arquivo a arquivo.** Zero dos 45 documentos **depende** da identidade
retratada — sinal forte: as constantes do polinomio retratado (`14712`, `43560`, `315p^3`,
`3p^5`, `O256`) tem **zero ocorrencias** nos 45. A varredura foi refeita por mim com a lista de
termos do portao **estendida** (`315p^3` nao estava nela), pela licao de `OP-074`.

Uma correcao de numero, e ela nao muda o veredito: o bundle registrou **3** citacoes
classificadas; a varredura acha **7** arquivos que citam. Os 4 a mais — `B-001` (L10),
`direcoes.md` (L144), `estado-historico.md` (L15), `estado.md` (L44) — sao todos varredura
negativa ou advertencia narrativa, nenhum dependencia. As 3 ja classificadas continuam como o
bundle as classificou: objeto da refutacao (`DOSSIE_C6`), narrativa datada (`diario.md`), rotulo
de orbita `O11` (`SCHEDULER_PESQUISA.md`). **7 citam, 0 dependem.**

**Os 12 `talvez`** (11 `cientifico`, 1 `operacional`) **aguardam decisao do dono** e nao foram
preparados. Nao os decido: nao e do meu papel.

**Portao de precedencia.** `C-075` (confirmado) ja cobre a linha; logo esta transcricao **nao
afirma novidade**, nao cria enunciado novo, nao reabilita o claim refutado do `c6` e nao promove
status interno. Nenhuma afirmacao aqui se apoia em `C-097`, que tem parecer bloqueante aberto.

## 4. O que NAO se sustentou: o criterio de aceitacao 4

O criterio 4 pede duas coisas. A primeira — **as contagens** (47 declaracoes, 10 zeros) —
confere, e esta conferida acima. A segunda — declarar os 10 zeros **"como verdade conferida"** —
**nao foi assinada**, porque a medicao a refuta em pelo menos 4 dos 10.

`OP-082`, roteada a esta ordem com `papel_alvo: montador-contexto`, descreve este encadeamento
exato: a montagem varre o **cabecalho das 80 primeiras linhas**, conclui "verdade conferida"
sobre o **arquivo inteiro**, e grava a conclusao num criterio **vinculante** — de modo que o
executor que o cumpre ao pe da letra assina uma afirmacao falsa, e a revisao que confere criterio
contra entrega ve as duas metades casando e aprova. `OP-082` mediu **1** caso em `T-039` e seu
criterio de morte pede a **magnitude**. A magnitude deste lote:

- **9 dos 10** zeros trazem termo de rigor/status dentro da propria janela de 80 linhas;
- **4 dos 10** sao refutacao clara da negativa, e os **tres primeiros sao o nucleo do lote**:
  - `auditoria_tautologia_c6_resultado.md` declara `status_global: PASSOU` **na linha 1, no
    proprio titulo**;
  - `DOSSIE_C6.md` declara `Rigor real: R1-R2` e `BLOQUEADA` nas linhas 18-19;
  - `c6_paley_modular_report.md` (o `morto x sim`) declara `sobreajuste` nas linhas 4-5;
  - `B-001-normalizacao-v2-precedente-c075.md` declara a propria classificacao recomendada
    (L39, L77);
- **1 dos 10** e verdadeiro conferido: `TEMPLATE-briefing.md`, zero ocorrencias no arquivo
  inteiro;
- **5 dos 10** ficam **nao decididos** — trazem termos, mas em narrativa sobre outros objetos.
  Nao afirmo que a negativa seja falsa neles: a leitura conservadora e a que nao decide sem
  medida melhor.

Os tres pilares do episodio `c6` entram na fase `preparada` com um cabecalho que **nega** o que
cada um declara. Numa linhagem cujo R3 foi retratado (`R-13`), esse e o erro na direcao mais
cara.

**Isto nao interrompeu a entrega.** O corpo verbatim e os 45 digests estao corretos — o defeito
esta no bloco de citacao que a ferramenta gera, nao na transcricao. A entrega segue; o criterio 4
vai para a revisao **cumprido nas contagens e refutado na qualificacao**, declarado, nao
silenciado.

## 5. Achado novo registrado: `OP-092`

O caso mais limpo de §4 nao e explicado por nenhuma oportunidade aberta.
`auditoria_tautologia_c6_resultado.md` declara `status_global: PASSOU` com **rotulo, dois-pontos
e valor na mesma linha fisica** — e `transcrever()` nao alcanca, por dois motivos independentes:

1. a rota de **cabecalho** exige cabecalho que contenha **so** o rotulo; aqui o `#` carrega
   titulo + travessao + rotulo;
2. a rota de **segmento** quebra a linha **so** em barra vertical, e `status_global` esta fora do
   vocabulario de rotulos (`status` seguido de `_global` antes dos dois-pontos).

Consertar um nao conserta o outro. Registrado como **`OP-092`** (`defeito`,
`residuo-de-conserto`, `papel_alvo: montador-contexto`), com criterio de morte falseavel
(reexecutar sobre `sato-s5.jsonl` e exigir a transcricao, sem produzir falso positivo em mais de
1 dos outros 44) e busca de duplicata contra `OP-039`, `OP-075`, `OP-079`, `OP-080` e `OP-082`.

## 6. Defeitos ja abertos que reproduziram aqui — nenhum e falta do executor

| oportunidade | magnitude neste lote |
|---|---|
| `OP-070` (allowlist nao preve o `.log.md`) | **45** caminhos fora da allowlist: 91 arquivos escritos contra 48 previstos. Maior ocorrencia registrada ate agora |
| `OP-071` (`criado_em` carimba a data da migracao) | **45 de 45** — nenhuma das 45 origens tem front matter, e o lote inteiro sai com `criado_em: 2026-08-15` |
| `OP-079` (rotulo sem valor) | 1 de 45 (`STV-estado.md`, `*"status:"*`) |
| `OP-075` (elisao da continuacao) | 1 de 45 (`...Nao prova` / descartado: `originalidade.`) |
| `OP-082` (zero declarado como verdade conferida) | 4 de 10 refutados |
| `OP-074` (varredura negativa como artefato da lista) | contagem de citacoes de R-13 corrigida de 3 para 7; veredito inalterado |
| `OP-084` (`createHistory` grava data `undefined`) | **nao reproduziu**: os 45 `.log.md` da outbox e o `propriedade-pendente.md` saem todos com `data: 2026-08-15`; zero ocorrencias de `undefined`. Resultado negativo registrado porque a oportunidade foi roteada a esta ordem — a rota `--destino` nao e a rota que a produz |

Os 45 `.log.md` sao residuo previsivel de `OP-070` — a ferramenta autorizada os escreve por `fs`
direto, sem passar por `validateOutboxWrite`. **Nao sao escrita avulsa**, e a distincao importa
porque e exatamente o que a allowlist existe para separar.

## 7. O limite do que este resultado afirma

- **nao classifica** epistemologicamente nenhum dos 45; nenhum campo epistemologico foi
  atribuido alem do `tipo_documento` que cada linha da lista declara;
- **nao promove nem rebaixa claim**, e nao apoia afirmacao em `C-097`;
- **nao avanca** a fase: `preparada` e ate onde vai. `validada` exige a auditoria integrada;
  `migrada` exige classificacao canonica por revisor e decisao do dono;
- **nao decide** os 12 `talvez`;
- **nao afirma** que os 5 zeros nao decididos de §4 sejam declaracoes — afirma que a montagem os
  declarou ausencia sem te-los medido fora do cabecalho;
- **nao reverifica a procedencia contra o legado** de forma independente do bundle: os digests
  conferem contra a copia congelada e contra o arquivo vivo, mas a reverificacao formal de
  procedencia e ato do `revisor-integrador` no ato 2.
