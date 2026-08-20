---
id: montagem:T-076:ff3ead02-534b-4118-aff0-79ff491b2936
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-20
atualizado_em: 2026-08-20
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-076
papel: agente-cientifico
tarefa_sha256: 8d3a686f54d9e19c9d91f3513918f6a035648a6919e19d792881541efbffc832
outbox: [resultado.md]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-076

## Instrucoes

Proposta pelo executor de T-075, confirmada por agente-2. Motivo declarado: `outbox/codigo/verifica.js` bloco 7 mediu A1 — as 29 orbitas colapsam em EXATAMENTE 2 assinaturas depois de dividir por |O|, em 7/7 primos. Tamanho de orbita nao e quantidade aritmetica e mesmo assim divide exato. As 190 que falham o gate e as 7 restantes das 36 nao estao no bundle de T-075 e nao pude medir. CRITERIO DE MORTE: falha se, nas orbitas fora das 29, T_O/|O| assumir mais de 8 assinaturas distintas nos mesmos 7 primos do gate, porque entao o colapso 29 -> 2 e artefato do recorte anti-R-13 e nao estrutura; falha tambem se |O| nao dividir T_O exatamente em alguma orbita fora das 29, porque entao a divisao nao esta definida e a pergunta nao se sustenta. NAO promover claim e nao escrever em obsidian/.

ESCOPO E PERMISSOES.

1. CONTEXTO: use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao use rede. Se faltar fonte, devolva com ponto-alvo — a falta e falha desta montagem, nao sua.
2. EDICAO AUTORIZADA: nenhuma. Esta tarefa nao altera arquivo nenhum do repositorio. Toda saida vai para `outbox/`.
3. SAIDA: `outbox/resultado.md` (obrigatoria) e `outbox/propostas.md` (opcional). Codigo de apoio, se voce escrever algum, fica em `outbox/`. AVISO MEDIDO (`OP-249`, aberta): a allowlist da outbox de T-075 recusou `codigo/verifica.js` e `tabelas/saida_verificacao.txt` — as duas unicas fontes executaveis daquela entrega. Esta montagem nao consegue ampliar a allowlist alem do que a ferramenta deriva do papel; se voce escrever codigo, embuta a saida integral dele DENTRO de `outbox/resultado.md`, em bloco literal, em vez de depender de arquivo separado.
4. NUNCA: escrever em `obsidian/` ou `legacy/`; promover claim (a barra e a secao 2.5 do AGENTS.md e quem a atravessa e o `revisor-integrador`); alterar `research/governanca/`; integrar a propria entrega; reclassificar `C-074`; reescrever a enumeracao de T-053.

PORTAO DE PRECEDENCIA — o que a montagem mediu, com o comando que produziu cada numero (secao 2 do papel do montador; secao 2.10 do AGENTS.md).

CORRECAO DE METODO, e ela mudou o resultado. A primeira varredura foi `grep -rIil -e 'orbita' -e 'órbita' legacy/` e devolveu **0 arquivos**. Esse zero era falso: `grep` pula como binario todo arquivo UTF-16, e 261 dos 3.999 arquivos de `legacy/` estao em UTF-16 (`OP-098`, aberta, mediu 250 em 1.195 so no lab `sato_tate_vertical_cliques`). Refeita com um varredor que decodifica UTF-16LE/BE antes de casar (`node scratchpad/varredura.js legacy`, saida: `arquivos_lidos=3999 utf16=261 pulados=16`), a mesma busca devolve **542 arquivos**. Registro o erro e a correcao porque um zero produzido pela ferramenta e indistinguivel de ausencia real — e essa e a classe exata de `OP-074` e `OP-093`.

Resultado da varredura corrigida, termo a termo:

- `T_O` (e `T_{O}`): **0** ocorrencias em `legacy/`. O simbolo nao existe no legado; nasceu em T-053.
- `Walsh`: **26** arquivos; `Hadamard`: **186**. Nenhum deles e `legacy/brain/REGISTRY.md`, `legacy/brain/.research/RETRACTIONS.md` ou `legacy/brain/.research/STATE.md` — `grep -In -e 'Walsh' -e 'Hadamard' -e 'W_S'` nos tres nucleos devolve **0 linhas**. Nenhum claim registrado enuncia o coeficiente de Walsh sobre `D4`.
- `c4(Gamma_e)`: **93** arquivos, todos dentro de `legacy/labs/sato_tate_vertical_cliques/`. **0 linhas** nos tres nucleos. A linha e de lab, nao de registro.
- `S1-311` / `S1-309`: **0 linhas** em `REGISTRY.md` e `STATE.md`.

VEREDITO DO PORTAO POR SIMBOLO: o tema **nao aparece** no registro legado. Pela secao 2 do papel do montador isso se registra e nada mais: **ausencia de precedente nao prova originalidade**, e nao pode ser citada no resultado como se provasse.

VEREDITO DO PORTAO POR FORMA, e ele NAO e vazio — leia antes de escrever qualquer coisa sobre ineditismo.

`OP-247` (aberta, registrada pelo executor de T-075) mede que este portao vinha comparando SIMBOLO quando a colisao era de FORMA. Buscando por forma — "o valor da orbita e determinado pelo tamanho da orbita?" — o proprio lab **ja fez esta pergunta e ja a respondeu pelo negativo**, em outro objeto:

- `legacy/labs/sato_tate_vertical_cliques/validacoes/validacao_perfil_valores_orbitas_A.py`, congelado neste bundle, docstring verbatim: *"1. o valor orbital depende apenas do tamanho da orbita? (esperado: nao)"*. O resultado esta em `resultados/validacao_perfil_valores_orbitas_A.txt`, que NAO pode ser congelado (ver a secao seguinte) e por isso vai verbatim: `[RESUMO] status: PASSOU` / `conclusao: valores orbitais reais sao variados; falta uma identidade de fase/traco, nao apenas classificacao por tamanho`. Medido em `p em [13, 17, 29, 37, 41, 53]`, `nivel_rigor: R1`.
- `legacy/labs/sato_tate_vertical_cliques/validacoes/validacao_orbitas_par_misto_MA.py`, tambem congelado, docstring verbatim: *"3. As somas orbitais de V(A) sao determinadas por invariantes simples como tamanho da orbita, ordem de A, ordem de A^2 ou classe quartica?"*. Resultado verbatim de `resultados/validacao_orbitas_par_misto_MA.txt`: `red_team: valores orbitais nao sao determinados por tamanho, ordem de A, ordem de A^2 ou classe quartica isolada`. Medido em `p em [13, 17, 29, 37, 41, 53, 61, 73, 89, 97]`, `nivel_rigor: R1`. As colunas `spread_size` dos 10 primos, verbatim: `3.755, 2.260, 7.409, 7.631, 7.911, 7.619, 7.603, 7.715, 7.839, 7.865`.
- `legacy/labs/sato_tate_vertical_cliques/LOG.md` (900.264 B, grande demais para congelar), linha 959 verbatim: *"Red Team: Refutadas formulas que dependem apenas de tamanho da orbita, ordem de `A`, ordem de `A^2` ou classe quartica isolada."*; linha 769 verbatim: *"Hipotese: Embora as orbitas do grupo conjugacao-involucao sejam reais, seus valores nao sao determinados apenas pelo tamanho da orbita nem pelas orbitas excepcionais."*; linha 523 verbatim: *"A orbita de tamanho 6 nao exigiu uma identidade nova; o fator dobrado vem do tamanho da orbita, enquanto o representante tem a mesma estrutura das orbitas 4 e 5."*

O QUE ISSO SIGNIFICA, E O QUE NAO SIGNIFICA. **Nao e o mesmo objeto.** As duas validacoes acima medem orbitas de caracteres `A` sob o grupo gerado por `A -> A^-1` e `A -> chi A^-1`, e o observavel e a soma unidimensional em `A` (respectivamente `V(A) = M(A)^3 / A(-1)`), complexa, com tolerancia `1e-7`. T-076 mede orbitas de mascaras de `D4` sob `G = S4 x C2`, e o observavel e `T_O(p)`, inteiro exato. Sao grupos diferentes, objetos diferentes e regimes de rigor diferentes (R1 numerico contra igualdade exata em inteiros). **A linha nao esta morta e a tarefa segue.** O que o portao estabelece e outra coisa, e ela e obrigatoria no seu resultado: a proposicao "o valor orbital e determinado pelo tamanho da orbita" **ja foi red-teamada neste lab e refutada no objeto vizinho**. Se voce medir colapso no objeto de T-076, o resultado precisa dizer explicitamente por que o objeto vizinho se comporta ao contrario — e se voce medir dispersao, precisa dizer que isso **reproduz** o red team anterior em vez de descobrir algo. Pela regra de leitura conservadora da secao 2 do papel do montador, a leitura que **nao promove** e a que prevalece em divergencia.

CONFLITO 1 — A SEGUNDA METADE DO CRITERIO DE MORTE NAO PODE DISPARAR, E A MONTAGEM MEDIU POR QUE.

O criterio de morte da `tarefa.md` tem dois ramos. O segundo diz: *"falha tambem se `|O|` nao dividir `T_O` exatamente em alguma orbita fora das 29, porque entao a divisao nao esta definida e a pergunta nao se sustenta"*. Ele e insatisfazivel por construcao, e as duas medicoes que estabelecem isso sao estas, com o comando:

1. `research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js`, linha 258, verbatim: `// T_O(p) = soma sobre D4 de soma_{S em O} prod_{f em S} chi(f) = soma_{S em O} W_S(p)`. Lido com `node -e` decodificando UTF-16LE — `grep` reporta o arquivo como `Binary file ... matches` e nao mostra a linha. Isto e a DEFINICAO do observavel: `T_O` e soma sobre os membros da orbita.
2. `research/tarefas/T-053/outbox/tabelas/saida_gate_orbitas_s1_311.txt`, linhas 22-23, verbatim: `[PREDICAO_2_W_CONSTANTE_NA_ORBITA]` e `orbitas=572 pares_(orbita,primo)_checados=114688 violacoes=0 desvio_max=0`. Isto e o proprio T-053 medindo que `W_S(p)` e constante na orbita, sem uma violacao em 114.688 pares.

Das duas juntas: `T_O(p) = |O| * W(p)` exatamente, em todas as 572 orbitas, com `W(p)` o valor comum de `W_S(p)` na orbita. Logo `|O|` divide `T_O` sempre e `T_O/|O| = W(p)`. Registrado como `OP-250`, congelada neste bundle.

Consequencias operacionais, e elas sao suas:

- **nao gaste rodada medindo o ramo 2.** Confira-o uma vez (e um `%` sobre 439 x 7 inteiros) e registre o resultado como confirmacao da leitura acima, nao como descoberta;
- **a anomalia A1 de T-075 tem explicacao na fonte, e a explicacao precisa aparecer no seu resultado.** T-075 escreveu, em `outbox/resultado.md` secao 5: *"E estranho porque o tamanho da orbita nao e quantidade aritmetica — e mesmo assim divide exatamente."* Nao e estranho: o bundle de T-075 nao continha `gate_orbitas_s1_311.js` e nao podia conter (`OP-141`, `OP-174`, as duas abertas), entao o executor de T-075 nao tinha como ler a definicao. A estranheza era artefato de bundle incompleto. Dizer isso e obrigacao sua e nao e critica ao executor anterior;
- **o que sobra e o ramo 1, e ele nao e vazio.** Contar quantas assinaturas distintas `T_O/|O| = W(p)` assume nos 7 primos do gate, nas orbitas fora das 29, e medicao real com resultado desconhecido pela montagem. Esse e o objeto da tarefa.

CONFLITO 2 — "FORA DAS 29" DEPENDE DE UMA DEFINICAO QUE O REPOSITORIO NAO ARBITROU.

O criterio de morte diz que mais de 8 assinaturas significaria que *"o colapso 29 -> 2 e artefato do recorte anti-R-13"*. Mas qual recorte e o anti-R-13 esta em disputa aberta, e ninguem decidiu: `OP-236` (aberta, congelada neste bundle) mede que as duas leituras do controle discordam em 36 dos 256 fechamentos. Pela letra das Instrucoes de T-053, **260 de 260** candidatos colapsam (nao sobraria nenhuma das 29); pelo verbatim da linha 21 do `RETRACTIONS.md`, colapsam **220 de 256** e sobrevivem 36.

As 29 sao o subconjunto dos 36 que tem modelo exato na base `(p, u^2)`. Ou seja: **as 29 so existem sob a segunda leitura.** Sob a primeira, o recorte que a `tarefa.md` chama de "anti-R-13" produz conjunto vazio e a pergunta muda de objeto.

O que fazer: **meca sob a particao congelada, que e objetiva, e nao sob o rotulo em disputa.** As cinco classes de `modelo_p_u2.csv` estao contadas abaixo com o comando que as produziu. Reporte a contagem de assinaturas POR CLASSE, e nao so "dentro/fora das 29". Se as classes derem contagens diferentes entre si, isso e informacao; se derem a mesma, a disputa de `OP-236` nao afeta este resultado, e dizer isso e conclusao legitima. **Nao arbitre `OP-236`** — nao e sua autoridade e nao e desta tarefa.

CONFLITO 3 — TODO NUMERO DE ENTRADA VEM DE UMA TAREFA EM REVISAO COM PARECER `maior` ABERTO CONTRA ELA.

`T-053` esta em `em_revisao`, com veredito proprio `inconclusivo`, e `RC-T-053` (severidade `maior`, estado `aberta`) esta congelada neste bundle. `OP-239` (aberta, congelada) mede que a frase "as 29 tem forma `T_O = c(p-5)(p-2-2u^2)`" vale para **24**, nao para 29. `OP-235` (aberta, congelada) mede que o ramo 2 do criterio de morte de T-053 tambem era insatisfazivel por construcao — a mesma classe de defeito que o CONFLITO 1 mede aqui, o que ja e duas vezes na mesma linha de pesquisa.

Consequencia para o seu resultado: escreva o rigor alcancado como aritmetica **sobre** numeros congelados de T-053, e nao como fato sobre `c4(Gamma_e)`. Se a enumeracao de T-053 cair, o seu resultado cai junto, e a limitacao tem de estar escrita — foi o que T-075 fez na secao 8 item 1 e e o padrao a seguir.

CONFLITO 4 — O LIMIAR "8" NAO TEM PROVENIENCIA.

O criterio de morte fixa 8 assinaturas como fronteira. A montagem procurou a origem desse numero em `research/tarefas/T-075/outbox/propostas.md` (linha 19, o texto da proposta) e em `outbox/resultado.md` de T-075: o numero aparece pela primeira vez na propria proposta, **sem derivacao**. Nao ha fonte que o justifique. Ele e pre-registrado e por isso vale — criterio escrito depois de ver o resultado nao e criterio —, mas voce nao deve trata-lo como quantidade com significado. **Reporte a contagem bruta de assinaturas distintas, por classe, e so depois aplique o limiar.** Assim o numero medido sobrevive mesmo que alguem discorde do 8.

O QUE NAO PODE SER CONGELADO, E POR QUE — leia antes de concluir que faltou fonte.

`montar-contexto.js` so congela arquivo de `research/` quando ele e Markdown com `id` no front matter (funcao `researchFrameworkSource`), e so congela arquivo de `legacy/` quando ele decodifica como UTF-8 estrito (funcao `textFile`, `INVALID_TEXT`). As consequencias nesta montagem, uma a uma:

- **as tabelas e o codigo de `research/tarefas/T-053/outbox/` sao `.csv`, `.txt`, `.js`, `.cpp` e `.exe`, sem front matter: nenhum pode entrar em `arquivos/`.** Sao `OP-141` e `OP-174`, as duas abertas. Os numeros vao verbatim abaixo, integrais e sem recorte;
- **`resultados/validacao_perfil_valores_orbitas_A.txt` e `resultados/validacao_orbitas_par_misto_MA.txt` nao sao UTF-8 valido** (testados com `new TextDecoder("utf-8", {fatal:true})`: os dois lancam). E `OP-098`, aberta. As linhas de que voce precisa foram citadas verbatim no portao de precedencia acima; os dois `.py` que as produziram estao congelados em `arquivos/`;
- **`legacy/labs/sato_tate_vertical_cliques/LOG.md` tem 900.264 B** e congela-lo consumiria 90% do teto de 1.000.000 B sozinho. As tres linhas relevantes (523, 769, 959) foram citadas verbatim acima, com o numero da linha;
- **`AGENTS.md` nao pode ser congelado em bundle nenhum** (`OP-176`, aberta: o resolvedor so aceita fonte sob `research/` ou raiz legada). Onde ele governa, esta parafraseado aqui com a secao nomeada.

INTEGRIDADE DA JUNCAO, medida antes de colar (`node scratchpad/classes.js`, saida integral):

    modelo_p_u2.csv linhas=571 gate_orbitas_s1_311.csv linhas=571
      FECHA|modelo_exato=true|depende_de_u=false: 220
      FECHA|modelo_exato=true|depende_de_u=true: 29
      FALHA|modelo_exato=true|depende_de_u=true: 190
      FECHA|modelo_exato=false|depende_de_u=null: 7
      FALHA|modelo_exato=false|depende_de_u=null: 125
    juncao por orbita: sem_par_no_gate=0 tamanho_divergente=0
    gate: tamanho_orbita_zero=0 celulas_T_nao_inteiras=0 (7 colunas x 571 linhas)

Leitura das cinco classes, e ela e a particao objetiva que o CONFLITO 2 manda usar:

- **220** — fecham o gate e sao polinomio so em `p`. Sao os que colapsam pelo marcador `R-13` do `RETRACTIONS.md`;
- **29** — fecham o gate, nao sao polinomio so em `p`, e tem modelo exato na base `(p, u^2)`. Sao "as 29" da `tarefa.md`;
- **190** — falham o gate e tem modelo exato dependente de `u`. Sao "as 190" da `tarefa.md`;
- **7** — fecham o gate e **nao** tem modelo exato. Sao "as 7 restantes das 36" da `tarefa.md` (36 = 29 + 7);
- **125** — falham o gate e nao tem modelo exato. **Nao estao nomeadas na `tarefa.md`.** 220 + 29 + 190 = 439, que e o numero do Objetivo; as 125 ficam de fora dele. Elas tem `T_O` medido e `|O|` medido, e portanto `T_O/|O|` e computavel nelas tambem. **Meca-as e reporte-as em separado**: incluir e escolha da montagem, e a alternativa (silenciar 125 de 571 linhas que estao na mesma tabela) seria o recorte que o proprio criterio de morte teme.

Os 7 primos do gate sao `61, 73, 89, 97, 101, 109, 113` — as sete colunas `T_*` abaixo, nesta ordem. Os primos `101, 109, 113` sao os tres "fora do gate" do controle anti-R-13; `61, 73, 89, 97` sao os quatro do gate propriamente dito (`residues_gate`). O criterio de morte fala em "os mesmos 7 primos do gate": sao estes sete.

CRITERIO DE MORTE — o da `tarefa.md`, verbatim, e nao reescrito por esta montagem:

> falha se, nas orbitas fora das 29, `T_O/|O|` assumir mais de 8 assinaturas distintas nos mesmos 7 primos do gate, porque entao o colapso 29 -> 2 e artefato do recorte anti-R-13 e nao estrutura; falha tambem se `|O|` nao dividir `T_O` exatamente em alguma orbita fora das 29, porque entao a divisao nao esta definida e a pergunta nao se sustenta.

Copie-o assim no seu resultado. Onde o CONFLITO 1 o afeta, diga que o afeta — nao o reescreva.

TENTATIVAS ANTES DE PIVOTAR (secao 4 do papel do montador, pre-registradas aqui e nao depois de ver o residuo): **duas**. A primeira e a contagem direta de assinaturas distintas de `T_O/|O|` sobre as cinco classes. Se ela nao decidir — por exemplo se a contagem for sensivel a como se define "assinatura" (vetor dos 7 valores? razao entre eles? valor a menos de sinal?) —, a segunda tentativa e fixar UMA definicao, declara-la antes de medir, e reportar as demais como sensibilidade. Esgotadas as duas, o resultado se escreve como "a contagem nesta definicao e N, e a definicao esta declarada", e NAO como "o colapso e estrutura" nem como "e artefato": as duas leituras exigem um mecanismo que esta tarefa nao mede.

MODELO NULO (secao 4 do papel do montador). A secao exige modelo nulo quando a tarefa propoe **estatistica candidata**. Esta tarefa propoe uma contagem exata sobre inteiros congelados, sem ajuste e sem grau de liberdade — nao ha `R^2` a inflar e nao ha nada que uma replica de mesma densidade reproduza. Registro a dispensa **por escrito**, com uma condicao que a reativa: se voce introduzir qualquer ajuste, qualquer tolerancia numerica, ou qualquer afirmacao do tipo "poucas assinaturas para tantas orbitas", a secao 4 volta a valer e o nulo passa a ser obrigatorio. O nulo natural aqui, se precisar, e o que T-053 ja usou: permutar o histograma entre os padroes de sinal e recontar (ver `gate_orbitas_s1_311.js` linha 364, citada em `OP-149` como precedente de nulo que **nao** servia por ser a mesma identidade computada duas vezes — nao repita esse erro).

DADOS CONGELADOS, VERBATIM. As duas tabelas abaixo sao as unicas fontes numericas desta tarefa e estao **integrais**: 571 linhas cada, sem selecao, na ordem original do arquivo. Nenhum numero foi recalculado, arredondado ou reordenado pela montagem.

(A) `research/tarefas/T-053/outbox/tabelas/gate_orbitas_s1_311.csv` — `T_O` nos 7 primos e `tamanho_orbita` (`|O|`), para as 571 orbitas de grau 1 a 14. Cabecalho verbatim, seguido das 571 linhas:

orbita,grau,tamanho_orbita,representante,primos_presentes,status_incompleto,residues_gate,status_gate,T_61,T_73,T_89,T_97,T_101,T_109,T_113,zero_inteiro_no_gate,zero_inteiro_em_7_primos
1,1,8,1,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-1481088,-2627520,-4912320,-6434112,-7300608,-9260160,-10359360,false,false
2,2,4,3,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-740544,-1313760,-2456160,-3217056,-3650304,-4630080,-5179680,false,false
3,2,12,5,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2221632,-3941280,-7368480,-9651168,-10950912,-13890240,-15539040,false,false
4,2,12,6,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,76608,112608,171360,205344,223488,262080,282528,false,false
5,3,24,7,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
6,4,6,15,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-1110816,-1970640,-3684240,-4825584,-5475456,-6945120,-7769520,false,false
7,3,8,21,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,77952,114240,173376,207552,225792,264576,285120,false,false
8,3,24,22,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
9,4,24,23,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
10,4,24,27,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
11,5,24,31,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
12,6,4,63,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,38976,57120,86688,103776,112896,132288,142560,false,false
13,4,2,85,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,19488,28560,43344,51888,56448,66144,71280,false,false
14,4,8,86,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2688,-3264,-4032,-4416,-4608,-4992,-5184,false,false
15,5,8,87,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2688,-3264,-4032,-4416,-4608,-4992,-5184,false,false
16,4,6,90,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,18144,26928,41328,49680,54144,63648,68688,false,false
17,5,24,91,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
18,6,12,95,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,36288,53856,82656,99360,108288,127296,137376,false,false
19,6,12,111,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
20,7,8,127,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2688,-3264,-4032,-4416,-4608,-4992,-5184,false,false
21,8,1,255,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,9744,14280,21672,25944,28224,33072,35640,false,false
22,1,6,256,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,38304,56304,85680,102672,111744,131040,141264,false,false
23,2,24,257,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4443264,-7882560,-14736960,-19302336,-21901824,-27780480,-31078080,false,false
24,3,12,259,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,76608,112608,171360,205344,223488,262080,282528,false,false
25,3,12,261,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,76608,112608,171360,205344,223488,262080,282528,false,false
26,3,12,262,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2221632,-3941280,-7368480,-9651168,-10950912,-13890240,-15539040,false,false
27,4,24,263,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
28,5,6,271,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-421344,-3096720,-3341520,6673680,-11062656,-11924640,-2118960,false,false
29,2,24,272,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
30,3,48,273,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
31,3,48,274,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,306432,450432,685440,821376,893952,1048320,1130112,false,false
32,4,48,275,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
33,4,24,277,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
34,4,48,278,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,306432,450432,685440,821376,893952,1048320,1130112,false,false
35,5,48,279,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
36,4,24,282,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
37,5,48,283,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
38,6,24,287,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
39,3,12,304,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
40,4,48,305,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,306432,450432,685440,821376,893952,1048320,1130112,false,false
41,5,24,307,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
42,5,24,309,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
43,5,24,310,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
44,6,48,311,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
45,7,12,319,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
46,3,12,336,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
47,4,24,337,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
48,4,24,338,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
49,5,24,339,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
50,5,12,341,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
51,5,24,342,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
52,6,24,343,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
53,5,12,346,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
54,6,24,347,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
55,7,12,351,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,14400,87264,76896,-140256,223488,222912,38304,false,false
56,3,12,352,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
57,4,48,353,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
58,5,24,355,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
59,5,24,357,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
60,5,24,358,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-5760,-9024,-9792,-5568,-13824,-14208,-10944,false,false
61,6,48,359,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
62,7,12,367,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
63,4,24,368,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
64,5,48,369,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
65,5,48,370,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
66,6,48,371,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
67,6,24,373,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
68,6,48,374,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
69,7,48,375,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
70,6,24,378,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
71,7,48,379,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
72,8,24,383,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
73,5,6,496,4,COMPLETO,61:32;73:44;89:60;97:68,FALHA,-864,-2064,-1872,528,-3456,-3360,-1584,false,false
74,6,24,497,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
75,7,12,499,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
76,7,12,501,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
77,7,12,502,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,36288,53856,82656,99360,108288,127296,137376,false,false
78,8,24,503,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
79,9,6,511,4,COMPLETO,61:32;73:44;89:60;97:68,FALHA,7200,43632,38448,-70128,111744,111456,19152,false,false
80,2,12,768,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2221632,-3941280,-7368480,-9651168,-10950912,-13890240,-15539040,false,false
81,3,24,769,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
82,4,12,771,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,116928,171360,260064,311328,338688,396864,427680,false,false
83,3,48,772,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,306432,450432,685440,821376,893952,1048320,1130112,false,false
84,4,48,773,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,306432,450432,685440,821376,893952,1048320,1130112,false,false
85,4,48,774,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
86,5,48,775,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
87,4,24,780,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
88,5,48,781,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
89,6,24,783,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
90,4,24,788,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4443264,-7882560,-14736960,-19302336,-21901824,-27780480,-31078080,false,false
91,5,24,789,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
92,5,24,790,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,233856,342720,520128,622656,677376,793728,855360,false,false
93,6,24,791,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
94,4,24,792,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
95,5,48,793,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
96,6,24,795,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
97,5,48,796,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
98,6,48,797,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
99,6,48,798,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
100,7,48,799,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
101,6,12,828,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,116928,171360,260064,311328,338688,396864,427680,false,false
102,7,24,829,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-744576,-257856,-1447488,1046592,-3617280,4967040,2431296,false,false
103,8,12,831,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-372288,-128928,-723744,523296,-1808640,2483520,1215648,false,false
104,3,24,832,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
105,4,24,833,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
106,4,24,834,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
107,5,24,835,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
108,4,48,836,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,306432,450432,685440,821376,893952,1048320,1130112,false,false
109,5,48,837,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
110,5,48,838,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
111,6,48,839,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
112,4,48,840,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
113,5,48,841,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
114,5,48,842,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
115,6,48,843,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
116,5,48,844,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
117,6,48,845,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
118,6,48,846,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
119,7,48,847,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
120,5,24,852,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
121,6,24,853,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
122,6,24,854,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
123,7,24,855,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
124,5,48,856,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
125,6,48,857,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
126,6,48,858,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
127,7,48,859,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
128,6,48,860,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
129,7,48,861,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
130,7,48,862,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
131,8,48,863,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
132,5,24,872,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
133,6,24,873,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
134,6,24,874,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
135,7,24,875,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
136,6,48,876,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
137,7,48,877,4,COMPLETO,61:8;73:8;89:12;97:60,FALHA,13056,-8832,14208,-44928,52224,-120576,-71040,false,false
138,7,48,878,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
139,8,48,879,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
140,7,24,892,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
141,8,24,893,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
142,8,24,894,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
143,9,24,895,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
144,4,12,960,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,36288,53856,82656,99360,108288,127296,137376,false,false
145,5,24,961,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
146,6,12,963,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,36288,53856,82656,99360,108288,127296,137376,false,false
147,5,48,964,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
148,6,48,965,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
149,6,48,966,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
150,7,48,967,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
151,6,24,972,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
152,7,48,973,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
153,8,24,975,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
154,6,24,980,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
155,7,24,981,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
156,7,24,982,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
157,8,24,983,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
158,6,24,984,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
159,7,48,985,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
160,8,24,987,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
161,7,48,988,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
162,8,48,989,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
163,8,48,990,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
164,9,48,991,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
165,8,12,1020,4,COMPLETO,61:16;73:36;89:24;97:84,FALHA,3264,-2208,3552,-11232,13056,-30144,-17760,false,false
166,9,24,1021,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
167,10,12,1023,4,COMPLETO,61:16;73:36;89:24;97:84,FALHA,3264,-2208,3552,-11232,13056,-30144,-17760,false,false
168,3,4,1792,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-1344,-1632,-2016,-2208,-2304,-2496,-2592,false,false
169,4,8,1793,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,77952,114240,173376,207552,225792,264576,285120,false,false
170,5,4,1795,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-1344,-1632,-2016,-2208,-2304,-2496,-2592,false,false
171,4,24,1796,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
172,5,24,1797,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
173,5,24,1798,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
174,6,24,1799,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
175,5,12,1804,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
176,6,24,1805,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
177,7,12,1807,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,14400,87264,76896,-140256,223488,222912,38304,false,false
178,5,24,1812,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
179,6,24,1813,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
180,6,24,1814,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
181,7,24,1815,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
182,5,24,1816,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
183,6,48,1817,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
184,7,24,1819,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
185,6,48,1820,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
186,7,48,1821,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
187,7,48,1822,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
188,8,48,1823,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
189,7,12,1852,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
190,8,24,1853,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
191,9,12,1855,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
192,6,8,1876,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,77952,114240,173376,207552,225792,264576,285120,false,false
193,7,8,1877,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2688,-3264,-4032,-4416,-4608,-4992,-5184,false,false
194,7,8,1878,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,77952,114240,173376,207552,225792,264576,285120,false,false
195,8,8,1879,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2688,-3264,-4032,-4416,-4608,-4992,-5184,false,false
196,6,24,1880,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
197,7,24,1881,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
198,7,24,1882,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
199,8,24,1883,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
200,7,24,1884,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
201,8,24,1885,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
202,8,24,1886,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
203,9,24,1887,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
204,7,24,1900,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
205,8,48,1901,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
206,9,24,1903,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
207,8,24,1916,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
208,9,24,1917,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
209,9,24,1918,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
210,10,24,1919,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
211,9,4,2044,4,COMPLETO,61:0;73:44;89:0;97:20,FALHA,-28224,5280,-39648,-8352,74496,36672,-99360,false,false
212,10,8,2045,4,COMPLETO,61:0;73:20;89:0;97:40,FALHA,-56448,10560,-79296,-16704,148992,73344,-198720,false,false
213,11,4,2047,4,COMPLETO,61:0;73:40;89:12;97:88,FALHA,9408,-26208,90144,-57504,34560,146496,163296,false,false
214,3,4,2816,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-1344,-1632,-2016,-2208,-2304,-2496,-2592,false,false
215,4,24,2817,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
216,5,12,2819,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,76608,112608,171360,205344,223488,262080,282528,false,false
217,5,24,2821,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
218,5,24,2822,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
219,6,48,2823,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
220,7,12,2831,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
221,6,8,2837,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-561792,-4128960,-4455360,8898240,-14750208,-15899520,-2825280,false,false
222,6,24,2838,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
223,7,24,2839,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
224,7,24,2843,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-744576,-257856,-1447488,1046592,-3617280,4967040,2431296,false,false
225,8,24,2847,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
226,9,4,2879,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-280896,-2064480,-2227680,4449120,-7375104,-7949760,-1412640,false,false
227,4,8,2880,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2688,-3264,-4032,-4416,-4608,-4992,-5184,false,false
228,5,24,2881,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
229,5,24,2882,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
230,6,24,2883,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
231,6,24,2885,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
232,6,48,2886,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
233,7,48,2887,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
234,6,24,2890,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
235,7,48,2891,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
236,8,24,2895,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
237,7,8,2901,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
238,7,24,2902,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
239,8,24,2903,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
240,7,24,2906,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
241,8,48,2907,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
242,9,24,2911,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
243,7,8,2922,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
244,8,24,2923,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
245,9,24,2927,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
246,10,8,2943,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
247,5,4,3008,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-1344,-1632,-2016,-2208,-2304,-2496,-2592,false,false
248,6,24,3009,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
249,7,12,3011,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
250,7,24,3013,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
251,7,24,3014,4,COMPLETO,61:48;73:44;89:36;97:72,FALHA,11136,-2880,11712,-7104,26112,-58752,-26304,false,false
252,8,48,3015,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
253,9,12,3023,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
254,8,8,3029,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
255,8,24,3030,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
256,9,24,3031,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
257,9,24,3035,4,COMPLETO,61:48;73:44;89:36;97:72,FALHA,11136,-2880,11712,-7104,26112,-58752,-26304,false,false
258,10,24,3039,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
259,11,4,3071,4,COMPLETO,61:40;73:52;89:12;97:76,FALHA,4800,29088,25632,-46752,74496,74304,12768,false,false
260,2,3,3072,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,19152,28152,42840,51336,55872,65520,70632,false,false
261,3,24,3073,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
262,4,12,3075,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
263,4,24,3077,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
264,4,24,3078,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
265,5,48,3079,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
266,6,12,3087,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
267,4,12,3092,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
268,5,24,3093,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
269,5,24,3094,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
270,6,24,3095,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
271,4,12,3096,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
272,5,48,3097,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
273,6,24,3099,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
274,5,24,3100,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
275,6,48,3101,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
276,6,48,3102,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
277,7,48,3103,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
278,6,6,3132,4,COMPLETO,61:32;73:44;89:60;97:68,FALHA,-864,-2064,-1872,528,-3456,-3360,-1584,false,false
279,7,24,3133,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
280,8,12,3135,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
281,6,6,3157,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,38304,56304,85680,102672,111744,131040,141264,false,false
282,6,24,3158,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
283,7,24,3159,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
284,6,12,3162,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,76608,112608,171360,205344,223488,262080,282528,false,false
285,7,48,3163,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
286,8,24,3167,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
287,6,6,3177,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2016,-2448,-3024,-3312,-3456,-3744,-3888,false,false
288,7,24,3179,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
289,8,24,3183,4,COMPLETO,61:48;73:44;89:36;97:72,FALHA,11136,-2880,11712,-7104,26112,-58752,-26304,false,false
290,8,12,3197,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
291,8,12,3198,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,14400,87264,76896,-140256,223488,222912,38304,false,false
292,9,24,3199,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
293,10,3,3327,4,COMPLETO,61:0;73:16;89:0;97:84,FALHA,-21168,3960,-29736,-6264,55872,27504,-74520,false,false
294,3,12,3328,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
295,4,48,3329,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
296,5,24,3331,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
297,5,24,3333,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
298,5,24,3334,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-5760,-9024,-9792,-5568,-13824,-14208,-10944,false,false
299,6,48,3335,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
300,7,12,3343,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
301,4,48,3344,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,306432,450432,685440,821376,893952,1048320,1130112,false,false
302,5,48,3345,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
303,5,48,3346,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
304,6,48,3347,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
305,5,48,3348,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
306,6,48,3349,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
307,6,48,3350,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
308,7,48,3351,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
309,5,48,3352,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
310,6,48,3353,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
311,6,48,3354,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
312,7,48,3355,4,COMPLETO,61:8;73:8;89:12;97:60,FALHA,13056,-8832,14208,-44928,52224,-120576,-71040,false,false
313,6,48,3356,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
314,7,48,3357,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
315,7,48,3358,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
316,8,48,3359,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
317,5,24,3376,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
318,6,48,3377,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
319,7,24,3379,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
320,6,48,3380,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
321,7,48,3381,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
322,7,48,3382,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
323,8,48,3383,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
324,7,24,3388,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
325,8,48,3389,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
326,9,24,3391,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
327,5,24,3408,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
328,6,48,3409,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
329,6,48,3410,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
330,7,48,3411,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
331,7,24,3413,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
332,7,48,3414,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
333,8,48,3415,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
334,7,24,3418,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
335,8,48,3419,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
336,9,24,3423,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
337,5,24,3424,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
338,6,48,3425,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
339,6,48,3426,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
340,7,48,3427,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
341,7,48,3429,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
342,7,24,3430,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
343,8,48,3431,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
344,7,24,3433,4,COMPLETO,61:48;73:44;89:36;97:72,FALHA,11136,-2880,11712,-7104,26112,-58752,-26304,false,false
345,8,48,3435,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
346,9,24,3439,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
347,6,48,3440,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
348,7,48,3441,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
349,7,48,3442,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
350,8,48,3443,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
351,7,48,3444,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
352,8,48,3445,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
353,8,48,3446,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
354,9,48,3447,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
355,7,48,3448,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,57600,349056,307584,-561024,893952,891648,153216,false,false
356,8,48,3449,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
357,8,48,3450,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,57600,349056,307584,-561024,893952,891648,153216,false,false
358,9,48,3451,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
359,8,48,3452,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
360,9,48,3453,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
361,9,48,3454,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
362,10,48,3455,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
363,7,12,3568,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,14400,87264,76896,-140256,223488,222912,38304,false,false
364,8,48,3569,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
365,9,24,3571,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
366,9,24,3573,4,COMPLETO,61:32;73:36;89:0;97:60,FALHA,-9600,77760,-87360,-31680,29184,-74880,-504000,false,false
367,9,24,3574,4,COMPLETO,61:0;73:0;89:0;97:8,FALHA,72576,-22848,-168000,-220608,-32256,-276864,-75456,false,false
368,10,48,3575,4,COMPLETO,61:0;73:0;89:0;97:16,FALHA,145152,-45696,-336000,-441216,-64512,-553728,-150912,false,false
369,11,12,3583,4,COMPLETO,61:16;73:52;89:0;97:76,FALHA,-4800,38880,-43680,-15840,14592,-37440,-252000,false,false
370,4,12,3840,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,76608,112608,171360,205344,223488,262080,282528,false,false
371,5,24,3841,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
372,6,12,3843,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
373,5,48,3844,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
374,6,48,3845,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
375,6,48,3846,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
376,7,48,3847,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
377,6,24,3852,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
378,7,48,3853,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
379,8,24,3855,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
380,6,24,3860,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
381,7,24,3861,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
382,7,24,3862,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
383,8,24,3863,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
384,6,24,3864,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
385,7,48,3865,4,COMPLETO,61:8;73:8;89:12;97:60,FALHA,13056,-8832,14208,-44928,52224,-120576,-71040,false,false
386,8,24,3867,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
387,7,48,3868,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
388,8,48,3869,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
389,8,48,3870,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
390,9,48,3871,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
391,8,12,3900,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
392,9,24,3901,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
393,10,12,3903,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
394,5,24,3904,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
395,6,24,3905,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,153216,225216,342720,410688,446976,524160,565056,false,false
396,6,24,3906,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
397,7,24,3907,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
398,6,48,3908,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
399,7,48,3909,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
400,7,48,3910,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
401,8,48,3911,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
402,6,48,3912,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
403,7,48,3913,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
404,7,48,3914,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
405,8,48,3915,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
406,7,48,3916,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
407,8,48,3917,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
408,8,48,3918,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,145152,215424,330624,397440,433152,509184,549504,false,false
409,9,48,3919,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
410,7,24,3924,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
411,8,24,3925,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
412,8,24,3926,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
413,9,24,3927,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
414,7,48,3928,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
415,8,48,3929,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
416,8,48,3930,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
417,9,48,3931,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
418,8,48,3932,4,COMPLETO,61:8;73:8;89:12;97:60,FALHA,13056,-8832,14208,-44928,52224,-120576,-71040,false,false
419,9,48,3933,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
420,9,48,3934,4,COMPLETO,61:8;73:8;89:12;97:60,FALHA,13056,-8832,14208,-44928,52224,-120576,-71040,false,false
421,10,48,3935,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
422,7,24,3944,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
423,8,24,3945,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
424,8,24,3946,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
425,9,24,3947,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
426,8,48,3948,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
427,9,48,3949,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
428,9,48,3950,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
429,10,48,3951,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
430,9,24,3964,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
431,10,24,3965,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
432,10,24,3966,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
433,11,24,3967,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
434,6,12,4032,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
435,7,24,4033,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
436,8,12,4035,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
437,7,48,4036,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
438,8,48,4037,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
439,8,48,4038,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
440,9,48,4039,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
441,8,24,4044,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
442,9,48,4045,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
443,10,24,4047,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
444,8,24,4052,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
445,9,24,4053,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
446,9,24,4054,4,COMPLETO,61:0;73:60;89:0;97:28,FALHA,-169344,31680,-237888,-50112,446976,220032,-596160,false,false
447,10,24,4055,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
448,8,24,4056,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
449,9,48,4057,4,COMPLETO,61:0;73:0;89:0;97:16,FALHA,145152,-45696,-336000,-441216,-64512,-553728,-150912,false,false
450,10,24,4059,4,COMPLETO,61:32;73:36;89:0;97:60,FALHA,-9600,77760,-87360,-31680,29184,-74880,-504000,false,false
451,9,48,4060,4,COMPLETO,61:0;73:0;89:0;97:16,FALHA,145152,-45696,-336000,-441216,-64512,-553728,-150912,false,false
452,10,48,4061,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
453,10,48,4062,4,COMPLETO,61:0;73:0;89:0;97:16,FALHA,145152,-45696,-336000,-441216,-64512,-553728,-150912,false,false
454,11,48,4063,4,COMPLETO,61:8;73:4;89:0;97:28,FALHA,-19200,155520,-174720,-63360,58368,-149760,-1008000,false,false
455,10,12,4092,4,COMPLETO,61:0;73:64;89:0;97:60,FALHA,-84672,15840,-118944,-25056,223488,110016,-298080,false,false
456,11,24,4093,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
457,12,12,4095,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
458,4,3,7680,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-555408,-985320,-1842120,-2412792,-2737728,-3472560,-3884760,false,false
459,5,24,7681,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
460,6,12,7683,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,36288,53856,82656,99360,108288,127296,137376,false,false
461,6,12,7685,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,116928,171360,260064,311328,338688,396864,427680,false,false
462,6,12,7686,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
463,7,24,7687,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
464,8,6,7695,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,58464,85680,130032,155664,169344,198432,213840,false,false
465,6,24,7697,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
466,6,24,7698,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-5760,-9024,-9792,-5568,-13824,-14208,-10944,false,false
467,7,48,7699,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
468,7,24,7701,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
469,7,48,7702,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
470,8,48,7703,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
471,7,24,7706,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
472,8,48,7707,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-16128,-19584,-24192,-26496,-27648,-29952,-31104,false,false
473,9,24,7711,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
474,8,12,7731,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,36288,53856,82656,99360,108288,127296,137376,false,false
475,8,24,7733,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
476,8,24,7734,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
477,9,48,7735,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
478,10,12,7743,4,COMPLETO,61:16;73:36;89:24;97:84,FALHA,3264,-2208,3552,-11232,13056,-30144,-17760,false,false
479,8,6,7765,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-186144,-64464,-361872,261648,-904320,1241760,607824,false,false
480,8,24,7766,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
481,9,24,7767,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
482,8,6,7770,4,COMPLETO,61:8;73:52;89:12;97:88,FALHA,1632,-1104,1776,-5616,6528,-15072,-8880,false,false
483,9,24,7771,4,COMPLETO,61:0;73:60;89:0;97:28,FALHA,-169344,31680,-237888,-50112,446976,220032,-596160,false,false
484,10,12,7775,4,COMPLETO,61:16;73:36;89:24;97:84,FALHA,3264,-2208,3552,-11232,13056,-30144,-17760,false,false
485,8,12,7782,4,COMPLETO,61:24;73:56;89:60;97:36,FALHA,5568,-1440,5856,-3552,13056,-29376,-13152,false,false
486,9,48,7783,4,COMPLETO,61:0;73:0;89:0;97:16,FALHA,145152,-45696,-336000,-441216,-64512,-553728,-150912,false,false
487,10,12,7791,4,COMPLETO,61:0;73:64;89:0;97:60,FALHA,-84672,15840,-118944,-25056,223488,110016,-298080,false,false
488,10,24,7799,4,COMPLETO,61:48;73:44;89:36;97:72,FALHA,11136,-2880,11712,-7104,26112,-58752,-26304,false,false
489,10,24,7803,4,COMPLETO,61:0;73:0;89:0;97:8,FALHA,72576,-22848,-168000,-220608,-32256,-276864,-75456,false,false
490,11,24,7807,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
491,12,3,7935,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-93072,-32232,-180936,130824,-452160,620880,303912,false,false
492,5,6,7936,4,COMPLETO,61:32;73:44;89:60;97:68,FALHA,-864,-2064,-1872,528,-3456,-3360,-1584,false,false
493,6,24,7937,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,72576,107712,165312,198720,216576,254592,274752,false,false
494,7,12,7939,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-4032,-4896,-6048,-6624,-6912,-7488,-7776,false,false
495,7,12,7941,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
496,7,12,7942,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,36288,53856,82656,99360,108288,127296,137376,false,false
497,8,24,7943,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-8064,-9792,-12096,-13248,-13824,-14976,-15552,false,false
498,9,6,7951,4,COMPLETO,61:32;73:44;89:60;97:68,FALHA,7200,43632,38448,-70128,111744,111456,19152,false,false
499,6,24,7952,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
500,7,48,7953,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
501,7,48,7954,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
502,8,48,7955,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
503,8,24,7957,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
504,8,48,7958,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
505,9,48,7959,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
506,8,24,7962,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
507,9,48,7963,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
508,10,24,7967,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
509,7,12,7984,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
510,8,48,7985,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-11520,-18048,-19584,-11136,-27648,-28416,-21888,false,false
511,9,24,7987,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
512,9,24,7989,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
513,9,24,7990,4,COMPLETO,61:48;73:44;89:36;97:72,FALHA,11136,-2880,11712,-7104,26112,-58752,-26304,false,false
514,10,48,7991,4,COMPLETO,61:32;73:12;89:60;97:84,FALHA,-6912,-16512,-14976,4224,-27648,-26880,-12672,false,false
515,11,12,7999,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,14400,87264,76896,-140256,223488,222912,38304,false,false
516,7,12,8016,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
517,8,24,8017,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-744576,-257856,-1447488,1046592,-3617280,4967040,2431296,false,false
518,8,24,8018,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
519,9,24,8019,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
520,9,12,8021,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
521,9,24,8022,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
522,10,24,8023,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
523,9,12,8026,4,COMPLETO,61:0;73:64;89:0;97:60,FALHA,-84672,15840,-118944,-25056,223488,110016,-298080,false,false
524,10,24,8027,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
525,11,12,8031,4,COMPLETO,61:0;73:52;89:36;97:80,FALHA,28224,-78624,270432,-172512,103680,439488,489888,false,false
526,7,12,8032,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,14400,87264,76896,-140256,223488,222912,38304,false,false
527,8,48,8033,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
528,9,24,8035,4,COMPLETO,61:32;73:36;89:0;97:60,FALHA,-9600,77760,-87360,-31680,29184,-74880,-504000,false,false
529,9,24,8037,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
530,9,24,8038,4,COMPLETO,61:0;73:0;89:0;97:8,FALHA,72576,-22848,-168000,-220608,-32256,-276864,-75456,false,false
531,10,48,8039,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
532,11,12,8047,4,COMPLETO,61:16;73:52;89:0;97:76,FALHA,-4800,38880,-43680,-15840,14592,-37440,-252000,false,false
533,8,24,8048,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
534,9,48,8049,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
535,9,48,8050,4,COMPLETO,61:0;73:0;89:0;97:16,FALHA,145152,-45696,-336000,-441216,-64512,-553728,-150912,false,false
536,10,48,8051,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
537,10,24,8053,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,28800,174528,153792,-280512,446976,445824,76608,false,false
538,10,48,8054,4,COMPLETO,61:40;73:20;89:72;97:52,FALHA,22272,-5760,23424,-14208,52224,-117504,-52608,false,false
539,11,48,8055,4,COMPLETO,61:8;73:4;89:0;97:28,FALHA,-19200,155520,-174720,-63360,58368,-149760,-1008000,false,false
540,10,24,8058,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
541,11,48,8059,4,COMPLETO,61:48;73:28;89:0;97:20,FALHA,51456,4992,61824,-32640,132096,-208128,-92544,false,false
542,12,24,8063,4,COMPLETO,61:32;73:36;89:0;97:60,FALHA,-9600,77760,-87360,-31680,29184,-74880,-504000,false,false
543,9,6,8176,4,COMPLETO,61:0;73:32;89:0;97:76,FALHA,-42336,7920,-59472,-12528,111744,55008,-149040,false,false
544,10,24,8177,4,COMPLETO,61:32;73:4;89:48;97:76,FALHA,6528,-4416,7104,-22464,26112,-60288,-35520,false,false
545,11,12,8179,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
546,11,12,8181,4,COMPLETO,61:40;73:24;89:0;97:28,FALHA,12864,1248,15456,-8160,33024,-52032,-23136,false,false
547,11,12,8182,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-372288,-128928,-723744,523296,-1808640,2483520,1215648,false,false
548,12,24,8183,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
549,13,6,8191,4,COMPLETO,61:0;73:60;89:60;97:40,FALHA,14112,-39312,135216,-86256,51840,219744,244944,false,false
550,6,1,16128,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-70224,-516120,-556920,1112280,-1843776,-1987440,-353160,false,false
551,7,8,16129,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
552,8,4,16131,4,COMPLETO,61:40;73:52;89:12;97:76,FALHA,4800,29088,25632,-46752,74496,74304,12768,false,false
553,8,12,16133,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
554,8,12,16134,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,-1728,-4128,-3744,1056,-6912,-6720,-3168,false,false
555,9,24,16135,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
556,10,6,16143,4,COMPLETO,61:32;73:44;89:60;97:68,FALHA,7200,43632,38448,-70128,111744,111456,19152,false,false
557,9,8,16149,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
558,9,24,16150,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
559,10,24,16151,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
560,10,24,16155,4,COMPLETO,61:16;73:40;89:72;97:88,FALHA,-3456,-8256,-7488,2112,-13824,-13440,-6336,false,false
561,11,24,16159,4,COMPLETO,61:32;73:36;89:0;97:60,FALHA,-9600,77760,-87360,-31680,29184,-74880,-504000,false,false
562,12,4,16191,4,COMPLETO,61:0;73:40;89:12;97:88,FALHA,9408,-26208,90144,-57504,34560,146496,163296,false,false
563,10,2,16213,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-140448,-1032240,-1113840,2224560,-3687552,-3974880,-706320,false,false
564,10,8,16214,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
565,11,8,16215,4,COMPLETO,61:24;73:36;89:24;97:60,FALHA,9600,58176,51264,-93504,148992,148608,25536,false,false
566,10,6,16218,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,6048,43248,37296,-73968,111744,111072,16848,false,false
567,11,24,16219,4,COMPLETO,61:24;73:48;89:0;97:56,FALHA,25728,2496,30912,-16320,66048,-104064,-46272,false,false
568,12,12,16223,4,COMPLETO,61:8;73:20;89:36;97:44,FALHA,14400,87264,76896,-140256,223488,222912,38304,false,false
569,12,12,16239,4,COMPLETO,61:16;73:52;89:0;97:76,FALHA,-4800,38880,-43680,-15840,14592,-37440,-252000,false,false
570,13,8,16255,4,COMPLETO,61:0;73:12;89:24;97:84,FALHA,18816,-52416,180288,-115008,69120,292992,326592,false,false
571,14,1,16383,4,COMPLETO,61:0;73:44;89:24;97:68,FALHA,2352,-6552,22536,-14376,8640,36624,40824,false,false

(B) `research/tarefas/T-053/outbox/tabelas/modelo_p_u2.csv` — a classificacao por orbita (`fecha_no_gate`, `modelo_exato`, `depende_de_u`) e os coeficientes da forma fechada. E o que separa as cinco classes. Base de 6 termos: `[1, p, u^2, p^2, p*u^2, u^2^2]`. Base de 10 termos: `[1, p, u^2, p^2, p*u^2, u^2^2, p^3, p^2*u^2, p*u^2^2, u^2^3]`. Cabecalho verbatim, seguido das 571 linhas:

orbita,grau,tamanho,fecha_no_gate,polinomio_so_em_p,base_usada,rank,livres,modelo_p_u2_prediz,modelo_exato,prediz_os_4_enumerados_depois,depende_de_u,coeficientes
"1","1","8","FECHA","true","10","10","0","4/4","true","4/4","false","480 -376 0 96 0 0 -8 0 0 0"
"2","2","4","FECHA","true","10","10","0","4/4","true","4/4","false","240 -188 0 48 0 0 -4 0 0 0"
"3","2","12","FECHA","true","10","10","0","4/4","true","4/4","false","720 -564 0 144 0 0 -12 0 0 0"
"4","2","12","FECHA","true","6","6","0","4/4","true","4/4","false","480 -216 0 24 0 0"
"5","3","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"6","4","6","FECHA","true","10","10","0","4/4","true","4/4","false","360 -282 0 72 0 0 -6 0 0 0"
"7","3","8","FECHA","true","6","6","0","4/4","true","4/4","false","360 -192 0 24 0 0"
"8","3","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"9","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"10","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"11","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"12","6","4","FECHA","true","6","6","0","4/4","true","4/4","false","180 -96 0 12 0 0"
"13","4","2","FECHA","true","6","6","0","4/4","true","4/4","false","90 -48 0 6 0 0"
"14","4","8","FECHA","true","6","6","0","4/4","true","4/4","false","240 -48 0 0 0 0"
"15","5","8","FECHA","true","6","6","0","4/4","true","4/4","false","240 -48 0 0 0 0"
"16","4","6","FECHA","true","6","6","0","4/4","true","4/4","false","210 -72 0 6 0 0"
"17","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"18","6","12","FECHA","true","6","6","0","4/4","true","4/4","false","420 -144 0 12 0 0"
"19","6","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"20","7","8","FECHA","true","6","6","0","4/4","true","4/4","false","240 -48 0 0 0 0"
"21","8","1","FECHA","true","6","6","0","4/4","true","4/4","false","45 -24 0 3 0 0"
"22","1","6","FECHA","true","6","6","0","4/4","true","4/4","false","240 -108 0 12 0 0"
"23","2","24","FECHA","true","10","10","0","4/4","true","4/4","false","1440 -1128 0 288 0 0 -24 0 0 0"
"24","3","12","FECHA","true","6","6","0","4/4","true","4/4","false","480 -216 0 24 0 0"
"25","3","12","FECHA","true","6","6","0","4/4","true","4/4","false","480 -216 0 24 0 0"
"26","3","12","FECHA","true","10","10","0","4/4","true","4/4","false","720 -564 0 144 0 0 -12 0 0 0"
"27","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"28","5","6","FECHA","false","10","10","0","4/4","true","4/4","true","0 -240 480 108 -216 0 -12 24 0 0"
"29","2","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"30","3","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"31","3","48","FECHA","true","6","6","0","4/4","true","4/4","false","1920 -864 0 96 0 0"
"32","4","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"33","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"34","4","48","FECHA","true","6","6","0","4/4","true","4/4","false","1920 -864 0 96 0 0"
"35","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"36","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"37","5","48","FECHA","false","6","6","0","4/4","true","4/4","true","960 -672 960 96 -192 0"
"38","6","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"39","3","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"40","4","48","FECHA","true","6","6","0","4/4","true","4/4","false","1920 -864 0 96 0 0"
"41","5","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"42","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"43","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"44","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"45","7","12","FECHA","false","6","6","0","4/4","true","4/4","true","240 -168 240 24 -48 0"
"46","3","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"47","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"48","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"49","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"50","5","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"51","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"52","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"53","5","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"54","6","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"55","7","12","FALHA","false","6","6","0","4/4","true","4/4","true","144 -168 336 24 -48 0"
"56","3","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"57","4","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"58","5","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"59","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"60","5","24","FALHA","false","6","6","0","4/4","true","4/4","true","624 -144 96 0 0 0"
"61","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"62","7","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"63","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"64","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"65","5","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"66","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"67","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"68","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"69","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"70","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"71","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"72","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"73","5","6","FALHA","false","6","6","0","4/4","true","4/4","true","132 -36 48 0 0 0"
"74","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"75","7","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"76","7","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"77","7","12","FECHA","true","6","6","0","4/4","true","4/4","false","420 -144 0 12 0 0"
"78","8","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"79","9","6","FALHA","false","6","6","0","4/4","true","4/4","true","72 -84 168 12 -24 0"
"80","2","12","FECHA","true","10","10","0","4/4","true","4/4","false","720 -564 0 144 0 0 -12 0 0 0"
"81","3","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"82","4","12","FECHA","true","6","6","0","4/4","true","4/4","false","540 -288 0 36 0 0"
"83","3","48","FECHA","true","6","6","0","4/4","true","4/4","false","1920 -864 0 96 0 0"
"84","4","48","FECHA","true","6","6","0","4/4","true","4/4","false","1920 -864 0 96 0 0"
"85","4","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"86","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"87","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"88","5","48","FECHA","false","6","6","0","4/4","true","4/4","true","960 -672 960 96 -192 0"
"89","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"90","4","24","FECHA","true","10","10","0","4/4","true","4/4","false","1440 -1128 0 288 0 0 -24 0 0 0"
"91","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"92","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","1080 -576 0 72 0 0"
"93","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"94","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"95","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"96","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"97","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"98","6","48","FECHA","false","6","6","0","4/4","true","4/4","true","960 -672 960 96 -192 0"
"99","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"100","7","48","FECHA","false","6","6","0","4/4","true","4/4","true","960 -672 960 96 -192 0"
"101","6","12","FECHA","true","6","6","0","4/4","true","4/4","false","540 -288 0 36 0 0"
"102","7","24","FECHA","false","REJEITADO","","","0/4","false","0/4","null",""
"103","8","12","FECHA","false","REJEITADO","","","0/4","false","0/4","null",""
"104","3","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"105","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"106","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"107","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"108","4","48","FECHA","true","6","6","0","4/4","true","4/4","false","1920 -864 0 96 0 0"
"109","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"110","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"111","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"112","4","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"113","5","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"114","5","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"115","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"116","5","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"117","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"118","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"119","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"120","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"121","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"122","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"123","7","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"124","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"125","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"126","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"127","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"128","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"129","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"130","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"131","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"132","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"133","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"134","6","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"135","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"136","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"137","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"138","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"139","8","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"140","7","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"141","8","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"142","8","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"143","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"144","4","12","FECHA","true","6","6","0","4/4","true","4/4","false","420 -144 0 12 0 0"
"145","5","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"146","6","12","FECHA","true","6","6","0","4/4","true","4/4","false","420 -144 0 12 0 0"
"147","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"148","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"149","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"150","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"151","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"152","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"153","8","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"154","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"155","7","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"156","7","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"157","8","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"158","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"159","7","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"160","8","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"161","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"162","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"163","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"164","9","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"165","8","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"166","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"167","10","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"168","3","4","FECHA","true","6","6","0","4/4","true","4/4","false","120 -24 0 0 0 0"
"169","4","8","FECHA","true","6","6","0","4/4","true","4/4","false","360 -192 0 24 0 0"
"170","5","4","FECHA","true","6","6","0","4/4","true","4/4","false","120 -24 0 0 0 0"
"171","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"172","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"173","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"174","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"175","5","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"176","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"177","7","12","FALHA","false","6","6","0","4/4","true","4/4","true","144 -168 336 24 -48 0"
"178","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"179","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"180","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"181","7","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"182","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"183","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"184","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"185","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"186","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"187","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"188","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"189","7","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"190","8","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"191","9","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"192","6","8","FECHA","true","6","6","0","4/4","true","4/4","false","360 -192 0 24 0 0"
"193","7","8","FECHA","true","6","6","0","4/4","true","4/4","false","240 -48 0 0 0 0"
"194","7","8","FECHA","true","6","6","0","4/4","true","4/4","false","360 -192 0 24 0 0"
"195","8","8","FECHA","true","6","6","0","4/4","true","4/4","false","240 -48 0 0 0 0"
"196","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"197","7","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"198","7","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"199","8","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"200","7","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"201","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"202","8","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"203","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"204","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"205","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"206","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"207","8","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"208","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"209","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"210","10","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"211","9","4","FALHA","false","6","6","0","4/4","true","4/4","true","96 -8 0 8 -64 64"
"212","10","8","FALHA","false","6","6","0","4/4","true","4/4","true","192 -16 0 16 -128 128"
"213","11","4","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"214","3","4","FECHA","true","6","6","0","4/4","true","4/4","false","120 -24 0 0 0 0"
"215","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"216","5","12","FECHA","true","6","6","0","4/4","true","4/4","false","480 -216 0 24 0 0"
"217","5","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"218","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"219","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"220","7","12","FECHA","false","6","6","0","4/4","true","4/4","true","240 -168 240 24 -48 0"
"221","6","8","FECHA","false","10","10","0","4/4","true","4/4","true","0 -320 640 144 -288 0 -16 32 0 0"
"222","6","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"223","7","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"224","7","24","FECHA","false","REJEITADO","","","0/4","false","0/4","null",""
"225","8","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"226","9","4","FECHA","false","10","10","0","4/4","true","4/4","true","0 -160 320 72 -144 0 -8 16 0 0"
"227","4","8","FECHA","true","6","6","0","4/4","true","4/4","false","240 -48 0 0 0 0"
"228","5","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"229","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"230","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"231","6","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"232","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"233","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"234","6","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"235","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"236","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"237","7","8","FALHA","false","6","6","0","4/4","true","4/4","true","96 -112 224 16 -32 0"
"238","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"239","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"240","7","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"241","8","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"242","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"243","7","8","FALHA","false","6","6","0","4/4","true","4/4","true","96 -112 224 16 -32 0"
"244","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"245","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"246","10","8","FALHA","false","6","6","0","4/4","true","4/4","true","96 -112 224 16 -32 0"
"247","5","4","FECHA","true","6","6","0","4/4","true","4/4","false","120 -24 0 0 0 0"
"248","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"249","7","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"250","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"251","7","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"252","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"253","9","12","FECHA","false","6","6","0","4/4","true","4/4","true","240 -168 240 24 -48 0"
"254","8","8","FALHA","false","6","6","0","4/4","true","4/4","true","96 -112 224 16 -32 0"
"255","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"256","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"257","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"258","10","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"259","11","4","FALHA","false","6","6","0","4/4","true","4/4","true","48 -56 112 8 -16 0"
"260","2","3","FECHA","true","6","6","0","4/4","true","4/4","false","120 -54 0 6 0 0"
"261","3","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"262","4","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"263","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"264","4","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"265","5","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"266","6","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"267","4","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"268","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"269","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"270","6","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"271","4","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"272","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"273","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"274","5","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"275","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"276","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"277","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"278","6","6","FALHA","false","6","6","0","4/4","true","4/4","true","132 -36 48 0 0 0"
"279","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"280","8","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"281","6","6","FECHA","true","6","6","0","4/4","true","4/4","false","240 -108 0 12 0 0"
"282","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"283","7","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"284","6","12","FECHA","true","6","6","0","4/4","true","4/4","false","480 -216 0 24 0 0"
"285","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"286","8","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"287","6","6","FECHA","true","6","6","0","4/4","true","4/4","false","180 -36 0 0 0 0"
"288","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"289","8","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"290","8","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"291","8","12","FALHA","false","6","6","0","4/4","true","4/4","true","144 -168 336 24 -48 0"
"292","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"293","10","3","FALHA","false","6","6","0","4/4","true","4/4","true","72 -6 0 6 -48 48"
"294","3","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"295","4","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"296","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"297","5","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"298","5","24","FALHA","false","6","6","0","4/4","true","4/4","true","624 -144 96 0 0 0"
"299","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"300","7","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"301","4","48","FECHA","true","6","6","0","4/4","true","4/4","false","1920 -864 0 96 0 0"
"302","5","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"303","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"304","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"305","5","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"306","6","48","FECHA","false","6","6","0","4/4","true","4/4","true","960 -672 960 96 -192 0"
"307","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"308","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"309","5","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"310","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"311","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"312","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"313","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"314","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"315","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"316","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"317","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"318","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"319","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"320","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"321","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"322","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"323","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"324","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"325","8","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"326","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"327","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"328","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"329","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"330","7","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"331","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"332","7","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"333","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"334","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"335","8","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"336","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"337","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"338","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"339","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"340","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"341","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"342","7","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"343","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"344","7","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"345","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"346","9","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"347","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"348","7","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"349","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"350","8","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"351","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"352","8","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"353","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"354","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"355","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","576 -672 1344 96 -192 0"
"356","8","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"357","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","576 -672 1344 96 -192 0"
"358","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"359","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"360","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"361","9","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"362","10","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"363","7","12","FALHA","false","6","6","0","4/4","true","4/4","true","144 -168 336 24 -48 0"
"364","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"365","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"366","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"367","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"368","10","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"369","11","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"370","4","12","FECHA","true","6","6","0","4/4","true","4/4","false","480 -216 0 24 0 0"
"371","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"372","6","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"373","5","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"374","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"375","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"376","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"377","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"378","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"379","8","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"380","6","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"381","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"382","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"383","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"384","6","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"385","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"386","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"387","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"388","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"389","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"390","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"391","8","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"392","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"393","10","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"394","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"395","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","960 -432 0 48 0 0"
"396","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"397","7","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"398","6","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"399","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"400","7","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"401","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"402","6","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"403","7","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"404","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"405","8","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"406","7","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"407","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"408","8","48","FECHA","true","6","6","0","4/4","true","4/4","false","1680 -576 0 48 0 0"
"409","9","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"410","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"411","8","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"412","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"413","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"414","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"415","8","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"416","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"417","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"418","8","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"419","9","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"420","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"421","10","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"422","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"423","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"424","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"425","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"426","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"427","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"428","9","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"429","10","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"430","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"431","10","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"432","10","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"433","11","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"434","6","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"435","7","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"436","8","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"437","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"438","8","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"439","8","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"440","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"441","8","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"442","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"443","10","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"444","8","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"445","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"446","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","576 -48 0 48 -384 384"
"447","10","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"448","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"449","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"450","10","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"451","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"452","10","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"453","10","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"454","11","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"455","10","12","FALHA","false","6","6","0","4/4","true","4/4","true","288 -24 0 24 -192 192"
"456","11","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"457","12","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"458","4","3","FECHA","true","10","10","0","4/4","true","4/4","false","180 -141 0 36 0 0 -3 0 0 0"
"459","5","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"460","6","12","FECHA","true","6","6","0","4/4","true","4/4","false","420 -144 0 12 0 0"
"461","6","12","FECHA","true","6","6","0","4/4","true","4/4","false","540 -288 0 36 0 0"
"462","6","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"463","7","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"464","8","6","FECHA","true","6","6","0","4/4","true","4/4","false","270 -144 0 18 0 0"
"465","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"466","6","24","FALHA","false","6","6","0","4/4","true","4/4","true","624 -144 96 0 0 0"
"467","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"468","7","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"469","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"470","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"471","7","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"472","8","48","FECHA","true","6","6","0","4/4","true","4/4","false","1440 -288 0 0 0 0"
"473","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"474","8","12","FECHA","true","6","6","0","4/4","true","4/4","false","420 -144 0 12 0 0"
"475","8","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"476","8","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"477","9","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"478","10","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"479","8","6","FECHA","false","REJEITADO","","","0/4","false","0/4","null",""
"480","8","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"481","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"482","8","6","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"483","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","576 -48 0 48 -384 384"
"484","10","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"485","8","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"486","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"487","10","12","FALHA","false","6","6","0","4/4","true","4/4","true","288 -24 0 24 -192 192"
"488","10","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"489","10","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"490","11","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"491","12","3","FECHA","false","REJEITADO","","","0/4","false","0/4","null",""
"492","5","6","FALHA","false","6","6","0","4/4","true","4/4","true","132 -36 48 0 0 0"
"493","6","24","FECHA","true","6","6","0","4/4","true","4/4","false","840 -288 0 24 0 0"
"494","7","12","FECHA","true","6","6","0","4/4","true","4/4","false","360 -72 0 0 0 0"
"495","7","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"496","7","12","FECHA","true","6","6","0","4/4","true","4/4","false","420 -144 0 12 0 0"
"497","8","24","FECHA","true","6","6","0","4/4","true","4/4","false","720 -144 0 0 0 0"
"498","9","6","FALHA","false","6","6","0","4/4","true","4/4","true","72 -84 168 12 -24 0"
"499","6","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"500","7","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"501","7","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"502","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"503","8","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"504","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"505","9","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"506","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"507","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"508","10","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"509","7","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"510","8","48","FALHA","false","6","6","0","4/4","true","4/4","true","1248 -288 192 0 0 0"
"511","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"512","9","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"513","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"514","10","48","FALHA","false","6","6","0","4/4","true","4/4","true","1056 -288 384 0 0 0"
"515","11","12","FALHA","false","6","6","0","4/4","true","4/4","true","144 -168 336 24 -48 0"
"516","7","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"517","8","24","FECHA","false","REJEITADO","","","0/4","false","0/4","null",""
"518","8","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"519","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"520","9","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"521","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"522","10","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"523","9","12","FALHA","false","6","6","0","4/4","true","4/4","true","288 -24 0 24 -192 192"
"524","10","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"525","11","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"526","7","12","FALHA","false","6","6","0","4/4","true","4/4","true","144 -168 336 24 -48 0"
"527","8","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"528","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"529","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"530","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"531","10","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"532","11","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"533","8","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"534","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"535","9","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"536","10","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"537","10","24","FALHA","false","6","6","0","4/4","true","4/4","true","288 -336 672 48 -96 0"
"538","10","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"539","11","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"540","10","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"541","11","48","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"542","12","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"543","9","6","FALHA","false","6","6","0","4/4","true","4/4","true","144 -12 0 12 -96 96"
"544","10","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"545","11","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"546","11","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"547","11","12","FECHA","false","REJEITADO","","","0/4","false","0/4","null",""
"548","12","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"549","13","6","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"550","6","1","FECHA","false","10","10","0","4/4","true","4/4","true","0 -40 80 18 -36 0 -2 4 0 0"
"551","7","8","FALHA","false","6","6","0","4/4","true","4/4","true","96 -112 224 16 -32 0"
"552","8","4","FALHA","false","6","6","0","4/4","true","4/4","true","48 -56 112 8 -16 0"
"553","8","12","FECHA","false","6","6","0","4/4","true","4/4","true","240 -168 240 24 -48 0"
"554","8","12","FALHA","false","6","6","0","4/4","true","4/4","true","264 -72 96 0 0 0"
"555","9","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"556","10","6","FALHA","false","6","6","0","4/4","true","4/4","true","72 -84 168 12 -24 0"
"557","9","8","FALHA","false","6","6","0","4/4","true","4/4","true","96 -112 224 16 -32 0"
"558","9","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"559","10","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"560","10","24","FALHA","false","6","6","0","4/4","true","4/4","true","528 -144 192 0 0 0"
"561","11","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"562","12","4","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"563","10","2","FECHA","false","10","10","0","4/4","true","4/4","true","0 -80 160 36 -72 0 -4 8 0 0"
"564","10","8","FALHA","false","6","6","0","4/4","true","4/4","true","96 -112 224 16 -32 0"
"565","11","8","FALHA","false","6","6","0","4/4","true","4/4","true","96 -112 224 16 -32 0"
"566","10","6","FECHA","false","6","6","0","4/4","true","4/4","true","120 -84 120 12 -24 0"
"567","11","24","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"568","12","12","FALHA","false","6","6","0","4/4","true","4/4","true","144 -168 336 24 -48 0"
"569","12","12","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"570","13","8","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""
"571","14","1","FALHA","false","REJEITADO","","","0/4","false","0/4","null",""

(C) `research/tarefas/T-053/outbox/tabelas/saida_gate_orbitas_s1_311.txt`, bloco de predicao 2, verbatim — a medicao que sustenta o CONFLITO 1:

    [PREDICAO_2_W_CONSTANTE_NA_ORBITA]
    orbitas=572 pares_(orbita,primo)_checados=114688 violacoes=0 desvio_max=0
    orbitas_totais_incluindo_grau_0=572
    orbitas_ao_gate_graus_1_a_14=571

A orbita de grau 0 e a que existe nas 572 e nao nas 571: ela nao vai ao gate e nao aparece nas tabelas (A) e (B). Se a sua contagem der 572 em algum lugar, e ela.

(D) `research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js`, linha 258, verbatim — a definicao do observavel:

    // T_O(p) = soma sobre D4 de soma_{S em O} prod_{f em S} chi(f) = soma_{S em O} W_S(p)

(E) `research/tarefas/T-075/outbox/resultado.md` secao 5, anomalia A1, verbatim — a afirmacao que originou esta tarefa:

    A1 — as 29 formas colapsam em 2. Dividindo T_O por |O|, a assinatura nos 7 primos
    assume 2 valores distintos nas 29 orbitas. Esperado: 29 formas independentes, ou ao
    menos tantas quantas as constantes c em {96,48,24,12} sugeriam. Observado: duas. E
    estranho porque o tamanho da orbita nao e quantidade aritmetica — e mesmo assim
    divide exatamente.

Essa e a medida a reproduzir primeiro, antes de estender: se as 29 nao derem 2 assinaturas na sua leitura, o desacordo e com T-075 e nao com a tarefa, e ele vem antes de qualquer coisa que voce meca fora das 29.

(F) As duas familias de forma fechada que T-075 mediu para as 29, verbatim de `outbox/resultado.md` secao 4, para que voce possa cruzar assinatura contra familia sem sair do bundle:

    familia A — 24 orbitas — T_O = -2*|O|*(p-5)*(u_C + 2)     = 2*|O|*(p-5)*(p - 2 - 2*u_T^2)
    familia B —  5 orbitas — T_O =  2*|O|*(p-4)*(p-5)*u_C     = 2*|O|*(p-4)*(p-5)*(2*u_T^2 - p)
    as 5 da familia B sao as orbitas 28, 221, 226, 550, 563
    ponte entre as parametrizacoes: u_C = 2*u_T^2 - p, com p = u_T^2 + v^2 e u_T impar

Note que `|O|` aparece como fator explicito nas duas familias — o que e a mesma leitura do CONFLITO 1 vista pelo lado da forma fechada, e nao uma coincidencia independente. **Nao trate isso como confirmacao adicional**: e a mesma medida contada duas vezes, que e o defeito que `OP-149` registrou.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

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
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 4e115eae6c177ec711ae809634e3706345c22d245834b12510ea4b912a909e1a | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| STV-ESTADO | legacy/labs/sato_tate_vertical_cliques/pesquisa/estado.md | 640903a2b55f3e82f26833d36961e88c60563b832bcca1890ddebc773ab93227 | estado autoritativo da linha c4(Gamma_e); portao de precedencia |
| STV-VALIDACAO-PERFIL-VALORES-ORBITAS-A | legacy/labs/sato_tate_vertical_cliques/validacoes/validacao_perfil_valores_orbitas_A.py | 7b810a430b3ad7bdede3445fd0f043f282a7493a280366204d0ae9586a4541b3 | precedente por FORMA: red team anterior sobre valor orbital x tamanho da orbita |
| STV-VALIDACAO-ORBITAS-PAR-MISTO-MA | legacy/labs/sato_tate_vertical_cliques/validacoes/validacao_orbitas_par_misto_MA.py | e3c4a685d80d1267e5a20fd7b72a6d94dd4b84972a93c25630cc9adbbfd90433 | precedente por FORMA: red team anterior sobre invariantes rasos de orbita |
| RC-T-053 | research/revisoes/RC-T-053-o-veredito-inconclusivo-repousa-numa-ambiguidade-que-a-propr.md | 0c0b214d5d5aa3de3f7c2a757c419378463e5fb8edc013346782a4be53918352 | parecer maior ABERTO contra a fonte de todos os numeros de entrada |
| OP-235 | research/oportunidades/OP-235-o-segundo-ramo-do-criterio-de-morte-de-t-053-e-insatisfazive.md | 4ccb50eb0be9a504b8b989940c9e614c7e8eddb4fdb547fe786d54f5c660f4b9 | precedente da mesma classe do CONFLITO 1 |
| OP-236 | research/oportunidades/OP-236-as-duas-leituras-do-controle-anti-r-13-discordam-em-36-candi.md | e12049def68bb58d146d1beb97443950333719777af79244a40d4f9cf712e021 | CONFLITO 2: o recorte anti-R-13 nao esta arbitrado |
| OP-239 | research/oportunidades/OP-239-a-tarefa-md-de-t-075-declara-que-as-29-orbitas-sobreviventes.md | 4076ac718bc0d65ede5b5a318b5f0f2ffc1d739e97adc62ce668b28382c0cf14 | CONFLITO 3: a forma fechada das 29 vale para 24 |
| OP-247 | research/oportunidades/OP-247-o-portao-de-precedencia-da-montagem-mede-simbolo-e-a-colisao.md | 0f588d2f8cf86bd4a1306998971527ffdbcdf576e1d366dc7b52e374c1f52e7d | por que o portao desta montagem foi rodado por forma e nao por simbolo |
| OP-250 | research/oportunidades/OP-250-a-segunda-metade-do-criterio-de-morte-de-t-076-e-insatisfazi.md | 7952627346a83f321fb591e77ad2e0b6978d17bc1296a36c96125d0817e729d7 | CONFLITO 1: o ramo 2 do criterio de morte e insatisfazivel por construcao |

## Exclusoes

| caminho | motivo |
|---|---|

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
