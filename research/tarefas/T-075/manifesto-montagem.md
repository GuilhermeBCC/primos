---
id: montagem:T-075:8d6a8e54-2a7b-4989-82fb-82956d38217b
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-20
atualizado_em: 2026-08-20
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-075
papel: agente-cientifico
tarefa_sha256: 2ab6a0b276c6bcec8610f51dbfbe7800bbff20b55b67c12dc2da18ef85009793
outbox: [resultado.md]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-075

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 66a2fc0d49eca0ff1044cb763f7f240fbc4e929ec5138ff223935dcad9562864 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 7d48ba5dcc613a7e44342ae89e4d8f56b92d2254e5de90b935cf7866b6f3d4ff | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | efe2bff40086d9312a1d738f4ad499511d849bc53113ee449210d07e53a26aea | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | bda68d6995a32d8af2aef074bed80ca0511d4bb70dbaf75500b43624fa8f1f46 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 6107f18ff7e9f251bfda77aab1bdd6710c756fa4625070c65fc77d3ae940ab92 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| ART-PALEY-CLIQUE-PREPRINT | legacy/artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex | 6cfc4a11ccebb5f5fcc0f126e6e320198b0769bbf3e00d59dc7976f3eae9e828 | o TEOREMA de C-074 com a convencao de variavel: p = a^2 + b^2 com a impar, u = a^2 - b^2. Leitura autoritativa da formula, pelo conflito 1 |
| DOC-FORMULA-C5-FROBENIUS | legacy/labs_archive/ramsey_paley_clique/docs/FORMULA_C5_FROBENIUS.md | 45f7962a851047d2df7cc045c78904684dfe7a3f5d058ca5e93a245a9a7d640d | a grafia divergente de c4 (conflito 1) e a unica amostra congelada de u COM SINAL: tabela p,a,b,u para p=5,41,97,101,293,997 |
| SRC-C4-CORRECTED | legacy/labs_archive/ramsey_paley_clique/src/c4_corrected.js | 082cf42670f9c50324164a84ef507b3f3d076940944c0cfae357006599540199 | terceira grafia de c4, concordante com o preprint, com o codigo que confere contra forca bruta |
| SRC-C4-FORMULA | legacy/labs_archive/ramsey_paley_clique/src/c4_formula.js | 9cfe667f281ea79061c1fae451fb62d09b07c7e8184ff83461cd734fceb2c04b | derivacao anterior de c4 no mesmo lab; congelada para que a divergencia do conflito 1 possa ser lida na serie inteira e nao em dois pontos |
| SRC-C5-FROBENIUS-VERIFY | legacy/labs_archive/ramsey_paley_clique/src/c5_frobenius_verify.js | 511ce91881b6560006fdb6a87f18d391cbc1f7f0de2b9f9354063fc876b5652a | o artefato que REGISTRY.md:123 nomeia como evidencia de C-074 |
| SRC-BRAIN-F-09 | legacy/brain/fronteiras/F-09_algebra_aritmetica_cliques.md | b51df8395aa9611a1aab5c4be40ff79f977e842f5227105e4f9b5732aac1200b | a fronteira que carrega C-074 e a tabela de pesos por c_k: c4 e Jacobi (peso 1), c5 e Frobenius |
| STV-ESTADO | legacy/labs/sato_tate_vertical_cliques/pesquisa/estado.md | 640903a2b55f3e82f26833d36961e88c60563b832bcca1890ddebc773ab93227 | o portao de precedencia que o proprio lab correu em 01/ago e leu C-074 como objeto vizinho por SIMBOLO; fase preparada, logo o lado legado e o autoritativo |
| T-053 | research/tarefas/T-053/tarefa.md | 14e80e5c2d857c814fbd8c0b10c25fbd354deb9d3e7cfd9b58edcab0b0cc0a76 | a tarefa-mae, com o criterio de morte de S1-311 e a linha que registra C-074 como colisao de NOTACAO a nao cruzar |
| T-053-resultado | research/tarefas/T-053/outbox/resultado.md | c77c71ff9613464628d0fb7961ec21962236f5966de506d2a29cfc2341e9271e | a medicao que origina T-075: secao 7.4 (as 29 com modelo em (p,u^2)), 7.3 (o mecanismo (p-5)), 7.5 (o limite de R-13), 9 (o que nao foi medido, incluindo potencia impar de u). Estado em_revisao |
| T-053-hipotese | research/tarefas/T-053/outbox/hipotese-pre-registrada.md | 72e927dc855dbec888a0fbf52a7e6ace9e063ff22737048418ef0527a6e00d68 | a hipotese pre-registrada de T-053, cujo sha256 a propria entrega cita; fixa o que foi prometido antes de medir |
| PROP-T-053 | research/tarefas/T-053/outbox/propostas.md | 42bd4dac79dbf8899f9eb8c54b7df6c364979e9de8e00845c020ee57befcdfb6 | a proposta confirmada que criou T-075, com o objetivo e o criterio de morte no texto original |
| RC-T-053 | research/revisoes/RC-T-053-o-veredito-inconclusivo-repousa-numa-ambiguidade-que-a-propr.md | 0c0b214d5d5aa3de3f7c2a757c419378463e5fb8edc013346782a4be53918352 | parecer aberto, severidade maior, contra a tarefa-mae; reproduziu as tabelas linha a linha e reconferiu 48(p-5)(p-2-2u^2) para a orbita 38 |

## Exclusoes

| caminho | motivo |
|---|---|
| research/migracao/propriedade.md | excluida deliberadamente pelo montador: 188 KB de ledger de MIGRACAO de entidade cientifica. T-075 nao migra, prepara nem certifica entidade nenhuma — compara duas formas fechadas. Entrou no plano automatico por Wikilink de MAPEAMENTO-LEGADO.md e foi retirada da tabela de Arquivos, e nao declarada nas duas ao mesmo tempo (OP-175) |
| research/evidencias/brain/C-074/evidencia.md | o equivalente migrado de C-074 esta em fase preparada em propriedade.md, logo o legado e autoritativo. Congelar os dois lados seria dual-write. O enunciado chega por legacy/brain/REGISTRY.md:123 e o teorema por preprint_paley_clique_ramsey.tex |
| research/linhagens/stv/STV-estado.md | mesmo motivo: STV-ESTADO esta em fase preparada, e o lado legado (legacy/labs/sato_tate_vertical_cliques/pesquisa/estado.md) e o congelado |
| AGENTS.md | fora das tres portas do resolvedor, que so aceita fonte sob research/ ou raiz legada (OP-176, aberta). A regra de afirmacao da secao 2.10 e anexada a instrucoes.md pela propria ferramenta |
| research/governanca/papeis/montador-contexto.md | papel desta montagem, nao do executor. Registrado porque OP-217 mediu que ele nunca chega por varredura de wikilink |
| research/tarefas/T-053/bundle/ | o bundle da tarefa-mae. As saidas dela que importam estao congeladas por caminho proprio; congelar o bundle inteiro duplicaria fontes ja presentes e traria as normas duas vezes |
| research/tarefas/T-053/outbox/tabelas/hist_sinais_p*.csv | 20 histogramas somando cerca de 5 MB, acima do teto de 1.000.000 B sozinhos. T-075 nao reenumera D4: parte das formas fechadas ja ajustadas. Excluidos por decisao, e nao por lacuna |
| research/tarefas/T-053/outbox/codigo/ | codigo da tarefa-mae (.js, .cpp, .exe, .py). T-075 nao reexecuta o gate nem o enumerador; e tarefa algebrica sobre coeficientes ja medidos |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| research/tarefas/T-053/outbox/tabelas/modelo_p_u2.csv | montar-contexto.js so resolve fonte sob research/ que seja Markdown com id no front matter (researchFrameworkSource). CSV nao tem front matter e nao pode ser congelado: OP-172 e OP-141, abertas. As 29 linhas de que o executor precisa vao verbatim em instrucoes.md, bloco (A) |
| research/tarefas/T-053/outbox/tabelas/gate_orbitas_s1_311.csv | mesmo motivo. As 29 linhas com T_O em 7 primos vao verbatim em instrucoes.md, bloco (B) |
| research/tarefas/T-053/outbox/tabelas/saida_modelo_p_u.txt | mesmo motivo (.txt sem front matter). Os dois blocos que importam vao verbatim em instrucoes.md, bloco (C) |
| research/tarefas/T-053/outbox/tabelas/anomalia_36_sobreviventes.csv | mesmo motivo. Serviu a esta montagem para identificar quais das 36 sao as 29; a lista das 29 esta no bloco (A) |
| research/tarefas/T-053/outbox/tabelas/polinomialidade_orbitas.csv | mesmo motivo. Nao e necessario ao executor: a particao 220/36 ja esta narrada em T-053-resultado secao 7.2, congelado |
