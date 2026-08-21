---
id: bundle:20067c8a-240e-4cb5-b737-fd4fbf7a18ce:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:20067c8a-240e-4cb5-b737-fd4fbf7a18ce
---

# Instrucoes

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

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
