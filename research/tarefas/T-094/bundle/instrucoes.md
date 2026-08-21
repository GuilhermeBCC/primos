---
id: bundle:b5838299-3a73-4173-a276-2ad4b3d46d34:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:b5838299-3a73-4173-a276-2ad4b3d46d34
---

# Instrucoes

Proposta pelo executor de T-093, confirmada por agente-2. Motivo declarado: `T-093` entregou os dois pontos existentes com resolucao `2e-9` (§7, §13 item 2), e CRITERIO DE MORTE: morre se o valor refinado da terceira escala cair fora do intervalo interpolado NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto,
registre a lacuna sem pesquisar por conta propria.

### O objetivo completo — e por que `tarefa.md` traz so o comeco dele

`tarefa.md` corta o objetivo no meio (*"medir `ambas - baseline` a 10⁷ ou 10⁸ e"*) e o criterio
de morte tambem (*"morre se o valor refinado da terceira escala cair fora do intervalo
interpolado"*). E efeito conhecido de `planejar.js` ao criar tarefa a partir de proposta, ja
visto em `T-090` e em `T-093`; **nao ha objetivo escondido**. O texto integral esta na proposta
5 de `research/tarefas/T-093/outbox/propostas.md`, congelada neste bundle, aceita por
`agente-2` no papel de `revisor-critico` em 2026-08-21 (`RC-T-093`, secao Oportunidades,
tambem congelado). Verbatim, e **este** o objetivo:

> com o `find_theta` refinado de `T-093`, medir `ambas - baseline` a 10⁷ ou 10⁸ e decidir se a
> razao entre escalas segue uma lei ou se `1.330` e ruido de dois pontos.

E o criterio de morte, verbatim da mesma proposta:

> morre se o valor refinado da terceira escala cair fora do intervalo interpolado entre
> `6.638792e-4` (10⁶) e `4.989895e-4` (10⁹) por mais de `1e-5`, porque entao a separacao nao e
> monotona na escala e a leitura de `OP-332` como decaimento esta errada na raiz. (Tolerancia
> `1e-5`, isto e, cinco mil vezes a resolucao do instrumento medida em `T-093:resultado` §9 —
> deliberadamente larga, para nao repetir `OP-330`, onde a tolerancia ficou abaixo do quantum
> de leitura.)

### O que ja esta medido, e que voce **nao** remede

`T-093` (entrega congelada em `research/tarefas/T-093/outbox/resultado.md`, parecer de merito
`RC-T-093` `menor`/`aberta`, tambem congelado) refinou o minimizador abaixo do passo da grade
e entregou `ambas - baseline` em duas escalas, com resolucao `~2e-9`:

| escala | `theta_ref(baseline)` | `theta_ref(ambas)` | `ambas - baseline` | fonte |
|---|---|---|---|---|
| 10⁶ | `0.914918165457` | `0.915582044617` | **`+6.638792e-4`** | `T-093:resultado` §12 |
| 10⁹ | `0.893412647283` | — | **`+4.989895e-4`** | `T-093:resultado` §7.1 |

Razao `10⁶/10⁹ = 1.330`. Ela substitui o `fator 2` de `OP-332`, que era leitura quantizada:
`RC-T-093` (secao Oportunidades) conferiu as quatro entradas contra as saidas anexadas e
registra que **o fator 2 era em boa parte artefato de quantizacao**, com as duas leituras
quantizadas errando em direcoes opostas.

**Dois pontos nao decidem uma tendencia.** Voce esta aqui para produzir o terceiro.

### O criterio de morte — como le-lo, porque a letra e ambigua e a ambiguidade **decide**

O criterio diz *"cair fora do intervalo interpolado entre `6.638792e-4` e `4.989895e-4`"*.
Duas leituras cabem na letra, e elas nao dao o mesmo veredito:

1. **leitura de monotonicidade** — "intervalo interpolado" e o intervalo **entre** os dois
   valores medidos, e o teste e se o terceiro ponto cai dentro dele;
2. **leitura de reta interpolada** — "intervalo interpolado" e um **ponto** sobre uma reta
   ligando os dois, e o teste e a distancia a esse ponto.

A leitura 2 **nao esta bem posta**, e a aritmetica mostra por que. As duas convencoes obvias de
interpolacao — linear em `log10(N)` e linear em `N` — dao (comando: `node -e` com
`a=6.638792e-4`, `b=4.989895e-4`):

| escala | reta em `log10(N)` | reta em `N` | diferenca entre as convencoes | tolerancia declarada |
|---|---|---|---|---|
| 10⁷ | `6.089160e-4` | `6.623937e-4` | `5.348e-5` | `1e-5` |
| 10⁸ | `5.539527e-4` | `6.475388e-4` | `9.359e-5` | `1e-5` |

A escolha da convencao move o alvo por **5 a 9 vezes a tolerancia inteira**: sob a leitura 2 o
criterio e decidido pela convencao, e nao pelos dados. Isso e o defeito de `OP-330` com outra
roupa, e esta montagem o registrou como achado proprio (ver a secao *Conflitos registrados*).

**Vale a leitura 1**, e por dois motivos que nao sao preferencia do montador:

- a **justificativa verbatim** do proprio criterio nomeia o teste: *"porque entao a separacao
  **nao e monotona na escala**"*. Monotonicidade so exige que o terceiro ponto caia **entre**
  os dois extremos; nao exige reta nenhuma;
- `montador-contexto.md` §2 manda prevalecer a leitura **conservadora**, a que nao promove. A
  leitura 1 nao promove: ela nao pode fazer nascer uma lei de escala, so pode matar a hipotese
  de decaimento monotono.

**Criterio de morte, pre-registrado, nesta forma e so nesta:**

> A tarefa **morre** se `ambas - baseline` refinado a **10⁷** cair fora da faixa
> `[4.889895e-4, 6.738792e-4]` — isto e, abaixo de `4.989895e-4 - 1e-5` ou acima de
> `6.638792e-4 + 1e-5`.

Esta faixa esta escrita **antes** de qualquer corrida. Nao a reescreva depois de ver o numero;
criterio escrito depois do resultado nao e criterio.

**Reporte tambem, sem que nenhum deles seja o criterio:** a distancia do seu valor a reta em
`log10(N)` (`6.089160e-4` a 10⁷) e a reta em `N` (`6.623937e-4` a 10⁷), e a razao
`valor(10⁶)/valor(10⁷)` e `valor(10⁷)/valor(10⁹)`. Sao tres numeros de reportagem, e existem
para que o revisor veja a ambiguidade resolvida em vez de escondida.

**O que este criterio nao mede:** ele nao decide se a razao *"segue uma lei"*. Ele so testa
monotonia. A pergunta da lei e a metade **descritiva** do objetivo, e ela nao tem criterio de
morte — nao invente um, e nao a responda com mais confianca do que tres pontos permitem. Se
uma lei de potencia `s ~ N^-g` fosse ajustada aos dois pontos existentes, daria
`g = 0.041333` e preveria `6.036101e-4` a 10⁷ e `5.488125e-4` a 10⁸ (mesmo comando `node -e`).
**Isso e uma extrapolacao de dois pontos, nao uma predicao testada**; esta aqui como referencia
de leitura, e ajustar uma lei a tres pontos e descrever tres pontos, nao estabelecer lei.

### A escala e 10⁷, e o 10⁸ e ponto extra fora do criterio

A proposta autoriza *"10⁷ ou 10⁸"*. Esta montagem fixa **10⁷ como a terceira escala do
criterio**, por dois motivos:

1. **custo.** A propria proposta escolhe por custo: *"O custo e uma unica corrida se a escala
   for 10⁷ (segundos) ou 10⁸ (minutos)"*. A 10⁶ o quadro 2x2 inteiro custou cerca de `22s`
   (`T-093:resultado` §16); a 10⁹ cada corrida custou `3322.6s` a `3339.0s` (§13 item 3). 10⁷
   e a escala que **termina com certeza**, e o criterio nao pode depender de uma corrida que
   talvez nao complete;
2. **o criterio precisa de um alvo unico.** Pre-registrar a faixa sobre "10⁷ ou 10⁸" deixaria
   duas chances de passar e uma de escolher depois qual reportar. Uma escala, um veredito.

**10⁸ e opcional e explicitamente fora do criterio de morte.** Se as duas corridas de 10⁸
(`baseline` e `ambas`) completarem no seu orcamento, rode-as e reporte o quarto ponto em secao
propria, marcada *"fora do criterio"*. Ele nao pode salvar nem matar a tarefa — o veredito e o
de 10⁷ —, e existe porque quatro pontos em tres decadas descrevem a tendencia muito melhor que
tres. Se nao completarem, **diga que nao rodou e por que**; ausencia declarada nao e falta.

### O quadro que voce roda a 10⁷: as quatro variantes, nao duas

A proposta observa, corretamente, que *"o par `baseline`/`ambas` basta — `grade` e `amostras`
so existiam para o controle de nulidade, que `T-093` §8 ja fechou"*. **Isso e verdade para o
produto e falso para o controle**, e a distincao importa:

- o **produto** e `ambas - baseline`, que so precisa das duas corridas;
- o **controle de nulidade** — `baseline` contra `grade`, que rodam sobre dados bit-identicos e
  **tem** de devolver o mesmo minimo — foi fechado por `T-093` §8 **a 10⁹ e a 10⁶**, e nao na
  escala nova. Numa escala onde ninguem nunca rodou este binario, a unica evidencia de que o
  refinador esta funcionando **naquela escala** e rodar o controle **naquela escala**.

A 10⁷ o quadro 2x2 inteiro custa segundos. **Rode as quatro** (`baseline`, `grade`, `amostras`,
`ambas`). Isso da, de graca:

| corrida | troca A | troca B | serve para |
|---|---|---|---|
| `baseline` | nao | nao | **o produto** (`ambas - baseline`) e o controle de nulidade |
| `grade` | **sim** | nao | controle de nulidade a 10⁷: `baseline` vs `grade` tem de dar zero |
| `amostras` | nao | **sim** | segundo controle: `amostras` vs `ambas` tem de dar zero |
| `ambas` | **sim** | **sim** | **o produto** |

A 10⁸, se rodar, `baseline` e `ambas` bastam — ali o custo ja e de minutos por corrida e o
ponto e extra.

**As duas trocas, e onde exatamente** (identicas as de `T-090` e `T-093`; `RC-T-090` reconferiu
por `grep -n` que cada alvo de edicao e **unico** no arquivo):

- **troca A — grade de busca em `alpha`**, `m2_ec_logdetrend.cpp:261-262`: `ti<4000` para
  `ti<3000` e `alpha=-0.3+1.0*ti/3999.0` para `alpha=-0.2+0.8*ti/2999.0`, correspondendo a
  `m2_ec_fast.cpp:273-274`;
- **troca B — numero de alvos de amostragem**, `m2_ec_logdetrend.cpp:157-158`: `i<1200` para
  `i<1000` **e** `*i/1199.0` para `*i/999.0`, correspondendo a `m2_ec_fast.cpp:149-150`.
  **As duas constantes andam juntas.** Trocar so a primeira produz 1000 alvos espalhados sobre
  `999/1199` do intervalo logaritmico — teto de amostragem perto de `10^6.28` em vez de 10⁷, e `10^7.12` em vez de 10⁸ (comando: `node -e` sobre a formula de `:157-158`) —,
  que e uma terceira alteracao inexistente nos dois programas.

**A escala** e `m2_ec_logdetrend.cpp:138`: `const i64 MAX_P=1000000000LL` para
`const i64 MAX_P=10000000LL` (10⁷) ou `100000000LL` (10⁸).

**Atencao a ordem das edicoes.** O patch da secao seguinte reescreve o bloco `254-297` do fonte
e move as linhas. Aplique **o patch primeiro** e so depois os `sed` das trocas e do `MAX_P`: os
alvos de `sed` (`ti<4000`, `alpha=-0.3+1.0*ti/3999.0`, `i<1200`, `*i/1199.0`,
`MAX_P=1000000000LL`) continuam presentes e unicos no arquivo ja corrigido, mas em outras
linhas. Foi assim que `T-093` rodou.

### O confundidor que esta montagem achou, e que voce **tem** de medir: o numero de janelas muda com a escala

Esta e a leitura mais importante deste bundle, e ela nao aparece em `T-090`, em `T-093`, em
`RC-T-090`, em `RC-T-093` nem em `OP-332` — conferido por `grep -n 'janela|Win|vv'` sobre os
cinco documentos, cujos unicos acertos sao sobre a janela em `alpha` da §9 de `T-093` e sobre
os sete `n` de janela como controle de regressao, nao sobre a contagem.

A funcao objetivo `CV(alpha)` e o coeficiente de variacao das medias `M2` **entre janelas de
`X`**, e as janelas sao fixas em `m2_ec_logdetrend.cpp:246-250`, congelado neste bundle:

```
Win wins[]={{5e2,5e3,"[500,5K]"},{5e3,5e4,"[5K,50K]"},{5e4,5e5,"[50K,500K]"},
            {5e5,5e6,"[500K,5M]"},{5e6,5e7,"[5M,50M]"},{5e7,5e8,"[50M,500M]"},
            {5e8,1e9,"[500M,1G]"}};
int NW=7;
```

Uma janela so entra na conta se tiver amostra (`cc[w]>0`), e `CV` e calculado sobre as `vv`
janelas povoadas. **`vv` depende da escala**, porque o topo do intervalo amostrado depende de
`MAX_P`:

| escala | topo do intervalo amostrado | janelas povoadas `vv` | fonte do intervalo |
|---|---|---|---|
| 10⁶ | `993683` (`baseline`) | **4** | `T-093:resultado` §12 |
| 10⁷ | `~9.9e6` (a medir) | **5** (previsto) | esta montagem, da definicao acima |
| 10⁸ | `~9.9e7` (a medir) | **6** (previsto) | idem |
| 10⁹ | `987972329` (`baseline`) | **7** | `RC-T-090`, os sete `n` de janela |

Isto e: **os dois pontos que o criterio interpola nao foram medidos sobre a mesma funcao
objetivo.** `CV` a 10⁶ e um coeficiente de variacao sobre 4 janelas; a 10⁹, sobre 7. A razao
`1.330` de `OP-332` mistura duas causas — a escala dos dados e a redefinicao da funcao —, e
nenhum documento do corpus separa as duas. A 10⁶ o caso e ainda mais apertado: o ramo
`if(vv<4)` devolve `1e30` e descarta o ponto, entao 10⁶ roda **exatamente no limiar**, com
zero janela de folga.

**Isto nao invalida a sua medicao** — as suas quatro corridas de 10⁷ compartilham o mesmo
`vv`, e `ambas - baseline` a 10⁷ e uma diferenca honesta dentro daquela escala. O que fica
comprometido e a **comparacao entre escalas**, que e a metade descritiva do objetivo.

**O que voce faz com isso, e e obrigatorio:**

1. **reporte `vv` e as sete contagens `n` de janela** em cada corrida, lidas da tabela `M2` da
   propria saida. Confirme ou derrube a previsao de `vv=5` a 10⁷;
2. **na secao onde discutir a razao entre escalas, declare `vv` ao lado de cada ponto**, e nao
   apresente `1.330`, nem a sua razao nova, como se as tres medicoes viessem da mesma funcao;
3. **nao conclua** que a dependencia de escala e (ou nao e) artefato da contagem de janelas.
   Tres pontos com tres `vv` diferentes nao separam as duas causas. Registre a medicao e
   **encaminhe por `outbox/propostas.md` como material para `OP-332`**, que esta `aberta` e
   cujo `papel_alvo` e `curador`. **Nao abra oportunidade nova sobre a dependencia de escala**
   — a mesma proibicao que `T-093` recebeu, pelo mesmo motivo: `OP-332` ja e o registro dela.

O experimento que **separaria** as duas causas — fixar o conjunto de janelas entre escalas, ou
medir `CV` restrito as 4 janelas comuns as quatro escalas — nao e desta tarefa: ele muda a
funcao objetivo, e o criterio de morte esta pre-registrado sobre a funcao como ela e. Se voce
quiser propo-lo, o canal e `outbox/propostas.md`.

### O `find_theta` refinado — verbatim, porque nao pode ser congelado

O objetivo diz *"com o `find_theta` refinado de `T-093`"*. Esse refinamento existe como
`research/tarefas/T-093/outbox/codigo/find_theta_refinado.patch`, e **quis congela-lo e nao
consegui**: `montar-contexto.js` so resolve fonte cujo `parseMarkdownFile` devolva `id`, e
`.patch` nao tem front matter. Mesma classe de `OP-174`, ja aberta; nao registrei duplicata.

Transcrevo o diff **integral** aqui. Ele aplica sobre o fonte congelado
`legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp`,
`sha256 = bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a` — o mesmo digest
que `T-093` usou, reconferido nesta montagem por `sha256sum`. Copie o bloco para
`outbox/codigo/find_theta_refinado.patch` e aplique com `patch`; se o `patch` recusar por
contexto, reproduza as mesmas edicoes a mao e **declare que o fez**.

```diff
--- m2_ec_logdetrend.cpp	2026-08-21 12:08:18.294912900 -0300
+++ m2_ec_logdetrend_refinado.cpp	2026-08-21 12:09:22.560475100 -0300
@@ -254,44 +254,122 @@
                 {5e8,1e9,"[500M,1G]"}};
     int NW=7;
 
-    // Find theta for each method
-    auto find_theta = [&](int mode) -> pair<double,double> {
+    // === FUNCAO OBJETIVO EXTRAIDA (T-093) ===
+    // Corpo verbatim do laco original de find_theta (linhas 262-276 do fonte
+    // congelado bcedb551...), agora funcao de (alpha, mode). O ramo `vv<4`
+    // devolve 1e30, que reproduz exatamente o `continue` original: com bc
+    // iniciando em 1e30 e comparacao estrita `d<bc`, o ponto nunca e escolhido.
+    auto cv_at = [&](double alpha, int mode) -> double {
+        double mv[7]={};int cc[7]={};
+        for(auto&s:ds){
+            double val;
+            switch(mode){case 0:val=s.raw;break;case 1:val=s.lin;break;
+                         case 2:val=s.logg;break;default:val=s.logfit;}
+            val=val*val/pow(s.X,2*alpha);
+            for(int w=0;w<NW;w++)if(s.X>=wins[w].lo&&s.X<=wins[w].hi){mv[w]+=val;cc[w]++;}
+        }
+        double m=0;int vv=0;
+        for(int w=0;w<NW;w++)if(cc[w]>0){mv[w]/=cc[w];m+=mv[w];vv++;}
+        if(vv<4)return 1e30;
+        m/=vv;
+        double d=0;for(int w=0;w<NW;w++)if(cc[w]>0)d+=(mv[w]-m)*(mv[w]-m);
+        d=sqrt(d/vv)/(m+1e-30);
+        return d;
+    };
+
+    // === REFINAMENTO LOCAL (T-093) ===
+    // Estagio 1: a varredura original, intacta, produz o bracket.
+    // Estagio 2: secao aurea sobre [alpha_{i-1}, alpha_{i+1}], padrao de
+    //            legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE_v2.cpp:176-190.
+    // Argmin no extremo da varredura NAO tem bracket: marcado saturado e
+    // devolvido com o valor da grade, sem refinar (OP-318 / OP-198).
+    struct ThetaRes {
+        double theta, cv;        // valores publicados
+        double a_grid, a_ref;    // alpha vencedor da grade, alpha refinado
+        double bracket, step;    // largura final do bracket, passo da grade
+        int iters; bool saturated;
+    };
+    auto find_theta = [&](int mode) -> ThetaRes {
         // mode: 0=raw, 1=lin, 2=log, 3=logfit
-        double ba=0, bc=1e30;
+        double ba=0, bc=1e30; int bi=-1;
+        vector<double> ga, gc;
         for(int ti=0;ti<4000;ti++){
             double alpha=-0.3+1.0*ti/3999.0;
-            double mv[7]={};int cc[7]={};
-            for(auto&s:ds){
-                double val;
-                switch(mode){case 0:val=s.raw;break;case 1:val=s.lin;break;
-                             case 2:val=s.logg;break;default:val=s.logfit;}
-                val=val*val/pow(s.X,2*alpha);
-                for(int w=0;w<NW;w++)if(s.X>=wins[w].lo&&s.X<=wins[w].hi){mv[w]+=val;cc[w]++;}
-            }
-            double m=0;int vv=0;
-            for(int w=0;w<NW;w++)if(cc[w]>0){mv[w]/=cc[w];m+=mv[w];vv++;}
-            if(vv<4)continue;m/=vv;
-            double d=0;for(int w=0;w<NW;w++)if(cc[w]>0)d+=(mv[w]-m)*(mv[w]-m);
-            d=sqrt(d/vv)/(m+1e-30);
-            if(d<bc){bc=d;ba=alpha;}
+            double d=cv_at(alpha,mode);
+            ga.push_back(alpha); gc.push_back(d);
+            if(d<bc){bc=d;ba=alpha;bi=ti;}
+        }
+        int NT=(int)ga.size();
+        double step=(NT>1)?(ga[1]-ga[0]):0.0;
+        if(bi<=0||bi>=NT-1){
+            // saturado: sem ponto a direita (ou a esquerda) para fechar o intervalo
+            return {ba+0.5, bc, ba, ba, step*2.0, step, 0, true};
         }
-        return {ba+0.5, bc};
+        double lo=ga[bi-1], hi=ga[bi+1];
+        double gr=(sqrt(5.0)-1)/2;
+        int iter=0;
+        for(;iter<60;iter++){
+            double d=hi-lo;
+            double t1=hi-gr*d, t2=lo+gr*d;
+            double f1=cv_at(t1,mode), f2=cv_at(t2,mode);
+            if(f1<f2)hi=t2;else lo=t1;
+        }
+        double aref=(lo+hi)/2;
+        double cref=cv_at(aref,mode);
+        return {aref+0.5, cref, ba, aref, hi-lo, step, iter, false};
     };
 
-    auto [t_raw,cv_raw] = find_theta(0);
-    auto [t_lin,cv_lin] = find_theta(1);
-    auto [t_log,cv_log] = find_theta(2);
-    auto [t_logfit,cv_logfit] = find_theta(3);
+    ThetaRes r_raw    = find_theta(0);
+    ThetaRes r_lin    = find_theta(1);
+    ThetaRes r_log    = find_theta(2);
+    ThetaRes r_logfit = find_theta(3);
+    double t_raw=r_raw.theta,       cv_raw=r_raw.cv;
+    double t_lin=r_lin.theta,       cv_lin=r_lin.cv;
+    double t_log=r_log.theta,       cv_log=r_log.cv;
+    double t_logfit=r_logfit.theta, cv_logfit=r_logfit.cv;
 
     printf("============================================================\n");
     printf("  RESULTADO: theta_EC por metodo de detrending\n");
     printf("============================================================\n");
-    printf("  %-18s  theta     CV\n","Metodo");
-    printf("  %-18s  %.4f    %.4f\n","RAW (nenhum)",t_raw,cv_raw);
-    printf("  %-18s  %.4f    %.4f\n","LINEAR (mu*pi)",t_lin,cv_lin);
-    printf("  %-18s  %.4f    %.4f\n","LOG (C*lnX)",t_log,cv_log);
-    printf("  %-18s  %.4f    %.4f\n","LOGFIT (A*lnX+B)",t_logfit,cv_logfit);
-    printf("  %-18s  %.4f    (referencia)\n\n","theta_Riemann",0.503);
+    printf("  %-18s  theta           CV\n","Metodo");
+    printf("  %-18s  %.10f    %.10f\n","RAW (nenhum)",t_raw,cv_raw);
+    printf("  %-18s  %.10f    %.10f\n","LINEAR (mu*pi)",t_lin,cv_lin);
+    printf("  %-18s  %.10f    %.10f\n","LOG (C*lnX)",t_log,cv_log);
+    printf("  %-18s  %.10f    %.10f\n","LOGFIT (A*lnX+B)",t_logfit,cv_logfit);
+    printf("  %-18s  %.10f    (referencia)\n\n","theta_Riemann",0.503);
+
+    // --- T-093: diagnostico do refinamento, por modo ---
+    // Sem estes quatro numeros nao ha como distinguir "convergiu no mesmo ponto"
+    // de "nao mexeu em nada", nem conferir que o refinamento convergiu.
+    {
+        const char* nm[4]={"RAW","LINEAR","LOG","LOGFIT"};
+        ThetaRes rr[4]={r_raw,r_lin,r_log,r_logfit};
+        printf("  REFINO  passo_da_grade = %.12e\n", r_lin.step);
+        printf("  %-8s %-18s %-18s %-14s %-6s %s\n",
+               "modo","alpha_grade","alpha_refinado","bracket_final","iters","estado");
+        for(int i=0;i<4;i++){
+            printf("  REFINO %-8s %.12f %.12f %.6e %5d %s\n",
+                   nm[i], rr[i].a_grid, rr[i].a_ref, rr[i].bracket, rr[i].iters,
+                   rr[i].saturated ? "SATURADO-NAO-REFINADO" : "refinado");
+        }
+        printf("  REFINO  deslocamento LINEAR (refinado - grade) = %.12e\n",
+               r_lin.a_ref - r_lin.a_grid);
+        printf("\n");
+    }
+
+    // --- T-093: varredura densa de CV(alpha) na bacia do theta LINEAR ---
+    // argmin da grade +/- 3 passos, 200 pontos por passo (1201 pontos).
+    // Unica evidencia que separa "a grade mudou a funcao objetivo" de
+    // "a bacia nao e unimodal". Custo: 1201 avaliacoes de um modo so.
+    {
+        printf("  CURVA_CV_HEADER modo=LINEAR argmin_grade=%.12f passo=%.12e pontos=1201 raio=3passos\n",
+               r_lin.a_grid, r_lin.step);
+        for(int j=-600;j<=600;j++){
+            double alpha=r_lin.a_grid + j*(r_lin.step/200.0);
+            printf("  CURVA_CV %+5d %.15f %.15e\n", j, alpha, cv_at(alpha,1));
+        }
+        printf("  CURVA_CV_END\n\n");
+    }
 
     // Print M2 table for LOGFIT (the theoretically correct one)
     double alphas[]={0.00,0.10,0.20,0.30,0.40,0.50};
```

**Uma adaptacao que o patch exige a 10⁷ e a 10⁸, e que voce tem de fazer deliberadamente.** O
bloco `CURVA_CV` usa `r_lin.step`, e `step` sai da grade de `alpha`, nao da escala — entao ele
funciona sem mudanca. O bloco `REFINO` e o bloco `CURVA_CV` imprimem `1201 + 6` linhas por
corrida; a 10⁷ isso continua barato. **Nao mexa em mais nada do patch.** Qualquer edicao alem
do `MAX_P` e das duas trocas quebra a comparabilidade com `T-093`, que e a unica coisa que
torna a terceira escala interpretavel.

### O script, e a ordem de passos que voce herda pronta

`research/tarefas/T-093/outbox/codigo/refinar-minimizador.sh` tambem **nao pode ser congelado**
(`.sh` sem front matter, `OP-174`). A ordem dos passos, transcrita de `T-093:resultado` §2, e
esta — reescreva-a em `outbox/codigo/medir-terceira-escala.sh`, que a outbox autoriza:

1. `sha256sum` do fonte congelado, **abortando se nao conferir** com `bcedb551...`;
2. aplica `codigo/find_theta_refinado.patch`;
3. **`grep` de verificacao de que o patch pegou** — as marcas `cv_at`, `SATURADO-NAO-REFINADO`
   e `CURVA_CV_HEADER` presentes, **e** nenhum `printf` de `%.4f` sobrevivente no bloco de
   `theta`;
4. copia por variante;
5. `sed` de cada troca;
6. **`grep` de verificacao de cada `sed`, nos dois sentidos** — a nova constante presente **e**
   a antiga ausente. Isto e o passo que `T-093` acrescentou sobre a receita de `T-090` e que
   voce mantem: `sed` que casa parcialmente sai `0` igual a `sed` que casa inteiro, e so a
   ausencia da constante antiga distingue os dois;
7. `sed` de `MAX_P`, com o mesmo `grep` nos dois sentidos;
8. compilacao com a linha do cabecalho do proprio fonte (`m2_ec_logdetrend.cpp:11`):
   `g++ -O3 -march=native -std=c++17 -o m2log m2_ec_logdetrend.cpp -lm`;
9. execucao, com os digests (fonte original, copia editada) **no topo da saida**.

### Controles obrigatorios — o que confere com o que, numa escala onde ninguem rodou

`T-090` e `T-093` mediram 10⁶ e 10⁹. **A 10⁷ nao existe alvo publicado para reproduzir**, e por
isso os controles mudam de forma: dois sao externos e verificaveis, dois sao internos a corrida.

**Externos — ground truth, antes de qualquer `theta` ser lido:**

| escala | contagem de primos que a corrida tem de imprimir |
|---|---|
| 10⁶ | `78498` (reproduzido por `T-093` §12 e por `T-090`) |
| 10⁷ | **`664579`** |
| 10⁸ | **`5761455`** |
| 10⁹ | `50847534` (`T-090` §4.1, reproduzido por `T-093` §4.1) |

`664579` e `5761455` sao os valores classicos de `pi(10^7)` e `pi(10^8)`; o `664579` tambem
aparece no corpus, citado em `OP-293` (*"664K primos"*). **Contagem errada invalida a
corrida** — pare e nao leia `theta`.

**Internos — nao dependem de nenhum numero publicado, e sao os que valem a 10⁷:**

1. **bit-identidade a montante entre `baseline` e `grade`.** As duas diferem **so** na grade de
   busca em `alpha`, usada depois de `ds` estar pronto. Contagem de amostras, intervalo
   `[min, max]`, `mu`, `S2`, `Log fit` (`A`, `B`, `R2`) e a tabela `M2` inteira tem de sair
   **identicas digito a digito** entre as duas. Confira por `diff` dos blocos, como `RC-T-090`
   fez. O mesmo vale para o par `amostras`/`ambas`;
2. **controle de efeito nulo, na escala nova.** Dados bit-identicos com grades de busca
   diferentes **tem** de convergir ao mesmo minimo. Reporte
   `|theta_ref(baseline) - theta_ref(grade)|` e `|theta_ref(amostras) - theta_ref(ambas)|` a
   10⁷. A 10⁹ deram `1.679e-9` e `3.720e-10`; a 10⁶, `3.997e-9` para o primeiro par
   (`T-093` §12). **Se a 10⁷ qualquer um deles passar de `1e-6`** — o limiar que `T-093` usou
   —, o refinador nao esta funcionando nessa escala e o produto nao pode ser lido: isso e
   achado, vai para `outbox/propostas.md`, e a tarefa **nao** morre por isso (o criterio de
   morte desta tarefa e outro). Diga-o com todas as letras em vez de publicar um numero que o
   instrumento nao sustenta.

### A barra de erro **nao** e a largura do bracket — `OP-339`, e voce nao a repete

`OP-339` (congelada neste bundle, `papel_alvo: montador-contexto`, `aberta`) registra que o
`bundle/instrucoes.md` de `T-093` mandava ler a largura final do bracket como barra de erro, e
que ela e `1.110e-16` — epsilon do `double` — contra incerteza real de `~2e-9`, sete ordens
acima. **Esta montagem nao repete a instrucao.**

A receita certa, de `T-093:resultado` §9 com a correcao de contagem de `RC-T-093` Achado 2:

- a resolucao sai da **curvatura da bacia**. Ajuste `CV = c*(alpha-alpha_min)^2 + ...` por
  minimos quadrados na curva densa, **numa janela fixa em `alpha`** — `RC-T-093` Achado 1 mediu
  que "201 pontos centrais" e janela diferente em cada variante, porque o passo difere, e que a
  concordancia publicada saiu contaminada pela largura da janela. Fixe a janela em `alpha`,
  declare-a, e nomeie o comando que produziu a tabela;
- com ruido `delta ~ eps*CV` e `eps = 2.220446049250313e-16`, a resolucao esperada e
  `sqrt(delta/c)`. A 10⁹ isso deu `~1.6e-9` e reproduziu as separacoes medidas. `RC-T-093`
  acrescentou a conferencia da premissa: o ruido de `CV` medido por quarta diferenca finita
  sobre a curva da `sigma = 1.57e-16` a `1.77e-16`, contra `1.50e-16` assumido — a premissa
  esta certa a 5–18%;
- **as separacoes entre pares bit-identicos sao DUAS, nao tres.** `RC-T-093` Achado 2 provou a
  identidade `leitura1 - leitura2 = (grade - baseline) + (amostras - ambas)`: a terceira linha
  e a soma exata das duas primeiras, sempre. Nao a conte como medicao independente. Pelo mesmo
  motivo, um "residuo de nao-aditividade" **segue por identidade** dos dois nulos e nao e
  confirmacao por medicao direta;
- `T-093` §13 item 4 mediu que **a curvatura da bacia dobra de 10⁶ para 10⁹** (`2.76e+1` para
  `5.88e+1`), e declarou que com dois pontos nao afirma tendencia. A sua terceira escala da um
  terceiro ponto de curvatura de graca: reporte `c` a 10⁷ na mesma receita. **Isso e
  reportagem, nao conclusao.**

**Declare a largura final do bracket** — ela e diagnostico de que o refinador rodou — **e diga
explicitamente que ela nao e a barra de erro**, com o numero da resolucao derivada ao lado.
`OP-340` (congelada aqui) registra o defeito irmao: as 60 iteracoes rodam sem criterio de
parada, alem do que o `double` resolve. Voce herda o refinador como esta, para manter a
comparabilidade com `T-093`; **nao o conserte nesta tarefa**.

### Modelo nulo — o que ocupa esse lugar, e por que ele nao falta

Esta tarefa **nao propoe estatistica candidata**: ela mede o deslocamento do minimizador de uma
funcao objetivo fixa entre duas configuracoes do mesmo programa congelado, numa escala nova.
Nao ha hipotese sobre estrutura aritmetica que uma replica de mesma densidade pudesse
reproduzir, e por isso o bundle nao exige modelo nulo. Registrado explicitamente para que a
ausencia nao seja lida como omissao da montagem — mesma decisao de `T-090` e de `T-093`, que
nem `RC-T-090` nem `RC-T-093` contestaram.

Tres controles ocupam esse lugar, e os tres estao acima e sao obrigatorios: ground truth antes
de interpretar, bit-identidade a montante por `diff`, e o controle de efeito nulo **medido na
escala nova**.

### Gate de tautologia — sem objeto, e a ressalva que o traz de volta

`OP-286` registra tres entregas que subiram a R2+ sem rodar o gate de tautologia nem citar que
ja fora rodado. Declaro para que a omissao nao se repita: o gate e obrigatorio antes de
**formula fechada que pretenda descrever quantidade aritmetica** subir a R2+. **Esta tarefa nao
propoe formula fechada nenhuma.** Ela mede onde fica o minimo de uma funcao objetivo fixa, num
programa congelado, em quatro configuracoes e numa escala. Nao ha expressao em `p` para avaliar
em `p` nao-primo, negativo ou zero.

**A ressalva, e vale ler duas vezes:** se voce ajustar `s ~ N^-g` aos tres pontos e a
apresentar como lei, ela **passa** a ser formula fechada — e ai o gate tem objeto. A saida
barata e nao apresentar: descreva os tres pontos, diga se sao monotonos, e pare. E o que o
objetivo pede (*"decidir se a razao entre escalas segue uma lei ou se `1.330` e ruido de dois
pontos"*); decidir entre as duas leituras nao e publicar a lei.

### Portao de precedencia — executado nesta montagem, e o que ele achou

Varredura por **constante e termo exato**, nao por tema, com as grafias que `OP-093` e `OP-253`
mandam incluir (unicode, ASCII e LaTeX do mesmo simbolo).

Termos: `theta_EC`, `θ_EC`, `\theta_{EC}`, `0.8938`, `0.8934`, `0.894`, `0.893`, `6.638`,
`4.9898`, `1.330`, `terceira escala`, `dependencia de escala`, `scale dependence`,
`m2_ec_fast`, `m2_ec_logdetrend`, `C-013`, `find_theta`, `2999`, `3999`, `1199`, `999.0`,
`minimizador`, `satura`, `10^7`, `10^8`, `1e7`, `1e8`, `MAX_P`.

```
grep -nEi '<uniao acima>' legacy/brain/.research/RETRACTIONS.md   -> 0 acertos
```

**Esse zero e artefato da fonte, e nao licenca** — e a mesma leitura que `T-093` fez. A
retratacao que interessa existe **fora** do ledger: `F-02_curvas_elipticas.md:7` traz
`retracted: [C-012, C-013]` e `:30` traz `~~[C-013]~~ "θ_EC = 0.894 mede GRH" — RETRATADO.`
(alvo em colchete simples aqui porque `validar.js` resolve wikilink dentro de citacao verbatim
— `OP-120`). Conferido nesta montagem por `grep -nEi 'retracted|C-013|0\.894|GRH'` sobre o
arquivo. Ja registrado em `OP-136`, aberta desde 16/ago. **Nao registre de novo.**

O que o ledger **tem**, e conferido por `grep -nEi 'R-09|soma correta'`, e a linha `14`:

```
R-09 | 17/mai/2026 | "Σa_p/√p é soma correta para M₂ EC" | Variância trivial O(X/ln X), não sinal GRH | C-012, m2_generic_run.cpp
```

**O que o portao achou sobre o resultado desta tarefa:**

```
grep -rnEi '6\.638792|4\.989895|6\.638805|4\.98988|1\.330|fator 1,33' --include=*.md --include=*.cpp --include=*.js --include=*.py legacy/ research/
```

Fora de `research/tarefas/T-093/`, os acertos sao **dois documentos e um homonimo**:

- `RC-T-093` — linhas `25`, `49`, `231` e `299`: o parecer de merito de `T-093`, que **e a
  origem desta tarefa** e esta congelado neste bundle. A linha `299` traz a razao `1.330`
  verbatim, com o registro explicito de que *"continuam sendo dois pontos e nada se conclui
  sobre a tendencia"*;
- `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md:186` e suas duas copias
  congeladas em bundles de `T-052` e `T-055` — `1.3301` numa tabela de `omega`, **outro
  objeto**, homonimo numerico sem relacao com escala nem com `theta_EC`.

```
grep -rnE 'MAX_P *= *10000000|10000000LL|100000000LL|10\^7|10\^8' --include=*.md --include=*.cpp legacy/
```

devolve `10^7` e `10^8` em `legacy/artigos/10_rh_primorial_obstructions/` (Nicolas a
`ln N = 2e7`, Robin a 10⁸) e em `legacy/artigos/extras/` — **todos sobre outras quantidades**
(margem de Nicolas, razao STRONG, gaps), nenhum sobre `theta_EC` nem sobre `find_theta`.

**Veredito do portao:** o tema toca claim **retratado** pelo lado do objeto (`C-013` retratado
em `F-02`, `R-09` retratando a soma), e por isso a secao *As fronteiras que voce nao atravessa*
abaixo e obrigatoria. O **resultado** que esta tarefa produz — `ambas - baseline` refinado numa
terceira escala — **nao aparece em lugar nenhum do acervo**: ninguem rodou `m2_ec_logdetrend`
a 10⁷ ou 10⁸, e a unica medicao refinada existente e a de `T-093`, em duas escalas. Ausencia de
precedente **nao** prova originalidade; prova so que ninguem publicou esta escala. E o
**metodo** tem precedente e ele **desconta** a novidade metodologica: secao aurea sobre minimo
de grade grossa e tecnica do proprio acervo
(`legacy/labs/curvas_elipticas_schoof/codigo/zeros_LE_v2.cpp:176-190`, congelado aqui; e
`R3_ZEROS_LE_12528a1.md:37`, achados pelo portao de `T-093`). A contribuicao desta tarefa e a
medicao, nao a tecnica.

### As fronteiras que voce nao atravessa

1. **`R-09` retratou a soma.** A linha `14` de `RETRACTIONS.md` (17/mai/2026) retrata
   *"Σa_p/√p é soma correta para M₂ EC"*, com evidencia `C-012, m2_generic_run.cpp`. Todo
   `theta` desta tarefa e calculado sobre essa soma. **Um `theta` com dez casas numa escala
   nova continua sendo um `theta` sobre uma soma retratada:** nem mais digitos nem mais escalas
   promovem nada. Nada aqui conclui que a soma e a certa, que `theta_lin` perto de `0.89` mede
   GRH, ou que `0.503` esta ao alcance;
2. **`C-013` esta retratado e nao volta a valer aqui.** `F-02:30` retrata a *interpretacao*
   (*"θ_EC = 0.894 mede GRH"*); `REGISTRY.md:101` afirma o *valor*. Esta tarefa mede o
   deslocamento de um minimizador entre duas configuracoes, numa escala — pergunta que
   sobrevive a retratacao e nao a reabre;
3. **`theta` RAW nao e desta tarefa.** `1.10` e `1.200` sao teto de grade (`OP-318`, congelada
   aqui, e `OP-198`) e quantifica-los e `T-089`, na fila. O refinador vai marcar
   `SATURADO-NAO-REFINADO` nas quatro corridas e **nao pode inventar digito**. Registre a
   marca, e siga. Se a saturacao mudar de comportamento a 10⁷, isso e **reportagem**, e vai
   para `outbox/propostas.md` como material para `T-089`;
4. **`LOG` e `LOGFIT` sao contexto.** `find_theta` e a mesma lambda para os quatro modos, entao
   os outros dois tambem serao refinados. `T-090` §7 item 4 e `T-093` §11 mediram e nao
   concluiram nada. Reporte; nenhuma conclusao;
5. **A dependencia de escala e `OP-332`**, congelada aqui e `aberta`. Todo numero seu sobre a
   comparacao entre escalas — a razao nova, o confundidor de janelas, a curvatura — e
   **material para `OP-332`** e vai por `outbox/propostas.md`. **Nao abra oportunidade nova
   sobre a dependencia de escala**, e nao conclua sobre a tendencia;
6. **Nao promova claim.** A barra e `AGENTS.md` §2.5 e quem a atravessa e o
   `revisor-integrador`, nao voce;
7. **Nao escreva em `legacy/`.** O diretorio `obsidian/` que a instrucao herdada de
   `planejar.js` cita **nao existe mais**: o commit `425706c` (2026-08-18) o renomeou para
   `legacy/` sem mover conteudo (`OP-170`, `OP-233`, as duas ja abertas — nao registre de
   novo). A proibicao vale para o caminho novo. Escreva **so** na `outbox/`.

### Custo, com a aritmetica para voce nao ter de adivinhar

Ambiente medido por `T-090` §2 e reconferido por `T-093` §2: Windows 11 Home 10.0.26200, 12
nucleos, `g++ (MinGW-W64 x86_64-ucrt-posix-seh) 15.2.0`, linha de compilacao no cabecalho do
fonte (`m2_ec_logdetrend.cpp:11`).

| escala | custo por corrida, medido | fonte |
|---|---|---|
| 10⁶ | `1.6s` a `1.7s` | `T-093` §13 item 3 |
| 10⁷ | **nao medido** — o crivo segmentado domina e cresce cerca de linearmente em `MAX_P`, o que poe a estimativa em dezenas de segundos | esta montagem, extrapolando `1.6s` (10⁶) e `2755s` (10⁹) |
| 10⁸ | **nao medido** — mesma extrapolacao, poucos minutos | idem |
| 10⁹ | `2754.2s` a `2758.0s` (`T-090`), `3322.6s` a `3339.0s` (`T-093`) | `T-090` §2, `T-093` §13 item 3 |

**As duas estimativas do meio sao extrapolacao minha e nao medicao de ninguem** — o corpus nao
tem corrida nessas escalas, que e precisamente por que esta tarefa existe. **Cronometre e
reporte o tempo real de cada corrida**; ele fecha a tabela acima e e o dado que falta para
`OP-341` (as corridas de 10⁹ levaram `1.21x` o tempo de `T-090`, sem causa atribuida).

O refinamento acrescenta `120` avaliacoes de `CV` por modo sobre as `4000` (ou `3000`) da
varredura — cerca de `3%` de `find_theta`, que por sua vez roda sobre `ds` ja em memoria,
depois do crivo que domina. A varredura densa de `CURVA_CV` custa `1201` avaliacoes de um modo
so. **Nenhum dos dois muda a ordem do custo**, medido por `T-093` §13 item 3: custo marginal do
refinamento de no maximo `0.1s`.

### Dois defeitos de rito que voce herda, e que nao sao seus

Declarados para que voce nao os leia como corrupcao do bundle nem gaste rodada neles:

1. **`bundle/papel.md` e um ponteiro curto, nao o arquivo do papel integral** (`OP-143`,
   aberta). Nesta montagem isso esta mitigado: `research/governanca/papeis/agente-cientifico.md`
   entra como fonte congelada na tabela de Arquivos, e o seu texto integral esta em
   `bundle/contexto.md` e em `bundle/arquivos/`. **O papel que vale para voce e esse**;
2. **`prova-contexto.md` traz um `tarefa_sha256` que nao bate com o `sha256(tarefa.md)` vivo.**
   A transicao `montando_contexto -> contexto_pronto` reescreve `atualizado_em` de `tarefa.md`
   **depois** de `validateBundleReady` conferir o pin, e nenhum degrau posterior reconfere
   (`OP-157`, `OP-273`, `OP-328`, todas ja registradas — **nao registre a proxima ocorrencia**).
   Os `sha256` das **fontes** em `prova-contexto.md` batem e sao o que garante a integridade do
   bundle; confira esses.

### O que ficou de fora do bundle, e por que

- `research/tarefas/T-093/outbox/codigo/find_theta_refinado.patch` e
  `codigo/refinar-minimizador.sh` — **quis congelar e nao consegui**: `montar-contexto.js` so
  resolve fonte cujo `parseMarkdownFile` devolva `id`, e `.patch` e `.sh` nao tem front matter.
  Mesma classe de `OP-174`, ja aberta; nao registrei duplicata. **O patch esta transcrito
  integral acima** e a ordem de passos do script tambem;
- `research/tarefas/T-093/outbox/tabelas/*.txt` (as quatro saidas de 10⁹ e `curva_cv.txt`,
  `589 KB` no total) — idem, `.txt` sem front matter (`OP-174`); e, ainda que resolvessem,
  entrariam com mais da metade do teto de contexto para dar numeros que
  `T-093:resultado` §7, §8, §9, §12 e `RC-T-093` ja carregam conferidos;
- `research/tarefas/T-087/outbox/resultado.md` e `RC-T-087` — `T-090` §4.3.1 rerodou o baseline
  e reproduziu os quatro numeros de `T-087` exatamente; `T-090:resultado`, `T-093:resultado`,
  `RC-T-090` e `RC-T-093`, os quatro congelados, ja carregam a linha de base inteira;
- `research/tarefas/T-089/` — a tarefa do eixo RAW, em `contexto_pendente`, que a fronteira 3
  declara fora do escopo. Congela-la convidaria a executa-la;
- `legacy/.../resultados_m2_ec_2026-05-16.md` e `LOG_PESQUISA.md` — usam `theta` **RAW** como
  linha de base, escopo de `T-089` e de `OP-318`/`OP-198`;
- `m2_ec_logdetrend_v3.cpp`, `m2_ec_psiE.cpp`, `m2_ec_detrended.cpp`, `m2_ec_logdetrend_v2.cpp`,
  `m2_ec_logdetrend_scale10.cpp` — ancoras de atribuicao ja respondidas por `T-087` e
  reconfirmadas por `T-090`, ou variantes que nenhuma das duas trocas toca;
- `research/linhagens/psq/PSQ-r3-zeros-le-12528a1.md` — projecao em `research/` do documento que
  entra pelo lado legado; incluir os dois lados seria dual-write.

### Conflitos registrados por esta montagem

`montador-contexto.md` §5: conflito e objeto, nao obstaculo. Nenhum destes bloqueia a montagem,
e nenhum e omitido para destrava-la.

1. **A letra do criterio de morte e ambigua e a ambiguidade decide o veredito.** Medido acima:
   as duas convencoes de interpolacao diferem por `5.348e-5` (10⁷) e `9.359e-5` (10⁸), contra
   tolerancia declarada de `1e-5`. Resolvido pela justificativa verbatim do proprio criterio
   (monotonia) e pela regra da leitura conservadora. **Registrado por esta montagem como `OP-342`**, `defeito`/`divergencia-nao-comparada`, `papel_alvo: planejador`, com a aritmetica das duas convencoes e a busca de duplicata contra `OP-194` e `OP-330`;
2. **O confundidor de janelas** (`vv` = 4, 5, 6, 7 conforme a escala), descrito na secao
   propria. **Nao registrado como oportunidade nova**, por decisao deliberada: e material sobre
   dependencia de escala, e `OP-332` — aberta, `papel_alvo: curador` — e o registro dela. O
   canal e `outbox/propostas.md`, exatamente como `T-093` foi instruido e cumpriu;
3. **Nenhuma fonte critica ausente, nenhum hash divergente, nenhum conflito de propriedade,
   nenhuma referencia nao resolvida.** As tabelas abaixo estao vazias porque nada caiu nelas, e
   nao porque algo foi silenciado.

### Saidas, e o que cada uma tem de conter

A `outbox/` autoriza estes caminhos e nenhum outro. Os tres primeiros sao **obrigatorios**; o
resto e opcional e nao barra a entrega.

| caminho | obrigatorio | o que e |
|---|---|---|
| `resultado.md` | **sim** | a entrega |
| `tabelas/saida_baseline_1e7.txt` | **sim** | saida bruta de 10⁷, sem troca — metade do produto |
| `tabelas/saida_ambas_1e7.txt` | **sim** | saida bruta de 10⁷, trocas A e B — a outra metade |
| `tabelas/saida_grade_1e7.txt` | nao | 10⁷, troca A — controle de nulidade |
| `tabelas/saida_amostras_1e7.txt` | nao | 10⁷, troca B — segundo controle |
| `tabelas/curva_cv_1e7.txt` | nao | `CV(alpha)` denso, de onde sai a curvatura e a resolucao |
| `tabelas/saida_baseline_1e8.txt` | nao | o quarto ponto, fora do criterio |
| `tabelas/saida_ambas_1e8.txt` | nao | idem |
| `codigo/medir-terceira-escala.sh` | nao | o script das corridas |
| `codigo/find_theta_refinado.patch` | nao | o patch, copiado do bloco acima |
| `propostas.md` | nao | o canal de tudo que nao e desta tarefa |

**As duas saidas brutas de 10⁷ sao obrigatorias de proposito.** O produto desta tarefa e uma
diferenca de dois numeros; sem os dois `stdout` que os imprimiram, o revisor tem prosa e nao
tem fonte. Se por algum motivo real voce nao puder anexa-las, isso e limite da ordem e a saida
e a de `montador-contexto.md` §5 lida do lado do executor: registre a oportunidade e bloqueie,
nao entregue meia coisa.

### Criterios de aceitacao

1. **o veredito do criterio de morte esta declarado** — `ambas - baseline` refinado a 10⁷,
   comparado a faixa `[4.889895e-4, 6.738792e-4]`, com a palavra "disparou" ou "nao disparou"
   e a folga em numero;
2. **os quatro `theta` refinados de 10⁷ estao publicados** com pelo menos dez casas, cada um
   citando a linha `REFINO LINEAR` da saida que o imprimiu;
3. **os dois controles de nulidade a 10⁷ estao medidos e reportados**, com o limiar `1e-6` ao
   lado;
4. **a contagem de primos de cada corrida confere com `664579`** (e `5761455` se 10⁸ rodou), e
   isso esta dito **antes** de qualquer `theta` ser interpretado;
5. **`vv` e as sete contagens `n` de janela estao reportados** por corrida, e a previsao
   `vv=5` a 10⁷ esta confirmada ou derrubada;
6. **a barra de erro esta derivada da curvatura**, com a janela em `alpha` declarada e o
   comando nomeado, e a largura do bracket esta reportada **com a ressalva de que nao e a
   barra**;
7. **a razao entre escalas esta apresentada com `vv` ao lado de cada ponto**, e nenhuma lei de
   escala e afirmada;
8. **o tempo real de cada corrida esta cronometrado e reportado**;
9. **toda afirmacao sobre o estado do repositorio nomeia o comando que a produziu**
   (`AGENTS.md` §2.10, repetida ao final deste bundle);
10. **nada foi promovido a claim**, nada foi escrito em `legacy/`, e tudo que nao e desta
    tarefa foi para `outbox/propostas.md`.

### O que fazer se a ordem nao puder ser cumprida

Se voce bater num limite real — o binario nao compilar, a contagem de primos nao conferir, o
refinador nao convergir a 10⁷ —, **nao escreva um artefato parcial**. Registre a oportunidade
(`node research/ferramentas/oportunidades.js criar --titulo "<o que mediu>" --tipo defeito
--classe <classe> --origem "T-094"`) e bloqueie a tarefa citando-a. A medicao que voce fez vale
fora desta pasta; sem a oportunidade ela morre aqui e quem vier decompor recomeca do zero.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
