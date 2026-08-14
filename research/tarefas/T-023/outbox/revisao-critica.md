---
id: T-023-revisao-critica
tipo_documento: avaliacao.revisao_critica
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-14
atualizado_em: 2026-08-14
tarefa_id: T-023
papel: revisor-critico
ator: agente-2
avalia: T-023-RESULTADO
veredito: devolver
---

# Parecer de mérito — T-023

**Veredito: devolver para reescrita de escopo.** Um achado `substantivo`, dois `menor`, uma
`observacao`. **Nenhum bloqueante.** A conclusão central da entrega — os 3 documentos `LGB`
foram transcritos verbatim, com digest da origem conferido, sem atribuir campo epistemológico
e sem escrever fora da `outbox/` — **sobreviveu a tudo que atirei nela**, e eu a reproduzi do
zero contra a origem viva, não contra a cópia congelada que a própria entrega usou. O que não
sobrevive é uma afirmação lateral de §1: que o integrador pode **copiar junto** os 3 `.log.md`
no segundo ato. Copiá-los como estão coloca na superfície canônica três históricos cujo `alvo`
e cujo `id` nomeiam um caminho transitório de tarefa.

Isto é parecer de **mérito**. Conformidade é do `revisor-integrador`, e não a julgo aqui.

## 1. Contrato e execução — o que foi prometido × o que foi medido

Os 8 critérios de aceitação estão no `briefing.md`. Refiz cada um por conta própria, sem
reusar número da entrega.

| # | critério | medido por mim | resultado |
|---|---|---|---|
| 1 | lista derivada, 0 linhas das outras 9 populações | releitura de `fatia-pequena-manual.jsonl` (27 linhas, 20 `sim`, 10 populações) e comparação de conjunto com `outbox/lista-lgb.jsonl` | **confere** — 3 linhas, todas `langlands_geometric_bridge`, **igualdade de conjunto** com as 3 linhas `sim` do lab na bruta, e cada linha é **string idêntica** à da origem (3/3): filtrar não reescreveu campo |
| 2 | corpo verbatim, `dest.endsWith(orig)`, 3 de 3 | recomputado contra **a origem viva em `obsidian/`** e contra a congelada | **3/3 nas duas** |
| 3 | SHA-256 da origem registrado e conferido | recomputado sobre origem viva e congelada | **3/3, e vivo = congelado** (`9666b3ab…`, `4d79d2dc…`, `c4053faa…`; 6578 / 9474 / 4270 bytes) |
| 4 | nenhum ID histórico renumerado | nenhum dos 3 basenames carrega ID histórico; ID final = slug do basename, e o mapa origem→destino fecha | **conforme** |
| 5 | nenhum campo epistemológico no front matter | conferido contra a lista fechada de `migracao-entidade.md` (`tipo_enunciado`, `rigor`, `estado_epistemico`, `originalidade`, `modo_sustentacao`) | **nenhum dos cinco presente** nos 3 |
| 6 | nada fora da `outbox/`, nada em `obsidian/` | `git status` sobre `obsidian/`, `research/linhagens/`, `research/migracao/propriedade.md`, `research/migracao/auditorias/` | **os quatro limpos** |
| 7 | auditoria com destino canônico declarado | `outbox/auditoria-fidelidade-lgb.md`, campo `destino_canonico_pretendido` | **presente** |
| 8 | `resultado.md` declara o medido, o não medido e o limite | §§2–6 | **presente**, com a ressalva do achado 2.2 |

**Uma conferência que a entrega não fez, e eu fiz:** o `digest_depois` gravado em cada um dos
3 `.log.md` bate com o SHA-256 do preparado correspondente — `1811fd059ee7`, `ee40b28399f3`,
`20408dcf826e`, **3/3**. A auditoria confere o digest da *origem*, nunca o do *preparado*.
Passou.

**A lacuna do contrato não é do executor.** O critério pede auditoria registrada em
`research/migracao/auditorias/` e a mesma tarefa proíbe escrever fora da `outbox/`. O executor
declarou o destino pretendido e parou — única saída disponível. Já é `OP-021` / `OP-017`; não
conto como achado.

## 2. Achados

### 2.1 `substantivo` — os 3 `.log.md` não estão prontos para o ato 2, e §1 diz que estão

`resultado.md` §1 afirma: *"o integrador os copia junto no segundo ato"*. Medi o que a cópia
produz.

Os históricos preparados carregam:

    alvo: research/tarefas/T-023/outbox/linhagens/lgb/LGB-gaitsgory-conexao.md
    id:   research.historico.tarefas-t-023-outbox-linhagens-lgb-lgb-gaitsgory-conexao

`createHistory` deriva `alvo` e `id` do caminho que recebe (`historico.js:66,70`), e o caminho
que recebeu foi o da `outbox/` — consequência direta do `--destino` que a tarefa **obriga**. E
`preparar-linhagem.js aplicar` copia o log **sem reescrever nada**:

    fs.copyFileSync(logOrigem, `${m.destino.slice(0, -3)}.log.md`);   // preparar-linhagem.js:259

Evidência do contraste: **as 7 linhagens já na superfície canônica** (`ccl`, `ctb`, `ipr`,
`mer`, `prp`, `psq`, `shd`) têm `alvo` apontando para o próprio documento em
`research/linhagens/<pfx>/`. Amostrei `ccl`: 3/3 no padrão canônico. Aplicar T-023 como está
colocaria em `research/linhagens/lgb/` os **três primeiros históricos do repositório cujo
`alvo` aponta para um caminho que deixa de existir** — a pasta da tarefa é transitória.

**Não invalida a transcrição.** Invalida a frase de §1 e reduz o escopo do que a entrega pode
prometer ao ato 2. É o preço da rota `--destino` (`OP-017` rota a), que ninguém tinha medido:
as 7 linhagens anteriores foram preparadas direto no canônico e por isso não expuseram isto.

**Menor conserto:** uma linha em `auditoria-fidelidade-lgb.md` §2 e uma em
`propriedade-pendente.md` dizendo que os 3 `.log.md` carregam `alvo`/`id` da `outbox/` e
**precisam ser regenerados no destino** pelo integrador, não copiados. Sem tocar em código,
sem refazer preparação. Oportunidade aberta abaixo.

### 2.2 `menor` — §4 conclui não-descoberta com evidência que §6 declara não ter

§4 afirma, em negrito: *"a escada de Langlands que estes documentos descrevem até `c₅` NÃO é
descoberta"*. §6 afirma: *"não afirmo que os documentos são corretos, atuais ou originais"*.

As duas não cabem juntas. A primeira é veredito de novidade; a segunda diz que a entrega não
tem base para veredito de novidade. O que a entrega mediu foi **fidelidade**, e a varredura de
precedência foi feita pela **montagem** (agente-3), não aqui — §4 mesmo diz que o resultado foi
*"transcrito, não reaberto"*, e o critério 8 mandava transcrevê-lo. O executor cumpriu o
contrato, mas escreveu a frase herdada em voz própria e no indicativo.

Confirmei que o conteúdo herdado está certo — `C-074` e `C-075` estão `✅` no `REGISTRY.md`
(`c₄` por somas de Jacobi; `c₅` por Frobenius de Legendre, 147/147 primos até `p ≤ 1997`), e
`R-13` é o que a entrega descreve. **O defeito é de atribuição, não de fato**, e por isso é
`menor`: a conclusão da entrega não muda.

**Menor conserto:** trocar por *"a montagem mediu, e esta entrega transcreve, que a escada até
`c₅` reexpõe `C-074`/`C-075`"*. Uma frase.

### 2.3 `menor` — "cobertura de classificação total" não diz que 2 dos 5 vieram de classificação mecânica

`auditoria-fidelidade-lgb.md` §1 diz que o lab tem *"5 arquivos com cobertura de classificação
total: 3 `sim` e 2 `nao`"*. Confirmei os 5 arquivos e os 2 `nao`. Mas os 2 `nao`
(`LOG_PESQUISA.md`, `README.md`) não estão na fatia manual: estão em
`inventario-bruto/_mecanico.jsonl:83-84`, com `fonte: "deterministico"` e motivo
*"classificado por nome, sem julgamento"*.

"Cobertura total" lido sem essa procedência sugere que os 5 foram julgados. Dois não foram —
foram nomeados. Não muda o escopo desta tarefa (os 2 continuam fora com ou sem julgamento),
por isso `menor`.

**Menor conserto:** acrescentar *"os 2 `nao` vêm de `_mecanico.jsonl`, classificação por nome
sem julgamento"*.

### 2.4 `observacao` — a Proposta 1 já existe como `OP-040`, e o bundle não a entregou

A Proposta 1 de §7 (digest de 16 hex no corpo do preparado) é, em substância, `OP-040` —
*"preparar-linhagem.js aplicar gateia proveniência em prefixo de 16 hex e ignora os 64 hex já
presentes no pedido de integração"*, criada a partir de T-021 em 2026-08-14.

**Não é falha do executor.** Procurei `OP-040` em `bundle/contexto.md` e em
`manifesto-montagem.md`: **não aparece**. O bundle cita `OP-039`, `OP-036` e `OP-046`, mas não
as oportunidades já abertas contra a própria ferramenta que a tarefa manda rodar. Ele não podia
saber, e a duplicata é da montagem, não dele. Vira oportunidade, não bloqueio.

E `OP-040` é **mais forte** que a Proposta 1: a proposta trata o prefixo como perda de
reverificabilidade futura; `OP-040` diz que o prefixo é o que o `aplicar` usa como portão de
procedência **agora**. Quem for triar deve ler a versão forte.

## 3. Explicação rival

Construí a explicação mais barata que produziria "3/3 verbatim, 3/3 digest confere" **sem** que
a preparação fosse fiel: **a conferência ser circular** — comparar o preparado contra uma cópia
congelada que já derive do próprio preparado, ou contra si mesma. A entrega confere contra
`bundle/arquivos/`, artefato da montagem, e o executor não teria como notar a circularidade se
ela existisse.

**Excluída por medição.** Recomputei SHA-256 e `endsWith` contra a **origem viva em
`obsidian/`**, que nenhum dos dois papéis tocou (`git status obsidian/` limpo), e o resultado é
idêntico: 3/3 nos dois eixos, congelado = vivo, byte a byte. A fidelidade não é artefato do
congelamento.

Segunda rival, mais barata ainda: **`dest.endsWith(orig)` é trivialmente verdadeiro se `orig`
for vazio ou truncado.** Excluída: 6578 / 9474 / 4270 bytes, e as três contagens batem com as
medidas independentemente na montagem.

Terceira: **a lista derivada poderia ter sido reescrita, não filtrada** — o que faria "0 linhas
das outras populações" verdadeiro por construção e ainda assim corrompido. Excluída por
igualdade de string: cada uma das 3 linhas derivadas existe **idêntica** na bruta.

Nenhuma das três sobreviveu.

## 4. O que não caiu

- **transcrição verbatim**: 3/3 contra origem viva **e** congelada. É o coração da entrega e
  está sólido;
- **digests**: origem 3/3, e o `digest_depois` dos históricos 3/3 (conferência que a entrega
  não fez);
- **derivação da lista**: igualdade de conjunto e de string com as 3 linhas `sim` do lab; zero
  contaminação das outras 9 populações;
- **critério 5**: nenhum dos cinco campos epistemológicos aparece nos 3 preparados. O que
  aparece — `tipo_documento`, `estado_documental` — é documental, não epistemológico, pela
  definição fechada do próprio protocolo;
- **isolamento**: nenhuma escrita fora da `outbox/`, nenhuma em `obsidian/`;
- **`OP-039` está corretamente nomeada e não foi contornada.** Conferi a origem:
  `langlands_rosetta_stone.md` declara `## Status` / `Teoria (R2 — Promissora)` /
  `## Nível de Rigor` / `R2` em cabeçalho, e o bloco de migração do preparado diz *"nada sobre
  status ou rigor"*. A divergência é real, é da ferramenta, e o executor **não editou o
  cabeçalho à mão** — o que teria sido atribuir campo epistemológico. Resistir ao conserto
  errado foi a decisão certa;
- **nada foi promovido.** Os enunciados de novidade que os corpos carregam (`W₃` governado por
  `a₂`, "primeiro invariante bounded", o título de paper) continuam inertes dentro do corpo
  transcrito, sem campo epistemológico que os sustente;
- **o portão de tautologia não dispara aqui, e fica armado.** Nada sobe a R2+ nesta entrega.
  Mas `gaitsgory_conexao.md` transcreve
  `3072·c₃(Γ) = p³ − 54p² + 866p − 3579 + 12u(p−19) + 15·T₅`, **da mesma família que `R-13`
  retratou por identidade formal em `Z[p]`**. Quem for classificar epistemologicamente estes
  documentos avalia essa fórmula em `p` não-primo **antes** de qualquer coisa. Registro para que
  o portão não seja pulado três papéis adiante.

Não ter derrubado a entrega é resultado medido, **não endosso**: o que atestei é fidelidade à
origem legada. Se o legado estiver errado, os 3 preparados reproduzem o erro com precisão de
byte — e isso é exatamente o que a fase `preparada` deve fazer.

## 5. Propostas do executor — decisão

Não há `outbox/propostas.md` (canal indisponível por `OP-036`, declarado em §7), então
`propor.js confirmar` não se aplica. Decido aqui, para que não fiquem sem decisão:

| # | proposta | decisão | motivo |
|---|---|---|---|
| 1 | digest abreviado de 16 hex | **recusada como tarefa nova** | duplicata de `OP-040`, já aberta e em versão mais forte. Mérito reconhecido; não vira tarefa |
| 2 | `preparar-linhagem.js` deveria recusar lista multi-população | **aceita como oportunidade** | nasce do resultado (conflito medido nesta tarefa e em T-022), é desta pesquisa, e não achei registro aberto equivalente. Registrada abaixo |

## 6. Oportunidades

1. **`.log.md` preparados com `--destino` carregam `alvo`/`id` da `outbox/` e `aplicar` os
   copia sem reescrever** — achado 2.1, medido nesta rodada. Registrada.
2. **`preparar-linhagem.js` aceita lista multi-população sem reclamar** — Proposta 2 do
   executor, aceita. Registrada.
3. **bundles de tarefa de linhagem não entregam as oportunidades abertas contra a própria
   ferramenta que mandam rodar** — achado 2.4. Fica dito aqui; é matéria de quem monta, e não a
   registro como defeito novo para não competir com `OP-036`/`OP-046`, que já cercam a montagem.
