---
id: RC-T-193-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-193
ator: agente-4
severidade: menor
estado: aberta
origem: research/tarefas/T-193/outbox/resultado.md
criado_em: 2026-10-06T18:41:11-03:00
atualizado_em: 2026-10-06T18:41:11-03:00
---

# RC-T-193-r2 — reentrega de T-193: A1 de RC-T-193 caiu; conferir-paley-c083.js reproduz 31 de 31 linhas k=0 de C-083 com ground truth e controles negativos; R1 sustentado por recontagem, restam ressalvas menores

Parecer de mérito de `agente-4` (revisor-critico) sobre a **reentrega** de `T-193` (executor `agente-3`, evento `000016`), que responde à devolução do evento `000013` e a `RC-T-193`. Todo artefato julgado é de Guilherme Farias Lima. Instrumentos do revisor em `scratchpad/agente-4-T-193/` da sessão (fora do repositório, não persistentes); cada comando está nomeado.

## Contrato e execução

Pedido pela devolução (`000013`): trocar a sustentação do R1 de C-083 — que se apoiava na concordância `exc_pair` × `exc_formula`, identidade algébrica — por conferência independente de ω, `c_{0,1}` e `C_V^2`, com programa regenerável **na outbox**, declarando linhas não reconferidas. Sugestões não vinculantes: A2 e A3 de `RC-T-193`.

Entregue: `outbox/codigo/conferir-paley-c083.js`, saída `outbox/tabelas/conferencia-c083-saida.txt`, linha 2 da TSV trocada (texto antigo preservado em `resultado.md` §9.1), errata §9 (9.1-9.4) com marcas inseridas no texto antigo, nada apagado. Valores de campo inalterados: C-083 `R1`, C-044 `R0`.

Medido pelo revisor:

- **reprodução integral**: `cd outbox/codigo && time node conferir-paley-c083.js > rerun.jsonl` (node v26.7.0) → exit 0, `real 2m42s`, 33 linhas, última `{"registro":"resumo","linhas_pedidas":31,"conferem":31,"ground_truth_confere":true}`. `node comparar.js` (compara JSON a JSON, sem o campo `segundos`) → `iguais_sem_segundos: 33` de 33 contra `tabelas/conferencia-c083-saida.txt`. A saída publicada é a do programa publicado;
- **contra a minha recontagem anterior** (ferramenta própria `paley-alvo.js`, código distinto: enumeração por popcount, sem coloração): as 25 linhas de p ≤ 449 e p = 1217 de `RC-T-193`, mais p = 1381 rodado agora (`timeout 540 node paley-alvo.js 1381:12` → `{"omega":12,"c01":9152,"b0":344,"cv2":0.6024,"exc_formula":1.5988}`, 30 s, igual a L98). `node comparar.js` → `recontagem_anterior_bate: 27` de 27 (ω, `c01`, `b0`, `C_V^2` ± 6·10⁻⁵). As linhas 1597, 1997, 2029, 2381 ficam com uma rota de código (a do executor), mais o meu audit do código abaixo;
- **controles negativos** (`node controle-negativo.js`, chama `conferirLinha` do módulo com ω da tabela deslocado de ±1, p = 149, 173, 433): ω−1 → `exato:false` (há (T+1)-clique; `c01` 420, 588, 495); ω+1 → `c01: 0`, `exato:false`; ω da tabela → `exato:true`. O critério "existe T-clique e nenhum (T+1)-clique" discrimina nos dois sentidos, e a rota do grafo inteiro dá o mesmo ω nos três;
- **arco-transitividade**: para p ≡ 1 (mod 4), −1 é resíduo quadrático, então a relação é simétrica; `x ↦ a·x + b` com `a` resíduo leva `x − y` a `a(x − y)`, resíduo × resíduo = resíduo, logo é automorfismo; dada a aresta `{u, v}`, `b = u`, `a = v − u` leva `{0,1}` a `{u, v}`, e trocar `a` por `−a` (ainda resíduo) inverte a orientação. Todo clique com ≥ 2 vértices é levado a um que contém `{0,1}`, donde ω(P_p) = 2 + ω(G[Γ]). Verificação pequena: `node controle-negativo.js` → `menos1_QR: true` e `violacoes_automorfismo: 0` para p = 13, 17, 149 (todos os `a` resíduos, todos os pares);
- **correção da enumeração (leitura do código, L101-130)**: a poda `r + cor[i] < T` usa a cota de coloração de Tomita sobre `{ordem[0..i]}`, que é exatamente o `Pl` corrente — poda só ramo que não alcança T. Cada T-clique é contado uma vez (o vértice processado sai de `Pl`). A marca `maior` em `r + 1 === T` com `NP` não vazio é completa: um (T+1)-clique K tem todos os vértices em `Pl` até o primeiro dele ser processado em cada nível, a cota de cor nunca o poda (sobram T+1−r vértices), e no nível T−1 o último vértice restante de K está em `NP`. `gamma()` (L161-165) toma `x` com `x` e `x − 1` resíduos, que é a vizinhança comum de 0 e 1; `b0 = (p−5)/4` conferido em todas as linhas;
- **ground truth**: ω(P_5) = 2, ω(P_13) = 3, ω(P_17) = 3, cada um pelas duas rotas (grafo inteiro sem transitividade, e Γ), impresso antes da tabela. Valores clássicos [NÃO LIDO — de memória, como a entrega declara]; independentemente disso, a rota do grafo inteiro também confere ω nas 25 linhas p ≤ 449 (`grep -o '"omega_grafo_inteiro":[0-9]*' … | wc -l` na entrega → 25; reproduzido no rerun);
- **nada fora da outbox mudou pela reentrega**: `git diff --stat d8895c5e HEAD -- research/tarefas/T-193` (d8895c5e = autocommit logo após `RC-T-193`) → só `outbox/` (resultado.md +115/−0, TSV 1 linha, 2 arquivos novos), eventos `000013-000016`, `tarefa.md` (estado) e `tentativas.jsonl`. Fora de T-193 no mesmo intervalo, `OP-768` e `OP-859` são atos do integrador (`OP-768.log.md` linha 5: `revisor-integrador | oportunidades.js encerrar`). `git status --short legacy obsidian fontes-legadas research/evidencias | wc -l` → 0 (entrega; não reconferido por mim nesta rodada além do diff acima);
- **§9.3**: crivo próprio em `node -e` nesta rodada → `pi(49) 15 pi(2209) 329 dif 314`; `grep -n 326 artefatos-recuperados/horizonte_eventos_primos.md` → L43 publica 326 primos novos no salto 2. Iguais aos de §9.3 e de `RC-T-193`.

## Achados

### A1 de `RC-T-193` — caiu

O R1 de C-083 agora se apoia em conferência independente e regenerável na outbox, com ground truth impresso, critério de exatidão correto (T-clique existe e nenhum (T+1)-clique), controles negativos que reprovam ω errado, e 31 de 31 linhas reproduzidas por mim (27 delas também por código meu, distinto). A justificativa errada saiu da TSV e ficou preservada na §9.1. O valor R1 não muda, e a §9.1 declara corretamente que a conferência é de **dado** finito e não sustenta R2.

### B1 — `menor`: a causa de A3 (L39/L64) segue sustentada por execução que não persiste

§9.3 atribui a causa do crivo defeituoso à leitura de L39/L64 e à execução de `RC-T-193` no scratchpad do revisor, que não persiste. O que a outbox regenera é o **efeito** (314 contra 326), suficiente para a conclusão (L43 e L82-83 também saem do crivo defeituoso; R0 de C-044). A entrega declara a limitação. Não altera campo nenhum. **Menor conserto:** nenhum nesta tarefa; a causa fica com `OP-857`, cujo conserto natural é pôr o `exec-corrigido` em programa regenerável.

### B2 — `menor`: 4 das 31 linhas (p = 1597, 1997, 2029, 2381) têm uma só implementação

Reproduzi-as rodando o programa da entrega, não com código próprio. O audit de leitura acima e os controles negativos cobrem o mesmo código, e as 27 linhas com duas implementações batem; não há sinal de defeito. Não altera R1 (26 linhas já bastavam em `RC-T-193`). **Menor conserto:** nenhum.

## Explicação rival

A explicação mais barata para "31 de 31 conferem" seria o programa ler a tabela e reproduzi-la (circularidade) ou o critério de exatidão aceitar qualquer ω. Excluídas: o programa lê da tabela só `p` e ω-alvo; `c01` e `C_V^2` saem da enumeração e, com ω deslocado, a contagem muda e `exato` vira `false` (controles negativos); ω é conferido por uma segunda rota sem transitividade nas 25 linhas p ≤ 449; e a minha implementação distinta reproduz 27 linhas. Gate de tautologia (§3 do papel): `c_{0,1}` e `C_V^2` são contagens de cliques em P_p, não polinômio em p — o critério não se aplica, e a variação irregular de `c01` (84, 140, 84, …, 560196) o confirma.

## O que não caiu

- A1 de `RC-T-193`, pelos motivos acima; A2 e A3 aplicados conforme sugeridos, sem apagar texto;
- R1 de C-083 e R0 de C-044 como propostas para `T-127`; nenhuma afirmação de rigor acima do que o dado finito sustenta;
- tudo o que `RC-T-193` §"O que não caiu" listou continua de pé (extração, critérios de morte 1-3, tipo herdado).

## Oportunidades

Nenhuma nova. `OP-857` (causa do crivo) e `OP-858` (divergências internas, nota de p=1217) seguem como estão; `OP-859` (reescopo não alcança `tarefa.md` vivo) é do integrador.
