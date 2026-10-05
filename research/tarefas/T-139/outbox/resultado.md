---
id: RES-T-139
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-139
ator: agente-4
criado_em: 2026-08-31
atualizado_em: 2026-10-05
---

# RES-T-139 (rodada de conserto) — 61 de 80 claims têm forma executável; 30 de 80 têm forma executável e artefato citado com nome presente em disco

**Estado de execução: `passou`**, com uma anomalia declarada na §5. `passou` quer dizer só que o
critério pré-registrado foi cumprido, não que a classificação esteja certa. A entrega de
2026-08-31 (executor `arquiteto`) está congelada no bundle e é citada aqui como **RES-T-139 v1**.
Este arquivo a substitui na outbox.

## 0. Papel e contexto

Montador e executor: `agente-4` (etapa 0 e execução do papel `agente-cientifico`), bundle
`bundle:89146c4f-dc96-457d-b015-7517d89cb703`. Conferi os 46 `frozen_sha256` de
`prova-contexto.md` com `sha256sum -c`: 46 OK, 0 falhas. A rodada existe por `RC-T-139` achado 1 e
`OP-560`: a v1 não publicou a lista de IDs. O evento `000010` pediu três coisas: aplicar sem ajuste
a regra da §1 da v1, gravar `outbox/tabelas/classificacao-80.csv` e recontar a partir do CSV.

## 1. A regra, antes dos números

**Regra:** é a §1 da RES-T-139 v1, copiada sem mudança. `igualdade`: dois lados calculáveis ligados
por `=`, "vale" ou "é dado por". `limiar`: um lado calculável comparado a um número ou a uma ordem de
grandeza. `contagem`: uma quantidade sobre um conjunto declarado. `sem_forma`: o predicado principal
é qualitativo. Para a coluna do dado, a pergunta é se o artefato nomeado na célula `Evidência`
existe em disco, procurado pelo nome do arquivo.

**Como a regra foi aplicada:** está em `tabelas/preregistro-aplicacao.txt`
(sha256 LF `7f5dc2ba2bbf…d52725`), escrito às 15:51:39Z, antes de qualquer rótulo e de qualquer
contagem. Resumo:
- F2: quando um enunciado tem parte executável mas o predicado principal é qualitativo, vale o
  predicado principal. A v1 fez assim em C-078 e C-108.
- F3: quando há várias asserções executáveis de tipos diferentes, vale a primeira na ordem de
  leitura.
- D1 a D5: a coluna do dado é calculada por código. Um "artefato" é qualquer token com forma de nome
  de arquivo. O claim conta como `existe` quando pelo menos um desses nomes aparece no inventário.

**Uma leitura fixada durante a passada, e declaro isso.** No primeiro caso ambíguo (C-001,
`R_k → 2`), fixei como separar `igualdade` de `limiar`, e usei a mesma leitura nos 80:
- `=`, "vale" ou "é dado por" ligando a uma expressão ou a um valor exato → `igualdade`;
- `≈`, `→`, `~`, `<`, `≤` ou `O(·)` comparando com um **número** → `limiar`;
- `→` comparando com uma **expressão** (C-100, C-101, C-105) ou com uma distribuição (C-015,
  C-018, C-050) → `igualdade`, porque os dois lados são calculáveis;
- quantidade sobre um conjunto, inclusive `=0` sobre um conjunto declarado (C-002) → `contagem`.

Essa leitura foi fixada antes de qualquer contagem, mas **depois de eu ter lido a lista dos 80
enunciados**. É exatamente a fronteira que o ramo (a) vigia. Ver §6.

## 2. A tabela cruzada (gerada por `node outbox/codigo/dado.js .` a partir de `tabelas/classificacao-80.csv`)

| forma | existe | citado, ausente | sem artefato citado | total |
|---|--:|--:|--:|--:|
| `igualdade` | 11 | 7 | 6 | **24** |
| `limiar` | 10 | 4 | 10 | **24** |
| `contagem` | 9 | 2 | 2 | **13** |
| `sem_forma` | 6 | 5 | 8 | **19** |
| **total** | **36** | **18** | **26** | **80** |

Nenhum claim cita `.log.md`, então a coluna `nao_conferivel` ficou com 0 linhas. Para a coluna (ii)
da tarefa: `sim` = 36, `nao` = 44.

**IDs por célula:**

- igualdade × existe (11): C-011 C-074 C-075 C-109 C-060 C-061 C-068 C-070 C-091 C-100 C-101
- igualdade × citado_ausente (7): C-015 C-079 C-080 C-082 C-097 C-099 C-065
- igualdade × sem_artefato (6): C-013 C-018 C-106 C-034 C-050 C-105
- limiar × existe (10): C-001 C-077 C-081 C-033 C-040 C-043 C-062 C-064 C-072 C-073
- limiar × citado_ausente (4): C-083 C-085 C-031 C-094
- limiar × sem_artefato (10): C-003 C-004 C-010 C-014 C-016 C-076 C-110 C-111 C-051 C-067
- contagem × existe (9): C-017 C-019 C-086 C-087 C-088 C-089 C-112 C-041 C-071
- contagem × citado_ausente (2): C-095 C-098
- contagem × sem_artefato (2): C-002 C-045
- sem_forma × existe (6): C-108 C-020 C-032 C-042 C-090 C-093
- sem_forma × citado_ausente (5): C-078 C-084 C-096 C-030 C-092
- sem_forma × sem_artefato (8): C-012 C-107 C-021 C-044 C-046 C-063 C-066 C-069

**Os dois números principais:**
- **forma executável: 61 de 80.**
- **forma executável e artefato com nome presente em disco: 30 de 80** (11 + 10 + 9).
- Dos 30, os nomes de C-074 e C-075 só existem dentro de bundles congelados de outras tarefas
  (coluna `so_em_bundle`). O mesmo vale para C-093, que é `sem_forma`.

**Arquivos:**
- `tabelas/classificacao-80.csv` (sha256 LF `89cefea3…ae4d3b4`): 80 linhas. As colunas pedidas
  `id,forma,dado` vêm primeiro; depois vêm `so_em_bundle`, `nao_conferivel_log`, os nomes citados e
  os nomes encontrados.
- `tabelas/forma-80.csv` (`5ef350f8…71db5a`): o rótulo de forma, com uma nota por claim.
- `codigo/dado.js` (`dc407517…3dd87d`; envolvido em `medir()` exportada depois da primeira execucao, por exigencia do portao `CODIGO_SEM_INTERFACE`, com CSV e saida conferidos byte a byte por `cmp`).

## 3. Divergências contra a v1, declaradas e não ajustadas

| quantidade | v1 (2026-08-31) | esta rodada | RC-T-139 (2026-09-01) |
|---|--:|--:|--:|
| forma executável / sem_forma | 60 / 20 | **61 / 19** | — |
| igualdade / limiar / contagem | 32 / 11 / 17 | **24 / 24 / 13** | — |
| existe / citado ausente / sem artefato | 9 / 42 / 29 | **36 / 18 / 26** | 7 / 40 / 33 (47 citam) |

- **Forma.** O total executável quase não se mexe (60 → 61), mas a distribuição entre os tipos muda
  muito: 8 claims saem de `igualdade` e 13 entram em `limiar`. A v1 não tem lista por ID, então não
  dá para dizer quais claims mudaram. A causa mais provável é a leitura da §1: v1 parece ter tratado
  "→ número" e "≈ número" como igualdade, e eu tratei como limiar. Isso é inferência sobre a v1, não
  medição. **Conclusão: a fronteira entre igualdade e limiar não é reprodutível pela regra escrita.**
  É a rival de RC-T-139 numa forma mais estreita.
- **Dado.** Há três causas possíveis, e a entrega não separa nenhuma delas: (i) tempo — a v1 mediu em
  31/ago e o inventário é de 05/out; (ii) instrumento — o critério de "artefato" da v1 não foi
  publicado; (iii) homonímia — o inventário só guarda o nome base. A §5 mostra que (i) é real para
  pelo menos 4 nomes.

## 4. Casos difíceis — 25 de 80 (coluna `caso_dificil=1` em `forma-80.csv`)

- **F2 decidiu (o predicado principal é qualitativo, mas há parte executável):** C-108, C-021,
  C-078, C-096. C-096 é o caso mais duro: "supera a barreira" é literalmente um exemplo de
  `sem_forma` na §1, e mesmo assim "distingue Rook L₂(4) de Shrikhande" é uma asserção executável.
- **F3 decidiu (vale a primeira asserção):** C-099 (`n*₃=11` vem antes de "16 pares").
- **Dois lados calculáveis sem número como alvo (distribuição ou expressão):** C-015, C-018, C-050,
  C-100, C-105.
- **Conjunto declarado só de forma vaga:** C-002, C-045, C-086, C-089, C-112. Em C-112 o conjunto é
  infinito em `k`.
- **Fora dos três tipos, embora testável:** C-030 ("infla"), C-032 (monotonia), C-069 ("não
  comprimem"), C-092 ("menor variância"). Os quatro foram para `sem_forma`.
- **Outros:**
  - C-003: a cadeia termina em `C_k~k log k`.
  - C-031: "sub-Poisson" é lido como dispersão < 1.
  - C-051: ordem de crescimento.
  - C-064: lista de propriedades.
  - C-068: "dobra linearmente" é lido como mapa linear.
  - C-107: descreve uma ferramenta.

Estes 25 são o alvo natural da segunda leitura que `OP-547` pede. Agora ela tem um CSV contra o qual
rodar.

## 5. Anomalia: quatro artefatos "fora da árvore" aparecem fora de bundle no inventário de 05/out

**O que se esperava:** RC-T-139 (01/set) mediu com `find` que `auditoria_r_crivo.cpp`,
`np_cm_transition.cpp`, `termometro_m2.cpp` e `frente_a_nicolas.cpp` não estavam no disco. Usei essa
medição como controle negativo em `dado.js`.

**O que se observou:** o controle **falhou** na primeira execução. O inventário congelado traz:

| nome | n_total | n_fora_de_bundle |
|---|--:|--:|
| `auditoria_r_crivo.cpp` | 3 | 1 |
| `np_cm_transition.cpp` | 2 | 1 |
| `termometro_m2.cpp` | 1 | 1 |
| `frente_a_nicolas.cpp` | 1 | 1 |

Fonte: as linhas 2581, 3548, 4192 e 3186 de `bundle/instrucoes.md`, conferidas por `grep -n`.

**Por que é estranho:** a §3 da v1 e a proposta que virou `T-144` partem da premissa de que esses
arquivos saíram da árvore.

**O que fiz:** o parser leu certo, porque as linhas estão no bloco. Por isso retirei esse controle do
portão e passei a imprimi-lo como observação (comentário no próprio `dado.js`). No lugar dele entrou
um controle que o inventário sustenta: `c5_frobenius_verify.js` com total 2 e 0 fora de bundle, que
bate com o achado 4 de RC-T-139 (T-075 e T-095).

**O que distingue bug de fenômeno, e que eu não posso rodar daqui:** procurar os caminhos (`find`
pelos quatro nomes) e ver o `git log` de quem os criou. `T-144` é candidata, mas isso é hipótese.
Registrado como proposta de oportunidade em `propostas.md`.

**Ruído do extrator D1, sem efeito nos rótulos:** os tokens `..P` (C-078) e `2.2s` (C-081) casaram
como nomes. C-078 continua `citado_ausente` por causa de `pattern_search.js`, e C-081 continua
`existe` por causa de `MED-C081…md` e `omega-paley-exato.c`.

## 6. Critério de morte, ramo por ramo

| ramo | veredito |
|---|---|
| (a) REGRA DEPOIS DO DADO | **Não disparou, mas está na fronteira, e eu a nomeio.** A §1 não mudou, o pré-registro de aplicação veio antes de qualquer rótulo, e nenhuma contagem foi vista antes de todos os 80 rótulos estarem escritos (o `forma-80.csv` foi gravado inteiro antes da primeira execução de `dado.js`). Mas a leitura igualdade/limiar da §1 foi fixada durante a passada, depois de eu ler os enunciados, e a cláusula "outra pessoa aplica e chega ao mesmo lado" **não se sustenta** nessa fronteira: a v1 e esta rodada divergem em pelo menos 8 claims. Cabe ao `revisor-critico` decidir se isso é falha da regra (a) ou um limite declarado. |
| (b) OTIMISMO SEM DADO | **Não disparou.** As duas colunas estão separadas, e as 31 executáveis sem artefato presente aparecem com seus IDs. |
| (c) "NÃO VALE" É RESULTADO | Não se aplica no sentido forte. Ver §7. |

## 7. Recomendação

**Construir só um subconjunto, e não a linguagem geral.** O que sustenta:
- 61 de 80 têm forma executável, mas a fronteira entre os tipos não é reprodutível (§3). Uma
  gramática geral construída sobre esses tipos herdaria essa ambiguidade.
- `contagem` (13) e `igualdade` com expressão explícita são os tipos menos ambíguos. Os 9 de
  contagem × existe e os 11 de igualdade × existe somam **20 claims avaliáveis hoje pela proxy**.
- Para `limiar` com escala, já existe gramática: o bloco `PADROES` de `auditar-escala.js`, lido no
  bundle (linhas 93–100), extrai grandezas da prosa. A `T-145` já cobre essa extensão. Não li a
  execução dela.

O que enfraquece:
- (1) O 36 é teto de proxy de nome base (§3, §5). Antes de qualquer piloto, a identidade dos
  arquivos tem de ser conferida (proposta em `propostas.md`).
- (2) A coluna de forma é leitura de um ator só, e 25 casos são difíceis.
- (3) A distância entre "avaliável em princípio" (61) e "avaliável hoje pela proxy" (30) continua
  grande, e a ordem "dado antes de gramática" da v1 continua de pé, só que menos forte do que o 9 de
  80 sugeria.

**Transferência:** sim, a estrutura se aplica a outra frente. Uma classificação de forma com duas
colunas independentes (forma × dado disponível) se aplica a qualquer registro de afirmações:
retratações em `RETRACTIONS.md` e oportunidades com número. O custo é uma passada de leitura mais o
mesmo `dado.js`. O risco é transportar a ambiguidade igualdade/limiar sem corrigi-la. Isto é hipótese,
não prova.

## 8. Limites

- A coluna de forma é julgamento de leitura (agente-4), aplicado sem ferramenta automática de
  classificação. A divergência com a v1 mostra que ela depende do leitor.
- A coluna de dado mede a presença do **nome base** num inventário de 05/out que exclui
  `.git/`, `node_modules/`, `.claude/` e `*.log.md`. Ela não confere caminho, conteúdo nem se o
  arquivo roda.
- Endereçamento dos achados menores de RC-T-139: esta entrega não repete as afirmações dos achados
  3, 4 e 5. O título agora diz a qual população se refere cada número.
- O item 5 da tarefa foi cumprido: nada foi construído. `dado.js` mede a coluna e não é avaliador de
  asserção.
