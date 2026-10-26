---
id: bundle:25461751-69ff-4171-8791-c0b1c8fb6c79:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:25461751-69ff-4171-8791-c0b1c8fb6c79
---

# Instrucoes

Origem: pedido do dono em 2026-10-26 ('Atualizar as informacoes do repositorio da OpenIA'); precedente T-225 (`fontes-t225/`, `como-regenerar.md`) e OP-876. Fonte externa: https://github.com/openai/math, commit `7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a` (2026-10-26). Baixado e congelado na etapa 0 em `fontes-t270/` (proveniencia, licenca e profundidade de leitura em `fontes-t270/README.md`); etapa 1 sem rede.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T270-s1`, 2026-10-26, etapa 0)

Tarefa de literatura e de mapeamento, nao experimento numerico. (a) Registrar o que mudou no release `openai/math` entre `fd4aeeb2` (T-225) e `7ef5c0cc5ca4`. (b) Dizer, por objetivo de `research/objetivos/OBJETIVOS.md`, se alguma afirmacao do projeto depende de dureza exponencial de SAT/#SAT (ETH, SETH) e fica superada, contradita ou sem precedencia pela familia 378. (c) Para as familias 032 (Hodge, CM) e 079 (local smoothing): dizer so se alguma afirmacao do projeto as toca.

O mesmo ator monta e executa; nao julga a entrega. Edicao autorizada: somente `research/tarefas/T-270/outbox/`. Obrigatorias: `resultado.md` e `como-regenerar.md`. Opcionais: `propostas.md` (via `node research/ferramentas/propor.js`), `codigo/*.js`, `tabelas/*`.

Fatos ja medidos na etapa 0 e congelados (nao reabrir; citar o arquivo):
- `fontes-t270/openai-math/comparacao/seis-familias.txt`: o extrato de `CONTENTS.md` das familias 003/007/011/012/021/026 tem o mesmo `sha256` em `fd4aeeb2` e `7ef5c0cc5ca4`; idem o extrato de `lean/formalization.yaml` das dez configuracoes usadas por T-225. Os hunks de `CONTENTS.md` entre os commits caem so em 032, 079, 378 e na linha de contagem.
- `fontes-t270/openai-math/comparacao/arvore-fd4aeeb2-7ef5c0cc.txt`: zero caminhos do diff de arvore (40615 caminhos) casam os preprints, `lean/docs` e `ComparatorChallenges` das seis familias. Vale por nome de caminho, nao por conteudo.
- O `LICENSE` do repositorio e Apache-2.0 (`fontes-t270/openai-math/LICENSE`); licenca por manuscrito nao conferida; decisao sobre texto integral e de OP-897, do dono.

### 2. PROFUNDIDADE DE LEITURA (AGENTS.md 2.11)

Familia 378, manuscrito `The Exponential Time Hypothesis is False` (data 25/out/2026, 67 paginas, autor declarado `OpenAI`): o bundle tem so o excerto `excertos/378.excerto.txt` (resumo, Teorema 1.1, Corolarios 1.2-1.4, paragrafos sobre as hipoteses refutadas e sobre as consequencias, inicio do Apendice C). Marque toda citacao `[LIDO — excerto 378, linha n do excerto]`. O executor da etapa 0 leu, alem do excerto, o abstract, §1 a §1.1.6 e o Apendice C.1-C.2 do texto completo (nao congelado); essa leitura vale como informacao do executor sobre o que o excerto omite, mas qualquer afirmacao citada tem de estar no bundle. Secoes 2-6 e Apendices A, B, D nunca foram lidos: nenhuma afirmacao sobre elas, e **afirmacao de ausencia sobre o manuscrito so como 'o excerto nao menciona X; o corpo nao esta no bundle'**.

Verificacao do manuscrito: nenhuma por este projeto. `history.md` congelado diz que um grupo independente (Impagliazzo, Paturi, Williams) examinara a prova; `lean-docs/378.md` declara uma formalizacao com limite mais fraco que o do manuscrito; o catalogo declara `review: status: unchecked`. Toda classificacao e condicional a correcao do manuscrito.

### 3. AFIRMACOES DO PROJETO A CLASSIFICAR (lista minima pre-registrada)

Derivada das tres varreduras de `fontes-t270/varreduras/` (7 raizes, 2156 arquivos legiveis; hits em 28 arquivos para `SAT`), nao escolhida a mao. O executor classifica, no minimo:
- (A1) 'muralha NP' e `K_crit ≈ 0.43 × π(B)²`: `RESUMO.md` da Frente C (linha 22 do original).
- (A2) 'K=257 SAT (713 s) → K=258 TIMEOUT (4 h)' e 'Transicao abrupta': `RESUMO.md` (l.23-24), draft da Frente C (tabela `tab:validation` e introducao), Frente G (Experimento 9) e Bacias (Experimento 10).
- (A3) 'critical hardness' / comparacao com Random K-SAT, no draft da Frente C (Introduction) e em `RESUMO.md` ('Inovacoes', item 1).
- (A4) C-020, 'A Lei do Ressonador governa a transicao SAT→UNSAT' (dossie e saida `resultados_np_cm_transition`).
- (A5) C-021, 'Curvatura > 1 → NP-Dificil' (isomorfismo crivo-clique).
- (A6) C-086, SAT + FWL para R(3,10).
- (A7) `fatoracao_sistema_booleano_gf2.md`, item 'Resolucao via SAT Solvers'.
- (A8) `impacto_gaitsgory_completo.md`, linhas sobre 'NP-dificuldade' e 'SAT→UNSAT governada por CM'.
- (A9) Objetivos 1 a 6 em `OBJETIVOS.md`: para cada um, se o texto do dono invoca dureza exponencial de SAT/#SAT, ETH/SETH, ou limite inferior de circuito. Atencao especifica aos Objetivos 2, 3 e 4, que falam de 'espaco exponencial', 'sub-exponencial' e 'hardware exponencial'.
- Varra `REGISTRY.md` inteiro (claims C-NNN, retratacoes R-NN) em busca de outra afirmacao que dependa de dureza de SAT; afirmacao acrescentada declara onde foi achada. Afirmacao que nao se deixa atribuir a nenhum dos seis objetivos e registrada, mas nao conta para o criterio de morte. Esta tarefa nao edita nenhuma delas: o mapeamento vai em `resultado.md`.

### 4. CLASSES (pre-registro; nao se redefinem depois de ler)

Distincao obrigatoria. O manuscrito 378 e sobre o tempo de PIOR CASO de #k-SAT para k fixo, em instancias com n variaveis e m clausulas, por algoritmo deterministico (excerto: 'For every fixed k'; `ETH`: 3-SAT exige 2^{Ω(n)} no pior caso). Logo, **nao** e afirmacao sobre: (i) a localizacao de um limiar SAT→UNSAT numa familia especifica de instancias; (ii) o tempo de um solver (CP-SAT) numa instancia; (iii) o fenomeno empirico de 'critical hardness' em ensembles aleatorios; (iv) NP-dificuldade ou NP-completude (que o proprio excerto diz nao transferir: 'does not imply that general NP problems admit subexponential time algorithms'); (v) clausulas de largura crescente (o excerto/§1.1.3 diz que o Teorema 1.1 vale por largura k fixa). Um 'timeout' nao e dureza.
- **depende**: a afirmacao do projeto, ou a justificativa dela, invoca (explicita ou logicamente) um limite inferior exponencial de pior caso para SAT/#SAT/k-SAT, ou ETH/SETH/#ETH, ou consequencia condicional a eles.
- **superada**: depende (acima) E o enunciado do 378, se correto, implica a falsidade da hipotese usada.
- **contradita**: o enunciado do 378, se correto, implica a negacao da afirmacao do projeto.
- **sem precedencia**: o projeto reivindica originalidade ou novidade de resultado que o 378 enuncia, ou que a bibliografia do excerto atribui a trabalho anterior.
- **nao depende**: nenhuma das anteriores; o executor diz qual relacao existe ('complementada' se ha relacao tematica sem dependencia logica; 'intocada' se nenhuma).
Em empate, vale a classe mais conservadora que o trecho citado sustentar.

### 5. HIPOTESE, PREDICAO, CRITERIO (papel §2)

- **Hipotese (do dono, T-270):** se o manuscrito 378 estiver correto, ao menos uma afirmacao do projeto sob os objetivos depende de dureza exponencial de SAT/ETH e fica superada, contradita ou sem precedencia.
- **Predicao (nao e criterio):** escrita pelo executor no inicio de `resultado.md`, antes da tabela.
- **Criterio de morte (o de `tarefa.md`, sem reescrita):** a tarefa morre se, lido o corpo da 378 (ao menos enunciado principal e secao de consequencias), nenhuma afirmacao do projeto sob os objetivos depender de dureza exponencial de SAT/ETH, E as seis familias usadas (003, 007, 011, 012, 021, 026) nao tiverem mudado; nesse caso o resultado e so o registro congelado. 'Corpo lido' nesta montagem = o excerto (resumo, Teorema 1.1, Corolarios 1.2-1.4, consequencias, Apendice C) mais a leitura declarada de §1; o executor escreve isto ao lado do criterio e diz que o enunciado principal e as consequencias foram lidos, e que a tecnica (§2-§6) nao.
- **Rigor pretendido:** R1 (leitura de literatura com trechos verificaveis e varreduras de presenca; nada e medido numericamente).
- **Estado de execucao:** `passou` se o criterio de morte nao disparar OU se disparar mas o resultado for entregue como registro; descreva qual caso. `falhou` e `erro` seguem o papel §8.

### 6. CONTROLES

- Controle de leitura: para cada trecho citado do 378, confira com `busca-literal.js` (ou `node`, nunca `grep -i -F`) que o trecho existe verbatim em `excertos/378.excerto.txt` e publique o comando.
- Controle de classificacao: para cada classe diferente de 'nao depende/intocada', cite o trecho do manuscrito e o trecho do claim, ambos verbatim, com arquivo e linha.
- Afirmacao de AUSENCIA sobre o PROJETO ('nenhuma afirmacao depende de ETH'): so com motor, denominador e controle positivo. As varreduras de `fontes-t270/varreduras/COMANDOS.md` ja trazem motor (`rg-harness`, ripgrep 14.1.1), denominador (2156 legiveis; 82 ilegiveis; raizes nao varridas listadas) e a lista de termos; rode um controle positivo proprio sobre `bundle/arquivos/` (por exemplo, o termo `muralha` em `RESUMO.md`) antes de afirmar que um termo e ausente de um arquivo. Zero por termo literal nao exclui dependencia implicita: confira por leitura as afirmacoes A1-A9.
- Tente refutar o 'nada depende': procure no bundle uma passagem em que um timeout, tempo de solver ou limiar SAT/UNSAT seja usado como EVIDENCIA de dureza assintotica, e diga se achou.

### 7. FAMILIAS 032 E 079

Registrar o que `CONTENTS-familias-032-079-378.txt`, `lean-docs/032.md` e `formalization-extrato-032-378.yaml` dizem, e a varredura 2 (zero hits para `Hodge`, `Kakeya`, `Bochner`, `local smoothing` nas 7 raizes). Nao mapear alem disso. 079 so registro. O projeto tem frente de curvas elipticas CM (C-020, CES); relacao por nome nao e dependencia: nao afirme dependencia sem passagem que a sustente.

### 8. PROIBICOES

Sem rede. Nao julgar se o manuscrito esta correto. Nao promover nem retratar claim; retratacao ou rebaixamento so como proposta em `outbox/propostas.md` via `propor.js`. Nao editar `PSQ-*`, `artigos/`, `research/objetivos/`, `fontes-legadas/`, `fontes-t270/`; nota sobreposta, se couber, so pelo integrador via `sobrepor-nota.js` (proponha, nao crie). Nao usar `grep -i -F` juntos. Nao dizer 'descobri'; autoria de toda hipotese do projeto e de Guilherme Farias Lima. Claim token: `lease/lease.md`, unica leitura operacional fora do bundle. Escreva o resultado so do tamanho do que foi lido ou medido.

## Equivalencias de caminhos legados

- `obsidian/brain/pesquisas/teoria_rh/rh_quantum_primorial_circuit.md` -> `fontes-legadas/brain/pesquisas/teoria_rh/rh_quantum_primorial_circuit.md` (sha256 `a2f6137033455adcff0be3fbb76979e3fcd09df97f4790e895ed332c0084c492`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
