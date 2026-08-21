---
id: montagem:T-093:c3b7420c-9758-4361-943e-31e0dc2eb3fa
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-21
atualizado_em: 2026-08-21
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-093
papel: agente-cientifico
tarefa_sha256: 99f0f90b522280a71da088bbde3f53c2a74f3071cf7548cc759f1680ab17f219
outbox: [resultado.md]
outbox_opcional: [propostas.md, codigo/refinar-minimizador.sh, codigo/find_theta_refinado.patch, tabelas/saida_baseline.txt, tabelas/saida_grade.txt, tabelas/saida_amostras.txt, tabelas/saida_ambas.txt, tabelas/curva_cv.txt]
---

# Plano automático de contexto — T-093

## Instrucoes

Proposta pelo executor de T-090, confirmada por agente-1. Motivo declarado: `T-090` estabeleceu **qual** troca causa a separacao (a B) e que a outra (a A) nao CRITERIO DE MORTE: morre se os minimizadores refinados de `baseline` e de `grade` — que rodam sobre NAO promover claim e nao escrever em obsidian/.

### O objetivo completo — e por que `tarefa.md` traz so o comeco dele

`tarefa.md` corta o objetivo no meio (*"substituir a busca em grade de `find_theta` por um
refinamento local (secao"*) e a instrucao duas vezes. E efeito de `planejar.js` ao criar
tarefa a partir de proposta, ja visto em `T-090`; nao ha objetivo escondido. O texto integral
esta na proposta 3 de `research/tarefas/T-090/outbox/propostas.md`, congelada neste bundle,
confirmada por `agente-1` em 2026-08-21. Verbatim, e **este** o objetivo:

> substituir a busca em grade de `find_theta` por um refinamento local (secao aurea ou
> interpolacao parabolica no `CV`, partindo do ponto de rede vencedor) e medir, sem
> quantizacao, quanto a troca de amostragem (1200/1199 para 1000/999) desloca o minimizador
> do `theta` LINEAR a 10⁹.

E o criterio de morte, verbatim da mesma proposta:

> morre se os minimizadores refinados de `baseline` e de `grade` — que rodam sobre dados
> bit-identicos e diferem **apenas** na grade — se separarem por mais de `1e-6`, porque entao
> a grade estaria mudando a funcao objetivo e nao apenas a sua amostragem, e o argumento 1 de
> `T-090` §5.3 (bit-identidade a montante) estaria errado.

**Leia o criterio duas vezes: ele nao mede o efeito da troca B.** Ele mede se o refinamento
funciona — se dois seeds de grade diferentes, sobre os mesmos dados, convergem ao mesmo
minimo. E um controle de nulidade, e a secao "Modelo nulo" abaixo explica por que ele ocupa
esse lugar.

### A linha de base — ja medida, nao remeça

`T-090` (entrega congelada em `research/tarefas/T-090/outbox/resultado.md`, parecer de merito
`RC-T-090`, tambem congelado) rodou dez corridas — cinco variantes por duas escalas — e mediu
o `theta` LINEAR **quantizado**. As quatro variantes que interessam aqui, a 10⁹:

| variante | troca A (grade) | troca B (alvos) | amostras | `theta` impresso | ponto exato da rede | `k` |
|---|---|---|---|---|---|---|
| `baseline` | nao | nao | 1188 | `0.8934` | `0.893423356` | 2773 na rede original |
| `grade` | **sim** | nao | 1188 | `0.8935` | `0.893531177` | 2225 na rede de `fast` |
| `amostras` | nao | **sim** | 994 | `0.8939` | `0.893923481` | 2775 na rede original |
| `ambas` | **sim** | **sim** | 994 | `0.8938` | `0.893797933` | 2226 na rede de `fast` |

As duas redes, e os numeros que voce vai precisar (comando: `node -e` com as duas formulas,
reconferido nesta montagem e batendo com `T-090` §5.2 e com `RC-T-090`):

| grade | usada por | formula de `theta` | passo | meio passo | dominio de `theta` |
|---|---|---|---|---|---|
| original | `baseline`, `amostras` | `0.2 + k*(1.0/3999)` | `2.50063e-4` | `1.2503e-4` | `[0.2, 1.2]` |
| de `m2_ec_fast` | `grade`, `ambas` | `0.3 + k*(0.8/2999)` | `2.66756e-4` | `1.3338e-4` | `[0.3, 1.1]` |

**O problema que esta tarefa existe para resolver, em uma tabela.** A mesma troca B, lida em
cada uma das duas grades, da dois numeros que diferem por quase um fator 2 — e a diferenca
inteira e artefato de quantizacao:

| grade fixada | de | para | efeito da troca B | em passos daquela grade |
|---|---|---|---|---|
| original | `0.893423356` | `0.893923481` | `+5.00125e-4` | `2.0000` — inteiro |
| de `fast` | `0.893531177` | `0.893797933` | `+2.66756e-4` | `1.0000` — inteiro |

`T-090` §5.4 nao conseguiu escolher entre os dois e entregou o intervalo `[2.5e-4, 5.3e-4]`.
**Voce esta aqui para substituir esse intervalo por um numero.** Se o refinamento funcionar,
as duas leituras acima passam a coincidir dentro da tolerancia do refinador, e essa
coincidencia e o resultado.

### O que voce edita, e onde exatamente

`find_theta` e a lambda em `m2_ec_logdetrend.cpp:258-279`, **a mesma para os quatro modos**
(`0=raw`, `1=lin`, `2=log`, `3=logfit`). Hoje ela e uma varredura pura:

```
double ba=0, bc=1e30;
for(int ti=0;ti<4000;ti++){
    double alpha=-0.3+1.0*ti/3999.0;
    ... calcula CV(alpha) em d ...
    if(d<bc){bc=d;ba=alpha;}
}
return {ba+0.5, bc};
```

O corpo do laco — linhas `262-276` — e a **funcao objetivo** `CV(alpha)`. Extraia-o como uma
funcao de `alpha` e `mode`, mantenha a varredura como estagio de **bracketing**, e acrescente
o refinamento sobre o bracket. Nao remova a varredura: ela e o que produz o bracket, e e o
que mantem a comparacao com `T-090` possivel.

**Ha um padrao pronto neste repositorio, e ele esta congelado no bundle.**
`legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE_v2.cpp:176-190` faz exatamente isto para
`|L(E,1+it)|`: detecta o minimo local na grade grossa (`absL2[i] < absL2[i-1] && absL2[i] <
absL2[i+1]`), abre o bracket nos vizinhos (`lo=tvals[i-1], hi=tvals[i+1]`) e roda 60 iteracoes
de secao aurea com `gr=(sqrt(5.0)-1)/2`, devolvendo `(lo+hi)/2`. Copiar essa forma e legitimo
e preferivel a inventar outra: e codigo do proprio acervo, com a mesma estrutura de problema.

### O que quase certamente estraga esta tarefa: `printf("%.4f")`

`m2_ec_logdetrend.cpp:291` imprime o `theta` LINEAR assim:

```
printf("  %-18s  %.4f    %.4f\n","LINEAR (mu*pi)",t_lin,cv_lin);
```

**Quatro casas decimais.** O criterio de morte desta tarefa e `1e-6`, e o efeito que voce quer
medir e da ordem de `2,7e-4`. Um refinamento perfeito impresso com `%.4f` devolve os mesmos
`0.8934` de sempre e a tarefa inteira vira ruido de arredondamento — sem erro, sem aviso, sem
nada que dispare.

**Aumente a precisao de impressao junto com o refinamento**, para `%.10f` no `theta` e no `CV`
(linhas `290-293`, os quatro modos), e imprima tambem, por modo: o `alpha` vencedor da grade,
o `alpha` refinado, a largura final do bracket e o numero de iteracoes. Sem esses quatro
numeros na saida bruta nao ha como o revisor conferir que o refinamento convergiu, e nao ha
como distinguir *"convergiu no mesmo ponto"* de *"nao mexeu em nada"*.

Isto e a instrucao mais importante deste bundle. `OP-331`, congelada aqui, e o registro do
mesmo defeito visto do lado da publicacao: a quarta casa de todo `theta_EC` do corpus e
arredondamento de ponto de rede, e nao digito medido. Voce e a primeira tarefa que pode
imprimir um digito medido; imprima-o.

### A tolerancia do refinador tem de ficar muito abaixo de `1e-6`

`OP-330`, congelada aqui, registra o defeito de `T-090`: um criterio de morte cuja tolerancia
(`1e-4`) era mais fina que o quantum de leitura do instrumento (`2,6676e-4`), satisfazivel so
por onde a rede caiu. **Nao repita isso no sentido inverso.** O criterio desta tarefa e
`1e-6`; se o seu refinador parar com bracket de `1e-6` ou mais, o criterio dispara — ou deixa
de disparar — por propriedade do refinador, e nao pelos dados.

Aritmetica, para que a escolha seja deliberada: secao aurea contrai o bracket por `0.618` a
cada iteracao. Partindo de um bracket de dois passos da grade original (`5,0e-4`), chegar a
`1e-10` exige `n` tal que `5,0e-4 * 0.618^n < 1e-10`, isto e `n > 15,4/0,481 ≈ 32`. **Use 60
iteracoes**, como `zeros_LE_v2.cpp` ja usa: sobra folga larga contra o alvo e o custo e
desprezivel (ver secao Custo). Declare na entrega a largura final do bracket que voce de fato
obteve; e ela, e nao a contagem de iteracoes, que da a barra de erro do numero que a tarefa
entrega.

### O caso de fronteira, e por que ele nao pode ser refinado em silencio

`find_theta` e a mesma lambda para os quatro modos, e **o modo RAW nao para em minimo
interior**: ele satura no teto da grade — `1.2000` na grade original, `1.1000` na de `fast`.
Isso esta medido em `OP-318` e `OP-198` (a primeira congelada aqui) e foi reobservado em
`T-090` §7 item 3, nas duas escalas.

Um argmin que cai no **extremo** da varredura nao tem bracket: nao existe ponto a direita para
fechar o intervalo, e secao aurea sobre intervalo aberto devolve numero sem significado. **O
refinador tem de detectar o argmin de extremo e recusar-se a refinar**, reportando o valor da
grade com uma marca explicita de saturacao. Refinar mesmo assim fabrica um digito para uma
quantidade que `T-089` esta quantificando por outro caminho, e corrompe o objeto daquela
tarefa.

`theta` LINEAR — o unico eixo desta tarefa — e interior as duas faixas em todas as medicoes
existentes (`0.8934`, `0.8935`, `0.8939`, `0.8938` a 10⁹; `0.9149`, `0.9157` a 10⁶), e por
isso o caso de fronteira nao deve aparecer no seu eixo. Ele vai aparecer no RAW, nas quatro
corridas.

### As quatro corridas

As duas trocas sao as mesmas de `T-090`, nos mesmos pontos, e `RC-T-090` reconferiu por
`grep -n` que cada alvo de edicao e **unico** no arquivo (linhas `158`, `158`, `261`, `262`):
nenhuma edicao pode vazar para outra linha.

- **troca A — grade de busca em `alpha`**, `m2_ec_logdetrend.cpp:261-262`: `ti<4000` para
  `ti<3000` e `alpha=-0.3+1.0*ti/3999.0` para `alpha=-0.2+0.8*ti/2999.0`, correspondendo a
  `m2_ec_fast.cpp:273-274`;
- **troca B — numero de alvos de amostragem**, `m2_ec_logdetrend.cpp:157-158`: `i<1200` para
  `i<1000` **e** `*i/1199.0` para `*i/999.0`, correspondendo a `m2_ec_fast.cpp:149-150`.
  **As duas constantes andam juntas.** Trocar so a primeira produz 1000 alvos espalhados sobre
  `999/1199` do intervalo logaritmico — teto de amostragem perto de `10^7.9` em vez de 10⁹ —,
  que e uma terceira alteracao inexistente nos dois programas. `T-090` resolveu isso aplicando
  as duas na mesma funcao do script; faca o mesmo.

| corrida | troca A | troca B | serve para |
|---|---|---|---|
| `baseline` | nao | nao | primeiro braco do criterio de morte; leitura 1 da troca B |
| `grade` | **sim** | nao | segundo braco do criterio de morte |
| `amostras` | nao | **sim** | leitura 1 da troca B (contra `baseline`) |
| `ambas` | **sim** | **sim** | leitura 2 da troca B (contra `grade`) |

**As quatro sao obrigatorias, e nenhuma pode ser citada de `T-090`:** todas precisam rodar com
o `find_theta` **refinado**, e `T-090` rodou o quantizado. Os numeros de `T-090` entram como
controle de regressao — cada corrida sua tem de reproduzir a amostragem, o intervalo, `mu`,
`S2` e o ajuste log de `T-090` §4.1 digito a digito, porque nada a montante de `find_theta`
mudou — e nao como substituto de corrida.

**O produto:** as duas leituras da troca B, agora continuas.

| leitura | seed de grade | diferenca a medir | valor quantizado em `T-090` |
|---|---|---|---|
| 1 | original | `theta_ref(amostras) - theta_ref(baseline)` | `+5.00125e-4` |
| 2 | de `fast` | `theta_ref(ambas) - theta_ref(grade)` | `+2.66756e-4` |

Se as duas coincidirem, o deslocamento do minimizador causado pela troca B e esse numero, e o
intervalo `[2.5e-4, 5.3e-4]` de `T-090` §5.4 e substituido por ele. Se **nao** coincidirem, e
o criterio de morte nao tiver disparado, isso e achado e vai para `outbox/propostas.md` — nao
o resolva escolhendo uma das duas.

### Unimodalidade — e por que a curva do `CV` tem de ser anexada

`RC-T-090` Achado 3 (`menor`, congelado aqui) diz, sobre `T-090`, exatamente isto:

> o limite de meio passo, e o intervalo `[2.5e-4, 5.3e-4]` que sai dele, supoem unimodalidade
> do `CV` que a entrega nao mede

e nomeia esta tarefa como quem a testa: *"o criterio de morte com que essa tarefa nasceu
(minimizadores refinados de `baseline` e `grade` se separarem por mais de `1e-6`) e exatamente
um teste de unimodalidade da bacia"*. `T-090` §7 item 5 descreve a bacia como **rasa** — `CV`
de `amostras` e de `ambas` diferem em `1e-4` sobre dados identicos —, e `find_theta` hoje so
guarda o argmin: **ninguem nunca olhou a forma do `CV`**.

Secao aurea *pressupoe* unimodalidade no bracket; interpolacao parabolica pressupoe algo mais
forte. Se a bacia tiver estrutura fina, o refinamento converge para um minimo local que
depende do bracket, e os dois bracos do criterio de morte se separam — sem que isso queira
dizer que a grade mudou a funcao objetivo. **Essa e a leitura alternativa do criterio de
morte, e voce tem de poder distingui-la.** Uma so coisa distingue: olhar a curva.

Anexe em `tabelas/curva_cv.txt` uma varredura densa de `CV(alpha)` na vizinhanca do minimo do
`theta` LINEAR — sugestao: `alpha` do argmin da grade `± 3` passos, com pelo menos 200 pontos
por passo, nas quatro variantes, com `CV` impresso em pelo menos 12 casas. Custa uma fracao de
uma corrida (ver secao Custo) e e a unica evidencia que separa *"os dois bracos se separaram
porque a grade importa"* de *"os dois bracos se separaram porque a bacia nao e unimodal"*.
Numero sem a curva que o produziu e numero sem fonte.

### Modelo nulo — o que ocupa esse lugar, e por que ele nao falta

Esta tarefa **nao propoe estatistica candidata**: ela mede o deslocamento do minimizador de
uma funcao objetivo fixa entre duas configuracoes do mesmo programa congelado. Nao ha hipotese
sobre estrutura aritmetica que uma replica de mesma densidade pudesse reproduzir, e por isso o
bundle nao exige modelo nulo. Registrado explicitamente para que a ausencia nao seja lida como
omissao da montagem — mesma decisao que `T-090` tomou e que `RC-T-090` nao contestou.

Dois controles ocupam esse lugar aqui, e os dois sao obrigatorios:

1. **Ground truth antes de interpretar.** Toda corrida imprime a contagem de primos antes de
   qualquer `theta` ser lido: `Total: 50847534 primos` a 10⁹, `78498` a 10⁶. `S2` tem de dar
   `6433402.87` a 10⁹ e `10089.40` a 10⁶ nas quatro variantes, e `mu = 0.12652340` a 10⁹ —
   `mu` soma sobre **todos** os primos, nao sobre as amostras (`m2_ec_logdetrend.cpp:229`), e
   nenhuma das trocas o move. Contagem errada, ou `mu` que mudou, invalida a corrida;
2. **O controle de efeito nulo e o proprio criterio de morte.** `baseline` e `grade` rodam
   sobre dados bit-identicos — `RC-T-090` conferiu por `diff` que amostras, intervalo, `mu`,
   `S2`, `Log fit`, `R2` e a tabela `M2` sao identicos digito a digito entre as duas. Uma
   troca que so re-amostra a mesma funcao **tem** de devolver o mesmo minimo. E o unico ponto
   desta tarefa em que se sabe a resposta de antemao, e por isso e ele que valida o
   instrumento.

### Custo, medido — e a pre-checagem barata que voce deve rodar primeiro

`T-090` §2 mediu `2754,2s` a `2758,0s` por corrida de 10⁹, cinco simultaneas em nucleos
distintos sem penalidade aparente, em Windows 11 Home 10.0.26200, 12 nucleos, `g++ (MinGW-W64
x86_64-ucrt-posix-seh) 15.2.0`. Quatro corridas de 10⁹ sao cerca de 3,1 h de CPU e cerca de
46 min de relogio se paralelizadas. Linha de compilacao no cabecalho do fonte
(`m2_ec_logdetrend.cpp:11`): `g++ -O3 -march=native -std=c++17 -o m2log m2_ec_logdetrend.cpp
-lm`. `MAX_P` e constante de compilacao em `m2_ec_logdetrend.cpp:138`.

**O refinamento nao muda a ordem do custo, e a aritmetica esta aqui para voce nao ter de
adivinhar.** A varredura ja faz `4000` avaliacoes de `CV` por modo (`3000` com a troca A); 60
iteracoes de secao aurea acrescentam `120` avaliacoes por modo — cerca de `3%` do que
`find_theta` ja custa, e `find_theta` inteiro roda sobre `ds`, ja em memoria, depois do crivo
que domina os `2755s`. A varredura densa do `CV` para `tabelas/curva_cv.txt` custa `1200`
avaliacoes de um modo so, isto e, menos de um decimo de um `find_theta`.

**Antes de pagar as 3,1 h, rode o quadro 2x2 a 10⁶ com o mesmo binario refinado**, mudando so
`MAX_P` — custa segundos. Ele valida que as suas edicoes pegaram, que a impressao ampliada
funciona e que o refinador converge; `T-090` §4.2 da os alvos que a pre-checagem tem de
reproduzir no valor **quantizado** (`0.9149` para `baseline` e `grade`, `0.9157` para
`amostras` e `ambas`, com `1130` e `956` amostras). **Isso e pre-checagem, nao a medicao:** o
criterio de morte e sobre 10⁹.

Uma advertencia sobre a pre-checagem, que `RC-T-090` Achado 4 mediu e que voce herda pronta:
a 10⁶ o valor **impresso** de `baseline` e de `grade` e o mesmo `0.9149`, mas os pontos exatos
das duas redes sao `0.914928732` (`k=2859`, rede original) e `0.914871624` (`k=2305`, rede de
`fast`) — diferenca de `-5,71e-5`, e nao zero. `T-090` §5.5 escreveu "exatamente zero" e
`RC-T-090` derrubou. **Nao repita "exatamente zero" a 10⁶**; com o refinamento voce vai medir
o valor real dessa diferenca, e ele e um terceiro sinal para a troca A.

### Portao de precedencia — executado, e o que ele achou

Varredura por constante e termo exato, nao por tema, com as grafias que `OP-093` e `OP-253`
mandam incluir. Termos: `theta_EC`, `θ_EC`, as grafias LaTeX do mesmo simbolo, `0.8938`,
`0.8934`, `0.894`, `0.893`, `m2_ec_fast`, `m2_ec_logdetrend`, `C-013`, `find_theta`, `2999`,
`3999`, `1199`, `grade de busca`, `minimizador`, `satura`; mais os termos do **metodo** desta
tarefa: `secao aurea`, `seção áurea`, `golden section`, `interpolacao parabolica`,
`parabolic`, `Brent`, `busca ternaria`, `refinamento local`.

```
grep -nEi '<uniao acima>' legacy/brain/.research/RETRACTIONS.md   -> 0 acertos
```

**Esse zero e artefato da fonte, e nao licenca.** A retratacao que interessa existe fora do
ledger: `F-02_curvas_elipticas.md:7` traz `retracted: [C-012, C-013]` e `:30` traz
`~~[C-013]~~ "θ_EC = 0.894 mede GRH" — RETRATADO.` (alvo em colchete simples aqui porque
`validar.js` resolve wikilink dentro de citacao verbatim — `OP-120`). Ja registrado em
`OP-136`, aberta desde 16/ago. **Nao registre de novo.**

**O que o portao achou, e e a novidade desta montagem:** o metodo tem precedente no acervo, o
resultado nao.

```
grep -rnEi 'secao aurea|golden.?section|interpolacao parabolica|parabolic (interp|fit)|Brent|busca ternaria' --include=*.md --include=*.cpp --include=*.js --include=*.py legacy/ research/
```

devolve tres acertos, dois deles o mesmo documento em duas copias:

- `legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE_v2.cpp:178` — *"Refine with golden
  section search"*, o padrao descrito acima. **Congelado neste bundle**;
- `legacy/brain/pesquisas/primos_curva_eliptica/R3_ZEROS_LE_12528a1.md:37` e sua projecao
  `research/linhagens/psq/PSQ-r3-zeros-le-12528a1.md:56` — *"Escaneador Minimax (Golden Section
  Search): Minimos de |L(E,1+it)| isolados via gradiente convergente iterativo (precisao
  10^-13)"*.

Isso e precedente de **metodo**, nao de claim: o alvo la e `|L(E,1+it)|`, aqui e `CV(alpha)`.
Nenhum documento do legado nem de `research/` refina o minimizador de `find_theta`, mede o
deslocamento da troca B sem quantizacao, ou publica `theta_EC` com mais de quatro casas.
`T-090` e a unica medicao da decomposicao e declara explicitamente (§5.4, §7 item 2, §9) que
**nao** deu a magnitude como numero. Ausencia de precedente nao prova originalidade; prova so
que ninguem publicou este refinamento. E o precedente de metodo que existe **desconta** a
novidade metodologica: secao aurea sobre minimo de grade ja e tecnica do acervo, e a
contribuicao desta tarefa e a medicao, nao a tecnica.

### As fronteiras que voce nao atravessa

1. **`theta` RAW nao e desta tarefa.** `1.10` e `1.200` sao teto de grade (`OP-318`, `OP-198`)
   e quantifica-los e `T-089`, na fila. Com a troca A aplicada o RAW passa a saturar em
   `1.1000` em vez de `1.2000`: consequencia mecanica da troca, nao resultado. Registre, marque
   como saturado, e siga. Ver a secao do caso de fronteira — **o refinador nao pode inventar
   digito para ele**;
2. **`LOG` e `LOGFIT` mudam com a troca A** porque `find_theta` e a mesma lambda para os quatro
   modos. `T-090` §7 item 4 ja mediu e nao concluiu nada dai. Reporte como contexto; nenhuma
   conclusao;
3. **`C-013` esta retratado e nao volta a valer aqui.** `F-02:30` retrata a *interpretacao*
   ("θ_EC = 0.894 mede GRH"); `REGISTRY.md:101` afirma o *valor*. Esta tarefa mede o
   deslocamento de um minimizador entre duas configuracoes — pergunta que sobrevive a
   retratacao e nao a reabre;
4. **`R-09` retratou a soma.** A linha `R-09` de `RETRACTIONS.md` (17/mai/2026) retrata
   "Σa_p/√p é soma correta para M₂ EC", com evidencia `C-012, m2_generic_run.cpp`. Todo `theta`
   desta tarefa e calculado sobre essa soma. **Um `theta` com dez casas continua sendo um
   `theta` sobre uma soma retratada:** mais digitos nao promovem nada. Nada aqui conclui que a
   soma e a certa, que `theta_lin` perto de `0.89` mede GRH, ou que `0.503` esta ao alcance;
5. **A dependencia de escala e `OP-332`**, congelada aqui: a separacao e `8e-4` a 10⁶ e `4e-4`
   a 10⁹, dois pontos que nao decidem se ela decai. Se as suas medicoes refinadas derem um novo
   fator entre as duas escalas, isso e material para `OP-332` e vai para `outbox/propostas.md`
   — nao abra oportunidade nova sobre a dependencia de escala, e nao conclua nada sobre ela com
   dois pontos;
6. **Nao promova claim.** E **nao escreva em `legacy/`** — o diretorio `obsidian/` que a
   instrucao herdada de `planejar.js` cita **nao existe mais**: o commit `425706c` o renomeou
   para `legacy/` (`OP-170`, `OP-233`, as duas ja abertas — nao registre de novo). A proibicao
   vale para o caminho novo.

### Dois defeitos de rito que voce herda, e que nao sao seus

Declarados para que voce nao os leia como corrupcao do bundle nem gaste rodada neles:

1. **`bundle/papel.md` e um ponteiro curto, nao o arquivo do papel integral** (`OP-143`,
   aberta). Nesta montagem isso esta mitigado: `research/governanca/papeis/agente-cientifico.md`
   entra como fonte congelada na tabela de Arquivos, e o seu texto integral esta em
   `bundle/contexto.md` e em `bundle/arquivos/`. O papel que vale para voce e esse;
2. **`prova-contexto.md` traz um `tarefa_sha256` que nao bate com o `sha256(tarefa.md)` vivo.**
   A transicao `montando_contexto -> contexto_pronto` reescreve `atualizado_em` de `tarefa.md`
   **depois** de `validateBundleReady` conferir o pin, e nenhum degrau posterior reconfere
   (`OP-157`, `OP-273`, e `OP-328` que mediu a 52a ocorrencia; todas ja registradas — **nao
   registre a 53a**). Os `sha256` das **fontes** em `prova-contexto.md` batem e sao o que
   garante a integridade do bundle; confira esses. Se o pin da tarefa divergir, e este defeito
   conhecido, e nao o fonte mudando sob os seus pes.

### O que ficou de fora do bundle, e por que

- `research/tarefas/T-090/outbox/tabelas/saida_baseline.txt`, `saida_grade.txt`,
  `saida_amostras.txt`, `saida_ambas.txt` e `outbox/codigo/decompor-separacao.sh` — **quis
  congelar e nao consegui**: `montar-contexto.js` so resolve fonte cujo `parseMarkdownFile`
  devolve `id`, e `.txt` e `.sh` nao tem front matter. Mesma classe de `OP-174`, ja aberta;
  nao registrei duplicata. Todo numero dessas saidas que esta tarefa precisa esta em
  `T-090:resultado` §2, §3, §4.1 e §4.2, congelado. O script de `T-090` fazia, em ordem:
  `sha256sum` do fonte; copia; `sed` para aplicar cada troca; **`grep` para verificar que cada
  `sed` pegou**; `sed 's/const i64 MAX_P=1000000000LL/const i64 MAX_P=1000000LL/'` para a
  escala 10⁶; compilacao com a linha do cabecalho; `./bin > saida.txt`, com o digest da copia
  editada no topo. Reescreva-o em `codigo/refinar-minimizador.sh`, que a outbox autoriza — e
  **mantenha o passo do `grep` de verificacao**, que e o que impede `sed` silencioso;
- `research/tarefas/T-087/outbox/resultado.md` e `RC-T-087` — `T-090` §4.3.1 rerodou o baseline
  e reproduziu os quatro numeros de `T-087` exatamente; `T-090:resultado` e `RC-T-090`, os dois
  congelados, ja carregam tudo que esta tarefa herda. Incluir `T-087` seria uma terceira copia
  da mesma linha de base;
- `resultados_m2_ec_2026-05-16.md` e `LOG_PESQUISA.md` — usam `theta` **RAW** como linha de
  base, escopo de `T-089` (fronteira 1);
- `m2_ec_logdetrend_v3.cpp`, `m2_ec_psiE.cpp`, `resultados_m2_ec_logdetrend_v2_2026-05-17.md`
  e os documentos historicos de `0.894` e `0.893` — ancoras da pergunta de atribuicao, ja
  respondida por `T-087` e reconfirmada por `T-090`. Esta tarefa parte dos numeros medidos por
  `T-090`, nao dos documentados;
- `m2_ec_detrended.cpp`, `m2_ec_logdetrend_v2.cpp`, `m2_ec_logdetrend_scale10.cpp` — variantes
  que nenhuma das duas trocas toca e que nenhuma medicao desta linha usa.

Se algo dessa lista fizer falta, **devolva a tarefa**: a devolucao e falha desta montagem, nao
sua.

### Outbox

Obrigatoria: `resultado.md`. Opcionais: `propostas.md`; `codigo/refinar-minimizador.sh` e
`codigo/find_theta_refinado.patch` (o diff exato contra o fonte congelado, para que o revisor
possa aplicar sem reconstruir o `sed`); as quatro saidas brutas `tabelas/saida_baseline.txt`,
`tabelas/saida_grade.txt`, `tabelas/saida_amostras.txt`, `tabelas/saida_ambas.txt`; e
`tabelas/curva_cv.txt`.

As tabelas sao opcionais porque a allowlist nao pode obrigar quem escolheu outro caminho, mas
**a entrega sem elas nao se sustenta**: a saida bruta de cada corrida e o que faz de cada
numero de `resultado.md` um numero com fonte, e `curva_cv.txt` e a unica evidencia que separa
as duas leituras do criterio de morte. Se voce entregar sem alguma delas, diga em
`resultado.md` por que.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |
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
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 130ccb3ac16d3025155666d66e90ea13584025ae2aa6de26c5328db6f8c730ce | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |

| PSQ-CODIGO-M2-EC-LOGDETREND | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp | bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a | o programa a refinar: find_theta em :258-279, impressao em :290-293, alvos em :157-158, grade em :261-262, MAX_P em :138 |
| PSQ-CODIGO-M2-EC-FAST | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | doador das duas trocas: amostragem em :149-150 e grade em :273-274 |
| T-090:resultado | research/tarefas/T-090/outbox/resultado.md | 6f19aaf8e130a965d142cca956871d929b77d942edd4dad88106839100636ca4 | a linha de base inteira: as 4 variantes a 10^9 e a 10^6, a aritmetica das duas redes (secao 5.2), o intervalo [2.5e-4, 5.3e-4] que esta tarefa substitui (secao 5.4) e o custo medido (secao 2) |
| PROP-T-090 | research/tarefas/T-090/outbox/propostas.md | 42529823d6b10d0515a1fe2b1adafd839f432e14a61ffbbeae38ed6b3f61c81d | proposta 3, verbatim: o objetivo e o criterio de morte integrais que tarefa.md corta |
| RC-T-090 | research/revisoes/RC-T-090-a-decomposicao-se-sustenta-e-foi-reconferida-pelo-revisor-na.md | ede04194b72c65460caf7a0063ec56abe8395b1e4dab4ba0b63d5e0a1a467449 | parecer de merito de T-090: o Achado 3 nomeia esta tarefa como o teste de unimodalidade, o Achado 4 corrige o zero a 10^6 para -5.71e-5 e o Achado 5 da a condicao de interioridade |
| OP-318 | research/oportunidades/OP-318-theta-ec-raw-de-1-10-e-1-200-e-o-teto-da-grade-de-busca-em-a.md | 69f65d87a62007c37f2acbd92211030c640de50049a354315edebf60ed0b83b3 | o teto da grade que satura o theta RAW: a fronteira do escopo, e o caso de argmin de extremo que o refinador tem de recusar |
| OP-330 | research/oportunidades/OP-330-criterio-de-morte-de-t-090-pede-theta-em-0-8938-1e-4-e-o-pas.md | f9b6b55d67a95ba5ecf9016dc2cd2ce070661ab9080bce8b36907ef696f3bdb2 | tolerancia de criterio abaixo do quantum do instrumento: por que a tolerancia do refinador tem de ficar muito abaixo de 1e-6 |
| OP-331 | research/oportunidades/OP-331-theta-ec-e-publicado-com-4-casas-e-a-rede-que-o-produz-tem-p.md | e6ea11dd6e6c476b3601746aef4cd0cba97e445b6f8db477b56f98ee9c23f7f1 | a quarta casa de theta_EC e arredondamento de ponto de rede: o defeito de publicacao que a impressao ampliada desta tarefa endereca |
| OP-332 | research/oportunidades/OP-332-a-separacao-entre-m2-ec-fast-e-m2-ec-logdetrend-e-8e-4-a-10-.md | 0d99f3c86b0422887e6208ff7703d8426934696057d4fba5a0d5284ebedbecc3 | a dependencia de escala (8e-4 a 10^6 contra 4e-4 a 10^9): fronteira 5, ja aberta, nao registrar de novo |
| CES-CODIGO-ZEROS-LE-V2 | legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE_v2.cpp | 60b0257b9e57799f963a7be8f7201758e99036ef65d60dd7d498e364810e3823 | precedente de metodo achado pelo portao: secao aurea sobre minimo de grade grossa em :176-190, o padrao a copiar |
| PSQ-R3-ZEROS-LE-12528A1 | legacy/brain/pesquisas/primos_curva_eliptica/R3_ZEROS_LE_12528a1.md | fe29a7802258657a77ac93662557b84a3096d041e646c4bb4e9fa0b917e62d35 | o segundo acerto do portao de precedencia de metodo: Escaneador Minimax (Golden Section Search) em :37 |
| SRC-BRAIN-FRONTEIRA-F-02 | legacy/brain/fronteiras/F-02_curvas_elipticas.md | 9dc44baf573f0e3f93f9629ced987ba9234aee10eedcf5d12e99744df9d67ae7 | portao de precedencia: retrata a INTERPRETACAO de C-013 em :7 e :30, fora do ledger de RETRACTIONS |
## Exclusoes

| caminho | motivo |
|---|---|
| C-013 | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via obsidian/brain/REGISTRY.md (entidade-nucleo) |

| research/tarefas/T-090/outbox/tabelas/saida_baseline.txt | montar-contexto.js so resolve fonte com front matter, e .txt nao tem (OP-174, ja aberta). Todo numero necessario esta em T-090:resultado secoes 4.1 e 4.2, congelado |
| research/tarefas/T-090/outbox/tabelas/saida_grade.txt | idem: sem front matter, nao resolvivel. OP-174 |
| research/tarefas/T-090/outbox/tabelas/saida_amostras.txt | idem: sem front matter, nao resolvivel. OP-174 |
| research/tarefas/T-090/outbox/tabelas/saida_ambas.txt | idem: sem front matter, nao resolvivel. OP-174 |
| research/tarefas/T-090/outbox/codigo/decompor-separacao.sh | idem: .sh sem front matter. OP-174. A ordem dos passos do script esta transcrita na secao Instrucoes |
| research/tarefas/T-087/outbox/resultado.md | T-090 secao 4.3.1 rerodou o baseline e reproduziu os quatro numeros de T-087 exatamente; T-090:resultado e RC-T-090 ja carregam a linha de base que esta tarefa herda |
| research/revisoes/RC-T-087-entrega-sustenta-a-conclusao-e-reproduz-os-dois-documentos-h.md | idem: as correcoes de citacao que ele traz sao sobre documentos que esta tarefa nao cita |
| legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | usa theta RAW como linha de base, e RAW e escopo de T-089 e de OP-318/OP-198, nao desta tarefa |
| legacy/brain/pesquisas/primos_curva_eliptica/LOG_PESQUISA.md | idem: a passagem relevante e sobre theta RAW |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend_v3.cpp | ancora da atribuicao de 0.8934, pergunta ja respondida por T-087 e reconfirmada por T-090 |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | ancora do 0.894 antigo; mesma pergunta de atribuicao, ja respondida |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp | variante que nenhuma das duas trocas toca e que nenhuma medicao desta linha usa |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend_v2.cpp | idem |
| legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_logdetrend_scale10.cpp | idem |
| research/linhagens/psq/PSQ-r3-zeros-le-12528a1.md | projecao em research/ do mesmo documento que entra pelo lado legado (PSQ-R3-ZEROS-LE-12528A1, fase validada, autoritativo em legacy/): incluir os dois lados seria dual-write |
## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-033-registry-linha-101-c-013-e-incoerente-com-seu-proprio-docume.md | C-013 | titulo | OP-033 — REGISTRY linha 101 (C-013) e incoerente com seu proprio documento-base: datada 14 |
| research/oportunidades/OP-053-resumo-do-registry-declara-c-013-retratado-por-r-10-mas-a-r-.md | C-013 | titulo | OP-053 — resumo do REGISTRY declara C-013 retratado por R-10, mas a R-10 retrata outra fra |
| research/oportunidades/OP-120-validar-js-resolve-wikilink-dentro-de-citacao-verbatim-no-ma.md | C-013 | titulo | OP-120 — validar.js resolve wikilink dentro de citacao verbatim no manifesto-montagem e re |
| research/oportunidades/OP-136-a-retratacao-de-c-013-e-afirmada-em-4-lugares-e-registrada-e.md | C-013 | titulo | OP-136 — a retratacao de C-013 e afirmada em 4 lugares e registrada em 0: F-02 traz enunci |
| research/oportunidades/OP-156-o-objetivo-de-t-058-e-o-enunciado-verbatim-de-c-013-claim-re.md | C-013 | titulo | OP-156 — o objetivo de T-058 e o enunciado verbatim de C-013, claim RETRATADO: REGISTRY li |
| research/oportunidades/OP-198-theta-raw-1-200-da-base-de-c-013-e-o-teto-exato-da-grade-de-.md | C-013 | titulo | OP-198 — theta_RAW=1.200 da base de C-013 e o teto exato da grade de find_theta em m2_ec_l |
| research/oportunidades/OP-200-m2-ec-logdetrend-cpp-produziu-os-quatro-theta-de-c-013-sem-c.md | C-013 | titulo | OP-200 — m2_ec_logdetrend.cpp produziu os quatro theta de C-013 sem conferir nenhum valor  |
| research/oportunidades/OP-201-criterio-de-morte-de-t-049-preve-so-claim-vivo-substitui-ou-.md | C-013 | titulo | OP-201 — criterio de morte de T-049 preve so claim vivo (substitui ou convive) e o acervo  |
| research/oportunidades/OP-203-o-id-r-14-tem-tres-reivindicantes-distintos-e-nenhum-enactad.md | C-013 | titulo | OP-203 — o ID R-14 tem tres reivindicantes distintos e nenhum enactado: P-017 (preprint co |
| research/oportunidades/OP-294-registry-md-linhas-21-22-listam-c-013-entre-os-claims-retrat.md | C-013 | titulo | OP-294 — REGISTRY.md linhas 21-22 listam C-013 entre os claims retratados e a linha 101 ma |
| research/oportunidades/OP-304-o-documento-que-se-declara-base-de-c-013-registra-linear-0-8.md | C-013 | titulo | OP-304 — o documento que se declara base de C-013 registra LINEAR 0.893 e LOG 0.547 e nao  |
| research/oportunidades/OP-315-c-013-esta-retratado-em-f-02-frontmatter-retracted-c-012-c-0.md | C-013 | titulo | OP-315 — ENCERRADA COMO DUPLICATA DE OP-136 — C-013 esta retratado em F-02 e o REGISTRY:10 |
| research/revisoes/RC-T-045-a-entrega-conta-tres-lugares-afirmando-a-retratacao-de-c-013.md | C-013 | titulo | RC-T-045 — a entrega conta tres lugares afirmando a retratacao de C-013 e sao quatro: REGI |
