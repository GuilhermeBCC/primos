---
id: RES-T-241
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-241
ator: cientifico-T241-s1
bundle_id: bundle:2bb8b04e-107f-47ae-91bc-758986393acb
criado_em: 2026-10-12
atualizado_em: 2026-10-13
---

# RES-T-241 — OP-904 e OP-905: qual corrida deu o TIMEOUT de K = 258, e o fechamento do vão de h(25) por Hagedorn 2009

**Estado de execução: `passou`. Rigor alcançado: R1** (leitura de texto e de código com trechos conferidos verbatim por
script; nenhuma corrida foi reexecutada). `passou` quer dizer só que o critério de morte pré-registrado não disparou:
**há** associação possível de cada limite a uma corrida, mas ela é **inferida** (constante de código e relato em
texto), nunca por log. Não quer dizer que a corrida do draft foi identificada. A hipótese do lab de bacias CRT é de
Guilherme Farias Lima; esta tarefa só trata de proveniência de um número e de registro de uma leitura.

## 0. Hipótese, predição e critérios (pré-registrados em `bundle/instrucoes.md` §4), com a ressalva de momento

- **H1.** O `1200 s` do draft da Frente C é o `timeout_sec=1200` de `orquestrador_transicao_fase.py` (l.97).
- **H2.** O `4 h` do lab pertence ao Experimento 10 de Bacias (= "Experiment 9" do artigo da Frente G), cuja formulação,
  descrita só no artigo (l.271), se parece com a de `solver_bs_multi.py` (semelhança, não uso: ele mira B=101..109 com
  300 s) e não com a do orquestrador.
- **H3.** Nenhum log, CSV ou saída de nenhuma das duas corridas existe.
- **Critério de morte da tarefa:** falha se nenhum registro de execução permitir associar algum dos dois limites a uma
  corrida concreta. **Critério de morte de OP-904:** morre se um registro de execução mostrar K = 258 rodado com
  1200 s numa corrida e com 4 h noutra. **Critério de morte de OP-905:** morre se a varredura de `Hagedorn` e `h(25)`
  mostrar registro de fechamento do vão.
- **Ressalva honesta:** a montagem (etapa 0) leu os dois scripts e as tabelas antes de eu escrever H1 a H3. As três
  hipóteses não são testes cegos; o que a etapa 1 fez foi refazer cada contagem e cada citação a partir do bundle e
  procurar o que as refutaria. O que poderia ter saído diferente: um script com `14400`, um CSV de `B97`, um terceiro
  script CP-SAT, ou a l.71 do draft ligada ao `RESUMO.md` da Frente C.

## 1. OP-904 — qual corrida é qual

| | limite | onde aparece (linha) | grau da associação | fonte da associação |
|---|---|---|---|---|
| **Draft da Frente C** | **1200 s** | legenda da tabela do draft, l.71 | **inferida por constante de código**, sem log | `timeout_sec=1200` na l.97 de `orquestrador_transicao_fase.py` (`# Timeout 20 min`); o método do draft (l.48) lista status, tempo e ramos, que esse script grava (l.62, l.108); `start_K = 240` para B = 97 (l.133) |
| **Lab (Frente G)** | **4 h** | Bacias §14, l.605 (e l.609); `RESUMO.md` de primos_gaps l.17; `RESUMO.md` da Frente C l.24; artigo da Frente G, `>4 h` para K = 258 e K = 260 (l.284, 285) | **relato em texto** de uma corrida (tabela K = 255..258 com 9, 670, 713 s e `4 h`); formulação inferida por semelhança com o script | o artigo diz 8 threads, booleanas one-hot e `phi_2 = 0` (l.271), e é o que `solver_bs_multi.py` implementa (l.23-24, 27, 37). Nenhum script sobrevivente traz 4 h |

(`verifica-t241.js`, seções B, C e D; `tabelas/verifica-t241.txt`. Denominador da seção D: 5 textos, 1604 linhas,
RegExp do Node por linha, sem `i`; controles positivos reencontrados: `4 h` em Bacias l.605 e `RESUMO.md` l.17; `1200` no
draft l.71.)

**Resposta direta.** Os dois limites parecem ser de **dois modelos CP-SAT diferentes** (inferência): o 1200 s, do modelo
do orquestrador (Frente C: variáveis inteiras de fase com `OnlyEnforceIf`, sem fixar `phi_2`, sem `num_search_workers`);
o 4 h, do modelo do lab (Experimento 10 de Bacias = "Experiment 9" do artigo da Frente G, que é o único texto a descrever
a formulação: booleanas one-hot, `phi_2 = 0`, 8 threads; Bacias §14 não a descreve). A ligação ao `solver_bs_multi.py` é
por semelhança de formulação, não de uso (ele mira B=101..109 com 300 s). A ausência de log vale para o commit varrido
aqui; `RC-T-241` relata o mesmo sobre toda a história do git. Mas **o acervo não registra qual das duas corridas
deu o K = 258 da tabela do draft**, e as duas atribuições são inferências:

- impressão digital (seção C): o método do draft pede 2 propriedades (status/tempo, ramos); orquestrador 2 de 2,
  `solver_bs_multi` 0 de 2. O Experimento 9 pede 3 (one-hot, `phi_2 = 0`, 8 threads); orquestrador 0 de 3,
  `solver_bs_multi` 3 de 3. Isto liga **formulação a texto**, não execução a script;
- ausência de log (seção E, lida do extrato): 13512 caminhos na árvore de `4dcad5c4` (13016 arquivos de texto);
  S1 (caminhos de CSV/log/saída/resultado sob as pastas dos dois labs) = 0, com controle positivo do instrumento (1441
  caminhos casam o nome e 38 casam a pasta, interseção vazia); S3 (`14400`, `4 h`, `hours` nos dois diretórios de código)
  = 0 linhas; S5 (`curva_transicao`) = 1 linha, a l.88 do próprio orquestrador, que **cria** o CSV (não é um CSV);
  S2 (`timeout_sec`, `max_time_in_seconds`, `time_limit` em todo `*.py`) = 8 linhas, nenhuma com 4 h, controles
  `timeout_sec=1200` e `timeout_sec=300` reencontrados. Motor: Git 2.47.1, `git grep -n -I -E`, sem `-i` e sem `-F`;
- `LOG_PESQUISA.md` da Frente C (12 linhas) diz "limites até B=97" (l.5, 2026-05-13) e um bug de `start_K` do orquestrador
  (l.8, 2026-05-14); nenhuma linha tem `K=258`, `TIMEOUT`, `1200` ou `4 h` (0 linhas).

**Explicação rival que o bundle não exclui (H1'):** a legenda do draft tomou a constante `1200` do orquestrador para
descrever um K = 258 que, na verdade, veio da corrida de 4 h do lab. Sustentam a possibilidade: a coluna `K_crit (solver)`
do draft diz 257 para B = 97, o mesmo do lab; o `RESUMO.md` da **própria Frente C** diz 4 h (l.24) e o draft da mesma
frente diz 1200 s (l.71). Contra a possibilidade: o orquestrador tem B = 97 na lista (l.133) e para no primeiro
`TIMEOUT`, de modo que ele **poderia** ter produzido um K = 258 de 1200 s se K = 257 tivesse terminado antes de 1200 s no
modelo dele — o que não se sabe (os 713 s da tabela são do modelo do lab; `713 <= 1200` é compatibilidade numérica, não
evidência). Nada no bundle decide entre H1 e H1'.

**Veredito do critério de morte de OP-904: não atingido.** Não existe registro de execução algum, e portanto nenhum que
mostre "1200 s numa corrida e 4 h noutra". A nota fica com a frase de desambiguação rotulada como **inferência**.

**Veredito do critério de morte da tarefa: não atingido** (a tarefa não falha), sob a leitura declarada em
`instrucoes.md` §4: relato com K e tempo no texto do lab conta como registro de segunda mão para o 4 h; para o 1200 s só
há constante de código, e a associação é marcada como inferida. Se o dono ou o crítico exigirem log como único registro
de execução, o veredito vira `falhou` para a parte do 1200 s e para a do 4 h, e a nota acima continua válida como
registro da ausência.

## 2. OP-905 — Hagedorn 2009 fecha o vão de prioridade de h(25) que T-226 declarou

- **Fonte:** Hagedorn, Math. Comp. 78 (2009), Tabela 1: a linha de n = 25 é `15 100   25 258           35 432`
  `[LIDO — texto completo de cópia do Internet Archive, sem conferência byte a byte com o ams.org; extrato T-236]`.
  Publicada em 2008-11-20 (`RES-T-236` §1), mais de dez anos antes da v2 de Ziller (29 mar 2019), com 24 de 24 valores
  de h(k) iguais para k = 20..43 (`RES-T-236` §3). **Duas convenções de linha para o mesmo trecho:** a "linha 86" de
  `OP-905` e de `RES-T-236` é a linha 86 do arquivo de extrato; a linha do texto integral (`pdftotext`) é a 77
  (`verifica-t241.js`, seção F). A nota cita as duas e abro uma oportunidade (`propostas.md` 1).
- **O vão declarado:** `RES-T-226` l.88 (*"h(25) é, portanto, provavelmente Hagedorn 2009 — **não lido**; isso fica como vão"*,
  conferido verbatim por linha) e l.195 (*"Fonte primária não lida: Hagedorn 2009 (HTTP 403). Prioridade histórica de
  h(25) fica aberta."*). Estão no bundle; a nota 2 de `nota-datada.md` registra o fechamento para a **fonte periódica**.
- **Critério de morte de OP-905: não atingido.** A varredura que ele cita (`portao-precedencia.js buscar ...`) foi rodada por
  `integrador-T236-s2` em 2026-10-12 (relato em `OP-905`, 67 hits em 15 arquivos, sem registro de fechamento além do
  próprio `OP-905`); **não a repeti** (o repositório está fora do bundle) e a cito como relato. O que esta etapa fez de
  novo: conferiu que as linhas de `T-226` e de `T-236` que a nota cita existem verbatim no bundle (seção B, 37 de 37).
- **Achado lateral, só leitura:** o artigo da Frente G (`artigos/extras/bacias_compostas_crt/`) **já citava** `Hagedorn2009`
  para h(25) = 258 (l.317, 358, 376, e o `bibitem` das l.383-386), sem que o acervo registre leitura do corpo; o draft
  da Frente C tem 0 linhas com `Hagedorn`. A nota **não afirma** que o artigo da Frente G leu Hagedorn.
- **Não afirmado:** que Hagedorn seja o primeiro a publicar h(25) (`RES-T-236` §4, último item: nada anterior a 2008
  foi varrido).

## 3. Verificações cruzadas e anomalias (`AGENTS.md` §2.10 e agente-cientifico §7)

- **Anomalia 1, de contagem de linhas.** A primeira rodada de `verifica-t241.js` reprovou 3 dos 37 registros Q e 1 verificação: eu tinha escrito de cabeça a l.281 para `250 & 62,s` no artigo da Frente G (a linha é a 279; a l.281 é a de K = 255 e a tabela vai de K = 200 na l.278 a K = 260 na l.285), e a l.22 para os trechos de `OP-904` e `OP-905` (são as l.18 e 17). A verificação da "linha 86" de Hagedorn também reprovou, por regex minha com barra perdida na serialização (corrigida), e depois revelou a convenção dupla da seção 2. O registro corrigido está no script; os erros eram meus, não das fontes.
- **Anomalia 2, de fonte.** A norma `FONTES-E-ESCRITA.md` §7.5 exige `.log.md` ao lado de todo arquivo de `artigos/`
  alterado, mas o bloco de `T-232` entrou no draft **sem** `.log.md` (a §7 chegou depois, `T-237`). A nota 1 manda criar o
  log com a entrada 1 descrevendo o estado anterior (que já tem os blocos de `T-232`).
- **Anomalia 3, de leitura.** `OP-904` diz que "o texto do lab" diz 4 h; na verdade o limite de 4 h está em **quatro** textos
  (Bacias, os dois `RESUMO.md` e o artigo da Frente G), um dos quais, o `RESUMO.md` da Frente C, está na mesma pasta do draft.
  A divergência é interna à Frente C, não só entre frentes.
- **Tentativa de refutar o zero fora do instrumento** (`busca-literal.js buscar --regex --ignorar-caso`, ripgrep 14.1.1,
  5 textos, 0 ilegíveis, termos `hora|hour|minut|tempo limite|limite de tempo|time limit|time-out|timeout|timed out|segundos|[0-9] ?s\b`):
  24 linhas; todas já conhecidas (as listadas acima) ou sem relação com tempo de solver (linhas de Bacias antes da §14, l.479-588, sobre energias e gaps). Nenhuma declara um terceiro
  limite de tempo para K = 258. Controle positivo: o conjunto reencontra as l.602-605 e l.609 de Bacias.

## 4. Limites

- Nenhuma corrida foi reexecutada; ortools não foi usado. Os dois scripts são do commit `4dcad5c4` (pai de `329f324e`);
  o commit em que a corrida de 4 h foi executada é desconhecido, e o script que a executou pode ter sido outro.
- A varredura da árvore cobre o git do repositório; não cobre máquinas, terminais ou arquivos fora do git. Ausência de
  log no git não prova ausência de log no disco do autor.
- A impressão digital liga texto a formulação, não execução a script (limite impresso na seção C do script).
- Hagedorn foi lido por `T-236` em cópia do Internet Archive; o `ams.org` retorna HTTP 403 (`RES-T-236` §4).
- Tempos de parede dos textos do lab são de outra sessão e não são denominador (`agente-cientifico.md` §5, `OP-440`).

## 5. Pergunta de transferência (papel, seção 8)

**Sim**, de forma estreita. Estrutura abstrata: "o mesmo rótulo de resultado (`TIMEOUT` de K = 258) aparece com limites
diferentes em textos que descendem de scripts diferentes, e nenhum registro liga o número a uma execução". Frentes
candidatas: qualquer texto de `fontes-legadas/` que copie um tempo de um relato para outro (por exemplo as linhas de
`713 s` e `670 s`), e os textos do lab que citam K_crit de outros B com tempo (`B > 47`). Custo real de testar: uma
varredura por `s\b` e `h\b` com leitura de cada ocorrência, mais a recuperação do script correspondente no git. Risco de
falsa analogia: aqui existem dois scripts com constantes distintas; em outros casos pode haver um só, e a divergência
pode ser erro de digitação, não de modelo.

## 6. Arquivos

`outbox/resultado.md` (este), `outbox/nota-datada.md`, `outbox/como-regenerar.md`, `outbox/propostas.md`,
`outbox/codigo/verifica-t241.js`, `outbox/tabelas/verifica-t241.txt`. Fontes: `bundle/` (manifesto, `arquivos/`),
`research/tarefas/T-241/fontes-externas/` (extrato do git, `extrato241.js`).
