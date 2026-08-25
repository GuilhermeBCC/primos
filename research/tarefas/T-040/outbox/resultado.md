---
id: research.tarefas.t-040.resultado
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
ator: agente-1
tarefa: T-040
lote: sato-s4
prefixo: STV
criado_em: 2026-08-15
atualizado_em: 2026-08-25
---

# T-040 — resultado do ato 1 (lote s4 da linhagem STV)

## 1. O que foi feito

Um comando, o do bundle, rodado da raiz do repositorio:

    node research/ferramentas/preparar-linhagem.js \
      --prefixo STV \
      --lista research/migracao/inventario-bruto/sato-s4.jsonl \
      --destino research/tarefas/T-040/outbox/linhagens \
      --ator agente-1

Saida: **65 documentos preparados** em `outbox/linhagens/stv/`, **65 com declaracao de
estado transcrita**, e o pedido de integracao em `outbox/propriedade-pendente.md`.
`research/migracao/propriedade.md` **nao foi tocado**.

O **ato 2 nao e meu**: `preparar-linhagem.js aplicar` e do `revisor-integrador`, e e ele
quem reverifica a procedencia contra o legado antes de mover qualquer coisa para
`research/linhagens/` e a auditoria para `research/migracao/auditorias/`.

## 2. O que foi medido

Detalhe integral em `outbox/auditoria-fidelidade-stv-s4.md`. Em resumo:

| o que | medido |
|---|---|
| preparados x allowlist | **65 = 65**, conjunto identico, nenhum ID historico renumerado |
| corpo verbatim (`dest.endsWith(orig)`) x copias congeladas | **65/65** |
| digest SHA-256 | **65/65** em quatro representacoes (tabela `LEG-STV-S4-01..65`, copia congelada, cabecalho do preparado, `propriedade-pendente.md`) |
| copia congelada x origem **viva** em `obsidian/` | **65/65** — nenhuma deriva desde a montagem |
| declaracoes transcritas | **155**, e **nenhum** arquivo devolveu zero — bate com o pre-medido |
| front matter | so `id`, `tipo_documento`, `estado_documental`, `autoria`, `criado_em`, `atualizado_em`; **zero campo epistemologico** atribuido; `tipo_documento` = o da linha da lista, 65/65 |
| escrita | so dentro de `outbox/`; `obsidian/`, `research/linhagens/`, `propriedade.md` e `auditorias/` intactos |
| lista de trabalho | `sha256 = 65057901543dbbc7656cd5193a9ae0f2dc0f34c4f483950cb1a8ed367ae03ee3`, 43169 bytes, 68 linhas (65 `sim`, 3 `talvez`) — bate com o pre-registrado |
| soma dos corpos legados | **203.622 bytes** — o mesmo numero da montagem |

**R-13, conferida arquivo a arquivo: zero ocorrencias.** Nenhuma das 65 origens cita a
identidade retratada (`14712`, `43560`, `315p`, `3p^5`, `O256`, `O11`, `c5(Gamma)`, `R-13`
— zero cada, em grafia ASCII e unicode).

**Populacao cruzada, e por que nao bloqueia.** Os 65 `sim` cruzam tres valores no campo
`populacao` (59 `cientifico`, 3 `espinha`, 3 `operacional`), mas a checagem OP-048 agrupa
por **prefixo de caminho** e as 65 origens vem todas de
`obsidian/labs/sato_tate_vertical_cliques/`. A lista passou direta, sem
`--aceitar-multi-populacao`. Detalhe pre-registrado na montagem; reconferido aqui.

**Portao de precedencia: a transcricao nao afirma novidade.** `C-075` esta **confirmado** e
cobre a linha (formula fechada de `c5(P_p)` via Frobenius); os 65 sao camada interna da
mesma linha. Nada aqui vira claim ativo, o legado segue autoritativo, e os `beta` / `R3` /
vereditos que os documentos carregam entram como **declaracao do original**. Nenhuma
afirmacao deste ato se apoia em `C-097`, cujo parecer bloqueante segue aberto.

## 3. Os 3 `talvez` — pendencia do dono, nao cobertura

Os 3 `migrar=talvez` do lote **nao foram preparados** e **nao estao cobertos** por esta
entrega:

- `teorias/bloco_quartico_total_c4_gamma_v1.md`
- `teorias/orbitas_finais_e_bloco_cubico_total_c4_gamma_v1.md`
- `teorias/orbitas_pequenas_e_bloco_quintico_total_c4_gamma_v1.md`

**E vale dizer por que, porque nao e detalhe de volume:** os tres foram marcados `talvez`
pelo **mesmo padrao estrutural** que motivou `R-13` — familia orbital que fecha em polinomio
puro na variavel de escala `p`. **O padrao, porem, nao esta concentrado neles:** `RC-T-040`
achado 1 mediu que ele aparece tambem em ao menos **1 dos 65 preparados** —
`bloco_quadratico_total_c4_gamma_v1` (`migrar=sim`), que fecha em `(p-4)(p-5)(234-52p)` —
retido por salvaguarda declarada contra `W_3`/`3F2`/orbitas `X_k`, e nao por ausencia da
assinatura. Registrado em `OP-102` (`papel_alvo: revisor-integrador`). Logo, decidir os tres
`talvez` **nao** delimita o risco `R-13` deste lote; delimita apenas estes tres documentos. A
decisao sobre eles segue sendo do dono — nao deste papel, nem deste ato.

## 4. O que este ato NAO afirma

- **nao valida, nao classifica, nao promove.** Fase `preparada`; avancar para `validada` ou
  `migrada` exige, respectivamente, a auditoria integrada e a classificacao canonica por
  revisor com decisao do dono;
- **nao decide os 3 `talvez`**;
- **nao integra.** A `outbox/` e pedido, nao superficie canonica;
- **a varredura de `R-13` e negativa dentro da lista de termos que usei.** Medi tambem fora
  dela (secao 4 da auditoria) e o negativo se manteve, mas `OP-074` continua valendo como
  limite de metodo: negativo de lista escolhida a mao nao e negativo do objeto.

## 5. Divergencias — quatro, tres abertas na fila e uma recusada

Nenhuma aberta como nova (nao criei duplicata); todas com `papel_alvo: montador-contexto`:

1. **`OP-070`** — a outbox termina com **133** arquivos e a allowlist preve **68**: os 65
   `.log.md` que a ferramenta emite por contrato de `historico-de-arquivo.md` sao negados
   por `validate-outbox`. Reproduzido e medido aqui. Residuo previsivel, um por preparado;
   fora deles, **zero** caminho fora da allowlist;
2. **`OP-071`** — **65 de 65** origens sem front matter, entao todos os preparados carregam
   `criado_em: 2026-08-15`, a data da migracao. Exposicao de 100% neste lote;
3. **`OP-075`** — uma declaracao incompleta sem marca de elisao, em
   `STV-normalizacao-global-s512-c3-gamma-k5-v2.md`: o cabecalho cita *"Nivel de Rigor: R3
   local para a cadeia:"* e perde o objeto (`S_512 -> c_3(Gamma) -> K_5(P_p)`), que na
   origem esta em bloco cercado. O corpo esta verbatim; a perda e do resumo.

4. **`OP-094`** — truncamento de ID em 54 chars sem marca de elisao, e ele **se realiza neste
   lote**. `RC-T-040` achado 3 mediu **2 dos 65** IDs canonicos cortados em 54 chars, no nome
   do arquivo **e** no campo `id` do front matter:

   | origem | `id` gravado | perdido |
   |---|---|---|
   | `ajuste_quinticas_tamanho48_remanescentes_c4_gamma_v1.md` | `STV-ajuste-quinticas-tamanho48-remanescentes-c4-gamma-` | `v1` |
   | `estrutura_par_residual_grande_wedges_arvores_v1_beta.md` | `STV-estrutura-par-residual-grande-wedges-arvores-v1-be` | `ta` |

   O primeiro perde o marcador de versao inteiro e termina em hifen nu; o segundo perde `ta`
   de `beta`, sufixo que carrega status. A auditoria §3 criterio 1 **menciona** o truncamento
   (*"truncamento deterministico em 50 chars"*, correto: 50 de slug mais 4 de prefixo) mas nao
   o mede nem o conta como divergencia — sub-reporte, nao ocultacao. O criterio literal
   *"nenhum ID historico renumerado"* segue cumprido: estes IDs vem de slug, nao sao IDs
   historicos `B-`/`N-`/`P-`/`exp-`.

   **Estado da oportunidade, e ele mudou depois de `RC-T-040`:** `OP-094` esta `recusada`
   (planejador, 2026-08-24), enquanto `RC-T-040` (2026-08-15) a citava como *"aberta"*. A
   recusa exerceu o criterio de morte de `OP-094` sobre o **modo de colisao** — `idsUnicos`
   detecta a colisao antes de escrever e reprocessa os caminhos, produzindo IDs distintos — e
   **nao** sobre a **perda de caracteres**, que e o que se mede acima. Os 2 de 65 deste lote
   seguem gravados truncados. Nao reabro a oportunidade nem julgo a recusa: registro a
   divergencia medida e o estado atual, e a leitura vai para `outbox/propostas.md`.

**Nao ocorreu neste lote:** nenhum arquivo com zero declaracoes, logo a negacao *"nada sobre
status ou rigor"* (`OP-080`) e o encadeamento que `OP-082` descreve **nao apareceram** nem
uma vez aqui.

## 6. Criterio de morte

`tarefa.md` pre-registrou falha se o bundle do lote ultrapassasse 1.000.000 bytes textuais.
**Nao disparou** — e a grandeza que o portao compara ao teto e **707.357 B, 71% do teto**, que
e o que a montagem declarou e gravou em `bundle/prova-contexto.md:133` (*"Total de bytes de
origem: 707357. Limite: 1000000."*) e no evento `000004` da propria tarefa. Os **512.049 B**
sao outra grandeza: a **soma das copias congeladas** em `bundle/arquivos/`, que e tambem a soma
da coluna `bytes` da `prova-contexto.md` — subtotal sobre 100 fontes resolvidas, nao a medicao
contra o teto. A versao anterior desta secao publicava esse subtotal como se fosse o total,
declarando 51% e portanto 49% de folga onde o registro canonico da tarefa declara 71% e 29%. A
divergencia foi medida e nomeada em `RC-T-040` achado 2, que registra ainda que os 707.357 B
foram computados pela formula anterior a `OP-095` (com `propriedade.md` somada duas vezes) e
que a mesma montagem reexecutada hoje declararia 563.576 B (56%); nenhuma das leituras cruza
1.000.000. A
execucao e transcricao verbatim e nao testa hipotese (isencao ja registrada no front matter
da tarefa): o que a interromperia seria divergencia de digest ou de corpo, e nao houve
nenhuma.

## 7. Consertos aplicados — antes e depois (reescopo de 2026-08-19)

Esta secao existe para satisfazer o criterio de aceitacao do reescopo de `T-040`. Ela registra
as tres edicoes de texto pedidas verbatim na secao "Menor conserto" de
`research/revisoes/RC-T-040-fidelidade-65-65-confirmada-mas-a-concentracao-do-risco-r-13.md`,
aplicadas nesta `outbox/` por `agente-1` em 2026-08-25.

**Nenhuma medicao foi refeita.** Nenhum script foi executado, nenhum arquivo preparado foi
tocado, a migracao do lote `s4` nao foi reaberta, e a severidade e o estado de `RC-T-040`
seguem como o critico os deixou. Todo numero abaixo e transcrito de `RC-T-040`, de
`bundle/prova-contexto.md`, do evento `000004` ou de `OP-094`/`OP-102` congelados no bundle;
nenhum foi produzido por medicao minha. Os dois alvos vivos conferiram digest antes da edicao:
`resultado.md` = `2396f591...59ce9f` e `auditoria-fidelidade-stv-s4.md` = `c2ab02d5...4f8818c9`,
os mesmos declarados em `bundle/instrucoes.md`.

### Edicao 1 — a concentracao do risco `R-13` (RC-T-040 achado 1, `maior`)

Dois lugares: `resultado.md` §3 e `auditoria-fidelidade-stv-s4.md` §4.

**Antes (`resultado.md` §3):**

> puro na variavel de escala `p`. O risco que `R-13` nomeia esta concentrado justamente na
> parte do lote que ficou de fora. Decidir os tres e decidir sobre esse risco, e a decisao e
> do dono — nao deste papel, nem deste ato.

**Depois (`resultado.md` §3):** a afirmacao de concentracao sai e a medicao entra — o padrao
aparece tambem em ao menos 1 dos 65 preparados (`bloco_quadratico_total_c4_gamma_v1`, que fecha
em `(p-4)(p-5)(234-52p)`), retido por salvaguarda declarada e nao por ausencia da assinatura,
com `OP-102` citada; e decidir os tres `talvez` passa a delimitar apenas os tres documentos, nao
o risco `R-13` do lote. Texto integral no corpo da §3.

**Antes (`auditoria` §4, abertura, linha 103 da versao anterior):**

> **Onde o padrao de `R-13` de fato aparece neste lote: nos 3 `talvez`, e por isso eles estao
> fora.** O classificador marcou os tres pelo **mesmo padrao estrutural** que motivou `R-13` —

**Depois:** `Onde o classificador declarou ver o padrao...` — a frase passa a relatar o que o
classificador declarou, em vez de afirmar onde o padrao esta. A tabela dos tres motivos
declarados segue intacta.

**Antes (`auditoria` §4, fechamento):**

> Isto **nao** e veredito sobre eles — nao e ato deste papel. E o registro de que o risco que
> `R-13` nomeia esta concentrado exatamente na parte do lote que ficou **de fora**, e que a
> decisao do dono sobre os tres e decisao sobre esse risco, nao sobre volume.

**Depois:** o paragrafo passa a dizer que isto **nao** sustenta concentracao, e traz a medicao
de `RC-T-040` achado 1 (o quadratico fecha em `B2 = (p-4)(p-5)(234-52p)`; o motivo do `sim`
declara pertencimento a familia retratada e invoca salvaguarda; o sextico prova que o
discriminante existe e foi aplicado a irmaos). Texto integral no corpo da §4.

### Edicao 2 — o numero do criterio de morte (RC-T-040 achado 2, `maior`)

**Antes (`resultado.md` §6):**

> **Nao disparou** — a montagem mediu 100 fontes / 512.049 bytes resolvidos (51% do teto). A

**Depois:** a secao passa a reportar **707.357 B / 71%**, citando `bundle/prova-contexto.md:133`
e o evento `000004`, e a nomear que **512.049 B** e a soma das copias congeladas em
`bundle/arquivos/` (a coluna `bytes` da propria `prova-contexto.md`), nao a medicao contra o
teto — com a divergencia de folga (29% canonico contra os 49% antes publicados) escrita. O
veredito **nao disparou** nao muda: `RC-T-040` registra que nenhuma das leituras cruza
1.000.000. Texto integral no corpo da §6.

### Edicao 3 — "tres" divergencias vira quatro (RC-T-040 achado 3, `menor`)

**Antes (`resultado.md` §5, titulo e intro):**

> ## 5. Divergencias — tres, todas ja abertas na fila
>
> Nenhuma aberta como nova (nao criei duplicata); todas com `papel_alvo: montador-contexto`:

**Depois:**

> ## 5. Divergencias — quatro, tres abertas na fila e uma recusada

e um item **4** novo, com `OP-094` e a exposicao medida de **2 de 65** (os dois IDs cortados em
54 chars, no nome do arquivo e no campo `id`), como `RC-T-040` achado 3 os mediu. Os itens 1 a 3
(`OP-070`, `OP-071`, `OP-075`) nao foram tocados.

**Anomalia registrada, e ela nao estava no reescopo.** O reescopo (2026-08-19) e `RC-T-040`
(2026-08-15) descrevem `OP-094` como *"aberta e roteada a esta ordem"*. Lendo a copia congelada
em `bundle/arquivos/research/oportunidades/OP-094-*.md`, o front matter traz
`estado: recusada` e `atualizado_em: 2026-08-24` — recusada pelo planejador **cinco dias depois**
do reescopo que manda cita-la. Nao alterei a rota nem a decisao; reportei o estado atual no item
4 e escrevi a leitura em `outbox/propostas.md`. O fato medido que a edicao 3 pede — os 2 de 65
IDs truncados — e de `RC-T-040` e independe do estado da oportunidade, e por isso a edicao foi
aplicada como pedida, com o estado nomeado em vez de omitido.

### O que esta secao nao faz

Nao promove claim, nao integra, nao altera `RC-T-040`, nao decide os 3 `talvez`, nao reabre
`OP-094` e nao mede nada. O julgamento de merito destas edicoes e do `revisor-critico`; a
integracao, do `revisor-integrador`.
