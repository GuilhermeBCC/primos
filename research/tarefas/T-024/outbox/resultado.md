---
id: T-024-RESULTADO
tipo_documento: estudo.registro_execucao
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-2
tarefa_id: T-024
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# T-024 — Resultado da execução

**Papel:** `montador-contexto` (ordem do despertar), executando dentro de bundle montado por
**outro** ator (`agente-1`, evento 000004). **Ator desta rodada:** `agente-2`.
**Ato executado:** ato 1 de `preparar-linhagem.js`, **com** `--destino`. O ato 2 (`aplicar`)
não é desta rodada.

## 1. O que foi medido

Antes de rodar qualquer coisa, os três digests pré-registrados pela montagem foram conferidos
e **os três bateram**:

| item | sha256 | bytes | confere |
|---|---|---:|:--:|
| `research/migracao/inventario-bruto/labs-a.jsonl` | `bc9d7b41441517cbe80129757bf9f7260b276c3b773432b2a7f21a3e78159fee` | 5809 | sim |
| `.../01_topologia_p_adica_kummer.md` | `8dccb7c6a398ed997bf02bbc095988428ffeebc70ee7c67a4b707586ebe27765` | 2417 | sim |
| `.../LOG_PESQUISA.md` | `34efda7f9b2838bfe94a2c3de27baf5053dec67f2d4f30c27513f4a505ae775d` | 2575 | sim |

Composição da lista, medida: 13 linhas, 2 `sim`, 11 `nao`, 0 `talvez`, 13 de 13 do mesmo lab.
Cópias congeladas em `bundle/arquivos/` **idênticas** às origens vivas, nas duas.

Comando executado, da raiz do repositório:

    node research/ferramentas/preparar-linhagem.js \
      --prefixo KUM \
      --lista research/migracao/inventario-bruto/labs-a.jsonl \
      --destino research/tarefas/T-024/outbox/linhagens \
      --ator agente-2

Saída: `2 documentos preparados`, `0 com declaracao de estado transcrita`,
`propriedade.md NAO foi tocado`.

Verificação pós-execução, arquivo a arquivo: `dest.endsWith(orig)` **true** nos 2 de 2, com
`LOG_PESQUISA.md` **inteiro**. IDs saíram exatamente como a montagem previu
(`KUM-01-topologia-p-adica-kummer`, `KUM-log-pesquisa`) — a ferramenta não mudou de
comportamento. `git status --porcelain`: nenhuma escrita em `obsidian/`,
`research/linhagens/`, `research/migracao/propriedade.md` ou `research/migracao/auditorias/`.

Detalhe integral em `outbox/auditoria-fidelidade-kum.md`.

## 2. Conflito da migração parcial de `LOG_PESQUISA.md` — o que foi feito

A classificação marca o arquivo `migrar=sim`, mas o `motivo` da mesma linha diz:

    "apenas a secao 'O que NAO fazer' (licoes com custo real) deve migrar; o resto e andaime
     do rito do loop, que esta sendo descontinuado."

Isso contradiz o critério de aceitação 2 desta tarefa e o invariante 1 da ferramenta, que
grava o arquivo inteiro. **Preparei o arquivo INTEIRO, verbatim**, pela leitura conservadora:
extrair o trecho seria decidir o que do legado sobrevive — curadoria que este papel não tem, e
que nenhum digest auditaria depois. Transcrever demais é reversível na fase seguinte;
transcrever de menos apaga o legado sem rastro. Ver seção 5 da auditoria.

## 3. Portão de precedência — resultado, e ele vincula

**`01_topologia_p_adica_kummer.md` NÃO é material inédito.** Ele é o **precursor do claim
`C-073`, CONFIRMADO desde 26/mai/2026** (densidade squarefree de trinomiais `D=3`, decaimento
sub-exponencial `O(N^-1.5)`, 41.6% para 1.5% em 12 escalas). O artefato correspondente é
`P-008_densidade_nula_multidimensional`, **arquivada**, com `Status: APROVADA PELO RED TEAM`.
O número bate: `41.61%` em `N=10` no documento transcrito.

**O red team já corrigiu a linguagem que o documento legado carrega.** O legado diz *decai
exponencialmente* e *comprovando o Teorema da Densidade Nula Multidimensional*; o red team
de `P-008` refutou o modelo exponencial simples (a taxa local cai de `0.0530` em `N=40` para
`0.0264` em `N=120`) e obrigou a suavização para *decaimento rápido sub-exponencial governado
por lei de potência `O(N^-1.44)`*, com a taxa algébrica como **conjectura numérica madura**,
não teorema.

**O texto foi transcrito verbatim, como está. Nada foi corrigido, anotado, promovido,
rebaixado ou reaberto.** Este parágrafo é o único registro que a rodada produz sobre isso, e
ele existe para que a preparação **não seja lida como descoberta nem como reabertura de claim
confirmado**.

Demais achados do portão, registrados e não tocados: `C-094` (`O(N^-0.415)`) está **sub-R3
(amarelo)** — fit empírico sem forma fechada, e o documento o cita com linguagem forte
herdada do "Artigo 2"; `C-093` está amarelo com ressalva de **atribuição** (Kummer 1852,
Legendre); `C-075` é citado pelo `LOG_PESQUISA.md` na lição 3. `RETRACTIONS.md` e `STATE.md`:
**zero** ocorrências de qualquer termo do lote. `cubefree`, `K-free`, `simplexo`, `p-adica`:
**0** ocorrências, busca por termo exato. **Ausência de precedente não prova originalidade.**

## 4. `OP-048` verificada e NÃO aplicável

`OP-048` (aberta) registra que `preparar-linhagem.js` filtra só por `migrar === "sim"` e não
filtra por lab nem por população. **Não morde aqui, e isso foi medido, não presumido:**
`labs-a.jsonl` é monopopulacional — 13 de 13 linhas apontam para o mesmo lab. Por isso
`--lista` apontou direto para a fatia bruta, sem lista derivada, ao contrário de `T-022` e
`T-023`.

## 5. O que NÃO foi medido, e o limite do que isto afirma

- **Os 11 arquivos `nao`** não entram nesta tarefa, não estão no bundle e não foram lidos.
  Não há decisão do dono pendente sobre eles (diferente de `T-022`, com os `talvez`);
- **Três arquivos do lab não são `.md` e nenhuma fatia de inventário os classifica** — a
  fatia só cobre `.md`. Registrado para que a ausência não seja lida como esquecimento;
  classificá-los é trabalho de `curador`, não desta rodada:

      obsidian/labs/crivagem_kummer_altas_dimensoes/codigo/script_multidimensional_kummer.py
      obsidian/labs/crivagem_kummer_altas_dimensoes/pesquisa/estado-operacional.json
      obsidian/labs/crivagem_kummer_altas_dimensoes/pesquisa/ledger.jsonl

- **O lab não tem objeto nem critério de encerramento declarados.**
  `research/labs/crivagem-kummer-altas-dimensoes/lab.md` registra que o legado não os declara.
  Foi inscrito no rito do loop em 30/jul/2026 com **zero ciclos concluídos**, e o próprio
  `LOG_PESQUISA.md` diz que o conteúdo científico é **anterior** a essa data. Formulá-los é
  pendência do `diretor`, **não minha**;
- esta rodada afirma **fidelidade de transcrição**, e nada além disso. Não afirma que o
  conteúdo transcrito é correto, novo, rigoroso ou classificado. A fase continua `preparada`,
  o legado continua autoritativo, e a procedência será reverificada contra o legado pelo
  `revisor-integrador` no segundo ato;
- os dois `<ID>.log.md` saem com `alvo`/`id` apontando para a outbox — **`OP-047`**, defeito
  conhecido do segundo ato, **não corrigido à mão** por instrução expressa.

## 6. PROPOSTA — a classificação expressa uma intenção de curadoria que nenhum papel executa

> Registrada aqui, em seção própria e nomeada, porque **o canal correto estava indisponível**:
> `OP-036` (aberta, sem decisão) registra que `agente-cientifico` seção 9.5 manda propor em
> `outbox/propostas.md` e nenhuma allowlist do repositório inclui esse arquivo — a desta
> tarefa também não, de propósito, porque a entrega é conferida contra ela e um
> `propostas.md` declarado e não escrito **bloquearia** a entrega. Isto é **proposta, não
> medição.** Não criei a oportunidade eu mesmo, e não a escondi dentro do texto de resultado.

**O que observei:** o campo `motivo` de `labs-a.jsonl` carrega, em pelo menos um caso,
instrução de **migração parcial** ("apenas a seção X deve migrar"). Nenhuma ferramenta do
fluxo implementa isso — `preparar-linhagem.js` grava o arquivo inteiro por invariante — e
nenhum papel do fluxo tem autoridade para extrair trecho, porque extrair é curadoria. O
resultado prático é que a intenção de curadoria **se perde silenciosamente**: o arquivo vai
inteiro, e nada no artefato preparado registra que alguém quis que só uma parte fosse.

**Por que vale fora desta pasta:** é uma classe de divergência entre a fatia de inventário e o
que o fluxo sabe executar, não um detalhe deste lab. Ela reaparece em qualquer lote onde o
classificador tenha escrito intenção de recorte no `motivo`.

**Decisão pendente, para quem mantém o fluxo** — não é minha, e não a tomei:

1. o `motivo` deve ser tratado como **não-normativo** (nota do classificador, sem efeito), e
   nesse caso o campo precisa dizer isso; ou
2. a migração parcial é um **ato próprio**, com ferramenta e papel próprios (curadoria
   pós-preparação, sobre o preparado inteiro, com rastro auditável) — e nesse caso
   `migrar=sim` com recorte no `motivo` deveria ser rejeitado pela própria fatia, não
   descoberto na execução.

Foi assim que `OP-048` nasceu no executor de `T-023`.
