---
id: RES-T-270
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-270
ator: cientifico-T270-s1
bundle_id: bundle:25461751-69ff-4171-8791-c0b1c8fb6c79
criado_em: 2026-10-26
atualizado_em: 2026-10-26
---

# RES-T-270 — Registro do release openai/math atualizado para `7ef5c0cc5ca4` (2026-10-26) e mapeamento da família 378 (ETH) contra as afirmações do projeto

**Critério de morte DISPARADO; o fechamento coerente é `falhou --por-criterio-de-morte` (precedente T-262/T-265/T-267). Não é `passou`.** O resultado é entregue como registro. Rigor: **R1** (leitura de literatura com trechos conferidos; nada foi medido numericamente). A hipótese não ficou apoiada neste escopo. `passou` não diz que o manuscrito 378 está correto: **toda classificação é condicional à correção dele**, e esta tarefa não a julga.

A hipótese testada é do pedido do dono: se a família 378 vale, alguma afirmação do projeto sob os objetivos que dependa de dureza exponencial de SAT/ETH fica superada, contradita ou sem precedência. **Predição escrita antes de classificar** (depois de ler o excerto, então não serve de teste): nenhuma dependerá, porque as afirmações do projeto em torno de SAT são limiares de uma família específica de instâncias e saídas de solver, não limites inferiores de pior caso.

**Caminhos.** Os caminhos `fontes-t270/…` citados abaixo são os do bundle (`bundle/arquivos/fontes-t270/…`). Hoje só cinco cópias verbatim ficam em `fontes-t270/`; o resto vive em `research/tarefas/T-270/fontes-externas/` (mesmo subcaminho; ver `como-regenerar.md`).

## 1. Critério de morte (o de `tarefa.md`, sem reescrita)

Morre se (i) lido o corpo da 378, ao menos o enunciado principal e as consequências, nenhuma passagem das raízes canônicas varridas (7 raízes, 2156 legíveis, 82 ilegíveis), lida ou casada por palavra, depender de dureza exponencial de SAT/ETH, e (ii) as seis famílias usadas (003, 007, 011, 012, 021, 026) não tiverem mudado. **Disparou: (i) e (ii) valem.** Profundidade do "corpo lido": o enunciado principal (Teorema 1.1) e as consequências (Corolários 1.2-1.4, parágrafos sobre as hipóteses refutadas, Apêndice C) estão no excerto `[LIDO — excerto 378, linhas 11-17, 24-27, 34-38, 40-47, 49-59, 65-73]`; a técnica (§2-§6) e os Apêndices A, B, D **não foram lidos** e não há afirmação sobre eles.

## 2. O que mudou no release (fd4aeeb2 → 7ef5c0cc5ca4)

- **Seis famílias usadas por T-225: não mudaram.** O extrato de `CONTENTS.md` (003, 007, 011, 012, 021, 026) tem o mesmo `sha256` nos dois commits, `62143b575b1dff88cc165352d52929f614b42cb9cf16b1f57d8ace6733c4d8bd`, 7743 B; o extrato das configurações Lean que o extrato de T-225 contém também (`43aa0fe2…`). Os hunks de `CONTENTS.md` caem só na contagem (linha 3) e nas famílias 032 (l.755), 079 (l.1963) e 378 (l.9149-9164), que são as famílias que o mesmo diff reencontra (controle positivo). Zero dos 40615 caminhos do diff de árvore casa os preprints, `lean/docs` ou `ComparatorChallenges` das seis, nem as pastas Lean `DirichletL`, `Jacobsthal`, `SiegelZeros` (controle: 4051 arquivos dessas pastas existem no commit antigo). `[LIDO — fontes-t270/openai-math/comparacao/seis-familias.txt e arvore-fd4aeeb2-7ef5c0cc.txt]`. **Limite:** a conferência da árvore é por nome de caminho, não por conteúdo; um arquivo alterado no lugar apareceria como `M`, e nenhum caminho das seis aparece como `M` nem `A`.
- **378 (nova): *Disproof of the Exponential Time Hypothesis*.** `CONTENTS-familias-032-079-378.txt`: um manuscrito, *The Exponential Time Hypothesis is False*, com Lean. Data do manuscrito: 25/out/2026 (diretório do preprint); `history.md` o lista em 26/out/2026.
- **032 (*The rational Hodge conjecture for CM abelian varieties*): Lean adicionado.** `history.md`: "A Lean formalization was added." `lean-docs/032.md`: o escopo formalizado é "every rational Hodge class on a complex CM abelian variety is algebraic"; as consequências para Tate sobre corpos finitos e para a conjectura-padrão de Hodge ficam fora do enunciado selecionado. O catálogo lista a configuração `HodgeConjectureCMAbelianVarieties/main.json` e declara `review: status: unchecked`.
- **079 (*Local smoothing for the Euclidean wave equation*): reescrita**, com Kakeya. Só registro (tarefa manda).
- **Contagem:** o README integral congelado diz 721 manuscritos em 373 famílias e "~42% top-line results formalized"; `history.md` (7/out) diz "300 / 719 = ~42%". Também em `history.md`: três manuscritos retirados em 7/out por erro de sinal (*Algebraicity of Weil classes on split abelian eightfolds* e dois dependentes); nenhum tem o título do manuscrito principal da família 032; não li os três e não verifiquei se o 032 depende deles.
- **README:** o texto de proveniência diz que os manuscritos são "raw research data" e "We defer to the math community completely on matters of credit, precedence, and concurrent work" `[LIDO — README-openai-math.md]`. Não verificado por este projeto: `review: status: unchecked` no catálogo.
- **Licença (nota para OP-897).** O `LICENSE` baixado do commit é Apache-2.0 (`fontes-t270/openai-math/LICENSE`, `sha256` `c71d239d…`, `git hash-object` = `261eeb9e…`); o bloco `project` do catálogo diz o mesmo. A premissa dos sidecars de `fontes-t225` ("o LICENSE do repositório não foi baixado") ficou desatualizada. **Não decidi nada sobre os integrais de T-225**: a licença por manuscrito não foi conferida e a decisão é do dono (OP-897); `fontes-t270` seguiu a ressalva e congelou só metadado, extrato e excerto.

## 3. A família 378 — o que o excerto diz e não diz

Enunciado `[LIDO — excerto 378, l.11-17]`: para cada k ≥ 2 fixo existe algoritmo **determinístico** que, dado um k-CNF com n ≥ 20 variáveis e m cláusulas, calcula o número de atribuições satisfatórias em tempo `(n + m)^{O_k(1)} 2^{O_k(n log log n / √log n)}` e espaço `(n+m)^{O_k(1)}`; com m ≤ Dn, `2^{O(n/√log n)}`. Declara refutar ETH, SETH, Gap-ETH e NSETH: "Theorem 1.1 refutes ETH, SETH, Gap-ETH, and NSETH" `[l.40]`, e que "removes one basis for the hardness claims above" `[l.49]`. Consequências: contagem subexponencial de independent sets, q-colorações e perfect matchings (Cor. 1.3, l.28-31), e a lacuna de circuito para uma linguagem em `E^NP` (Cor. 1.4, l.34-38; Apêndice C, l.69-79).

**Três limites que o próprio excerto declara**, e que decidem o mapeamento:
1. É resultado de **pior caso para k fixo**. Sobre o que não o implica: "so our result does not imply that general NP problems admit subexponential time algorithms" `[l.24-27]`.
2. "Theorem 1.1 gives a running-time guarantee for each fixed clause width k, while this hypothesis allows the width to grow with n" `[l.58-59]`: a hipótese de CNF-SAT irrestrito com largura crescente não é a refutada.
3. "Some of the same lower bounds follow from weaker hypotheses that may still hold" `[l.49-50]` (OVC e outras).

**Estado de verificação, declarado pelas fontes e não conferido por este projeto:** o catálogo Lean diz `review: status: unchecked`; `lean-docs/378.md` declara que o Lean prova um limite mais fraco que o do manuscrito, `(L+1)^{O_k(1)} 2^{O_k(n (log log n)^2 / √log n)}` com L o tamanho da codificação, e um comparador `SubexponentialSAT.lean` (não baixado); `history.md` diz que um grupo independente liderado por Russell Impagliazzo, Ramamohan Paturi e Ryan Williams "will examine and explain the proof" e que o material foi publicado de imediato a pedido do grupo.

## 4. Mapeamento por objetivo — alguma afirmação depende de dureza exponencial de SAT/ETH?

**Resposta: nenhuma passagem das raízes canônicas varridas (7 raízes, 2156 legíveis, 82 ilegíveis), lida ou casada por palavra, depende.** A varredura complementar do crítico (RC-T-270 achado 1) deu zero hits nas raízes administrativas/derivadas e nos 27 de 36 PDFs com texto. **Seguem descobertos:** 9 PDFs sem texto e o corpo da 378 além do excerto. Distinção usada (instruções §4): o 378 é sobre o tempo de pior caso de #k-SAT; um limiar SAT→UNSAT numa família específica, ou o timeout de um solver, ou NP-dificuldade, não dependem de ETH.

| # | afirmação do projeto (fonte no bundle) | objetivo | o que ela é, pelo texto | classe |
|---|---|---|---|---|
| A1 | "K_crit ≈ 0.43 × π(B)² — escala quadrática da muralha NP" `[RESUMO.md:22]` | nenhum dos seis (Frente C) | ajuste de uma fronteira aritmética: no draft, "K_crit(n) = j(P_n#) − 1" `[draft_artigo_fase1.tex:44]`; "muralha NP" é rótulo | **não depende**; relação só pelo rótulo "NP" |
| A2 | "K=257 SAT (713s) → K=258 TIMEOUT (4h)" `[RESUMO.md:23-24]`; Frente G e Bacias, Exp. 9/10 | idem | saída de solver numa instância; o draft diz que o limiar "follows from the definition of Jacobsthal's function" `[:31]`; a Frente G diz "is not itself proof" `[bacias_compostas_crt.tex:296]` e que o problema "is computationally equivalent to the Jacobsthal function" `[:321]`; o `RESUMO` diz "K=258 TIMEOUT não prova UNSAT" `[:53]` | **não depende**: o texto não usa o timeout como dureza |
| A3 | "critical hardness" e a comparação com Random K-SAT `[draft:27]`, "Inovações" item 1 `[RESUMO.md]` | idem | motivação de literatura sobre ensembles aleatórios no limiar | **não depende**; o excerto não menciona solver, limiar nem timeout (varredura de ausência no excerto, abaixo) |
| A4 | C-020 "Lei Ressonador governa SAT→UNSAT" `[REGISTRY]`, dossiê `[C-020/evidencia.md:74-79]` | idem (cita Obj. 1 só pela Frente C de Jacobsthal, T-225) | divisibilidade de #E(F_p); o dossiê diz que os zeros "são aritmética desta curva nesta escala" `[:77]` | **não depende**: "SAT/UNSAT" é nome de limiar aritmético |
| A5 | C-021 "Curvatura > 1 → NP-Difícil" `[C-021_isomorfismo…:91]` | nenhum (Frente C) | afirmação de NP-dificuldade (clique), não de limite exponencial | **não depende**; NP-dificuldade fica fora do que o 378 diz (limite 1 acima). **Não avaliei se C-021 está certo** |
| A6 | C-086 "SAT + FWL para R(3,10)" `[REGISTRY:135]` | nenhum | SAT usado como ferramenta de busca finita | **não depende** |
| A7 | "SAT solvers modernos … conseguem resolver … rapidamente" `[fatoracao_sistema_booleano_gf2.md:79]` | 3 (fatoração) | afirmação de tratabilidade prática, não de dureza | **não depende**; o 378 não dá tempo polinomial |
| A8 | "A NP-dificuldade de encontrar o Clique Máximo (C-021) emerge geometricamente" `[impacto_gaitsgory_completo.md:60]`; "transição SAT→UNSAT … governada por CM" | nenhum | conceitual | **não depende** |
| A9 | Textos dos Obj. 1 a 6 `[OBJETIVOS.md]`: "espaço exponencial" (Obj 2, l.30, memória do bitmap), "redução para sub-exponencial" (Obj 3, l.36, fatoração), "hardware exponencial" (Obj 4, l.42, ECDLP) | 1-6 | nenhum invoca SAT, #SAT, ETH/SETH ou limite de circuito | **não depende**; o excerto não menciona fatoração, RSA, logaritmo discreto, curva elíptica nem primalidade (varredura de ausência abaixo) |

Varredura do `REGISTRY.md` (bundle) por `SAT|NP|expon|hardness|dificuldade|complexidade|circuit`: as linhas que batem são F-03, C-020, C-021, C-086 e C-073 (esta, "sub-exponencial" sobre decaimento de densidade); nenhuma invoca ETH. `[busca com rg-harness, ver §6]`.

Acrescento à lista A-n: `artigos/03_primorial_cryptanalysis/pt/main.tex` ('sub-exponencial', 'tempo exponencial', criptoanálise, Obj 3); é sobre fatoração, não SAT; não lido a fundo.

**Objetivo por objetivo:** Obj 1 a 6: nenhuma afirmação desta lista depende de ETH/SAT. As Frentes C e G (A1-A8) não estão sob nenhum dos seis (T-225 já as reclassificou como frente sem objetivo).

## 5. Famílias 032 e 079 contra o projeto

- **032 (Hodge, CM):** nenhuma afirmação do projeto a toca. Varredura 2: zero hits para `Hodge` em 7 raízes (2156 arquivos). O projeto tem frente de curvas elípticas CM (C-020, CES), mas só por nome: a conjectura de Hodge racional para variedades abelianas CM não aparece em nenhuma passagem lida, e **não afirmo dependência** (nem no sentido inverso).
- **079 (local smoothing):** zero hits para `Kakeya`, `Bochner`, `local smoothing`. Só registro.

## 6. Controles, motor, denominador

- **Citações do 378 verbatim no excerto congelado:** `busca-literal.js buscar --termo '…' --arquivo bundle/…/378.excerto.txt`; sete de sete citações reencontradas, linhas 11, 25, 26, 35, 40, 49, 58 (`tabelas/controle-citacoes-378.json`). Citações do projeto: treze de treze reencontradas (`tabelas/controle-citacoes-projeto.json`). Motor `rg-harness` (ripgrep 14.1.1).
- **Ausência no excerto 378** de `solver|CP-SAT|threshold|timeout|Jacobsthal|primorial|Hodge|phase transition|Random 3-SAT`: zero ocorrências em 1 arquivo; controle positivo `Theorem` reencontrado (7 hits) (`tabelas/ausencia-no-excerto-378.json`). **É afirmação sobre o excerto, não sobre o manuscrito:** o texto integral omite as linhas 14-71, 93-133, 147-171, 181-260, 273-307, 324-412, 417-3623 (marcas do excerto). Quem escreveu a etapa 0 leu no texto completo que a introdução trata do limiar de satisfatibilidade em CNFs aleatórias `[LIDO — texto completo §1.1.1, fora do bundle, não citável aqui]`. O mesmo vale para `factor|RSA|discrete|elliptic|primality|Riemann` (`tabelas/ausencia-fatoracao-no-excerto-378.json`): zero, controle `Theorem`.
- **Ausência de ETH no projeto** (`fontes-t270/varreduras/COMANDOS.md`): 7 raízes, 2156 arquivos legíveis, 82 ilegíveis (36 pdf, 46 png), motor `rg-harness`. `\bETH\b` e `Exponential Time Hypothesis`: zero hits; `SETH`: um, em `svmult.cls` (classe LaTeX de terceiros). `#SAT`: zero. **Controle positivo:** na mesma execução `muralha` (4 hits) e `NP-hard` (6) foram reencontrados; dentro do bundle, `muralha` em `RESUMO.md:22` (`tabelas/presenca-no-bundle.json`: 14 arquivos, `\bETH\b`/`SETH`/`#SAT`/`Exponential Time Hypothesis` zero, `NP-dif` três). **Não varrido:** `research/tarefas/`, `oportunidades/`, `governanca/`, `revisoes/` e demais pastas listadas em `COMANDOS.md`, e os PDFs. O zero vale só para as 7 raízes. O campo `controle_positivo` do JSON é `null` porque a ferramenta só o preenche quando o total de hits é zero.
- **Tentativa de refutar o "nada depende"**: procurei no bundle passagem em que timeout, tempo de solver ou limiar SAT/UNSAT sirva de evidência de dureza assintótica. Achei o contrário: o `RESUMO` declara que o timeout "não prova UNSAT", a Frente G que a transição de tempo "is not itself proof". Não achei o que procurei. Resultado sobre as passagens lidas, não sobre o projeto inteiro.

## 7. O que esta tarefa não fez

- Não li as seções 2-6 nem os Apêndices A, B, D do manuscrito 378; não julgo a prova. O texto integral e o PDF não estão no bundle (OP-897); a leitura de §1.1 da etapa 0 não é citável.
- Não verifiquei se o Teorema 1.1 se aplica à formulação CP-SAT da Frente C: o bundle não mostra a formulação como k-CNF de largura fixa (Frente G, Exp. 9, l.271: 1060 variáveis booleanas, com restrição one-hot por primo p ≤ 97 e restrição de cobertura por posição, o que pelo lido não é largura fixa k). Não afirmo que se aplica nem que não se aplica.
- Não retratei, rebaixei nem editei nenhuma afirmação. Nota sobreposta, se o integrador achar cabível, é dele (`sobrepor-nota.js`); nada a propor sobre PSQ/artigos.
- **Defeito de montagem, meu:** `instrucoes.md` §4 atribui ao excerto a frase "3-SAT exige 2^{Ω(n)} no pior caso"; a linha 8 do excerto é truncada ("postulates that deciding 3-SAT on n variables"). Não usei essa frase como citação; as citações acima vêm das linhas que o excerto contém.

## 8. Transferência (papel §8)

**Não.** A distinção limiar-de-instância × pior-caso × timeout é específica de SAT/ETH e já está nas linhas A1-A3; não vejo outra frente a que ela se estenda sem falsa analogia.
