---
id: T-217-resultado
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-217
ator: agente-3
criado_em: 2026-10-04
atualizado_em: 2026-10-04
---

# T-217 — resultado: o ato `aceita → encerrada` fora da origem escrito para o `revisor-integrador`, com três provas e três vedações

**Estado de execução: `passou`**, no sentido estrito: o texto foi escrito na lista autorizada, o
critério de morte (1) não disparou na etapa 0, a catraca e o preflight passaram antes e depois,
e a prova de aplicação designa um papel e um artefato existente para cada uma das seis
oportunidades. **Não** significa que a norma vale: é norma de nível 2 (`DEC-010`) e só vale
depois do parecer do `revisor-critico` e da conformidade do `revisor-integrador`. Nenhuma
oportunidade foi encerrada nesta tarefa.

Executor: `agente-3` (papel `zelador`), etapa 0 e execução pelo mesmo ator. Bundle
`bundle:f58a8ceb-0801-46b6-b17d-77144cd984b3` (`totalBytes` 583003, saida JSON de `node research/ferramentas/montar-contexto.js build --task-dir research/tarefas/T-217 --manifest research/tarefas/T-217/manifesto-montagem.md`). Data local 2026-10-04
(UTC 2026-10-05T02:4xZ).

## 0. Etapa 0 — o critério de morte (1) não disparou

Comando: `grep -n -i "encerr" research/governanca/papeis/*.md research/governanca/PAPEIS.md research/governanca/protocolos/oportunidades.md` (exit 0, 22 linhas por `wc -l`, salvo no scratchpad da rodada como `antes-criterio1.txt`).

As únicas linhas sobre encerrar **oportunidade** eram:

- `revisor-integrador.md:89` e `:91` — `oportunidades.js encerrar` no caso da oportunidade de
  **origem** da tarefa que o integrador conclui;
- `oportunidades.md:95` — os estados, sem aresta `aceita → encerrada`;
- `oportunidades.md:102` — "`encerrada` exige apontar o que a resolveu", sem dizer quem;
- `oportunidades.md:115` e `:137` — `sem_desfecho` e o degrau das bloqueadas.

As demais (`curador.md:35,62,76`, `diretor.md:44,74,79,112,115,119`, `PAPEIS.md:50,52,57,78,96`,
`revisor-integrador.md:154`, `zelador.md:180`) são encerramento de **lab**, de linha
científica ou de rodada. Nenhum texto vigente atribuía a um papel o encerramento de
oportunidade `aceita` fora da origem: a lacuna era de norma, não de leitura.

Linha de base:

- `node research/ferramentas/catraca-normativa.js` → exit 0, `[CATRACA] PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos`;
- `npm run research:preflight` → exit 0, `[RESEARCH] PASSOU: 7091 documentos, 7091 IDs`.

## 1. A escolha: saída 2 (revisor-integrador), e a leitura que a sustenta

Escolhida a saída 2 de `Z-091`, a que o planejador nomeou. A leitura que sustenta (a), (b) e
(c) do contrato foi conferida no bundle e não foi derrubada:

- (a) `planejador.md` §1 diz que o planejador não tem acesso ao resultado da pesquisa e não
  deve pedir. Encerrar fora da origem é ler o artefato resolvedor contra o critério da OP, e a
  prova (ii) exige rodar um comando sobre esse artefato. Dar o ato ao planejador contradiria a
  postura do próprio papel. A prática de 106 encerramentos como `planejador` (medição de
  `Z-091`) é o que a norma nova **para** de autorizar, não o que ela confirma;
- (b) `curador.md:75` proíbe concluir, e o papel tem postura de exceção e um ato só (citação
  do comentário `Z-044` em `retrospectiva.js`, por `Z-091`). A saída 3 reescreveria o papel;
- (c) conferir artefato contra critério é o eixo de conformidade, e o integrador já lê outbox
  e oportunidade no mesmo passo (item 10). O ato fora da origem é o mesmo comando, aplicado a
  outra oportunidade.

## 2. O texto escrito (diff integral em `outbox/tabelas/instalacao-diff.txt`)

Diff contra `HEAD` = `2eb42c40`, cujos blobs dos seis arquivos batem com o sha256 medido na
etapa 0 (`git show HEAD:<arquivo> | sha256sum`). `git diff --stat` nos seis arquivos: 53
inserções, 4 remoções.

| arquivo | sha256 antes | sha256 depois | mudança |
|---|---|---|---|
| `research/governanca/papeis/revisor-integrador.md` | `5d9c215a03ffd5fb18944d9743c24905dcd76799ada11ccef698906bd5cf9da1` | `10e3a28e0dbe2062632443d8c255f3f7f9e1240095b07f488b3f0276a6009dbb` | bloco novo depois do caso "a oportunidade foi resolvida" do item 10 (linhas 94-128 por `grep -n`): o ato, o comando, as três provas, as três vedações; `atualizado_em` |
| `research/governanca/protocolos/oportunidades.md` | `90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203` | `7ec6767b47386bef7e17a34b58fce39b7b18407553b95c96edd8bf698f127b0d` | §5: aresta `aceita → encerrada` na linha de estados; item novo nomeando o `revisor-integrador` como único papel, resumo das provas e vedações, Wikilink ao papel; `atualizado_em` |
| `research/governanca/PAPEIS.md` | `f19be1a434f4bf73d34425a8f345bb429136c6e26601085ebae932a6c5b0a6a2` | `99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335` | §6 "Faz": uma linha com o ato; `atualizado_em` |
| `research/governanca/papeis/revisor-integrador.log.md` | `78faabbc835c1ab1dafa1bdd420a4181f2cb16331e1352cfcb3d0cb55a935940` | `d5c37d4059624b59cbcde122f7652ebdffddd7a276b50bb8d1960972240acf3b` | entrada 17 (`historico.js registrar`) |
| `research/governanca/protocolos/oportunidades.log.md` | `916014e1ec688440fc082e3b9060d96b3f3b66343a5d178de19ca3bde06ffa30` | `a2e70fbb075a44c7e4748693928e88b047355b04d6c404764c0443bd31e90829` | entrada 7 |
| `research/governanca/PAPEIS.log.md` | `5fe8679b7e0552cbdee4e2b38689f11414e960dcc61a6a4d466186d233a04357` | `f3a07c12530a89d935f86376b34c0ad45a5887cf4ce4cac72fbac66a5d5d5542` | entrada 19 |

As três provas, como estão no papel: (i) o artefato existe no repositório no instante do ato
(caminho, evento ou commit que `ls`/`git cat-file -e` encontra; texto livre não é artefato);
(ii) o `--motivo` nomeia o comando que reconfere ali o critério da própria OP e a saída dele —
conferência de outro ator é roteiro, não prova; (iii) quem encerra não produziu o artefato, e
o `--motivo` nomeia os dois atores.

As três vedações: tarefa derivada em curso (a que **declara** a OP como origem; tarefa que só a
cita não é derivada — `T-217` cita as seis e não é derivada de nenhuma); critério satisfeito
só por leitura; trocar o rótulo de OP que nada resolveu (sem criar `aceita → recusada`).

Escopo do diff (critério de morte 3): `git status --short -- research/governanca AGENTS.md research/ferramentas/oportunidades.js` lista só os seis arquivos acima. `AGENTS.md`, `escalada-ao-dono.md`, `DEC-*` e `oportunidades.js` não aparecem.

## 3. Prova de aplicação — o texto aplicado às seis oportunidades

Leitura do texto aplicada ao caso, **não** execução do ato. Estados por `grep -m1 '^estado:'`
em 2026-10-04: as seis estão `aceita` (`OP-818` dizia `OP-817` `aberta` em 2026-10-04; hoje é
`aceita`). Nomes dos eventos (`000011-tarefa-reescopo.md`, `000020-tarefa-transicao.md` de T-082; `000015-tarefa-transicao.md` de T-066) por `ls research/tarefas/T-0NN/eventos/`. Artefatos conferidos por `ls` e `git cat-file -e HEAD:<caminho>`: todos `ok`.
"Tarefa derivada" por `grep -l "OP-NNN" research/tarefas/T-*/tarefa.md`: só citam (`T-082`
concluida, `T-072` concluida, `T-163` concluida, `T-217` executando); nenhuma declara a OP como
origem em curso, então a vedação 1 não alcança nenhuma das seis.

| OP | papel designado | artefato que o ato teria de apontar (existe?) | produtor do artefato (prova iii) | comando que reconferiria o critério da OP (prova ii) |
|---|---|---|---|---|
| OP-276 | revisor-integrador | `research/tarefas/T-082/eventos/000011-tarefa-reescopo.md` e `research/tarefas/T-082/tarefa.md` (ok/ok) | `agente-4` (`ator` do evento 000011) | `grep -c "calculo que apenas reproduz a coluna 3 nao atravessa este criterio (OP-276)" research/tarefas/T-082/tarefa.md` → `1` hoje; e `grep motivo` no evento 000011 para a pergunta da taxa |
| OP-281 | revisor-integrador | os mesmos de OP-276 (ok/ok) | `agente-4` | `grep -c "particao de (10)" research/tarefas/T-082/tarefa.md` → `0`; `grep -c "nao usar como entrada a particao" research/tarefas/T-082/tarefa.md` → `1` |
| OP-313 | revisor-integrador | `research/tarefas/T-066/eventos/000015-tarefa-transicao.md` e `research/tarefas/T-066/outbox/resultado.md` §0 (ok/ok) | `agente-1` (`ator` do evento 000015) | recontar as oito linhas sob uma regra única de nível a partir do `resultado.md` de T-066 e conferir que o total fica `< 6` (Z-091 leu 2 de 8 e 3 de 8; o encerrador roda de novo). T-066 está `bloqueada`, não derivada de OP-313: vedação 1 não alcança |
| OP-371 | revisor-integrador | `research/zeladoria/Z-090-o-conserto-de-op-371-foi-entregue-como-copia-e-diff-na-outbo.md` e `research/ferramentas/retrospectiva.js` no commit `5ba23e94` (ok/ok) | `agente-3` (`ator_fechamento` de Z-090): **o encerrador não pode ser agente-3** | o replay as-of de RES-T-072 com a mediana sobre a janela de 24/ago, e `emitir()` sobre janela com destravamento em lote. `Z-091` registra que o 2º ponto só foi coberto por **leitura** de `EMITEM` (linha 794): pela vedação 2, sem esse comando rodado a OP fica `aceita` |
| OP-810 | revisor-integrador | `research/oportunidades/OP-408-a-guarda-de-sha256-do-bundle-congela-o-fonte-compartilhado-i.md`, nota datada na Decisão (linha 105) (ok) | `planejador-g1` | `grep -m1 '^estado:'` em OP-408 → `aceita` (critério de morte de OP-810 não disparou) e `grep -n "Nota do planejador, 2026-10-02"` em OP-408 → linha 105 |
| OP-817 | revisor-integrador | `research/tarefas/T-082/eventos/000020-tarefa-transicao.md` (conformidade) e, depois, as entradas de `encerrar` de OP-276 e OP-281 (o evento existe; as entradas ainda não) | `agente-1` (`ator` do evento 000020) | o mesmo par de `grep` de OP-276/OP-281 sobre `T-082/tarefa.md`; OP-817 só fecha depois das duas |

Exatamente um papel por linha: o texto diz "de nenhum outro papel". Nenhuma linha permite
encerrar sem as três provas: OP-371 mostra a vedação 2 em uso, e a coluna de produtor mostra a
prova 3 recusando um ator concreto.

**`OP-408` fica fora** da tabela, como manda o passo (3): o critério de morte dela disparou pela
letra (nota de `planejador-g1`), e `encerrada` afirmaria que algo a resolveu. O texto novo **não
resolve** esse caso — e o veda expressamente (vedação 3). Busca de oportunidade existente:
`grep -l -E "aceita -> recusada|aceita → recusada" research/oportunidades/OP-*.md research/zeladoria/Z-*.md` acha só `OP-408` e `Z-091`. Registrada **`OP-827`**.

## 4. Depois

- `grep -n -i "encerr"` (mesmo comando de §0): o ato aparece atribuído a um papel só, em
  `revisor-integrador.md:94-128`, `oportunidades.md:95,104-111` e `PAPEIS.md:190`;
- `node research/ferramentas/catraca-normativa.js` → exit 0, `[CATRACA] PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos`;
- `npm run research:preflight` → exit 0, `[RESEARCH] PASSOU: 7095 documentos, 7095 IDs` ([hipotese] a diferença de 4 para a linha de base viria de `OP-827`, `OP-828`, `Z-092` e deste resultado; não medi a decomposição, e outro ator rodava em paralelo).

## 5. Achados registrados

- **`OP-827`** — rótulo de `OP-408` (aceita com critério de morte disparado; não há
  `aceita → recusada`). Norma de nível 2, `papel_alvo: planejador`.
- **`Z-092` → promovido a `OP-828`** — o ato escrito não tem gatilho: lendo
  `research/ferramentas/despertar.js:84`, o campo `oportunidades` da ordem só leva OP `aberta`,
  então as seis `aceita` não chegam a nenhuma ordem de integrador. Por **leitura** da linha, não
  por execução. Promovido (não resolvido) porque o conserto depende de a norma ser julgada, e
  porque nasceu desta rodada (zelador.md §5).

## 6. O que NÃO foi medido

- não rodei o comando de nenhuma das seis linhas como ato; os `grep` de OP-276/281/810 acima
  foram rodados e saíram como escrito, mas a recontagem de OP-313 e o replay de OP-371 **não**;
- não medi se as 41 linhas `sistema` de encerramento (Z-091) vêm de ferramenta automática que
  "de nenhum outro papel" contrariaria; o texto fala de **papel**, e uma ferramenta que encerre
  sozinha fica fora dele;
- não alterei `oportunidades.js`: a ferramenta continua aceitando qualquer `--papel` e
  qualquer `--artefato` de 3+ caracteres (lendo `encerrarOportunidade`, linhas 378-412). Exigir
  em código é nível 1 e outra tarefa; não registrei oportunidade para isso porque `OP-828`
  (gatilho) é pré-requisito e a mesma tarefa pode decidir a guarda;
- `outbox/tabelas/` só tem o diff: as saídas brutas de catraca, preflight e grep ficaram no
  scratchpad da rodada e estão transcritas aqui.
