---
id: bundle:f30d9e7b-5f0a-4c42-920c-fb9ee2d8117f:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:f30d9e7b-5f0a-4c42-920c-fb9ee2d8117f
---

# Instrucoes

Proposta pelo executor de T-053, confirmada por agente-3. Motivo declarado: as Instrucoes de T-053 registram C-074 como colisao de NOTACAO a nao cruzar, porque o objeto e c4(P_p) e nao c4(Gamma_e), mas o que T-053 mediu nao e o simbolo e sim a FORMA — polinomial em (p,u) com p = u^2 + v^2 — e foi busca por tema, e nao por forma, que deixou uma cadeia algebricamente identica passar meses como inedita, enquanto o portao de precedencia da montagem mediu ausencia de simbolos e nao de formas. CRITERIO DE MORTE: falha se existir transformacao explicita levando uma forma na outra, porque entao a linha de orbitas de c4(Gamma_e) e reducao de resultado ja confirmado e encerra por falta de ineditismo; falha tambem se, para as 29, nenhuma reducao existir e as formas diferirem em invariante independente de normalizacao, como o grau em u ou a dependencia do sinal de u, porque entao sao objetos distintos e a colisao e so de metodo. NAO promover claim e nao escrever em obsidian/.

ESCOPO E PERMISSOES.

1. CONTEXTO: use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao use rede. Se faltar fonte, devolva com ponto-alvo — a falta e falha desta montagem, nao sua.
2. EDICAO AUTORIZADA: nenhuma. Esta tarefa nao altera arquivo nenhum do repositorio. Toda saida vai para `outbox/`.
3. SAIDA: `outbox/resultado.md` (obrigatoria) e `outbox/propostas.md` (opcional). Codigo de apoio, se voce escrever algum, fica em `outbox/`.
4. NUNCA: escrever em `obsidian/` ou `legacy/`; promover claim (a barra e `AGENTS.md` secao 2.5 e quem a atravessa e o `revisor-integrador`); alterar `research/governanca/`; integrar a propria entrega; reclassificar C-074.
5. MODELO NULO: a secao 4 do papel do montador exige modelo nulo quando a tarefa propoe ESTATISTICA candidata. Esta tarefa nao propoe nenhuma — a pergunta e algebrica (existe ou nao transformacao explicita entre duas formas fechadas) e a verificacao e igualdade exata em inteiros. Registro a dispensa por escrito para que a ausencia nao seja lida como esquecimento da montagem. Se voce introduzir qualquer ajuste com grau de liberdade, a secao 4 volta a valer e o nulo passa a ser obrigatorio.
6. TENTATIVAS ANTES DE PIVOTAR (secao 4 do papel do montador, pre-registrado aqui e nao depois de ver residuo): duas — uma por familia de forma fechada declarada no conflito 3. Esgotadas as duas sem transformacao explicita, o resultado se escreve como "nenhuma reducao encontrada nesta base", e NAO como "os objetos sao distintos": a segunda metade do criterio de morte exige, alem da ausencia de reducao, um invariante independente de normalizacao que os separe.

PORTAO DE PRECEDENCIA — o que a montagem mediu, com o comando que produziu cada numero (papel do montador secao 2; AGENTS.md secao 2.10).

A busca foi por CONSTANTE E TERMO EXATO, nao por tema, e cobriu grafia unicode, ASCII e LaTeX — a lacuna que `OP-093` mediu quando a varredura cobriu so as duas primeiras.

- `grep -rIn -e 'c4(P_p)' -e 'c4(P_p)' unicode -e 'c_4(P_p)' -e 'c_{4}(P_p)'` sobre o repositorio inteiro, excluido `node_modules`: o enunciado do claim aparece em `legacy/brain/REGISTRY.md:123`, em `legacy/brain/fronteiras/F-09_algebra_aritmetica_cliques.md:37` e, com o TEOREMA e a convencao de variavel, em `legacy/artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex:351`. Os tres estao congelados neste bundle.
- `grep -In -e 'c4' -e 'c_4' -e 'c_{4}' -e (grafia unicode) legacy/brain/.research/RETRACTIONS.md` — **0 linhas**. Nenhuma retratacao alcanca `c4`. A retratacao que alcanca esta linha de pesquisa e `R-13`, e ela e sobre `c5(Gamma)` / `c7`, nao sobre `c4`. `RETRACTIONS.md` esta congelado inteiro: leia `R-13` na fonte, nao por citacao.
- `grep -In -e 'Gamma_e' -e 'Gamma_{e}' -e (grafias unicode e LaTeX) legacy/brain/REGISTRY.md legacy/brain/.research/RETRACTIONS.md legacy/brain/.research/STATE.md` — **0 linhas**. `c4(Gamma_e)` nao aparece no registro legado sob nenhuma das quatro grafias.

VEREDITO DO PORTAO, e ele nao e o de tarefa que afirma novidade: o tema toca claim **CONFIRMADO** (`C-074`, confirmado em 23/mai). Pela secao 2 do papel do montador isso normalmente converteria a tarefa em "validacao numerica de C-074". Aqui nao converte, e a razao e que T-075 nao afirma resultado proprio: ela PERGUNTA se a forma de T-053 se reduz a de C-074. O bundle registra o encontro com o claim confirmado explicitamente, que e o que a secao 2 exige, e a pergunta permanece a que a `tarefa.md` fixa. **Ausencia de `c4(Gamma_e)` no registro legado nao prova originalidade** e nao pode ser citada como se provasse.

CONFLITO 1 — AS DUAS FONTES LEGADAS DE `c4(P_p)` DISCORDAM, E A DIVERGENCIA E REAL.

Dois documentos congelados neste bundle enunciam `c4(P_p)` e nao dizem a mesma coisa:

- `legacy/artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex:351` (Teorema, atribuido a Evans-Pulham-Sheehan 1981): `c_4(P_p) = p(p-1)/1536 * [(p-9)^2 - 4b^2] = p(p-1)/1536 * [p^2 - 20p + 81 + 2u]`;
- `legacy/labs_archive/ramsey_paley_clique/docs/FORMULA_C5_FROBENIUS.md:169` (tabela "Formulas Anteriores (contexto)"): `c_4 = p(p-1)/384 * [(p-5)(p-9) + 12u]`.

Medi as duas contra contagem direta de 4-cliques em `P_p` para `p` em `13,17,29,37,41,53,61,73,89,97,101` (script proprio de forca bruta O(p^4), rodado por mim em 2026-08-20; nao esta no bundle porque a montagem nao entrega codigo, e reproduzi-lo e trivial): a formula do preprint reproduz a contagem em **11 de 11**; a da tabela do `FORMULA_C5_FROBENIUS.md` nao reproduz nenhuma e devolve valor **nao inteiro** em 10 dos 11 (em `p=13` devolve `37,375` contra `c4 = 0`). Pela regra de leitura conservadora da secao 2 do papel do montador, a leitura autoritativa de `C-074` neste bundle e a do **preprint**. As duas ficam congeladas: a segunda esta aqui para que voce nao a encontre depois e a leia como fonte concorrente que a montagem nao viu. **Nao corrija o `FORMULA_C5_FROBENIUS.md` — nao e sua autoridade e nao e desta tarefa; se quiser que seja corrigido, proponha em `outbox/propostas.md`.**

`legacy/labs_archive/ramsey_paley_clique/src/c4_corrected.js`, tambem congelado, e a terceira grafia e concorda com o preprint: `c4 = p * [(p-1)(p^2-20p+81) + S4] / 1536`, com `S4` a soma de caracteres de sexta ordem. Ele traz o codigo que confere contra forca bruta. Nao rode nada de dentro de `legacy/`: copie o fonte congelado para a `outbox/` se precisar executa-lo, como T-053 fez em `outbox/codigo/legado-copia/`.

CONFLITO 2 — O SIMBOLO `u` SIGNIFICA COISAS DIFERENTES NAS DUAS PONTAS, E ESSE E O CENTRO DA TAREFA.

- Em `C-074` (preprint, bloco `notation` imediatamente antes do teorema, verbatim): "Write `p = a^2 + b^2` with `a` odd, `b` even, and `a > 0`. (This decomposition is unique up to the sign of `b`.) Define `u = a^2 - b^2`, so that `u = 1 (mod 4)` and `p = u + 2b^2`, which implies `4b^2 = 2(p-u)`." Esse `u` tem SINAL: vale `-99` em `p=101` e `+65` em `p=97`, pela tabela de verificacao congelada em `FORMULA_C5_FROBENIUS.md`.
- Em `T-053` (`outbox/resultado.md` secao 7.4 e `outbox/tabelas/saida_modelo_p_u.txt`), `p = u^2 + v^2` com `u` **impar**, e a base de ajuste e em `u^2`: `[1, p, u^2, p^2, p*u^2, u^2^2]`. Os valores congelados de `u^2` por primo estao citados verbatim mais abaixo.

Ou seja: os dois documentos escrevem `u` e nao falam do mesmo objeto. **A montagem NAO faz essa conversao por voce e nao afirma que ela existe** — estabelecer, ou negar, a transformacao explicita entre as duas parametrizacoes e exatamente o que o criterio de morte manda fazer. O que a montagem garante e que voce tem as duas definicoes verbatim e congeladas, para que a comparacao nao seja feita sobre um simbolo homonimo. A segunda metade do criterio de morte nomeia "a dependencia do sinal de u" como possivel invariante separador: note que `T-053` declara na secao 9, explicitamente, que **nao mediu** bases com potencia impar de `u`.

CONFLITO 3 — A PREMISSA DA `tarefa.md` GENERALIZA UMA FORMA QUE 5 DAS 29 ORBITAS NAO TEM.

A `tarefa.md` diz "as formas fechadas medidas em T-053 para 29 orbitas [...] do tipo `T_O(p) = c*(p-5)*(p-2-2u^2)`". Recontei os coeficientes congelados das 29 linhas de `outbox/tabelas/modelo_p_u2.csv` (script proprio, 2026-08-20: teste de proporcionalidade exata ao vetor `(10,-7,10,1,-2,0)` da base de 6 termos, que e a expansao de `c*(p-5)*(p-2-2u^2)`):

- **24 de 29** casam, com `c` em `{96, 48, 24, 12}` — orbitas 37, 38, 41, 45, 88, 98, 100, 217, 220, 222, 223, 225, 231, 253, 306, 346, 380, 411, 431, 499, 503, 512, 553, 566;
- **5 de 29 NAO casam** — orbitas **28, 221, 226, 550, 563**: a base de ajuste delas tem 10 termos, com coeficiente NAO NULO em `p^3` e em `p^2*u^2`, e coeficiente NULO no termo constante. Nenhuma cabe na forma de 6 termos.

**Trate as 29 como duas familias, e nao como uma.** A frase da `tarefa.md` esta correta para a familia majoritaria e falsa para as outras 5 — e repeti-la como se valesse para as 29 seria repetir uma afirmacao falsa, que e o defeito que `OP-082` mediu. O criterio de morte fala em "as 29": responda pelas duas familias e diga qual e qual. A montagem nao expande nem fatora os coeficientes das 5 por voce, porque fazer isso seria adiantar a algebra que e o objeto da tarefa. Registrei o achado como oportunidade.

O QUE NAO PODE SER CONGELADO, E POR QUE — leia antes de concluir que faltou fonte.

`montar-contexto.js` so resolve fonte sob `research/` quando o arquivo e Markdown com `id` no front matter (funcao `researchFrameworkSource`). As tabelas e o codigo de `research/tarefas/T-053/outbox/` sao `.csv`, `.txt`, `.js`, `.cpp` e `.exe`, nao tem front matter, e portanto **nenhum deles pode entrar em `arquivos/`**. Sao `OP-172` e `OP-141`, as duas abertas. Para que a lacuna nao vire trabalho refeito, os numeros de que voce precisa vao **verbatim** abaixo, citados linha a linha das tabelas que vivem na `outbox/` de T-053.

(A) `outbox/tabelas/modelo_p_u2.csv` — as 29 linhas, com o cabecalho verbatim:

orbita,grau,tamanho,fecha_no_gate,polinomio_so_em_p,base_usada,rank,livres,modelo_p_u2_prediz,modelo_exato,prediz_os_4_enumerados_depois,depende_de_u,coeficientes
"28","5","6","FECHA","false","10","10","0","4/4","true","4/4","true","0 -240 480 108 -216 0 -12 24 0 0"
"37","5","48","FECHA","false","6","6","0","4/4","true","4/4","true","960 -672 960 96 -192 0"
"38","6","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"41","5","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"45","7","12","FECHA","false","6","6","0","4/4","true","4/4","true","240 -168 240 24 -48 0"
"88","5","48","FECHA","false","6","6","0","4/4","true","4/4","true","960 -672 960 96 -192 0"
"98","6","48","FECHA","false","6","6","0","4/4","true","4/4","true","960 -672 960 96 -192 0"
"100","7","48","FECHA","false","6","6","0","4/4","true","4/4","true","960 -672 960 96 -192 0"
"217","5","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"220","7","12","FECHA","false","6","6","0","4/4","true","4/4","true","240 -168 240 24 -48 0"
"221","6","8","FECHA","false","10","10","0","4/4","true","4/4","true","0 -320 640 144 -288 0 -16 32 0 0"
"222","6","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"223","7","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"225","8","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"226","9","4","FECHA","false","10","10","0","4/4","true","4/4","true","0 -160 320 72 -144 0 -8 16 0 0"
"231","6","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"253","9","12","FECHA","false","6","6","0","4/4","true","4/4","true","240 -168 240 24 -48 0"
"306","6","48","FECHA","false","6","6","0","4/4","true","4/4","true","960 -672 960 96 -192 0"
"346","9","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"380","6","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"411","8","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"431","10","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"499","6","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"503","8","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"512","9","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"550","6","1","FECHA","false","10","10","0","4/4","true","4/4","true","0 -40 80 18 -36 0 -2 4 0 0"
"553","8","12","FECHA","false","6","6","0","4/4","true","4/4","true","240 -168 240 24 -48 0"
"563","10","2","FECHA","false","10","10","0","4/4","true","4/4","true","0 -80 160 36 -72 0 -4 8 0 0"
"566","10","6","FECHA","false","6","6","0","4/4","true","4/4","true","120 -84 120 12 -24 0"

Base de 6 termos: `[1, p, u^2, p^2, p*u^2, u^2^2]`. Base de 10 termos: `[1, p, u^2, p^2, p*u^2, u^2^2, p^3, p^2*u^2, p*u^2^2, u^2^3]`.

(B) `outbox/tabelas/gate_orbitas_s1_311.csv` — as mesmas 29 orbitas, com os `T_O` medidos em 7 primos. E o que permite conferir qualquer reducao candidata por igualdade exata em inteiros sem sair do bundle:

orbita,grau,tamanho_orbita,representante,primos_presentes,status_incompleto,residues_gate,status_gate,T_61,T_73,T_89,T_97,T_101,T_109,T_113,zero_inteiro_no_gate,zero_inteiro_em_7_primos
28,5,6,271,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-421344,-3096720,-3341520,6673680,-11062656,-11924640,-2118960,false,false
37,5,48,283,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
38,6,24,287,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
41,5,24,307,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
45,7,12,319,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
88,5,48,781,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
98,6,48,797,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
100,7,48,799,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
217,5,24,2821,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
220,7,12,2831,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
221,6,8,2837,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-561792,-4128960,-4455360,8898240,-14750208,-15899520,-2825280,false,false
222,6,24,2838,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
223,7,24,2839,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
225,8,24,2847,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
226,9,4,2879,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-280896,-2064480,-2227680,4449120,-7375104,-7949760,-1412640,false,false
231,6,24,2885,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
253,9,12,3023,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
306,6,48,3349,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
346,9,24,3439,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
380,6,24,3860,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
411,8,24,3925,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
431,10,24,3965,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
499,6,24,7952,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
503,8,24,7957,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
512,9,24,7989,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
550,6,1,16128,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-70224,-516120,-556920,1112280,-1843776,-1987440,-353160,false,false
553,8,12,16133,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
563,10,2,16213,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-140448,-1032240,-1113840,2224560,-3687552,-3974880,-706320,false,false
566,10,6,16218,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,6048,43248,37296,-73968,111744,111072,16848,false,false

(C) `outbox/tabelas/saida_modelo_p_u.txt`, bloco `[MODELO_p_u2_AJUSTADO_EM_16_PRIMOS_PREDIZENDO_4_CEGOS]`, verbatim:

  ajuste:  13,17,29,37,41,53,61,73,89,97,101,109,113,137,149,157
  cegos:   173,181,193,197   (destes, 173,181,193,197 foram enumerados DEPOIS da hipotese)
  u^2 por primo: 13:9 17:1 29:25 37:1 41:25 53:49 61:25 73:9 89:25 97:81 101:1 109:9 113:49 137:121 149:49 157:121 173:169 181:81 193:49 197:1

e o bloco `[EXEMPLO_LEGIVEL]`, verbatim, que traz os 4 primos cegos para tres orbitas — uma de cada familia do conflito 3, mais a orbita que `RC-T-053` reconferiu:

  orbita_28 grau=5 |O|=6   coeficientes (base 10): 0 -240 480 108 -216 0 -12 24 0 0
    T_O medido nos 4 primos enumerados depois: 173:56216160  181:-7102656  193:-40506480  197:-86711040
    residuo mod (p-5) nesses 4: 173:0  181:0  193:0  197:0
  orbita_37 grau=5 |O|=48  coeficientes (base 6): 960 -672 960 96 -192 0
    T_O medido nos 4 primos enumerados depois: 173:-2693376  181:287232  193:1678464  197:3557376
    residuo mod (p-5) nesses 4: 173:0  181:0  193:0  197:0
  orbita_38 grau=6 |O|=24  coeficientes (base 6): 480 -336 480 48 -96 0
    T_O medido nos 4 primos enumerados depois: 173:-1346688  181:143616  193:839232  197:1778688
    residuo mod (p-5) nesses 4: 173:0  181:0  193:0  197:0

(D) `legacy/labs_archive/ramsey_paley_clique/docs/FORMULA_C5_FROBENIUS.md` esta congelado inteiro e traz a tabela `p, a, b, u, c3(Gamma), soma chi a_x^2, c5` para `p = 5, 41, 97, 101, 293, 997`. E a unica amostra congelada do `u` COM SINAL de C-074.

O QUE JA FOI MEDIDO E NAO PRECISA SER REMEDIDO.

- `T-053` secao 7.4: das 36 orbitas que sobrevivem ao anti-`R-13` verbatim, 29 tem modelo `(p,u^2)` exato predizendo `4/4` primos cegos, e as 29 dependem de `u`. Os 4 primos cegos foram enumerados DEPOIS de a hipotese ser formada.
- `T-053` secao 7.3: fechar o gate `mod (p-5)` equivale, com concordancia de 100 % nas 439 orbitas com forma fechada, a `(p-5)` dividir a forma identicamente; `439/439` se anulam em `(p,u^2) = (5,1)`, inclusive as 190 que falham. O gate e detector de divisibilidade por `(p-5)`, e nao de conteudo aritmetico.
- `T-053` secao 7.5, e ela limita o que voce pode afirmar: `R-13` sobreviveu a cinco predicoes cegas out-of-sample com erro zero e ainda assim era erro semantico. Predicao exata fora da amostra NAO estabelece conteudo aritmetico.
- `RC-T-053` (severidade `maior`, estado **aberta**, congelada inteira) reproduziu as tabelas de T-053 linha a linha e conferiu, por aritmetica propria, que `48(p-5)(p-2-2u^2)` reproduz os sete valores medidos de `T_38`. Nao encontrou divergencia numerica em nenhum ponto que conferiu.

ESTADO DAS FONTES, E ELE MUDA O PESO DO QUE VOCE PODE AFIRMAR.

`research/tarefas/T-053/outbox/resultado.md` esta `em_revisao`, com veredito de execucao declarado `inconclusivo` pela propria entrega, e tem `RC-T-053` **aberta** contra si com severidade `maior`. Trate os numeros dele como MEDIDOS E REPRODUZIDOS por um segundo ator — e nao como claim promovido. `C-074` esta CONFIRMADO no legado; o equivalente `research/evidencias/brain/C-074/evidencia.md` esta em fase `preparada`, o que por `propriedade.md` mantem o legado autoritativo, e por isso o dossie de `research/` **nao** foi congelado: inclui-lo junto de `REGISTRY.md` seria dual-write, o defeito que esta arquitetura existe para impedir. O enunciado autoritativo de C-074 chega por `legacy/brain/REGISTRY.md:123` e o teorema por `preprint_paley_clique_ramsey.tex`.

`STV-ESTADO` esta congelado do lado legado (`legacy/labs/sato_tate_vertical_cliques/pesquisa/estado.md`), pelo mesmo motivo: fase `preparada` em `propriedade.md`. Ele registra o portao de precedencia que o proprio lab correu em 01/ago e que ja tinha lido C-074 como "objeto vizinho, nao o mesmo" — leia essa linha como o que ela e, uma leitura anterior por SIMBOLO, que e precisamente o que T-075 existe para reabrir por FORMA.

O papel integral que voce executa esta em `arquivos/research/governanca/papeis/agente-cientifico.md`. `bundle/papel.md` e um ponteiro curto, e nao o papel (`OP-143`, aberta).

Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
