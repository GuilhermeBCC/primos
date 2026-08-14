---
id: T-022-revisao-critica
tipo_documento: avaliacao.revisao_critica
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-14T17:40:00.000Z
atualizado_em: 2026-08-14T17:40:00.000Z
tarefa_id: T-022
papel: revisor-critico
ator: agente-1
avalia: T-022-resultado
veredito: devolver
---

# Parecer de mérito — T-022

**Postura:** tentei derrubar a entrega. Recomputei do disco tudo que ela afirma ter medido, e
regenerei os 8 documentos com a própria ferramenta para comparar byte a byte. O que segue é o
que sobreviveu e o que não sobreviveu. Não é endosso.

**Veredito.** A transcrição do **corpo** e a **proveniência** sobrevivem inteiras — 8/8 em
tudo que eu remedi, e os 8 preparados são **byte-idênticos a uma regeneração independente**.
O que não sobrevive é a palavra **fidelidade** no escopo em que a entrega a usa: o único bloco
do documento preparado que a ferramenta **escreve** em vez de transcrever desserve a origem em
**4 dos 8**, e nenhuma coluna da auditoria olha para ele. Um achado **bloqueante**, um
**substantivo**, um **menor**, uma **observação** sobre o fluxo.

**Nota de estado.** O defeito não é autoria do executor: é da ferramenta, e já estava
registrado como `OP-039` desde **13:57:48Z**, com `OP-042` registrando às **15:10:15Z** que o
`revisor-integrador` **reteve** a integração da linhagem CES exatamente por isto. O bundle de
T-022 foi montado às **15:34Z** e não traz nenhuma das duas (0 ocorrências em
`bundle/contexto.md` e em `manifesto-montagem.md`). O executor reproduziu um defeito conhecido
sem ter sido informado de que ele existia. Isso não apaga o achado — o artefato defeituoso é o
que seria integrado —, mas decide de quem é o conserto.

---

## 1. Contrato e execução — o que foi prometido × o que foi medido

`tarefa.md` traz `isencao_criterio_de_morte` (transcrição verbatim não falseia hipótese), então
o contrato executável são os **critérios de aceitação**. Confiro os oito, mais o que a entrega
afirma além deles.

| prometido | medido por mim | lacuna |
|---|---|---|
| corpo verbatim (`dest.endsWith(orig)`) arquivo a arquivo | **8/8** contra o legado vivo | nenhuma |
| digest SHA-256 da origem registrado e conferido | **8/8** contra o legado vivo **e** contra `bundle/arquivos/`; os 8 batem com `bundle/prova-contexto.md` | nenhuma |
| nenhum ID histórico renumerado | **8/8**, `B-002`…`B-005`, `N-001`…`N-004` | nenhuma |
| nenhum campo epistemológico no front matter | **8/8**, zero ocorrências dos cinco campos | nenhuma |
| nenhuma escrita em `obsidian/` | `git status --porcelain obsidian` vazio (3695 arquivos rastreados) | nenhuma |
| auditoria registrada | existe, na `outbox/`, com destino canônico declarado — o desvio está justificado e é correto | nenhuma |
| lista de trabalho filtrada | 3 controles pré-registrados batem; as 8 linhas são **verbatim** da bruta; 0 linhas de Mertens | nenhuma |
| superfície canônica intocada | `research/linhagens/icg/` não existe; 0 `ICG-` em `propriedade.md`; `research/migracao/auditorias/` sem arquivo novo | nenhuma |
| **"fidelidade de transcrição" (§6 do resultado, título da auditoria)** | o bloco de proveniência — a **única** parte não-verbatim do preparado — desserve a origem em **4 de 8** | **A1**, e a auditoria não tem coluna que a pudesse pegar (**A2**) |

Os oito critérios de aceitação **passam**. A conclusão publicada é maior que eles.

---

## 2. Achados

### A1 — `bloqueante`. Quatro dos oito preparados afirmam falsidade sobre a origem, no cabeçalho que o leitor lê primeiro

`preparar-linhagem.js` prepende um bloco de proveniência cuja última linha é
*"o original declara: …"*. Ela **não é transcrição** quando a origem não casa
`PADROES_DECLARACAO` (`preparar-linhagem.js:44-50`): vira a asserção fixa
*"nada sobre status ou rigor"*. Medido linha a linha nas 8 origens:

| preparado | o cabeçalho afirma | o que a origem declara | veredito |
|---|---|---|---|
| `ICG-B-005` | "nada sobre status ou rigor" | linha 5: `Nível: R1 — verificação numérica de teoremas conhecidos, sem alegação de originalidade` | **falso** |
| `ICG-N-002` | "nada sobre status ou rigor" | linha 7: `**Nível:** R1 exploratório` | **falso** |
| `ICG-N-003` | *"Validade: encerrada neste ciclo"* | linhas 7–9: `## Status` → `**INCONCLUSIVO por orçamento computacional; R1.**` | **parcial**: cita a linha subordinada e perde o veredito |
| `ICG-N-004` | *"Validade: encerrada neste ciclo"* | linhas 7–9: `## Status` → `**APOIO EXPLORATORIO AO BASELINE, com penalidade bruta de esparsidade; R1.**` | **parcial**: idem |
| `ICG-B-002` `ICG-B-003` `ICG-B-004` `ICG-N-001` | "nada sobre status ou rigor" | sem rótulo de declaração; `N-001` traz `**Postura:** presumir redescoberta; ausencia de fonte nao implica originalidade` (linha 7), que é declaração sobre **originalidade** | **defensável**, com ressalva em `N-001` |

Por que isto bloqueia, e não apenas encolhe escopo:

1. **É uma afirmação sobre o mundo, gerada e não transcrita.** O corpo verbatim preserva tudo;
   o cabeçalho **nega** o que o corpo afirma três linhas abaixo. Um revisor que classificar a
   partir do preparado lê "o original não declara rigor" onde o autor escreveu `R1 — sem
   alegação de originalidade`, e atribui rigor do zero contra uma declaração que existia. É a
   atribuição substituindo a transcrição, que é precisamente o que a fase `preparada` existe
   para impedir (`migracao-entidade.md`; `preparar-linhagem.js:14-18`, invariante 3).
2. **O segundo ato não pega.** `aplicar` reverifica **só o digest**
   (`preparar-linhagem.js:236-247`). Como o digest é o da origem e a origem não mudou, a
   integração passaria e gravaria a falsidade no canônico.
3. **Já existe precedente vinculante do mesmo eixo:** `OP-042` registra que o
   `revisor-integrador` **reteve** a linhagem CES por 3 de 13 com este mesmo defeito. Integrar
   ICG com 4 de 8 seria tratar o mesmo fato de dois modos em duas semanas.

**Menor conserto.** Não é repetir o lote nem re-executar nada: é **não integrar como está**.
O caminho mínimo é o de `OP-042` — consertar `PADROES_DECLARACAO` (`OP-039`), regerar os 8
preparados e integrar de uma vez. Os 8 são byte-idênticos a uma regeneração pela própria
ferramenta (§4), então regerar depois do conserto é determinístico e barato. **Escolher entre
isso e escalar ao dono é do `revisor-integrador`, não meu** (§8 do papel: ele aceita o parecer,
devolve a entrega, ou escala — e não pode rebaixar a severidade).

### A2 — `substantivo`. A auditoria conclui "fidelidade" medindo um eixo dos dois, e quatro das suas seis colunas não podem falhar

`auditoria-fidelidade-icg.md` §3 publica **"8 de 8 em cada coluna"**. Quatro dessas colunas são
verdadeiras por construção sempre que a ferramenta sai com código 0:

| coluna | pode reprovar? | por quê |
|---|---|---|
| `verbatim` | **não** | `prepararUm` relê o destino e lança `corpo nao preservado verbatim` antes de retornar (`preparar-linhagem.js:144-146`) |
| `campo epist.` | **não** | o front matter é literal fixo de 7 chaves no código (`:117-125`); nenhum dos 5 campos pode aparecer |
| `digest declarado` | **quase não** | o prefixo foi escrito pela ferramenta a partir da leitura que ela mesma fez, minutos antes |
| `ID histórico` | fracamente | determinístico em `idPara`; só divergiria se o nome do arquivo não casasse a regex |
| `= congelado` (vivo × `bundle/arquivos/`) | **sim** | teria reprovado se o legado tivesse mudado entre montagem e execução — é medição real |
| controles pré-registrados da lista | **sim** | pré-registrados **antes** da medição; é a melhor parte da entrega |

A auditoria-precedente que a entrega toma como padrão nomeia **dois** eixos mecânicos, não um:
`ctb-preparada-2026-08-05.md` §4 fecha com *"o passo 3 fica comparável em dois eixos mecânicos:
corpo idêntico e transcrição fiel"*, e é exatamente ali que a distinção *transcrever ≠ atribuir*
é estabelecida. O segundo eixo — transcrição fiel — **não tem coluna** nesta auditoria. É por
isso que ela pôde publicar 8/8 sobre um lote com 4 cabeçalhos defeituosos.

**Menor conserto.** Estreitar o escopo declarado: o que está medido é **fidelidade de corpo e
de proveniência**, não "fidelidade de transcrição"; e acrescentar a coluna que falta
(`declaração do cabeçalho × declaração da origem`), que é a única capaz de reprovar o que o
resto não alcança.

### A3 — `menor`. Os dois `migrar=talvez` estão no objetivo da tarefa, e a pendência não tem canal

O objetivo em `tarefa.md` nomeia **10** documentos: *"8 marcados migrar=sim e 2 marcados
talvez, estes ultimos dependendo de decisao do dono"*. A decisão de não preparar `B-006` e
`N-005` está certa e bem justificada (`resultado.md` §3) — a ferramenta filtra
`migrar === "sim"` por construção, e a autoridade é do dono. Mas a pendência existe **só**
dentro de `outbox/resultado.md`. Nenhuma oportunidade, nenhum item de fila, nada em
`DECISOES-PENDENTES.md`. Quando T-022 fechar, o item de escopo termina em silêncio, e quem
retomar o lab recomeça a pergunta do zero — o mesmo desperdício que `DESPERTAR.md` §5.5
descreve para bloqueio sem achado.

**Menor conserto.** Um registro fora da pasta que ponha a decisão diante do dono. Não é
trabalho novo: é o mesmo achado, num lugar onde alguém o encontre.

### A4 — `observação`. Defeito conhecido da ferramenta obrigatória não chegou ao executor

`OP-039` (13:57:48Z) e `OP-042` (15:10:15Z) precedem a montagem do bundle (15:34Z) e descrevem
o defeito da ferramenta que a `tarefa.md` **manda** usar. Zero ocorrências das duas em
`bundle/contexto.md` e em `manifesto-montagem.md`. É a terceira instância de `OP-028`, e a
primeira em que o que faltou não foi um documento de medição, mas o registro de um **defeito
conhecido do instrumento**. Registrado como extensão datada em `OP-028` — não abri OP nova.

---

## 3. Explicação rival

**A explicação mais barata para "8 de 8 em cada coluna" não é que a preparação foi fiel: é que
quatro das seis colunas medem invariantes que a própria ferramenta já lança exceção para
garantir.** Uma verificação que não pode reprovar não é evidência de que nada está errado — é
o mesmo padrão que o §3 do papel chama de tautologia, transposto de fórmula para auditoria: os
dados batem porque o objeto medido não pode divergir, não porque foi conferido.

Ela **não foi excluída** pela entrega, e é ela que explica o resultado observado: as duas
colunas que **podiam** reprovar (vivo × congelado, e os controles pré-registrados da lista) são
justamente as que exigiram medição de verdade — e passaram. A única dimensão fora do alcance da
ferramenta é a que ninguém mediu, e é onde está o defeito. A rival explica o 8/8 **e** o A1 de
uma vez; a leitura da entrega explica só o 8/8.

Isto não é acusação de má-fé: o roteiro auditado é o herdado de `ctb-preparada`. É o roteiro
que confere o que é fácil conferir.

---

## 4. O que não caiu

Ataquei e não derrubei. Tudo abaixo é recomputação minha, do disco, hoje:

- **corpo verbatim** — `dest.endsWith(origem)` byte a byte contra o legado vivo: **8/8**;
- **os 8 preparados são byte-idênticos a uma regeneração independente** que fiz chamando
  `prepararUm` com a lista da própria entrega: nenhuma edição à mão, nenhum conteúdo
  contrabandeado entre cabeçalho e corpo. O acréscimo é só o bloco de proveniência, 716–738
  bytes. Isto é mais forte do que a entrega chegou a afirmar, e é o que torna o conserto de A1
  determinístico;
- **digests** — SHA-256 das 8 origens recalculado agora bate com o declarado no preparado,
  com a cópia congelada em `bundle/arquivos/` e com `bundle/prova-contexto.md`: **8/8, três
  vezes**;
- **IDs históricos** — nenhum renumerado: **8/8**;
- **campos epistemológicos** — zero, nos 8;
- **lista derivada** — sha256 `110962e4…`, 5200 bytes, 8 linhas; origem bruta `657d5976…`,
  19115 bytes, 31 linhas; **as 8 linhas são idênticas às da bruta** (não reescritas); **0**
  linhas de `mertens_oscilacao_segunda_ordem`. A contagem da bruta confere com o escopo:
  8 `sim`, 2 `talvez`, 1 `nao` para `informacao_crivo_gaps`. **O conflito (a) foi detectado,
  pré-registrado e resolvido corretamente — sem isso, 7 documentos de outro lab teriam entrado
  sob o prefixo ICG**;
- **isolamento de escrita** — `git status --porcelain obsidian` vazio;
  `research/linhagens/icg/` inexistente; **0** ocorrências de `ICG-` em `propriedade.md`;
  `research/migracao/auditorias/` sem arquivo novo. A entrega ficou dentro da outbox, e o
  desvio da auditoria (que `tarefa.md` mandava escrever no canônico) foi resolvido do modo
  certo: fica na outbox declarando `destino_canonico_pretendido`;
- **o limite declarado em §6 do resultado** — que a entrega não afirma correção científica,
  validação nem originalidade, e que o legado continua autoritativo — está correto e é o
  enquadramento certo;
- **material retratado** (`R-04`…`R-08`) transcrito verbatim, sem virar enunciado ativo:
  confere;
- **`propostas.md`** — não existe na outbox, então não há proposta minha a confirmar ou
  recusar. Não é omissão do executor: `OP-036` já registra que nenhuma das 10 outboxes tem o
  canal.

**A1 não invalida a transcrição.** Invalida o cabeçalho de 4 documentos e a palavra
"fidelidade" no escopo em que foi publicada. O trabalho de fundo está feito e é reaproveitável
inteiro.

---

## 5. Oportunidades

Nenhuma OP nova. As três que este parecer produziria já existiam, e o schema é explícito:
evidência nova sobre oportunidade existente entra **no documento existente**.

- **`OP-039`** (defeito do transcritor) — **estendida** com a medição que fiz sobre a
  superfície canônica inteira: **33 de 374** preparados já integrados dizem "nada sobre status
  ou rigor" contra origem que declara — 8,8% do corpo certificado, em `ccl` (20), `ipr` (7),
  `psq` (4), `prp` (1) e `shd` (1) — mais os 4 de 8 de ICG. O passivo não está contido nas
  migrações pendentes: já está gravado no canônico, e consertar a ferramenta não recompõe
  sozinho os 33 blocos;
- **`OP-042`** (integração de CES retida pelo mesmo motivo) — sem alteração; é o precedente que
  A1 invoca, e o desfecho de ICG deveria ser o mesmo;
- **`OP-028`** (oportunidade de processo sem rota até o montador) — **estendida** com a
  terceira instância, medida em A4;
- **`OP-044`** — aberta por mim neste parecer e **encerrada como duplicata de `OP-039`** assim
  que terminei a busca na fila. Fica o rastro: a busca de duplicata veio depois da criação, e
  esse foi meu erro nesta rodada.
