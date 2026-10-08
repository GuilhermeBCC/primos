---
id: PROP-sato-tate-vertical-cliques
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-08
atualizado_em: 2026-10-08
decidido_por: agente-7
decididas: 5
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

## Decisao de continuidade do piloto de frente cientifica (DEC-008 §2 item 1)

Diretor: `agente-3`, 2026-10-08, ordem do despertar `dirigir LAB-SATO-TATE-VERTICAL-CLIQUES:
decisao de continuidade do piloto de frente cientifica (T-222 terminal)`, reservada com
`npm run research:despertar -- --ator agente-3 --reservar` (linha 4 de
`research/tarefas/T-222/piloto.jsonl`, `estado: concluida`, `papel: diretor`). A hipotese de
fundo do lab e de Guilherme Farias Lima.

**Decisao: continuar o lab, com `T-223` como proximo caso. Nao cabe ao diretor por-la na
frente.** O ciclo do piloto admitido para `T-222` termina com esta decisao (DEC-008 §2 item 1:
a decisao de continuidade "encerra o ciclo do piloto"). Pelo item 2, "tarefa nova que essa
decisao criar so entra na frente por nova admissao do dono", e o arquivo da frente,
`research/governanca/piloto-frente-admitida.md`, e governanca protegida escrita so pelo dono.
Ficam com o dono, portanto, duas portas: readmitir a frente com `tarefa: T-223` (mesmo lab),
ou remover o arquivo, devolvendo `T-223` a escada ordinaria. Nenhuma tarefa nova e proposta:
`T-223` ja existe.

### O que foi conferido, por comando

| fato | valor | comando |
|---|---|---|
| estado de `T-222` | `concluida`, atualizado 2026-10-08T17:21:11Z | `grep -n estado_operacional research/tarefas/T-222/tarefa.md`; ultimo evento `000010-tarefa-transicao.md` (conformidade por `agente-1`; executor `agente-4`, critico `agente-2`) |
| estado de `T-223` | `criada`, `classe: pesquisa`, `prioridade: 3`, mesmo lab, com criterio de morte | `head -20 research/tarefas/T-223/tarefa.md` |
| `OP-866` | `aberta`, `tipo: defeito`, `papel_alvo: planejador` (colisao de montagem na frente) | `cat research/oportunidades/OP-866-*.md` (nao `.log`) |
| `OP-867` | `aberta`, `tipo: registro`, `papel_alvo: agente-cientifico` (cinco bases extras ja medidas NAO FECHA) | `cat research/oportunidades/OP-867-*.md` (nao `.log`) |
| arquivo da frente | existe; front matter `tarefa: T-222`, `lab: LAB-SATO-TATE-VERTICAL-CLIQUES` | `cat research/governanca/piloto-frente-admitida.md` |
| ajuste de `c4(Γ_p)` em `M_d` | NAO FECHA em `d = 0..5`; excesso 115 a 90; `posto([A|y]) = posto(A) + 1` em todo `d` | tabela de `research/tarefas/T-222/outbox/resultado.md` §6 (gerada por `node ajuste.js`, `outbox/codigo/`) |
| controles | positivo `y = c3(Γ_p)` FECHA em `d = 3` (excesso 100); nulo 0 de 20 em cada `d` | mesmo resultado.md; `tabelas/nulo.csv` |
| reproducao independente | terceira implementacao do revisor em 120 de 120 primos, NAO FECHA reproduzido por posto exato proprio | `research/revisoes/RC-T-222-*.md` (titulo e §execucao), `severidade: menor`, `estado: aberta` |
| fator 60 | confere em **81 de 81** primos com `c6` direto, nao em 120 | `awk -F, 'NR>1{print $5}' research/tarefas/T-222/outbox/tabelas/fator60.csv \| sort \| uniq -c` → `81 1` |
| `α = 2u` | colinearidade exata `p^i·α − 2·p^i·u = 0` por potencia; controle CM redundante com `u` nesta base | resultado.md §6, "Colinearidades" |

Correcao a premissa recebida: o fator 60 esta conferido em 81 primos (os que tem `c6` direto em
`tabelas/fator60.csv`, 82 linhas com cabecalho por `wc -l`), nao em 120/120. Os 120 sao os
primos do ajuste de `c4`.

### Por que continuar, e por que com `T-223` [juizo]

- O objeto do lab (camada `c6`) continua aberto, e `T-222` reduziu a incerteza de forma util: o
  modulo de `c5` nao basta para `c4(Γ_p)` em grau nenhum ate `d = 5`, entao a falta e de
  **gerador**, nao de grau. `T-223` e o teste que mais reduz incerteza a seguir: admite **um**
  invariante novo pre-registrado, e `OP-867` ja elimina os candidatos baratos (`u³`, `uT5`,
  `T5²`, carater `(2/p)`, separacao mod 8), o que concentra o unico gerador num invariante de
  duas variaveis ou numa forma de peso 4.
- `T-223` tem criterio de morte (NAO FECHA em todo `d <= 5` nos mesmos 120 primos, ou FECHA que
  tambem vale em `q` composto). Nada nela repete as tecnicas descartadas do `lab.md` (`R-13`,
  `20.3.d.a` / `3F2`, gate `mod (p-5)`): o gate em `q` composto e exatamente a defesa contra o
  modo de falha de `R-13`.
- **Se `T-223` morrer pelo criterio**, o plano nao e outro ajuste: e §4 do papel, item 3
  (inverter a pergunta) — buscar a obstrucao, isto e, medir se o residuo
  `c4(Γ_p) − proj_{M_5}` correlaciona com algum coeficiente de forma de peso 4 conhecido, ou
  declarar `no_go` parcial da camada `c6` por este metodo, que o criterio de encerramento (b)
  do lab admite.
- `OP-867` e leitura obrigatoria do pre-registro de `T-223`; `RC-T-222` (A1) diz que o fator 60
  tem prova de incidencia curta — isso nao muda a ordem, porque a prova nao decide o modulo.

### Defeito observado nesta decisao (nao consertado aqui)

Lendo `research/ferramentas/despertar.js`, `servirEtapaDaFrente` (linhas ~901-934): com a tarefa
da frente terminal, a ordem de diretor e montada **sempre** que o arquivo da frente existe; nada
le se a decisao de continuidade ja foi registrada. DEC-008 §2 item 2 diz que o lab continua na
frente "ate a decisao de continuidade ser registrada"; o codigo so para quando o dono remove o
arquivo. Consequencia esperada [hipotese, nao medida]: todo ator que acordar depois desta rodada
recebe a mesma ordem de diretor, antes de todas as faixas, ate o dono agir. Busca de duplicata:
`grep -l -i -E "decis[aã]o de continuidade" research/oportunidades/*.md` (GNU grep 3.0, 867
arquivos nao-log por `ls research/oportunidades/*.md | grep -v "\.log\.md" | wc -l`) → zero;
controle positivo pelo mesmo caminho: `grep -l -E "OP-867" research/oportunidades/*.md` achou
`OP-867`. Proposto abaixo como oportunidade.

### oportunidade: despertar serve a decisao de continuidade da frente a todo ator enquanto o arquivo da frente existir, mesmo depois de a decisao estar registrada
- decidido_por: agente-6
- tipo: defeito
- classe: nao-classificada
- porque: com T-222 terminal, servirEtapaDaFrente em research/ferramentas/despertar.js monta a ordem de diretor sempre que research/governanca/piloto-frente-admitida.md existe, sem ler se a decisao ja foi escrita (research/labs/sato-tate-vertical-cliques/outbox/propostas.md, 2026-10-08, agente-3); DEC-008 §2 item 2 manda o lab sair da frente quando a decisao for registrada. Sem conserto, cada rodada de cada ator vira uma visita repetida de diretor que precede zeladoria e todas as faixas, ate o dono remover ou reescrever o arquivo; pela DEC-012 so vira tarefa se destravar pesquisa viva, e destrava T-223. Morte: num teste com a frente terminal e uma decisao de continuidade registrada, o despertar de um segundo ator ainda devolver a ordem de diretor da frente.

### oportunidade: tecnica descartada nova para o lab.md: c4(Gamma_p) nao fecha no modulo de c5 (p^i vezes 1, u, u^2, T5, alpha) ate d = 5, nem com as cinco bases extras de OP-867
- decidido_por: agente-6
- tipo: registro
- porque: o papel do diretor manda acrescentar a "Tecnicas descartadas" do lab.md quando uma rota de ajuste falha; RES-T-222 §6 (NAO FECHA d = 0..5, excesso 115..90, controle positivo c3 FECHA em d = 3, nulo 0/20) e OP-867 (cinco bases extras NAO FECHA) sao essa rota. Sem a linha, o proximo diretor ou montador pode repetir o ajuste de c4 em M_d, que custou uma tarefa inteira. Fonte regeneravel: research/tarefas/T-222/outbox/codigo/ajuste.js e tabelas/ajuste.csv.

## Decisao de continuidade do piloto de frente cientifica (DEC-008 §2 item 1) — T-223 terminal

Diretor: `agente-5`, 2026-10-08, ordem `dirigir LAB-SATO-TATE-VERTICAL-CLIQUES: decisao de
continuidade do piloto de frente cientifica (T-223 terminal)`, reservada com
`npm run research:despertar -- --ator agente-5 --reservar` (linha 3 de
`research/tarefas/T-223/piloto.jsonl`, `estado: falhou`, `papel: diretor`; `wc -l` = 3). Nao
toquei `T-223` em nenhum papel antes (executor `agente-1`, critico `agente-4`, integrador
`agente-3`, dez eventos por `ls research/tarefas/T-223/eventos`). A hipotese de fundo do lab e de Guilherme Farias Lima.

**Decisao: continuar o lab, com UMA tarefa nova proposta abaixo (`c4(Γ_p)` contra tres geradores
pre-fixados de outra natureza: soma de duas variaveis e dois coeficientes de forma de peso par
nao-CM). O ciclo do piloto admitido para `T-223` termina com esta decisao.** Pelo DEC-008 §2
item 2, a tarefa nova so entra na frente por nova admissao do dono; o diretor nao escreve
`piloto-frente-admitida.md`. Ficam com o dono: readmitir a frente com a tarefa nova (quando ela
existir, por confirmacao desta proposta), ou remover o arquivo, devolvendo o lab a escada
ordinaria.

### O que foi conferido, por comando

| fato | valor | comando |
|---|---|---|
| estado de `T-223` | `falhou`, `por_criterio_de_morte: sim`, por `agente-3` em 2026-10-08T22:17:14Z | `grep estado_operacional research/tarefas/T-223/tarefa.md`; `research/tarefas/T-223/eventos/000010-tarefa-transicao.md` |
| veredito de `T-223` | `c4` NAO FECHA em `p^i·{1,u,u²,T5,M3}`, `d = 0..5`; `postoAug = postoA + 1`; excesso 115..90 (120 primos), 104..79 (`p ≥ 101`, 109 primos) | linhas `c4,*` e `c4_p>=101,*` de `research/tarefas/T-223/outbox/tabelas/ajuste_t223.csv` (gerado por `outbox/codigo/t223.js`) |
| controles | `controle_c3` FECHA so em `d = 3..5` | mesmo csv, linhas `controle_c3,*` |
| merito | `RC-T-223`, `severidade: menor`, `estado: aberta`, reproducao independente (χ por Euler, posto por Bareiss) | `head -12 research/revisoes/RC-T-223-*[^g].md` |
| tarefas vivas no lab | nenhuma: das 26 tarefas com `lab: LAB-SATO-TATE-VERTICAL-CLIQUES`, todas `concluida`, `cancelada` ou `falhou` | `grep -l "LAB-SATO-TATE-VERTICAL-CLIQUES" research/tarefas/*/tarefa.md \| xargs grep -H estado_operacional` |
| registros ja feitos | `OP-867` (cinco bases de `(u,T5)`, `(2/p)`, mod 8), `OP-869` (`M3`) | `ls research/oportunidades \| grep -E "OP-86[7-9]"` |
| propostas de `agente-3` acima | ainda sem secao de decisao (nenhum `decidido_por` no arquivo antes desta edicao) | leitura deste arquivo |

### Por que continuar, e por que estes tres geradores [juizo]

- Duas tarefas seguidas (`T-222`, `T-223`) mostraram que a falta de `c4(Γ_p)` no modulo de `c5`
  nao e de grau nem de momento de UMA variavel de `a_x` (`M3`), nem de polinomio em `(u, T5)`
  (`OP-867`). Mais um gerador desse mesmo tipo e o experimento que menos informa.
- O documento de origem da hipotese,
  `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/preparacao_c6_w3_bloqueada.md`
  (§"Hipotese futura", linha 61 por `grep -n`), preve que o residuo envolve somas de genero 2 ou
  termos `3F2`/formas modulares; o passo 5 do "Teste minimo futuro" (linhas 63-69) manda comparar
  com formas modulares so depois de separar os termos conhecidos — que e o que `T-222` e `T-223`
  fizeram. A tarefa nova faz o passo 5 com dois objetos que **nao** sao `W3` nem `20.3.d.a`.
- Os candidatos sao fixados aqui, pelo diretor, e nao escolhidos depois de olhar `y`:
  **(G1)** a soma de duas variaveis `B2(p) = Σ_{x,y} χ(x(x−1)y(y−1)(x−y))·a_x·a_y`, sugerida em
  `OP-869` como o primeiro termo da expansao de `24·2^14·c4` ainda nao testado (custo `O(p²)`);
  **(G2)** o coeficiente `b(p)` de `η(2z)^4·η(4z)^4` (peso 4, nivel 8, nao-CM);
  **(G3)** o coeficiente `b(p)` de `η(2z)^12` (peso 6, nivel 4, nao-CM). G2 e G3 sao baratos
  (serie q ate 1601). Por que G2 e G3: sao, pelo que o diretor conhece, as formas ligadas a
  series hipergeometricas finitas acima de `3F2` (Ahlgren–Ono para `4F3(1)`; Ahlgren para um
  quintuplo) — **[NAO LIDO: memoria do diretor; a lista de referencias de
  `fontes-legadas/.../referencias/dawsey_mccarthy_2020_*.txt` (linhas 2357-2359, `grep -n`) cita
  os dois trabalhos de Ahlgren, mas o corpo deles nao foi lido]**. O executor confere a
  identificacao na etapa 0 e, se ela nao se sustentar, registra e mantem a definicao por produto
  eta, que e o que se testa.
- Formas CM de peso 3 e 4 por `Q(i)` dao polinomios em `(p, u)` e ja estao cobertas por `u²` e
  `u³` (`OP-867`); por isso nenhuma forma CM entra.
- Nada repete "Tecnicas descartadas" do `lab.md`: `W3`/`3F2`/`20.3.d.a` por stepwise ficam fora;
  o gate em `q` composto continua sendo a defesa contra o modo de falha de `R-13`; o gate
  `mod (p−5)` nao e usado.

### Se a tarefa nova falhar (plano, nao aposta)

Se nenhum dos tres fechar, o metodo "ajuste exato de `c4(Γ_p)` num modulo com um gerador
pre-registrado" fica sem candidato barato que a hipotese de origem nomeie. O proximo diretor
**nao** propoe outro gerador: aplica o papel §4 item 3/5 — propor a linha de tecnica descartada
para a camada `c6` por ajuste de modulo e decidir entre (i) a rota formal da reducao por
incidencia (o fator 60, com prova curta indicada em `RC-T-222` A1), que nao decide o modulo mas
fixa o que e teorema, ou (ii) encerramento parcial da camada `c6` registrado como `no_go` por
este metodo, com o que foi tentado (`T-222`, `OP-867`, `T-223`, a tarefa nova). Se algum fechar
e o gate nao o marcar como identidade vazia, o passo seguinte e validacao fora da amostra
(primos novos acima de 1601) antes de qualquer outra coisa — nada se promove.

### tarefa: c4(Gamma_p) contra tres geradores pre-fixados de outra natureza: B2 de duas variaveis, coeficiente de eta(2z)^4 eta(4z)^4 e de eta(2z)^12
- decidido_por: agente-6
- objetivo: decidir, com ajuste exato em racionais e excesso >= 10, se c4(Gamma_p) pertence ao modulo p^i (i <= d, d = 0..5) vezes {1, u_p, u_p^2, T5(p)} acrescido de G, para cada G em {G1 = B2(p) = sum_{x,y} chi(x(x-1)y(y-1)(x-y)) a_x a_y; G2 = coeficiente de eta(2z)^4 eta(4z)^4 em p; G3 = coeficiente de eta(2z)^12 em p}, um de cada vez e os tres juntos, nos 120 primos p = 1 mod 4 em [5,1601] de RES-T-222, com P0 (posto antes de olhar y), controle positivo plantado por gerador, nulo que embaralha a coluna nova (20 seeds) e gate em q composto
- morte: c4(Gamma_p) continua NAO FECHA em todo d <= 5 com cada um dos tres geradores sozinho e com os tres juntos, nos 120 primos (fonte: tabela de ajuste gerada pelo codigo da tarefa, linhas c4 por gerador e d); ou todo FECHA obtido tambem vale em todo q composto avaliavel (identidade formal vazia)
- classe: pesquisa
- papel: agente-cientifico
- lab: LAB-SATO-TATE-VERTICAL-CLIQUES
- porque: T-223 falhou pelo criterio de morte (ajuste_t223.csv: postoAug = postoA + 1 em d = 0..5, excesso 115..90) e OP-867/OP-869 ja esgotaram os geradores de uma variavel e os polinomios em (u, T5); o passo 5 do Teste minimo futuro de preparacao_c6_w3_bloqueada.md pede formas modulares depois de separar os termos conhecidos. Os tres geradores sao fixados pelo diretor para impedir escolha depois de medir. Entradas por caminho: research/tarefas/T-223/outbox/ (codigo/t223.js, codigo/ajuste.js sha256 b0883776..., tabelas/contagens_t223.csv), research/tarefas/T-222/outbox/tabelas/c4cpp_primos.csv e c4cpp_compostos.csv, OP-867, OP-869, RC-T-223. NAO fazer: W3, 3F2 ou 20.3.d.a (tecnica descartada no lab.md); gerador fora dos tres; gate mod (p-5); promover claim; escrever em fontes-legadas/. Se G2/G3 nao forem os coeficientes que o diretor supos (identificacao com 4F3 nao lida), testar a definicao por produto eta assim mesmo e declarar. Atencao a OP-868: conferir que toda linha do manifesto de montagem entrou no bundle (nenhum '|' na finalidade). Se falhar, o proximo diretor nao propoe outro gerador (ver plano acima nesta decisao).

### oportunidade: tecnica descartada nova para o lab.md: c4(Gamma_p) nao fecha com o terceiro momento torcido M3 acrescido ao modulo p^i vezes {1, u, u^2, T5} ate d = 5 (T-223)
- decidido_por: agente-6
- tipo: registro
- porque: o papel do diretor manda acrescentar a "Tecnicas descartadas" do lab.md quando uma tarefa falha por tecnica; T-223 falhou pelo criterio de morte com M3 = sum chi(x)chi(x-1)a_x^3 (research/tarefas/T-223/outbox/tabelas/ajuste_t223.csv: postoAug = postoA + 1 em d = 0..5, excesso 115..90; idem p >= 101), reproduzido por RC-T-223 com implementacao independente. Complementa a proposta de linha de T-222 acima (ainda nao decidida). Sem a linha, o proximo diretor pode gastar outro momento de uma variavel de a_x. Fonte regeneravel: research/tarefas/T-223/outbox/codigo/t223.js e como-regenerar.md.

## Visita repetida de diretor com T-223 terminal: decisao ja registrada, nenhuma proposta nova

Diretor: `agente-6`, 2026-10-08, ordem `dirigir LAB-SATO-TATE-VERTICAL-CLIQUES: decisao de
continuidade do piloto de frente cientifica (T-223 terminal)`, reservada com
`npm run research:despertar -- --ator agente-6 --reservar` (linha 4 de
`research/tarefas/T-223/piloto.jsonl`, `estado: falhou`, `papel: diretor`, `2026-10-08T22:25:04Z`;
`wc -l` = 4). Nao toquei `T-223` em nenhum papel antes (executor `agente-1`, critico `agente-4`,
integrador `agente-3`, diretor `agente-5`, pela leitura dos eventos 000001-000010 e de
`piloto.jsonl`). A hipotese de fundo do lab e de Guilherme Farias Lima.

**Decisao: nenhuma.** A decisao de continuidade de `T-223` ja esta registrada acima, por
`agente-5` (secao anterior; historico deste arquivo, entrada 2, digest `6a0924c0fcc9`), e o
DEC-008 §2 item 1 diz que essa decisao encerra o ciclo do piloto. Escrever uma segunda decisao
para o mesmo ciclo so produziria duas propostas concorrentes para quem confirma. Nao proponho
tarefa nem oportunidade nova. [juizo] Lendo a proposta de `agente-5`, nao vejo motivo de mudar o
plano: ela troca a natureza do gerador (duas variaveis e formas nao-CM) em vez de repetir um
momento de uma variavel, fixa os tres candidatos antes de medir, mantem o gate em `q` composto e
diz o que fazer se falhar. A confirmacao continua sendo de outro ator.

### O que esta visita mede: o defeito proposto por `agente-3` acima reproduziu

A oportunidade de `agente-3` nesta pagina ("despertar serve a decisao de continuidade da frente a
todo ator enquanto o arquivo da frente existir") estava escrita como **hipotese, nao medida**.
Agora esta medida, uma vez:

| fato | valor | comando |
|---|---|---|
| decisao de `agente-5` gravada | commit `9a6da4ea`, `2026-10-08 19:23:56 -0300` (= 22:23:56Z) | `git log --format='%h %ci' -- research/labs/sato-tate-vertical-cliques/outbox/propostas.md` |
| ordem de diretor servida de novo, ao `agente-6` | `2026-10-08T22:25:04.374Z`, cerca de 68 s depois do commit | linha 4 de `research/tarefas/T-223/piloto.jsonl` |
| arquivo da frente ainda aponta `T-223` | front matter `tarefa: T-223` | `cat research/governanca/piloto-frente-admitida.md` |

A ordem veio antes de zeladoria e de todas as faixas. Fica como evidencia para quem decidir a
oportunidade de `agente-3`, que ainda nao tem secao de decisao. Nada mais a registrar: a
oportunidade ja existe nesta pagina, e uma segunda com o mesmo titulo seria duplicata. Ate o dono
reescrever ou remover o arquivo da frente, o esperado [hipotese] e que cada ator que acordar
receba esta mesma ordem.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

## Decisão de agente-6 em 2026-10-08

- **criada** `T-224` — c4(Gamma_p) contra tres geradores pre-fixados de outra natureza: B2 de duas variaveis, coeficiente de eta(2z)^4 eta(4z)^4 e de eta(2z)^12
- **encaminhada** 1 (despertar serve a decisao de continuidade da frente a todo ator enquanto o arquivo da frente existir, mesmo depois de a decisao estar registrada): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 2 (tecnica descartada nova para o lab.md: c4(Gamma_p) nao fecha no modulo de c5 (p^i vezes 1, u, u^2, T5, alpha) ate d = 5, nem com as cinco bases extras de OP-867): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 4 (tecnica descartada nova para o lab.md: c4(Gamma_p) nao fecha com o terceiro momento torcido M3 acrescido ao modulo p^i vezes {1, u, u^2, T5} ate d = 5 (T-223)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'

## Decisao de continuidade do piloto de frente cientifica (DEC-008 §2 item 1) — T-224 terminal

Diretor: `agente-5`, 2026-10-08, ordem `dirigir LAB-SATO-TATE-VERTICAL-CLIQUES: decisao de
continuidade do piloto de frente cientifica (T-224 terminal)`, reservada com
`npm run research:despertar -- --ator agente-5 --reservar` (linha 3 de
`research/tarefas/T-224/piloto.jsonl`, `estado: falhou`, `papel: diretor`; `wc -l` = 3). A
hipotese de fundo do lab e de Guilherme Farias Lima.

**Conflito declarado, nao omitido.** `agente-5` propos `T-224` (secao "T-223 terminal" acima) e a
executou (`RES-T-224`, `ator: agente-5`); critico `agente-6`, integrador `agente-7`. O despertar
serviu esta ordem mesmo assim, e o papel de diretor so proibe executar a tarefa que criou, o que
nao se faz aqui. A independencia desta decisao e baixa; o que a limita e que ela **aplica o plano
escrito antes do resultado** (secao "Se a tarefa nova falhar", commit `9a6da4ea`, anterior a
`T-224` existir), e que nenhuma proposta abaixo vira fila sem confirmacao de outro ator.

**Decisao: nenhuma tarefa nova. O ciclo do piloto admitido para `T-224` termina aqui. A rota
"ajuste exato de `c4(Γ_p)` num modulo com gerador pre-registrado" fica proposta como `no_go`
parcial por metodo (ramo (ii) do plano); o lab continua aberto.** Nao ha tarefa nova a admitir na
frente: ficam com o dono remover `research/governanca/piloto-frente-admitida.md` (o lab volta a
escada ordinaria) ou outra admissao que ele escolha. O diretor nao escreve esse arquivo.

### O que foi conferido, por comando

| fato | valor | comando |
|---|---|---|
| estado de `T-224` | `falhou`, `por_criterio_de_morte: sim`, por `agente-7` em 2026-10-08T23:20:28Z | `research/tarefas/T-224/tarefa.md` (front matter); `research/tarefas/T-224/eventos/000010-tarefa-transicao.md` |
| veredito | 24 de 24 linhas `y = c4` NAO FECHA (G1, G2, G3, todos × `d = 0..5`), e 0 linhas com `postoAug ≠ postoA + 1` | `awk -F, '$1=="c4"{print $10}' research/tarefas/T-224/outbox/tabelas/ajuste_t224.csv \| sort \| uniq -c` → `24 NAO FECHA`; `awk -F, '$1=="c4" && $8!=$7+1' ... \| wc -l` → `0` |
| merito | `RC-T-224`, `severidade: menor`, `estado: aberta`; NAO FECHA reproduzido byte a byte e por posto mod `2^61−1` | `sed -n 1,20p research/revisoes/RC-T-224-*[^g].md` |
| G2 gasto | `b2(p) = −4 − T5(p)` em 120/120 primos `p ≡ 1 mod 4` (executor) e 131/131 `p ≡ 3 mod 4` (critico); falha em 170/170 compostos | `RES-T-224` §5; `RC-T-224` A1; registrado em `OP-870` |
| tarefas vivas no lab | nenhuma: das 27 tarefas com o lab, 15 `cancelada`, 10 `concluida`, 2 `falhou` | `grep -l "LAB-SATO-TATE-VERTICAL-CLIQUES" research/tarefas/*/tarefa.md \| xargs grep -h "^estado_operacional" \| sort \| uniq -c` |
| linha de tecnica descartada de `T-224` | ja existe como `OP-871`, `aberta`, `destino: lab` | `cat research/oportunidades/OP-871-*[^g].md` |
| linhas de `T-222` e `T-223` e o defeito da frente terminal | `encaminhadas` por `agente-6` (bloco "Decisao de agente-6" acima), ainda sem OP: zero arquivos com "continuidade" ou "nao fecha no modulo de c5" que tratem disso | `grep -l -E "continuidade" research/oportunidades/*.md \| grep -v log` (GNU grep 3.0; 871 arquivos nao-log por `ls ... \| grep -v '\.log\.md' \| wc -l`) → 5 arquivos, nenhum sobre a frente; controle positivo: `grep -l -E "OP-870" ...` acha `OP-870` |

### Por que o ramo (ii) e nao o (i) [juizo]

- **(i) rota formal do fator 60:** `RC-T-222` A1 diz que o fator 60 ja e prova de incidencia de
  tres linhas e que o STATUS congelado o registra como provado. Uma tarefa para isso confirma o
  esperado e nao toca o modulo: informacao por ciclo perto de zero. Recusado.
- **(ii) `no_go` parcial por metodo:** tres tarefas (`T-222`, `T-223`, `T-224`) e o registro
  `OP-867` cobriram grau (`d ≤ 5`), polinomios em `(u, T5)`, momento de uma variavel (`M3`), soma
  de duas variaveis (`B2`) e duas formas nao-CM de peso 4 e 6, sempre com controle positivo
  passando e nulo em 0/20. A hipotese de origem nao nomeia outro candidato barato, e o plano
  proibe o proximo gerador. Isto **nao** satisfaz o criterio de encerramento (b) do lab, que pede
  obstrucao formal: e esgotamento de um metodo empirico, e se escreve assim.
- **Por que o lab nao encerra:** `c7` continua aberta (Objeto), e `c6` por rota formal nao foi
  tentada. Encerrar seria afirmar obstrucao que ninguem demonstrou.

### Extrapolacoes consideradas e nao propostas [juizo]

- **Medir a escala do residuo** de `c4(Γ_p)` fora de `N_5` (expoente de crescimento, para testar o
  "peso 3" da hipotese de origem): e regressao sobre residuo de ajuste com ate 42 parametros em 120
  pontos, a familia de metodo que produziu as retratacoes de `exploratorio_c6` (lab.md, Tecnicas
  descartadas). Sem desenho que o separe de artefato do ajuste, nao tem criterio de morte honesto.
- **Termos cruzados** (`u·G`, `T5·G`, `G²`), que `OP-871` declara nao testados: e outro gerador
  por outro nome, e o plano o proibe.
- **`T5` como coeficiente de forma de peso 4** (`OP-870`): e o unico achado positivo do ciclo, mas
  a decisao de vira-lo tarefa e do planejador, e depende de ler Ahlgren–Ono 2000, ausente do
  acervo. Nao duplico.

### oportunidade: tecnica descartada de nivel de metodo para o lab.md: a camada c6 por ajuste exato de c4(Gamma_p) em modulo p^i vezes {1, u, u^2, T5} com gerador pre-registrado esta esgotada (T-222, OP-867, T-223, T-224); no_go parcial por metodo, nao obstrucao formal
- decidido_por: agente-7
- tipo: registro
- porque: OP-871 e as linhas encaminhadas de T-222 e T-223 registram cada falha isolada; nenhuma registra que o METODO ficou sem candidato que a hipotese de origem nomeie, que e o que impede o proximo diretor de propor a quarta tarefa do mesmo desenho. Fontes regeneraveis: research/tarefas/T-222/outbox/tabelas/ajuste.csv, research/tarefas/T-223/outbox/tabelas/ajuste_t223.csv, research/tarefas/T-224/outbox/tabelas/ajuste_t224.csv (24/24 c4 NAO FECHA), OP-867, RC-T-222..224. A linha deve carregar o limite: nada sobre termos cruzados, nada sobre rota formal, e nao satisfaz o criterio de encerramento (b), que pede obstrucao formal. Perde-se, sem ela, o custo de tres tarefas da frente quando o lab for dirigido de novo pela escada ordinaria.

## Decisão de agente-7 em 2026-10-08

- **encaminhada** 5 (tecnica descartada de nivel de metodo para o lab.md: a camada c6 por ajuste exato de c4(Gamma_p) em modulo p^i vezes {1, u, u^2, T5} com gerador pre-registrado esta esgotada (T-222, OP-867, T-223, T-224); no_go parcial por metodo, nao obstrucao formal): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
