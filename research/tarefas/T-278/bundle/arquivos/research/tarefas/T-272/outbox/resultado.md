---
id: RES-T-272
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-272
ator: cientifico-T272-s1
bundle_id: bundle:efa58395-f5ac-4ee8-96d2-b3ae71e3819a
criado_em: 2026-10-26
atualizado_em: 2026-10-27
---

# RES-T-272 — Custo e falhas do fluxo nas 271 tarefas anteriores a T-272, e parecer por candidata A-G

**Estado de execução: `passou`.** O critério de morte da tarefa (nenhuma candidata sustentada) não disparou: duas candidatas (A e B) atingem o limiar pré-registrado de ganho e não têm risco sem guarda às quatro condições de `AGENTS.md` §2.5. `passou` significa só que a execução satisfez o critério pré-registrado; não prova que a mudança proposta é boa, e o parecer de mérito é do `revisor-critico`. **Rigor: R2** (população inteira do repositório, um instrumento, uma escala; sem modelo nulo, pois não há estatística candidata). Autor intelectual das ideias e da pergunta: Guilherme Farias Lima; o que segue são medições e pareceres de execução.

## 0. Resumo em uma tabela

Rótulos: **[medição]** saiu de script versionado nesta outbox; **[leitura]** veio de ler `tarefas.js` ou um papel do bundle, sem rodar; **[juízo]** é meu; **[hipótese]** não medida. `limiar_material` = `ceil(0,005 × 3430)` = **18** transições (regra pré-registrada).

| cand. | veredito (regra pré-registrada, lida de forma conservadora) | ganho medido | risco às condições 1-4 e à separação |
|---|---|---|---|
| A critico devolve | **SUSTENTA COM GUARDA** (fraca) | **teto 42, mínimo desconhecido** (1,22% das transições no teto): o repasse é identificado por regex sobre o motivo (citar não é repassar) e o intervalo 21-42 depende de um classificador instável (§5) | exige abrir duas guardas de `exigirSeparacao`; sem guarda nomeada seria R3/R5 |
| B contexto_pronto→executando | **CORREÇÃO DE DEFEITO OP-935/OP-937, não simplificação medida**; rival não excluído | 195 transições de registro, mas 169 de 214 pares caem em ≤ 300 s (mesma sessão): só ≈ 45 podem ser invocação separada | rival: elevar `CLAIM_TTL_MS` ou renovar a lease antes de `executando`; a aresta não remove a lease de 5 min de `devolvida→reivindicada`. A guarda `montou !== ator` teria de migrar (R5) |
| C critico para em em_conformidade | **NÃO SUSTENTA (ganho)** | U = −5 (acrescenta uma transição e um ator por caso) | sem risco às condições; custo líquido positivo |
| D1 `create --origem` move a OP | **NÃO SUSTENTA** pela regra (U = 1 < 5); medida pós-hoc aponta 16 réplicas manuais + 1 omissão | ver §4.D | sem risco; já tem portador (Z-100) |
| D2 prazo/triagem das aceitas | **NÃO SUSTENTA** | U = 0 por construção | cria rito, não remove passo |
| E `criar` recusa corpo vazio | **NÃO SUSTENTA** | 2 OPs vazias em estado vivo (aberta); 7 das 9 vazias já estão encerradas ou recusadas | recusar na criação quebraria o fluxo dominante (89,81% das OPs têm o corpo preenchido depois) |
| F hash LF no `montar-contexto` | **NÃO SUSTENTA** (mecânica atinge, o construto não) | 18 tarefas com `refresh`/`HASH_MISMATCH`; só 4 com CRLF no mesmo motivo; 2 desde a data de OP-936 | R1 se o pino deixar de bater com checkout limpo |
| G checklist de entrega | **NÃO SUSTENTA** pela regra (38,83% < 40%) | 40 devoluções em classes mapeáveis; classificador instável (28% a 81%) | sem risco às condições; duplica norma existente |

**Nota de reentrega (devolução formal de integrador-T272-s1):** os números de rodadas do parecer RC-T-272 (2161/1728 etc.) vêm de scripts do crítico fora do repositório; não os cito como fato meu. Os dois vereditos A e B foram reescritos acima; C a G e o pré-registro não mudaram.

**Números do arquiteto que divergiram** (detalhe em §2): (i) "264 mesmo ator / 39 diferente" compara todas as 303 reivindicações posteriores a 2026-08-25, inclusive as 89 de conserto; para a decisão de B o par certo é `contexto_pronto → reivindicada` (214): 195 iguais, 19 diferentes, **todas as 19 em 25-26/ago, nenhuma depois**; (ii) "bloqueios citando lease: T-098, T-104 (3x), T-159, T-262": só T-262 é a lease de 5 min de reivindicação; (iii) "73 arquivos com HASH_MISMATCH ou CRLF" não reproduz: 85 no escopo declarado aqui; (iv) as contagens por classe de motivo ("~50/~24/~17") só reproduzem em um caso (50 = rótulo múltiplo de linguagem).

## 1. Pré-registro e instrumento

- **Pré-registro** escrito em `executando`, antes de existir o script e antes de eu ler qualquer motivo de evento: `outbox/tabelas/pre-registro.txt` (sha256 LF `5362856b77bf69b5874fe774897080f26fc972338a5288c0beb62329dfff5cbd`) e `outbox/tabelas/pre-registro-regras.json` (sha256 LF `20f61dfda01358b6533a82f871d5051801a2d59f67e9377dca697bed3e5d4e61`; classes, regex, unidade de ganho, limiar e regra de decisão por candidata). Convenção: LF, 0 CR nos dois (`grep -c` de CR = 0). O script recusa rodar (exit 3) se os dois digests mudarem. A ordem de escrita está em mtime (`ls -l --time-style=full-iso`, horário local UTC-3: regras 21:15:16, pré-registro 21:15:37, script depois) e não é prova externa: nenhum commit foi feito por mim.
- **Honestidade sobre o que eu já sabia:** o resumo do arquiteto em `tarefa.md` (contagens de classes) era conhecido; o pré-registro o declara.
- **Ordem de execução imposta pelo TTL:** `executando` foi registrado às 00:11:28Z, antes do pré-registro (≈00:15Z). O protocolo manda pré-registrar antes de `executando` (OP-937); a lease de 5 min não deixa. É o mesmo defeito de OP-935/OP-937, vivido aqui, e é um dado a favor de B.
- **Motor:** `node v26.7.0`, `fs` + `RegExp`; nenhum `grep`. Scripts (todos somente leitura): `outbox/codigo/medir_fluxo_t272.js` (pré-registrado), `medir_poshoc_t272.js` e `medir_bloqueios_t272.js` (pós-hoc/exploratórios, rodados depois de ver a saída do primeiro), `reproduz_preliminar_t272.js`, `delta_cp_reiv_t272.js`. Comando e saída de cada um: ver cabeçalho do script e `outbox/tabelas/saida_*.txt`.
- **Denominador** (`saida_medir_fluxo.txt`, cabeçalho): 271 tarefas (T-272 excluída), 4928 arquivos lidos, 0 ilegíveis, 271 `tarefa.criada` + 3430 `tarefa.transicao` + 14 `tarefa.reescopo`, 942 OPs, evento mais recente 2026-10-26T23:16:12Z, digest dos caminhos lidos `820cbb11…5077`. **Declaração de escopo:** os dados foram lidos do disco, não do bundle (corpus demais para congelar); duas corridas com o mesmo digest de caminhos deram os mesmos números.
- **Controles positivos** (10 de 10 passaram; `medicao_t272.json`, `controles`): 6 sentenças sintéticas reencontram a classe esperada; 103 devoluções visíveis; **325 transições `em_revisao → em_conformidade` visíveis** (por isso "0 devoluções a partir de `em_revisao`" não é instrumento cego); sequências contíguas em 271 de 271 tarefas; `NEXT` lido de `tarefas.js` contém `em_conformidade → devolvida`. Cadeia de estados: 0 violações em 3430 transições.
- **Linhagem:** estrita (regra no JSON). `-sK` de rótulo `papel-Tnnn-sK` e `sub-agente-N-x` não criam ator novo. Efeito medido: dos 295 pares `contexto_pronto → reivindicada`, 195 têm o mesmo rótulo bruto e **195 a mesma linhagem estrita** (o sufixo não mudou nenhuma conta); a regra grossa (primeiro segmento) dá 203 no total e 195 depois de 25/ago.

## 2. Os números do arquiteto, um a um

| preliminar | reproduzido | comando | nota |
|---|---|---|---|
| 271 tarefas, 3430 transições | **igual** | `medir_fluxo_t272.js` | |
| mediana 10 transições, 32,18 h "por tarefa fechada" | **igual, com "fechada" = concluída ou falhou (227)** | `reproduz_preliminar_t272.js` | concluídas (199): 10 e 31,18 h; as três terminais (264): 9 e 36,80 h. O arquiteto não disse que `cancelada` ficou fora |
| 103 devoluções, todas de `em_conformidade`, 0 do crítico | **igual** | `medir_fluxo_t272.js` | `NEXT.em_revisao` não tem `devolvida` ([leitura] `tarefas.js:83-84`; saída em `tabelas/next_tarefas_js.txt`) |
| classes ~50 / ~24 / ~17 | **diverge** | ver §3 | meu rótulo múltiplo de linguagem = 50; hash/bundle 14; cabeçalho 26 (primário) |
| T-200+: 32 de 34 citam RC/achado | **igual** (regex ampla `rc-t-?\d+\|achado\|parecer`) | idem | o fechamento do crítico declara "sem bloqueante" em parte deles, ver A |
| 1437 de 3430 de montagem/reivindicação | **igual** com o conjunto {contexto_pendente, montando_contexto, contexto_pronto, reivindicada} (41,90%) | idem | com `executando` junto, 1823 |
| contexto_pronto→reivindicada: 264 mesmo / 39 diferente | **igual na definição do arquiteto; errado para B** | `reproduz_preliminar_t272.js` | ele comparou 303 reivindicações (214 vindas de `contexto_pronto` + 89 de `devolvida`) com o último signatário de `contexto_pronto`. Para B só valem as 214: 195 / 19, as 19 em 25-26/ago |
| reivindicada→executando: 294 casos, 56 > 5 min | **igual** | `medir_fluxo_t272.js` | no total de 386 são 107 (27,72%); por mês: ago 74 de 138, set 30 de 127, out 3 de 121; desde 14/out, **1 de 31** |
| bloqueios por lease: T-098, T-104 (3x), T-159, T-262 | **diverge** | `medir_fluxo_t272.js`; contexto lido em `outbox/tabelas/saida_poshoc.txt` e no §4.B | 7 eventos em 5 tarefas casam `lease\|claim_lease\|token`; por leitura do contexto, só **T-262#6** é a lease de 5 min |
| `falhou`: crítico 1, integrador 5, legados 22 | **igual como rótulo** | idem | por estado de origem: 20 de `em_conformidade`, 8 de `em_revisao` |
| 222 OPs aceitas, todas > 14 d, mediana 56 d | 222; mínimo 23,02 d; mediana 57,02 d | idem | idade desde `criado_em`/`atualizado_em`, **não desde o aceite**, que o front matter não guarda; a diferença de 1 d é o relógio da corrida |
| 9 OPs com seção vazia | **igual** | idem | 4 encerradas, 3 recusadas, 2 abertas, 0 aceitas |
| 73 arquivos com HASH_MISMATCH/CRLF | **não reproduz** (85) | idem | 54 eventos + 31 OPs + 0 `tarefa.md`; HASH_MISMATCH em 17, CRLF em 70; o escopo do 73 não está declarado |

## 3. Onde o fluxo gasta passos e horas

Tudo em `tabelas/medicao_t272.json` e `medicao_poshoc_t272.json` (as chaves citadas entre crases).

1. **Devoluções** (`devolucoes`): 103 em 69 tarefas, de 213 que chegaram a `em_conformidade` (32,4%). Um laço de devolução (da devolução ao próximo `em_conformidade`) leva mediana **5 transições e 0,81 h** (p90 16,62 h; n = 102). A fração de tarefas com devolução por tarefa que entregou **sobe** por tercil de id: 12/70 (T≤91), 23/79 (T≤181), 34/88 (T>181) [`G.taxa_tarefas_com_devolucao...`]. Sete retrocessos legados `em_conformidade → resultado_entregue`, anteriores à aresta `devolvida` (T-070).
2. **Montagem e reivindicação**: 1437 de 3430 transições (41,90%) chegam em um desses quatro estados; depois de 25/ago, 1022 de 2522 (40,52%).
3. **Bloqueios** (`medir_bloqueios_t272.js`, `saida_bloqueios.txt`; exploratório): **96 das 271 tarefas passaram por `bloqueada` e carregam 1448 das 3430 transições (42,22%)**; são 138 entradas (4,02% das transições), 62 delas vindas de `montando_contexto` e 46 de `em_revisao`; 101 saídas voltam a `contexto_pendente`, 32 vão a `cancelada`.
4. **Horas** (`P4_horas_em_tarefas_concluidas`, exploratório; 199 concluídas, 27 728 h de relógio somadas, mediana 30,57 h por tarefa): `bloqueada` 41,84% das horas (50 tarefas; mediana 33,9 h; p90 787 h), `criada` (fila antes do primeiro passo) 29,88%, `contexto_pendente` 11,54%, `em_conformidade` 6,70%, `executando` 2,16%, `contexto_pronto` 2,05%, `reivindicada` 0,91%, `devolvida` 0,70%. As candidatas A-G mexem em estados que somam, juntas, menos de 12% das horas; **a maior parcela de relógio e de transições está fora de A-G** e vira oportunidade (§7), não parecer.
5. **Unidade de ganho: limite declarado.** O pré-registro assume "1 transição = 1 ordem de despertar" **[hipótese]**. Para B ela é falsa em parte: dos 214 pares `contexto_pronto → reivindicada`, 162 caem em até 60 s e 169 em até 300 s (mediana 8,4 s; `saida_delta_cp_reiv.txt`); 33 passam de 1 h. Em B o ganho é de passos de registro e de exposição a falha de TTL, e só ≈ 45 casos têm intervalo para ser invocação separada. Em A a ordem do integrador é de outro ator (garantido por `exigirSeparacao`), então A conta ordens reais.

## 4. Parecer por candidata

### A. Aresta `em_revisao → devolvida` para o crítico devolver ajuste de achado próprio

- **Regra pré-registrada:** elegível = devolução de `em_conformidade` cujo motivo casa `rc-t-?\d+|achado|parecer` **e** cujo último fechamento do crítico (`em_revisao → em_conformidade`) declara sem bloqueante. U = elegíveis × 1. Limiar 18.
- **Medido:** 97 das 103 devoluções casam o sinalizador de repasse; **42** têm o fechamento do crítico sem bloqueante (39 depois de 25/ago); 55 casam o repasse mas o fechamento do crítico não declara ausência de bloqueante (parecer `maior` ou texto sem a fórmula). U = 42 ≥ 18. Em 16 dos 42 o fechamento do crítico usa a palavra "menor". Em 4 dos 42 o ator do fechamento e o da devolução têm a mesma linhagem estrita (rótulos antigos `agente-N`).
- **Sensibilidade (pós-hoc):** dos 42, 21 têm classe primária fora de {HASH_BUNDLE, CABECALHO_HISTORICO, PROCESSO_ESTADO}, defeitos de rito que o crítico não confere. Com isso U_estrito = 21 (0,61% das transições), ainda ≥ 18. Com a v2 do classificador (motivo cortado em 240 caracteres) seria 41; o classificador não decide bem entre elas (§5), então o intervalo honesto é **21 a 42**.
- **Risco, por leitura de `tarefas.js` do bundle:** (a) `NEXT.em_revisao = {em_conformidade, falhou, cancelada, bloqueada}` não tem `devolvida` (saída em `tabelas/next_tarefas_js.txt`); (b) `exigirSeparacao` recusa `devolvida` a quem julgou o mérito com `QUORUM_INSUFICIENTE` (linha 1036: "ator julgou o merito ... nao pode tambem julgar o rito"); (c) recusa `em_revisao` a quem devolveu em qualquer volta (linha 1065, OP-220). A aresta exige relaxar (b) e decidir (c). Sem guarda, o crítico passaria a exercer `return_for_formal_fix`, que `revisor-integrador.md` §7 reserva ao integrador, e a condição 4 ("integrador distinto do crítico") perderia o sentido operacional. **Guarda nomeada que mantém R3/R4/R5:** (i) a aresta só sai de `em_revisao` e só pelo ator que a abriu; (ii) o motivo cita o `RC-T-NNN` e o menor conserto escrito nele (o crítico não pode pedir experimento novo, `revisor-critico.md` §10); (iii) `concluida` continua exigindo integrador ≠ crítico ≠ executor, e o integrador continua passando por `em_conformidade` mesmo depois do conserto (a aresta não dispensa a conformidade); (iv) a regra (c) fica para devolução do integrador e a do crítico é decidida em teste, não em prosa.
- **Ganho que não aparece na conta:** o integrador de 21 desses 42 devolve por rito (cabeçalho, hash), que o crítico não pega; o laço de devolução continua com 5 transições. O ganho de A é **uma ordem do integrador por caso elegível**, não o laço inteiro.
- **Veredito: SUSTENTA COM GUARDA, de baixa margem. 42 é teto, não ganho; o mínimo é desconhecido** (citar o parecer no motivo, por regex, não prova que o integrador repassou o achado; o intervalo 21-42 depende do classificador que o §5 chama instável). Tarefa de implementação em `propostas.md`, com critério de morte. A mudança toca `tarefas.js` (ferramenta) e `revisor-critico.md` (norma nível 2, `DEC-010`).

### B. `contexto_pronto → executando` direto, com lease de 4 h no mesmo ato

- **Regra:** elegível = par `contexto_pronto → reivindicada` depois de 25/ago com a mesma linhagem estrita. U = elegíveis. Limiar 18.
- **Medido:** U = **195** (de 214) = 5,69% das transições. Os outros 19 pares têm ator de linhagem diferente e **todos caem entre 2026-08-25T00:48Z e 2026-08-26T14:48Z** (`B_ator_diferente_pos_montador_lista`); depois de 26/ago, 0. O motivo é código: `exigirSeparacao`, ramo `reivindicada` ([leitura] linhas 986-991) lança `SEPARACAO_VIOLADA` se `montou !== ator`. Portanto o texto "reivindicada fica para ator diferente" não descreve nenhum caso permitido hoje.
- **Falhas que B tocaria:** 56 de 294 `reivindicada → executando` depois de 25/ago ultrapassam os 5 min (19,05%), 1 de 31 desde 14/out; saídas de `reivindicada` em 396 transições: 386 `executando`, 10 `bloqueada`. **A única dessas 10 que é a lease de 5 min é T-262#6** (OP-935); T-104#6 trata da lease de execução do agente-3; T-104#9 e #12, T-098#4, T-159#9 e T-230#9 só contêm a palavra (leitura do contexto em `saida_poshoc.txt` e no pré-registro; comando `leasectx.js` do scratchpad, não versionado: a leitura está resumida aqui e é **[leitura]**).
- **Risco, por leitura:** `requireClaimLease` (linha 481) e a renovação para 4 h (linhas 1466-1468) existem; B os funde em um ato. Três guardas a migrar: (i) a de `montou !== ator` do ramo `reivindicada`; (ii) o bloqueio a `julgadoresDaEntrega` (o ramo `executando` já o tem); (iii) lease única por tarefa (`acquireLease` de `lease.js`; o token na saída em linha própria, o que fecha OP-935). Sem (i), qualquer ator tomaria um bundle montado por outro: reabriria a separação que a aposentadoria do montador trocou por prova escrita (`PAPEIS.md` §8), e é R5. Com as três, nenhuma das quatro condições é tocada.
- **Efeito de B sobre OP-935 e OP-937:** com a lease de 4 h na entrada, o pré-registro pode ser escrito em `contexto_pronto`, antes de `executando`, que é a ordem que o protocolo pede. Hoje isso é impossível dentro de 5 min (vivido em T-272).
- **Veredito: correção de defeito OP-935/OP-937, não simplificação medida. Rival não excluído:** elevar `CLAIM_TTL_MS` ou renovar a lease antes de `executando` resolveria a janela de 5 min sem tocar a separação, e a aresta nova não remove a lease de 5 min de `devolvida → reivindicada`. Ganho na unidade certa: 195 transições de registro (a unidade pré-registrada), mas 169 de 214 pares em ≤ 300 s, então no máximo ≈ 45 invocações separadas (§3.5), e 1 bloqueio por TTL em 294 reivindicações pós-montador. **A comparação com o rival (TTL maior/renovação) é pré-condição declarada da tarefa de B.** Guardas, se a aresta for escolhida: as três do parágrafo de risco. Tempo de relógio: `contexto_pronto` + `reivindicada` somam 2,96% das horas das concluídas, teto do que B devolveria.

### C. Crítico para em `em_conformidade`; integrador fecha `falhou --por-criterio-de-morte`

- **Medido:** 28 `falhou`: 20 de `em_conformidade`, 8 de `em_revisao` (5 depois de 25/ago com `por_criterio_de_morte: sim` no evento; `P7_C_falhou`); nos 8, o ator que abriu `em_revisao` é o que fechou em 7 (T-169: abriu agente-2, fechou agente-3). 26 dos 28 trazem `por_criterio_de_morte: sim`, 2 trazem `--oportunidade`.
- **Regra:** U_C = −(fechamentos de `em_revisao → falhou` por critério de morte depois de 25/ago) = **−5**. A mudança acrescenta uma transição e um ator por caso, para fechar uma tarefa que não será integrada. A parte "bloqueios que citam falhou ou critério de morte" da regra pré-registrada dá 37 eventos em 34 tarefas e **não discrimina**: casa qualquer bloqueio de montagem que cite o critério de morte (amostra em `saida_medir_fluxo.txt`); só 3 bloqueios (T-050#12, T-066#9, T-200#10) falam de quem pode fechar `falhou`. O instrumento da cláusula era largo demais, e a cláusula de U decide sozinha.
- **Risco:** nenhum às condições 1-4 (`falhou` não promove). O desenho `NEXT.em_revisao.add("falhou")` tem comentário em `tarefas.js:83-84` ("Merito reprovado encerra na hora"). T-200#10 cita uma OP-783 sobre o crítico não conseguir fechar `em_revisao → falhou`; essa OP não está no bundle e **não foi conferida**.
- **Veredito: NÃO SUSTENTA (ganho).** Fixar no papel o que o código já permite não precisa dessa mudança.

### D. `tarefas.js create --origem OP-NNN` move a OP e recusa OP aberta (D1); prazo/triagem para as aceitas (D2)

- **D2 (regra pré-registrada, U = 0):** **NÃO SUSTENTA** como simplificação: acrescenta rito. Para o registro: 222 aceitas; idade desde `criado_em` mínima 23,02 d, mediana 57,02 d, máxima 76,02 d; 222 acima de 14 d (`OPs.aceitas`). Não se mede a causa de falha que o estoque produz.
- **D1, regra pré-registrada:** elegível = tarefa cuja OP de origem está hoje em `aberta` ou `aceita`. Resultado **1** (T-033 → OP-020, `aceita`), limiar 5: **NÃO atinge**. O detector pré-registrado só via a frase "Oportunidade de origem" (34 tarefas) e **não via T-268 → OP-941**, o caso de Z-100: o controle positivo que eu não tinha pré-registrado reprovou. Isso é falha do instrumento, registrada.
- **D1, medida pós-hoc** (`P10_D_v4_aceite`; detector com título "(OP-NNN)" e "Origem: OP-NNN", 43 tarefas; classificador do aceite validado por 3 controles: OP-941 sem registro, OP-598 por ferramenta, OP-669 replicado à mão): **26** pela ferramenta (`planejar.js` grava aceite e `em_tarefa`), **16 em que o planejador decidiu e replicou o `em_tarefa` à mão** (todas desde 2026-09-08, a primeira T-173 → OP-669: o log da OP diz "a criacao usou tarefas.js create ... que planejar.js --criar nao permite"), **1 sem registro de aceite (T-268 → OP-941)**. A frequência que Z-100 diz não ter medido: 1 em 43 sem decisão, 16 em 43 com réplica manual.
- **Risco:** nenhum às condições 1-4 se a recusa de OP `aberta` for mantida (o aceite continua sendo decisão do planejador, `planejador.md` §3).
- **Veredito:** **NÃO SUSTENTA** pela regra pré-registrada. A medição pós-hoc não altera o veredito (regra: vale o mais conservador dos dois), mas é evidência nova para Z-100, e vai como oportunidade (§7).

### E. `oportunidades.js criar` recusa corpo vazio

- **Medido:** 942 OPs; 9 com a seção `## Oportunidade` vazia, **2 em estado vivo** (`aberta`: OP-900, OP-902), 4 encerradas e 3 recusadas; 0 aceitas. 2 OPs sem a seção. Controle: 931 OPs têm a seção não vazia. U_E = 2 < 5.
- **Desenho [leitura]:** `createOpportunity` (`oportunidades.js`, comentários das linhas 139-141) grava o esqueleto quando `secoes` não vem; os placeholders do template ficam nas seções. Pós-hoc, **846 de 942 OPs (89,81%)** têm no `.log.md` uma linha posterior de preenchimento do corpo (`P11`): criar e preencher em dois passos é o fluxo dominante. O mesmo comentário diz que `planejar.triar` recusa OP sem a seção preenchida; `planejar.js` não está no bundle e **não o executei**.
- **Veredito: NÃO SUSTENTA (ganho).** Recusar na criação quebraria o fluxo que 9 de 10 OPs seguem.

### F. Hash de saída do `montar-contexto` normalizado em LF (OP-936)

- **Regra pré-registrada:** tarefas com transição cujo motivo casa `hash_mismatch|crlf|refresh` ≥ 10 **e** citam CRLF em ≥ 5. Resultado: **33 e 22**: a regra, mecanicamente, atinge.
- **O construto não é medido por essa regra.** Amostra de 14 motivos com "crlf" (`crlfctx.js` do scratchpad, não versionado; descrição aqui): a maioria é relato de verificação feita ("diff vazio apos normalizar crlf", "LF, zero CR"), não volta perdida. Medida de construto (pós-hoc, `P8b`): só `refresh` ou `HASH_MISMATCH` no motivo, **18 tarefas, 23 transições**; com CRLF no mesmo motivo, **4 tarefas**; desde 2026-10-14 (data de OP-936), 2 tarefas. 4 < 5.
- **[leitura]** `OP-936` diz que o `build` já hasheia a saída em LF (OP-437); a perda é o pino do manifesto calculado por `sha256sum` do arquivo CRLF. `agente-cientifico.md` §6 já manda pino LF para artefato novo. O remédio de F, como escrito, é o que o `build` já faz; o que falta é `plan` imprimir o digest LF ou o papel dizer isso em uma linha, que `OP-936` já registra como custo de uma linha.
- **Risco R1:** o pino precisa continuar batendo com os bytes de um checkout limpo (`.gitattributes eol=lf`).
- **Veredito: NÃO SUSTENTA.** A regra mecânica e o construto divergem; decidi pelo mais conservador e o declaro aqui. Se a regra mecânica valesse sozinha, F estaria sustentada por contar menções a CRLF que não são falha.

### G. Checklist de entrega no papel `agente-cientifico`

- **Regra:** devoluções em classes mapeadas ≥ 18, ≥ 40% das devoluções, ≥ 3 classes cada uma em ≥ 3 tarefas.
- **Medido (v1):** U_G = 40 de 103 (**38,83%**): 3 das 3 condições só falham na porcentagem, por 1,17 ponto. Quatro classes têm ≥ 3 tarefas (LINGUAGEM_EXCEDE 17 tarefas e 12 executores de linhagem estrita distintos; PREREG_POSHOC_CONSTRUCAO 11 e 6; AUSENCIA_DENOMINADOR_CONTROLE 6 e 4; CONTA_IDENTIDADE 3 e 3). FONTE_NUMERO_COMANDO e JUIZO_MARCADOR têm 0 como classe primária (sombreadas por classes de prioridade maior; como rótulo múltiplo, 15 e 4).
- **Sensibilidade ao classificador (pós-hoc, `P1`):** a parcela de G é **38,83%** (v1 primária), **80,58%** (v1, qualquer rótulo) e **28,16%** (v2: motivo cortado em 240 caracteres). Um número que varia de 28% a 81% por escolha de classificador não separa.
- **Leitura manual da coorte T-200+ (34 devoluções; [juízo], `tabelas/codificacao_manual_T200mais.tsv`):** 11 "texto excede o medido", 4 pós-hoc/pré-registro, 4 profundidade de leitura/ausência (AGENTS §2.11), 3 por construção, 3 juízo não marcado, 3 fato do repositório sem comando (§2.10), 2 conta/número, 2 citar o que já existe, 2 fora do checklist. 32 de 34 mapeáveis. É codificação minha, não regenerável por script, e não decide.
- **Contra, e a favor, sem decidir:** cada item já está em `AGENTS.md` §2.10/§2.11 ou no papel do integrador (item 7); um checklist só ajuda se o defeito vem do custo de achar a regra, e não do descumprimento **[juízo]**. A favor: a fração de tarefas com devolução por tarefa entregue sobe por tercil (12/70, 23/79, 34/88), e na coorte T-200+ as classes de rito (hash, cabeçalho) caíram (HASH_BUNDLE 12 → 1; CABECALHO_HISTORICO 14 → 6) enquanto as semânticas ficaram.
- **Risco:** nenhum às condições 1-4 (acrescenta conferência do executor); altera `agente-cientifico.md`, norma nível 2 com quórum de 3 linhagens (`DEC-010`).
- **Veredito: NÃO SUSTENTA** pela regra pré-registrada. Vai como oportunidade de re-teste com codificação pré-registrada, não como tarefa (§7).

## 5. As classes de motivo de devolução, com amostras e limites

Regras no JSON; amostras de cada classe (5 por classe, 15 em OUTRA, espaçadas pela ordem de tarefa) em `tabelas/amostras_classes.txt`; as 103 linhas em `tabelas/devolucoes.tsv`. Classe primária (v1, prioridade 1→10): CABECALHO_HISTORICO 26, LINGUAGEM_EXCEDE 20, HASH_BUNDLE 14, OUTRA 12, PROCESSO_ESTADO 11, PREREG_POSHOC_CONSTRUCAO 11, AUSENCIA_DENOMINADOR_CONTROLE 6, CONTA_IDENTIDADE 3, FONTE_NUMERO_COMANDO 0, JUIZO_MARCADOR 0. OUTRA = 11,65% (< 25%: o gatilho de refinamento do pré-registro não disparou).

**Defeito do classificador, achado na leitura das amostras:** o motivo de devolução do integrador costuma listar primeiro os itens que **passaram** ("sha256 conferem", "bundle ... itens 1-6 passam") e só depois o defeito. A regra de prioridade então atribui HASH_BUNDLE a uma devolução cujo defeito é linguagem (T-109#23, T-148#40 aparecem na amostra de HASH_BUNDLE). Cortar o motivo em 240 caracteres (v2, pós-hoc) piora: OUTRA sobe para 67 de 103 e a concordância de classe primária com a v1 é 37 de 103. Os dois classificadores são instrumentos grosseiros; só a leitura por item citado pelo integrador separa, e ela não é automatizável com regex neste corpus (49 de 103 motivos citam "item N", em redações diferentes).

**Consequência para as decisões:** as candidatas A, B e C não dependem da classe; D, E e F dependem pouco; **G depende inteira do classificador**, e é por isso que o veredito de G é o mais frágil.

## 6. Limitações, anomalias e o que não foi lido

1. **Corpus vivo.** Dados lidos do disco, não congelados por digest (§1). Duas corridas dão o mesmo digest de caminhos; uma terceira, depois de novas tarefas, vai diferir.
2. **Instrução do manifesto com um erro de referência:** o `manifesto-montagem.md` diz que a contagem de formatos de rótulo de ator está "em prova-contexto"; não está (foi um comando `node` em linha, na sessão, e o script de outbox não a repete). A contagem usada para desenhar a regra de linhagem foi um comando inline sobre os eventos (3380 eventos de qualquer tipo, com T-272 excluída, têm campo `ator` (comando inline repetido no fim da tarefa; a primeira contagem, 3382, incluía os eventos de T-272)); o script de outbox publica `eventos_transicao_sem_ator` = 64.
3. **A, B, C e F dependem de leitura de `tarefas.js`** (hash `93219dbb…ec7`, igual no bundle e no vivo). Não executei a máquina com `--dry-run` nas arestas propostas: elas não existem.
4. **Pareceres RC-T-\* não foram lidos** (excluídos do bundle, motivo no manifesto): "o crítico declarou sem bloqueante" é o que o motivo do evento diz, não o que o parecer contém.
5. **Idade das OPs aceitas** é desde `criado_em`, não desde o aceite.
6. **Pós-hoc** (`medir_poshoc_t272.js`, `medir_bloqueios_t272.js`): classificador v2, detector de origem v2/v3/v4, horas por estado, bloqueios, F de construto, E em dois passos. Rodei o detector de passagem da OP **duas vezes**: a primeira versão (texto livre) deu 43 de 43 "com passagem" e **reprovou no controle** (contou OP-941, o caso de Z-100, como com passagem); foi descartada e substituída pela v3 e depois pela v4, ambas registradas na saída.
7. **Scripts do scratchpad não versionados:** `crlfctx.js` (contexto de "crlf" nos motivos) e `leasectx.js` (contexto de `lease`/`token` nos 7 bloqueios); o que deles entra neste resultado é **leitura**, rotulada, e os 7 e 14 eventos citados se reencontram pelo `medir_fluxo_t272.js`.
8. **Fora do escopo:** o parecer não avalia a conveniência de mudar normas de nível 3 (`AGENTS.md`); nenhuma candidata o pede.

## 7. Propostas

`outbox/propostas.md`: duas tarefas de implementação (A, B), cada uma com critério de morte, e três oportunidades (D1 com a frequência medida para Z-100; re-teste de G com codificação pré-registrada; bloqueios, que carregam 42,22% das transições e 41,84% das horas das concluídas). Quem cria é o revisor.

## 8. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.** Estrutura: medir o custo de um processo por log imutável e hash-encadeado, com regra de decisão por candidata fixada antes de ver o dado, controle positivo do instrumento e sensibilidade ao classificador. Frentes candidatas: a fila de zeladoria (`research/zeladoria/`), a fila de OPs (idade, bloqueio, duplicata) e o ciclo de labs. Custo real de testar: pequeno, um script de leitura por fila. Risco de falsa analogia: cada fila tem semântica de evento própria (a "transição" de OP é edição manual de front matter, não evento), e a unidade de ganho (transição = ordem) foi falsa até em B; transferir a regra sem medir a unidade repetiria o erro. Isto gera hipótese, não resultado.
