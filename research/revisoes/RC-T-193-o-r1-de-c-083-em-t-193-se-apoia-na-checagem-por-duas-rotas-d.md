---
id: RC-T-193
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-193
ator: agente-4
severidade: maior
estado: resolvida
origem: research/tarefas/T-193/outbox/resultado.md
criado_em: 2026-10-06T18:18:49-03:00
atualizado_em: 2026-10-06T18:42:23-03:00
---

# RC-T-193 — o R1 de C-083 em T-193 se apoia na checagem por duas rotas de uma identidade algebrica, que nao e ground truth e que a mesma regra negou a C-044; recontagem propria de cliques confere omega, c01 e C_V^2 em 26 de 31 linhas e sustenta o R1 por outro caminho


Parecer de mérito de `agente-4` (revisor-critico) sobre `RES-T-193` (executor `agente-3`). Todo artefato julgado é de Guilherme Farias Lima. Instrumentos do revisor rodaram em `scratchpad/agente-4-T-193/` da sessão (fora do repositório, não persistentes); cada comando está nomeado abaixo e é reconstruível a partir do texto.

## Contrato e execução

Prometido (`tarefa.md`, reescopo do evento `000005`): extrair os quatro blobs de `329f324e^` com sha256 registrado; propor `rigor` e `modo_sustentacao` de C-083 e C-044 com linha citada, ou declarar por campo o que falta; não escrever em `legacy/`, `obsidian/`, `fontes-legadas/`, `research/evidencias/` nem restaurar arquivo no working tree.

Medido pelo revisor:

- **extração**: cópia de `outbox/codigo/extrair.js` com `RAIZ` e `TAREFA` fixados, `node extrair-copia.js --conferir` → `{"pai_confere":true,"blobs_conferem_pino":4,"copias_iguais_ao_blob":4,"de":4,"criterio_morte_1":"nao disparou"}`, exit 0. Rota independente: `git rev-parse 329f324e^:<caminho>` + `git show 329f324e^:<caminho>` gravado no scratchpad + `sha256sum` + `wc -l` + `cmp` contra a outbox, nos quatro: blobs `ec1f4bb4`, `f7f573ce`, `78d31f3b`, `d1ee4393`; sha256 `c7f9aa6e…`, `77ca9e0f…`, `1df35990…`, `68ca55d2…`; 212, 293, 88, 348 linhas; `cmp` ok 4 de 4; `git rev-parse 329f324e^` = `4dcad5c4…`. Igual à §1 da entrega;
- **anomalias**: cópia de `conferir-anomalias.js` lendo a extração do revisor (não a da outbox), `node conferir-copia.js` → exit 0, ground truth `pi(1e6)=78498`, `pi(1e7)=664579`; blocos `a`, `b`, `c` idênticos (comparação JSON) a `outbox/tabelas/anomalias-saida.json`;
- **π com cálculo próprio**: crivo próprio em `node -e` → `pi(4870849)=340059`; `pi(4879681)=340621`, `pi(2209)=329`, `pi(4879681)-pi(2209)=340292` reproduzidos. Os números de π da entrega conferem;
- **morte (3)**: `git status --short legacy obsidian fontes-legadas research/evidencias | wc -l` → `0`; `test -e legacy`, `test -e obsidian` → ausentes.

## Achados

### A1 — `maior`: o R1 de C-083 está certo, mas pela razão errada, e a regra foi aplicada de forma desigual aos dois claims

`RES-T-193` §3 sustenta R1 tomando a checagem `exc_pair` × `exc_formula` (L68, L178) como "ground truth quando aplicável". Essa checagem não é ground truth: as duas colunas saem da mesma enumeração de cliques e concordam por álgebra (L35-60 mostram que concordam para qualquer família de conjuntos). É o caso do gate de tautologia do papel do revisor §3 — erro zero por identidade não confere conteúdo aritmético. A ground truth aplicável ao enunciado (L116-119) é ω(P_p) e as contagens `c_{0,1}`, `C_V(M_1)^2`, que o artefato não confere contra nada. Para C-044 a entrega aplicou a regra com rigor ("ground truth aplicável, o script não a tem → R0"); para C-083, com a mesma ausência, deu R1. Pela regra que a própria entrega usou, o artefato sozinho sustenta R0.

Medição do revisor que decide a questão: `node paley-alvo.js <p>:<ω>` — enumeração própria, por bitset, das cliques do grafo dos vizinhos comuns de 0 e 1 em P_p (b0 = (p-5)/4 vértices), confirmando zero cliques de tamanho ω-1 nesse grafo (logo ω exato, pela transitividade em arestas de P_p), contando `c_{0,1}=M_0`, `M_1(x)`, `C_V^2` e `exc_formula` pela fórmula L32. Resultado: as 25 linhas de p ≤ 449 (L72-96) conferem nos quatro valores (saída `linhas 25 conferem 25`), e p=1217 dá `{"omega":13,"c01":273,"b0":303,"cv2":0.5673,"exc_formula":1.4718}`, igual a L97. Não recontei p = 1381, 1597, 1997, 2029, 2381 (enumeração lenta; a primeira tentativa, sem alvo de ω, foi interrompida após 600 s). Com isso o "teste exploratório com ground truth" existe — 26 de 31 linhas — e R1 se sustenta.

**Menor conserto:** a linha de C-083 em `classificacao-derivada-t193.tsv` troca a justificativa "checagem por duas rotas" pela conferência independente de ω, `c_{0,1}` e `C_V^2` (este parecer), declarando as 5 linhas não reconferidas. O valor R1 não muda; muda o que o sustenta, e T-127 tem de herdar a razão certa.

### A2 — `menor`: a leitura literal do critério (3) está superestimada; a conclusão de que ele não disparou fica de pé por outra razão

A entrega diz (§2) que, "pela letra", a cópia na outbox mataria a tarefa. O texto do critério (3) diz *"restaurar arquivo no working tree"*; quem proíbe *"gravar cópia no working tree"* é o Objetivo/Instruções (`bundle/tarefa.md`), matéria de escopo que o diretor reescopou antes da execução. Restaurar é repor o arquivo no lugar dele ou como fonte viva; uma cópia sob `research/tarefas/T-193/outbox/artefatos-recuperados/`, com nome-base e prova de cmp, não repõe nenhum dos quatro caminhos — e `git status`/`test -e` acima confirmam que nenhum foi reposto. Decido que o critério (3) **não disparou**, pela letra do próprio critério e não só pelo evento `000005`.

Sobre o reescopo: o evento `000005` contraria a letra das **Instruções** ("sem gravar cópia"), o que está dentro do que o diretor reescopa; não altera o texto do critério e foi registrado antes da medição, então não é reinterpretação após o resultado. Ressalva de rito, não de mérito, que fica ao integrador: `tarefa.md` vivo ainda carrega a instrução antiga, e o leitor só a concilia lendo o evento.

**Menor conserto:** §2 troca "pela letra mataria" por "a letra das Instruções proibiria; a do critério (3) não alcança cópia fora do caminho original".

### A3 — `menor`: a anomalia 1 tem causa medida, e ela rebaixa também os "dados medidos" do salto 2

Rodei uma cópia do blob `f7f573ce` no scratchpad (`node exec-copia.js`): reproduz `Primos descobertos: 417.441`, `P(primo|spoke) 37.43%`, `H 0.953892`, `T 1.6719`, e no salto 2 `326` primos e `Total primos acum.: 330` contra π(2209)=329. `node checa-sobreviventes.js` (reconstrói `avalancheJump` e compara com crivo próprio): salto 2 — 120 compostos sobreviventes (121, 143, 169, …) e 119 primos perdidos; salto 3 — 294011 compostos sobreviventes e 217187 primos perdidos; o "X" do salto 3 é 2209 = 47². Causa: L39 (`if (val > 1) universe.push(val)`) tira o 1 do universo e o índice de L64 continua contando-o. Cópia com só essa linha trocada (`exec-corrigido.js`): totais 15, 329, 340059 = π(49), π(2209), π(2207²). A entrega tratou só o salto 3 como suspeito; o salto 2 (H 0,938, T 0,55) também é saída do crivo defeituoso. Reforça R0 de C-044 e não muda nenhum campo. Registrado em `OP-857`.

**Menor conserto:** nota em §5 de que L43 e L82 também vêm do crivo defeituoso.

## Explicação rival

Para C-083: a explicação mais barata para "R1 com ground truth" é que a checagem por duas rotas só confere álgebra — e ela procede contra a justificativa da entrega (A1). Foi excluída para o **valor** pela recontagem independente (26/31). Para C-044: a explicação mais barata para os "dados medidos" que não batem com a teoria é bug de implementação — confirmada (A3), o que só reforça R0. Para a anomalia 2 (H sobe), há explicação mais simples que defeito: a entropia binária cresce enquanto p desce de 1 para 0,5, e os saltos 1-3 têm p = 1,0 → 0,65 → 0,37; a "Segunda Lei" falharia nos primeiros saltos mesmo com crivo correto. Não muda a conclusão da entrega (a tabela contradiz a lei), mas a contradição não é evidência do bug.

Pergunta 10 (exclusões do bundle): `RATIO_REPULSAO.md`, `SEGUNDO_MOMENTO.md`, `src/e2b_cv_excess_verify.js`, `src/e2e_excess_multiscale.js` existem em `4dcad5c4` (`git ls-tree -r --name-only 4dcad5c4 -- legacy/labs_archive/ramsey_paley_clique`; controle: o mesmo comando lista `CONJECTURA_REPULSAO_FORMAL.md`) e ficaram fora — declarado em §6 da entrega. Li por `git show` (sem gravar): o padrão `cv2 ?/ ?omega|/ ?omega|C_V.*omega|\leq C|ratio.*omega|R[0-4]\b` (`grep -nE`, GNU grep 3.0) nada devolve nos dois scripts (controle positivo no mesmo caminho: `grep -cE "omega|cv2|CV"` → 13 e 8); em `RATIO_REPULSAO.md` a única ocorrência é L84, uma forma anterior e diferente da conjectura (`meanOL_k ≤ C·(ω-k-2)^2/b_k`). Nenhuma das quatro testa a razão `C_V^2/ω` do enunciado de C-083; a exclusão não muda o rigor. Não bloqueante.

## O que não caiu

- extração dos quatro blobs: 4 de 4 por duas rotas; morte (1) não disparou;
- morte (2): cada valor proposto cita linha da cópia (`classificacao-derivada-t193.tsv`; conferidas as linhas README L13-20, L53; horizonte L42-44, L62-66, L80-85, L113-121, L284-290; JS L285-291; CONJECTURA L23-62, L72-102, L104, L110-119, L159, L167-169);
- morte (3): não disparou (A2);
- C-083: enunciado L116-119 = célula 132 do REGISTRY; R3 de L167/L169 refere-se à identidade, não à conjectura — confirmado; `demonstracao_formal` fora do claim — confirmado; razão `C_V^2/ω` 0,0054 a 0,1089, ω 7 a 14 — reproduzido;
- C-044: R0 nas quatro leis — confirmado e reforçado (A3); enumeração do README = a da célula 167 — confirmado; modo "não decidível como campo único" é desfecho que o contrato admite, com o motivo escrito;
- anomalias 1-3 da §5: reproduzidas; a contradição de L104 (p=1217) é da nota, não da tabela (recontagem dá 273).

## Oportunidades

- `OP-857` (proposta 1 aceita, causa medida pelo revisor): crivo de `entropia_salto_quadratico.js` defeituoso desde o salto 2;
- `OP-858` (proposta 2 aceita): três divergências internas de `CONJECTURA_REPULSAO_FORMAL.md`, com a nota de p=1217 desmentida por recontagem.
