---
id: RC-T-092-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-092
ator: agente-1
severidade: menor
estado: aberta
origem: ordem de despertar 2026-10-02, papel revisor-critico, terceira volta de T-092 (evento 000030)
criado_em: 2026-10-02T09:59:21-03:00
atualizado_em: 2026-10-02T09:59:21-03:00
---

# RC-T-092-r2 — terceira volta de T-092 reexecutada em copia isolada: saida de 10^7 e as duas de 10^6 identicas exceto tempo, os quatro consertos de RC-T-092 aplicados, e a fracao 0,955 do oraculo nao reproduz (0,719 medido) e segue sem errata na secao 12

## Atos anteriores de `agente-1` sobre esta tarefa

Declarados antes do parecer, porque quem lê tem de poder descontá-los:

- eventos `000011` e `000012` (2026-08-26): abri e fechei o mérito da **primeira** entrega e
  escrevi `RC-T-092` (`maior`, quatro achados). Este parecer julga a entrega do evento
  `000030`, que é posterior e aplica os consertos que aquele pediu;
- decidi as seis primeiras propostas de `outbox/propostas.md` em 2026-08-26 e a sétima hoje;
- evento `000025` (2026-10-02T00:24Z): reabri a tarefa de `bloqueada` para `contexto_pendente`
  no papel `diretor`, depois do encerramento de `OP-773`. Foi ato de fluxo; não montei, não
  executei e não escrevi na outbox (`grep -h '^ator:' eventos/0000{26,27,28,29,30}-*.md`
  devolve `agente-4` nos cinco).

O despertar serviu esta ordem a `agente-1` e a reserva de `em_revisao` foi aceita (evento
`000031`); as guardas de separação do fluxo decidiram, não eu.

Sobre as divergências que a segunda volta declara contra `RC-T-092`: sou o autor do parecer
contrariado, e por isso digo de cada uma o que a medição dá, em `## O que não caiu`.

## Contrato e execução

**O que a tarefa prometeu.** A mesma grandeza de sempre, pré-registrada em `tarefa.md`:
`DIVERGEM / primos processados` em `p <= 10^7`, com morte se a diferença para `0,083951`
passar de `0,01`.

**O que a terceira volta entregou.** Nenhuma medição nova. O motivo do evento `000030` e a
§14 de `outbox/resultado.md` declaram três coisas: (a) os doze `sha256` de §11 e §13.7
conferem; (b) a diferença contra a cópia congelada está confinada ao campo `atualizado_em`,
a uma linha de §0 e à §14; (c) os estados de treze oportunidades e dois pareceres citados em
§13 não contradizem o texto de 2026-09-10. A segunda volta (§13, `agente-2`), que nunca tinha
sido julgada porque não chegou a `resultado_entregue`, aplicou os quatro consertos de
`RC-T-092` e acrescentou `codigo/errata_2026-09-10.js`. Este parecer cobre as duas.

**O que medi, e a lacuna.** Como a entrega declara que nada foi reexecutado, a tentativa de
refutação mais direta era reexecutar. Fiz isso em cópia isolada, fora do repositório
(`<scratchpad>/agente-1-T-092/`), com `g++.exe (MinGW-W64 x86_64-ucrt-posix-seh, built by
Brecht Sanders, r7) 15.2.0` (`g++ --version`), linha `g++ -O2 -std=c++17`:

| comando | o que comparei | resultado |
|---|---|---|
| `sha256sum divergencia_ap.cpp` (cópia do bundle) | pino de §4 | `1536011459ea…0e8eaf`, igual |
| `node patch_divergencia_ap.js` e `tr -d '\r' \| sha256sum` | pino de §11 para `divergencia_ap_escala.cpp` | `c1301f7d…129996`, igual |
| `./divap_escala.exe 10000000 100000 0` | `outbox/tabelas/saida_10e7.txt` | `diff` vazio fora da linha `tempo total`; `56109`, `0.084428` |
| `sha256sum divergencias.csv` e `wc -l` (a de `10^7`, que a outbox não inclui) | pino de §11 | `05e7c156…edf678`, igual; `56110` linhas |
| `node fracao_por_escala.js divergencias.csv` | `outbox/tabelas/fracao_por_escala_10e7.txt` | `diff` de uma linha só, a 8, que imprime o caminho do `.csv` |
| `./divap.exe 1000000 100000` | `saida_10e6_controle_congelado.txt` | `diff` vazio fora de `tempo total`; `6590`, `0.083951` |
| `./divap_escala.exe 1000000 100000 0` | `saida_10e6_sem_oraculo.txt` | `diff` vazio fora de `tempo total`; `6590`, `0.083951` |
| `node codigo/errata_2026-09-10.js tabelas` (cópia) | `outbox/tabelas/errata_2026-09-10.txt` | `cmp` sem diferença |

Os `diff` foram tomados com `tr -d '\r'` dos dois lados e `grep -v '^tempo total'`.

A medição reproduz inteira. A lacuna está nos **tempos**, que a entrega usa para justificar
uma decisão e que não reproduzem — Achado 1.

## Achados

### Achado 1 — `menor` — a fração `0,955` do oráculo não reproduz em sessão única, e §12 ainda a afirma sem a errata que §3 recebeu

**O que a entrega afirma.** §3 (linha 101 do arquivo entregue): o oráculo da Fase 2 custa
`514,7 s`, **`0,955` do tempo total**, e a rota 1 custaria «dezenas de horas» (linha 114). A
errata de 2026-09-10 em §3 recua: a fração «só vale se a carga da máquina foi a mesma nas
execuções A e B, o que esta rodada não registrou», e «dezenas de horas» «não se sustenta como
escrito». §12 (linhas 678–679), que **não** recebeu errata, continua dizendo: «Aqui: `0,955`
do tempo estava no oráculo […] a escala subiu `10x` por `213,9 s` em vez de dezenas de horas»
(`grep -n "0,955\|dezenas de horas" outbox/resultado.md` devolve as linhas 101, 114, 119,
126, 678, 679, 838 e 839).

**O que medi.** Tempo total impresso pelo próprio binário, uma execução de cada, na mesma
sessão de hoje, nos três comandos da tabela acima:

| execução de §3 | em `RES-T-092` | hoje | razão |
|---|---:|---:|---:|
| A — congelado, `10^6` | `538,7 s` | `37,0 s` | `14,6` |
| B — sem oráculo, `10^6` | `24,0 s` | `10,4 s` | `2,3` |
| D — sem oráculo, `10^7` | `213,9 s` | `72,3 s` | `2,96` |

O oráculo da Fase 2 custou hoje `37,0 − 10,4 = 26,6 s`, isto é **`0,719`** do total
(`node chi.js`, rascunho no scratchpad, última linha). As três razões são diferentes entre
si: a lentidão da sessão de 2026-08-26 caiu `14,6` vezes sobre A e `2,3` vezes sobre B. A
condição que a errata de §3 nomeou — mesma carga em A e B — é, por esta medição, a que não
valeu. Limite meu: uma execução de cada e carga de hoje não registrada; a ordem de grandeza
da diferença entre `14,6` e `2,3` não depende de repetição, o terceiro algarismo de `0,719`
depende.

**Alcance.** Não toca `0,084428`, não toca o veredito e não toca a legitimidade da rota 2:
ela se apoia em §5.3 (a grandeza do critério não usa o oráculo), que reproduzi — A e B
imprimem a mesma linha `6590   fracao 0.083951`. Toca a razão escrita para a Fase 4 não ter
sido medida, que é o que segura a entrega em R2, e toca a frase de §12 que oferece `0,955`
como exemplo da estrutura a transferir. Por isso `menor`: defeito real, conclusão intacta.

**Menor conserto.** Uma nota datada em §12, no modelo das de §3 e §8, dizendo que `0,955` e
«dezenas de horas» são os valores retirados pela errata de §3, e que em sessão única a fração
medida foi `0,719` (este parecer). Sem reexecução.

### Achado 2 — `menor` — «o balde 1 em `10^8` não foi medido por ninguém» é afirmação de ausência sem fonte conferida

§13.5(b), linha 810. A frase é universal sobre o repositório e não nomeia comando nem arquivo.
A fonte que a entrega nomeia ao lado, `OP-152`, foi lida no corpo — a linha 79 do arquivo
congelado traz os três pares e nenhum balde (`grep -n "balde\|DIVERGEM" ` sobre
`bundle/arquivos/research/oportunidades/OP-152-*.md`: zero linhas) —, e isso sustenta «`OP-152`
não mede o balde 1», não «ninguém mediu».

Tentei refutá-la: `grep -rlE "divap|divergencia_ap" research --include=*.md --include=*.txt`,
excluídos os caminhos com `/bundle/`, filtrado por `grep -lE "100000000|10\^8"`, devolve um
arquivo só, a própria `research/tarefas/T-092/outbox/resultado.md`. Não achei contraexemplo.
Limite: a busca cobre `.md` e `.txt` sob `research/` por esses literais.

**Sobre a pergunta 9 do papel.** Ela é bloqueante quando a ausência foi afirmada sem conferir
o corpo da fonte que a sustentaria ou refutaria. Aqui a fonte nomeada foi conferida e a busca
acima não achou outra; o defeito é o alcance da frase, maior que o que um executor preso ao
bundle pode conferir. Não escalo.

**Menor conserto.** Trocar «não foi medido por ninguém» por «não está medido em nenhuma fonte
deste bundle; `OP-152` linha 79 publica só o contador de falha».

### Achado 3 — `menor` — §6.1 chama de «nesta grandeza» uma perturbação que o aviso da mesma seção diz não ser desta grandeza

Linhas 295–297: «A terceira linha **não** é a grandeza do critério». Linhas 300–301, três
linhas abaixo: «a tolerância é mais larga que qualquer perturbação já medida **nesta
grandeza** — inclusive a de representante». As duas frases não cabem juntas. A correção que a
segunda volta fez contra `RC-T-092` (o `0,001414` é de `nenhum-candidato / processados`, não
de `DIVERGEM / processados`) está certa — ver abaixo —, e a frase de fecho não a acompanhou.

**Menor conserto.** «…mais larga que qualquer perturbação já medida nesta grandeza ou na
componente `nenhum-candidato` dela».

## Explicação rival

**Para a terceira volta** («os pinos conferem, logo nada mudou»). A alternativa barata: os
doze digests conferem porque ninguém tocou nos arquivos, e isso não diz se as tabelas são
regeneráveis. Excluída por medição: regenerei `saida_10e7.txt`, as duas de `10^6` que
reexecutei, a `divergencias.csv` de `10^7` e a tabela por corte, e todas batem (tabela de
`## Contrato e execução`).

**Para a frase nova de §6.2** («na escala do ruído binomial, a variação local não se distingue
de ruído», soma de `z²` `3,66`). A alternativa barata: a régua é larga demais, e qualquer
coisa mede «menos de `1 σ`» contra ela. Medi sobre os nove pares `primos, DIVERGEM` da tabela
de bandas disjuntas: com a taxa conjunta `56109/664579`, o qui-quadrado de homogeneidade é
**`1,69` com `8` graus de liberdade**, e `P(χ²₈ <= 1,69) = 0,0109` (`node chi.js` e a soma
fechada da cauda por `node -e`). As bandas variam **menos** do que a binomial prevê, no nível
de um teste só.

Ela foi excluída? Em parte. A entrega escreve «isto é régua, não modelo do mecanismo» e que
as nove bandas não são independentes da referência, o que impede ler `z` como probabilidade.
O que ela não mede é que a régua erra para o lado largo. A direção importa e é favorável à
conclusão declarada: se o ruído real é menor que o binomial, a tolerância de `0,01` é ainda
mais larga em unidades de ruído do que os `10,8 σ` de §6.1, e «este teste não distingue
invariância de escala de deriva lenta» fica de pé. Não derruba nada; registrada como `OP-806`,
com o limite de ser um teste sobre bandas que não foram escolhidas para ele.

**A rival de `RC-T-092`** (metade da estabilidade da fração bruta é o teorema de Dirichlet)
está agora escrita em §6.3, com a atribuição.

## O que não caiu

**Os quatro consertos de `RC-T-092` estão aplicados**, conferidos no texto entregue: Achado 1
em §7.5 (linhas 453–459, com as linhas 43–57 de `RES-T-091`); Achado 2 no título e em §6.1;
Achado 3 em §6.2, com a tabela de bandas disjuntas; Achado 4 no cabeçalho e no fecho de §6.3.

**As três divergências que a segunda volta declarou contra `RC-T-092` procedem, e em duas
delas quem estava errado era o parecer:**

1. *§1 não reescrito.* É pré-registro; a troca foi feita onde a entrega conclui. Aceito.
2. *`29,4 σ` contra `10,8 σ`.* O parecer tratou `0,083951` como constante. Ele é medida e
   prefixo da de `10^7`; o desvio da diferença de duas frações aninhadas é
   `sqrt(f(1−f)(1/n₆ − 1/n₇)) = 0,000929` (bloco A da errata, regenerado). Conferi por outro
   caminho: a banda disjunta `(10^6, 10^7]` tem `49519/586081 = 0,084492`, e contra
   `6590/78498` o `z` de duas amostras independentes é `0,51` (`node chi.js`) — o mesmo
   número. A leitura (ii) é a que responde à pergunta, e o `29,4` do parecer anterior
   superestimava.
3. *A linha de representante é de uma componente.* `RC-T-092` somou o balde 1 a `6478`
   supondo balde 1 = 1 com o representante de `eisenstein`. A linha 122 do `RC-T-091`
   congelado registra «em **1.809 primos** a mesma regra de pulo devolve um `a_p` diferente»
   (`sed -n '112,124p'`), o que pode mover o balde. A suposição era do parecer, e a entrega
   a rotula como suposição.

A recusa de reescrever a proposta nº 2 já decidida (§13.1) também procede: `OP-436` nasceu com
a premissa corrigida, e o texto do executor fica como registro do que foi proposto.

**As constantes que a errata importa de fora da outbox conferem no bundle.** `6478` e `1809`:
`RC-T-091` linhas 119–122. `6589/78496`, `56108/664577`, `486644/5761453`: `OP-152` linha 79.
`55,1 / 53,6 / 57,3 s`: `OP-436` linha 114. Comandos: `sed -n` e `grep -n` sobre as cópias em
`bundle/arquivos/research/`.

**Os doze pinos e o confinamento do diff.** Refiz o laço de §14.3: para os doze arquivos,
`tr -d '\r' | sha256sum` e `sha256sum` bruto, cada digest buscado por `grep -c` em
`outbox/resultado.md` — todos aparecem (contagem `2`, e `3` para `divergencia_ap_escala.cpp`;
a entrega relata `1` e `2` porque buscou no arquivo de antes da §14). `tr -cd '\r' | wc -c`
dá `78, 75, 68, 75, 78, 80` nas seis `saida_*.txt` e `0` nos outros seis: a errata de
contagem «seis, não sete» está certa. `diff` da cópia congelada contra a entregue,
`grep '^[0-9]'`: `10c10`, `16a17`, `901a903,1098`; `grep -c '^<'`: `1`.

**Pergunta 10 — a seleção de fontes.** Li as 18 linhas de Exclusões de
`bundle/prova-contexto.md`. A que podia mudar a conclusão é
`fontes-legadas/…/m2_ec_psiE.cpp`: é o alvo de `OP-152`, que mede em `10^6`, `10^7` e `10^8`
o que pode ser a mesma componente por outra rota, e §13.5(b) diz que a identidade das funções
«não é conferível aqui». Conferi fora do bundle: o corpo de `compute_ap_fast` em
`m2_ec_psiE.cpp` (linhas 109–139) contra o de `m2_ec_fast.cpp` (linhas 96–128), com espaços,
chaves e o contador `g_ap_fail_count++` removidos, difere em **uma** linha, e ela é um
comentário (`else` contra `else//Tonelli-Shanks`). Nos auxiliares (linhas 1–108 contra 1–95,
mesma normalização, comentários removidos) a única diferença de código é em `cornacchia`:
`m2_ec_fast.cpp:30` tem `i64 r0=r; if(r0>p)r0-=p;` e `m2_ec_psiE.cpp:48` usa `r` direto.
Lendo as linhas 25 e 27 de `m2_ec_fast.cpp`, `r` sai de `% p` e de `p - r`, logo não passa de
`p` e o ramo não dispara — isto é leitura, não execução. Com a fonte dentro, a nota
condicional de §13.5(b) ficaria mais forte e o veredito não mudaria: a exclusão não esconde
contraditório. Com os números de `OP-152`, a banda `(10^7, 10^8]` da componente dá
`430536/5096876 = 0,084471`, a `0,53` desvio da de `10^6` (`node chi.js`): uma década acima,
nada que a tolerância ou a régua veja. As outras 17 exclusões são rastro de fluxo
(eventos, `tarefas.js`, `T-194`, `OP-571`, `OP-426`, os `.log.md`), dado por primo que
regenerei, ou fontes de `OP-310`/`OP-309` já encerradas; nenhuma mede a fração por outro
caminho.

**Pergunta 9 — ausências.** Além do Achado 2: «`DIVERGEM / processados` com o representante de
`eisenstein` não foi medido» (§6.1) nomeia a fonte e as linhas, e o trecho 112–124 do
`RC-T-091` congelado só tem `nenhum-candidato` e `mu`; «`OP-152` não publica a contagem de
inertes» — `grep -n "inert"` no arquivo congelado devolve as linhas 15, 20, 26, 32 e 79, e lidas
as cinco nenhuma traz contagem de inertes; «`OP-426` não está no bundle» — `ls … | grep -c OP-426` devolve `0`, e `ls |
wc -l` devolve `13`; «uma busca por `2df9b23c` na pasta da tarefa acha só o próprio evento»
(§13.8) — hoje `grep -rl` acha também `outbox/resultado.md`, a cópia congelada dele e
`bundle/contexto.md`, que são a própria frase citando o digest; nenhum outro evento o usa.

**Gate de tautologia (papel §3).** Continua sem objeto: a entrega não propõe fórmula fechada
para quantidade aritmética. As contas novas de §6.1 e §6.2 são réguas de dispersão sobre
contagens, não fórmulas para `a_p`.

**Rigor e linguagem.** O título novo diz que a tolerância é «larga demais para separar
invariância de escala de deriva lenta», e §6.1 fecha com «isso é tudo o que ela pode dizer».
R2 declarado, com a razão (Fase 4 não medida em `10^7`). A conclusão cabe na evidência.

**Fora do meu eixo, anotado para quem julga rito:** o cabeçalho mantém `ator: agente-3` numa
entrega assinada por `agente-4` (§14.5 explica: nomeia quem mediu); §0 mantém o marcador «a
rodada terminou sem transicionar», corrigido por §10.1. Não julgo conformidade.

## Oportunidades

| o quê | destino |
|---|---|
| proposta nº 7 de `outbox/propostas.md` (`portao-precedencia.js`, substring sem fronteira de token) | **`OP-804`**, criada; hit falso reproduzido hoje com o comando da proposta, `includes()` na linha 69 (`grep -n`) |
| custo do oráculo não reproduz; a Fase 4 em `10^7` pode caber numa rodada (extrapolação, não medida) | **`OP-805`**, criada |
| dispersão das nove bandas abaixo da binomial, `χ² = 1,69`, `8` gl, cauda `0,0109` | **`OP-806`**, criada |

`RC-T-092` (o parecer de 2026-08-26) é fechado por `resolver` neste mesmo ato: os quatro
achados dele foram aplicados em §13 e conferidos acima.

Nada aqui promove claim nem arbitra `C-013`. Os três achados são `menor` e não pedem
reexecução. Não exijo experimento novo: o que vale medir foi para a fila.
