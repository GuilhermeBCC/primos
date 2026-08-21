---
id: T-094:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-094
ator: agente-1
estado_execucao: falhou
rigor_alcancado: R2
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# T-094 — resultado

## 0. Resposta em uma linha

**O criterio de morte disparou.** `ambas - baseline` refinado a 10⁷ vale **`-3.050803e-3`** —
sinal oposto e magnitude `4.6x` a dos dois pontos existentes —, caindo `3.539792e-3` **abaixo**
do piso da faixa pre-registrada `[4.889895e-4, 6.738792e-4]`. A separacao **nao e monotona na
escala**, e a leitura de `OP-332` como decaimento esta errada na raiz, exatamente como a
justificativa verbatim do criterio previa.

## 1. Classificacao da execucao

| campo | valor |
|---|---|
| estado de execucao | **`falhou`** — no sentido de `agente-cientifico.md` §8: a execucao **nao** satisfez o criterio pre-registrado |
| motivo | criterio de morte disparado (§3) |
| rigor alcancado | R2 |
| o que **nao** significa | nao e `erro`: as quatro corridas de 10⁷ passaram no ground truth, nos dois controles de nulidade e na bit-identidade a montante. A medicao vale; o que morreu foi a hipotese de decaimento monotono |
| quem julga | o merito e do `revisor-critico`; nada aqui foi promovido a claim |

## 2. Ambiente, e as corridas que rodaram

Windows 11 Home 10.0.26200, 12 nucleos, `g++.exe (MinGW-W64 x86_64-ucrt-posix-seh, built by
Brecht Sanders, r7) 15.2.0` (comando: `g++ --version | head -1`). Linha de compilacao do
cabecalho do proprio fonte (`m2_ec_logdetrend.cpp:11`):
`g++ -O3 -march=native -std=c++17 -o m2log m2_ec_logdetrend.cpp -lm`.

`sha256` do fonte congelado, conferido pelo passo 1 do script antes de cada bloco de corridas
(comando: `sha256sum` dentro de `outbox/codigo/medir-terceira-escala.sh`):
`bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a` — bate com o digest
declarado no bundle e com `prova-contexto.md:52`. O mesmo digest esta no topo de cada uma das
oito saidas, ao lado do `sha256` da copia editada que produziu aquela saida.

| escala | variantes rodadas | por que |
|---|---|---|
| 10⁶ | `baseline`, `ambas` | **controle de reproducao** contra `T-093` §12 — nao pedido pelo bundle, acrescentado por `agente-cientifico.md` §5 (resultado surpreendente manda verificar erro de implementacao antes de documentar). §4 |
| 10⁷ | `baseline`, `grade`, `amostras`, `ambas` | o quadro 2x2 do criterio |
| 10⁸ | `baseline`, `ambas` | o quarto ponto, **fora do criterio**. §9 |

Ordem de passos: `outbox/codigo/medir-terceira-escala.sh`, reescrita de `T-093:resultado` §2
conforme o bundle. O patch esta em `outbox/codigo/find_theta_refinado.patch`, extraido do bloco
`diff` do proprio `bundle/instrucoes.md` por `awk` sobre as cercas de codigo — **nao transcrito
a mao**, para nao introduzir erro de copia. O `patch` aplicou limpo nas oito compilacoes; nao
foi preciso reproduzir edicao alguma a mao.

Os passos 3, 6 e 7 do script (grep de verificacao do patch e de cada `sed`, **nos dois
sentidos** — constante nova presente **e** constante antiga ausente) passaram em todas as
variantes.

## 3. O veredito do criterio de morte

Criterio pre-registrado pelo bundle, **antes** de qualquer corrida, na leitura de
monotonicidade:

> A tarefa **morre** se `ambas - baseline` refinado a **10⁷** cair fora da faixa
> `[4.889895e-4, 6.738792e-4]`.

**Medido:**

| quantidade | valor | fonte |
|---|---|---|
| `theta_ref(baseline)` a 10⁷ | `0.966684837411` | `tabelas/saida_baseline_1e7.txt`, linha `REFINO LINEAR` (`alpha_refinado = 0.466684837411`, mais `0.5`) |
| `theta_ref(ambas)` a 10⁷ | `0.963634034457` | `tabelas/saida_ambas_1e7.txt`, linha `REFINO LINEAR` (`alpha_refinado = 0.463634034457`, mais `0.5`) |
| **`ambas - baseline` a 10⁷** | **`-3.050802954e-3`** | diferenca das duas linhas acima |
| faixa pre-registrada | `[4.889895e-4, 6.738792e-4]` | `bundle/instrucoes.md` |
| dentro da faixa? | **nao** | |
| folga abaixo do piso | `3.539792e-3`, isto e `354x` a tolerancia `1e-5` | `4.889895e-4 - (-3.050802954e-3)` |

**O criterio de morte DISPAROU.**

**A ambiguidade da letra (`OP-342`) nao decidiu nada aqui, e isso e conferivel.** As duas
convencoes de interpolacao diferem por `5.348e-5` a 10⁷; o valor medido esta a `3.66e-3` e
`3.71e-3` das duas retas (§8). Sob a leitura 1 (monotonicidade, a pre-registrada) o criterio
dispara; sob a leitura 2 (reta), com qualquer das duas convencoes, tambem dispara — por `366x`
e `371x` a tolerancia. **As duas leituras concordam**, e o veredito nao depende da escolha.
Isso nao resolve `OP-342`, que segue sendo defeito real do enunciado; so registra que nesta
tarefa ele nao mudou o resultado.

## 4. Ground truth e o controle de reproducao — antes de qualquer `theta` ser lido

**Contagem de primos, lida da linha `Total:` de cada saida:**

| escala | esperado | medido | corridas |
|---|---|---|---|
| 10⁶ | `78498` | **`78498`** | `baseline`, `ambas` |
| 10⁷ | `664579` | **`664579`** | `baseline`, `grade`, `amostras`, `ambas` — as quatro |
| 10⁸ | `5761455` | **`5761455`** | `baseline`, `ambas` |

Confere nas oito corridas. Nenhuma corrida foi descartada.

**Controle de reproducao a 10⁶ — nao pedido pelo bundle, e e o controle mais forte deste
relatorio.** O resultado de 10⁷ e surpreendente (§12), e `agente-cientifico.md` §5 manda
verificar erro de implementacao **antes** de documentar. Rodei a cadeia inteira — mesmo fonte
congelado, mesmo patch, mesmos `sed`, mesma linha de compilacao — a 10⁶, onde existe alvo
publicado:

| quantidade | `T-093` §12 (alvo) | medido por T-094 | acordo |
|---|---|---|---|
| `theta_ref(baseline)` a 10⁶ | `0.914918165457` | `0.914918165457` | **12 digitos, exato** |
| `theta_ref(ambas)` a 10⁶ | `0.915582044617` | `0.915582044617` | **12 digitos, exato** |
| `ambas - baseline` a 10⁶ | `+6.638792e-4` | `+6.638792e-4` | exato |
| topo do intervalo amostrado (`baseline`) | `993683` | `993683` | exato |
| `vv` a 10⁶ | 4 | **4** | confere |
| curvatura `c` a 10⁶ | `2.76e+1` (`T-093` §13 item 4) | `2.760845e+1` | confere a 3 algarismos |

Fonte do medido: linhas `REFINO LINEAR`, `Total:` e `amostras em` das saidas de 10⁶.
**Essas duas saidas nao estao anexadas porque a allowlist da outbox nao as autoriza**
(`bundle/outbox/MANIFESTO.md` lista `*_1e7` e `*_1e8` e nenhum `*_1e6`); os numeros acima sao
reproduziveis por `medir-terceira-escala.sh 1000000 1e6 baseline ambas`.

**Leitura:** a cadeia patch/`sed`/compilacao reproduz uma medicao publicada ate o ultimo digito.
Erro de implementacao na cadeia esta descartado como explicacao do resultado de 10⁷.

## 5. Os quatro `theta` refinados a 10⁷, por variante

Todos com 12 casas, cada um lido da linha `REFINO <modo>` da saida nomeada (`alpha_refinado`,
mais `0.5`).

**`baseline`** — `tabelas/saida_baseline_1e7.txt`:

| modo | linha da saida | `alpha_refinado` | `theta_ref` | estado |
|---|---|---|---|---|
| RAW | `REFINO RAW` | `0.700000000000` | `1.200000000000` | **`SATURADO-NAO-REFINADO`** |
| LINEAR | `REFINO LINEAR` | `0.466684837411` | `0.966684837411` | refinado, 60 iters |
| LOG | `REFINO LOG` | `0.047925915559` | `0.547925915559` | refinado, 60 iters |
| LOGFIT | `REFINO LOGFIT` | `0.152394818948` | `0.652394818948` | refinado, 60 iters |

**`grade`** — `tabelas/saida_grade_1e7.txt`:

| modo | `alpha_refinado` | `theta_ref` | estado |
|---|---|---|---|
| RAW | `0.600000000000` | `1.100000000000` | **`SATURADO-NAO-REFINADO`** |
| LINEAR | `0.466684832953` | `0.966684832953` | refinado, 60 iters |
| LOG | `0.047925914897` | `0.547925914897` | refinado, 60 iters |
| LOGFIT | `0.152394818932` | `0.652394818932` | refinado, 60 iters |

**`amostras`** — `tabelas/saida_amostras_1e7.txt`:

| modo | `alpha_refinado` | `theta_ref` | estado |
|---|---|---|---|
| RAW | `0.700000000000` | `1.200000000000` | **`SATURADO-NAO-REFINADO`** |
| LINEAR | `0.463634031494` | `0.963634031494` | refinado, 60 iters |
| LOG | `0.048391817126` | `0.548391817126` | refinado, 60 iters |
| LOGFIT | `0.155568032591` | `0.655568032591` | refinado, 60 iters |

**`ambas`** — `tabelas/saida_ambas_1e7.txt`:

| modo | `alpha_refinado` | `theta_ref` | estado |
|---|---|---|---|
| RAW | `0.600000000000` | `1.100000000000` | **`SATURADO-NAO-REFINADO`** |
| LINEAR | `0.463634034457` | `0.963634034457` | refinado, 60 iters |
| LOG | `0.048391815528` | `0.548391815528` | refinado, 60 iters |
| LOGFIT | `0.155568032435` | `0.655568032435` | refinado, 60 iters |

**RAW saturou nas quatro corridas, como o bundle previu** (fronteira 3). `1.200` e o teto da
grade larga (`-0.3+1.0`, mais `0.5`) e `1.100` o da grade estreita (`-0.2+0.8`, mais `0.5`):
os dois sao teto de grade, nao medicao, e o refinador nao inventou digito. **O comportamento
de saturacao a 10⁷ e identico ao de 10⁶ e ao de 10⁸** — mesmos dois valores, mesma marca,
`iters = 0` nas oito corridas. Nada mudou na escala nova; material para `T-089` registrado em
`outbox/propostas.md`, sem oportunidade nova.

**`LOG` e `LOGFIT` sao contexto** (fronteira 4). Reportados acima; nenhuma conclusao.

## 6. Os dois controles de nulidade a 10⁷ — medidos na escala nova

**Bit-identidade a montante, por `diff`.** Extrai de cada saida o bloco do cabecalho ate
`RESULTADO: theta_EC` mais a tabela `M2` inteira, e removi a linha `Tempo:` (relogio de parede,
nao dado). Comandos: `sed -n '/OP-011/,/RESULTADO: theta_EC/p'` e
`sed -n '/M2 tabela/,/\[500M,1G\]/p'`, depois `grep -v` da linha `Tempo:` e `diff -q`.

| par | resultado do `diff` | esperado |
|---|---|---|
| `baseline` vs `grade` | **identico** — `diff -q` sem saida | identico: as duas so diferem na grade de busca em `alpha`, usada depois de `ds` estar pronto |
| `amostras` vs `ambas` | **identico** — `diff -q` sem saida | identico, mesmo motivo |
| `baseline` vs `amostras` (sanidade) | **difere**: `1162 amostras em [503, 9917759]` contra `978 amostras em [503, 9901379]` | tem de diferir: a troca B muda o conjunto amostrado |

O par de sanidade importa: sem ele, "identico" poderia significar que as trocas nao pegaram.

**Efeito nulo — grades de busca diferentes sobre dados bit-identicos:**

| par | separacao dos `theta_ref` | limiar | veredito |
|---|---|---|---|
| `baseline` vs `grade` | **`4.458e-9`** | `1e-6` | passa, por `224x` |
| `amostras` vs `ambas` | **`2.963e-9`** | `1e-6` | passa, por `337x` |

Ambos abaixo de `1e-6`, e ambos da ordem da resolucao derivada da curvatura (`~2.9e-9`, §7) —
isto e, os dois nulos sao **compativeis com zero dentro do instrumento**. Comparacao com as
escalas ja medidas: `1.679e-9` e `3.720e-10` a 10⁹, `3.997e-9` a 10⁶ (`T-093` §12).
**O refinador funciona a 10⁷**, e o produto de §3 pode ser lido.

Estas sao **duas** separacoes entre pares bit-identicos, e nao tres: `RC-T-093` Achado 2 provou
que a terceira linha e a soma exata das duas primeiras. Nao a conto como medicao independente,
e nao apresento "residuo de nao-aditividade" como confirmacao por medicao direta.

## 7. A barra de erro — derivada da curvatura, **nao** da largura do bracket

**A largura final do bracket e `1.110223e-16` nas quatro corridas de 10⁷** (linhas
`REFINO LINEAR`, coluna `bracket_final`). Ela e epsilon do `double`, e **nao e a barra de
erro** — e o defeito que `OP-339` registra e que este resultado nao repete. Vale como
diagnostico de que a secao aurea rodou (`iters = 60`, `estado = refinado`), e de mais nada.
`OP-340` (60 iteracoes sem criterio de parada) foi herdada sem conserto, por instrucao do
bundle, para manter comparabilidade com `T-093`.

**Receita da barra de erro, com a janela fixa em `alpha` (`RC-T-093` Achado 1).** Ajustei
`CV = c*u^2 + b*u + a0`, com `u = alpha - alpha_ref`, por minimos quadrados sobre os pontos da
curva densa com **`|alpha - alpha_ref| <= 5.0e-4`** — janela fixa **em `alpha`**, e nao em
numero de pontos, precisamente porque o passo da grade difere entre variantes
(`2.500625156289e-04` em `baseline`, `2.667555851951e-04` em `ambas`) e uma janela contada em
pontos seria uma janela diferente em cada uma. `5.0e-4` cabe dentro do raio da curva densa nas
duas (3 passos valem `7.50e-4` e `8.00e-4`), com folga.

Resolucao esperada `sqrt(delta/c)`, com `delta = eps*CV_min` e `eps = 2.220446049250313e-16`.

**Comando.** O script nao esta anexado porque a allowlist da outbox nao autoriza
`codigo/curvatura.js`; gravar o bloco abaixo como `curvatura.js` e rodar
`node curvatura.js <saida.txt> <alpha_ref> 5.0e-4`:

```js
const fs=require('fs');
const [f,aref,hw]=[process.argv[2],parseFloat(process.argv[3]),parseFloat(process.argv[4])];
const pts=fs.readFileSync(f,'utf8').split(/\r?\n/)
  .filter(l=>/^\s*CURVA_CV\s+[+-]/.test(l)).map(l=>l.trim().split(/\s+/))
  .map(t=>({a:parseFloat(t[2]),cv:parseFloat(t[3])}))
  .filter(p=>Math.abs(p.a-aref)<=hw);
let S=[0,0,0,0,0], T=[0,0,0];
for(const p of pts){const u=p.a-aref;let uk=1;for(let k=0;k<5;k++){S[k]+=uk;uk*=u;}
  T[0]+=p.cv;T[1]+=p.cv*u;T[2]+=p.cv*u*u;}
const A=[[S[0],S[1],S[2],T[0]],[S[1],S[2],S[3],T[1]],[S[2],S[3],S[4],T[2]]];
for(let i=0;i<3;i++){let q=i;for(let k=i+1;k<3;k++)if(Math.abs(A[k][i])>Math.abs(A[q][i]))q=k;
  [A[i],A[q]]=[A[q],A[i]];
  for(let k=i+1;k<3;k++){const m=A[k][i]/A[i][i];for(let j=i;j<4;j++)A[k][j]-=m*A[i][j];}}
const x=[0,0,0];
for(let i=2;i>=0;i--){let s=A[i][3];for(let j=i+1;j<3;j++)s-=A[i][j]*x[j];x[i]=s/A[i][i];}
const c=x[2], eps=2.220446049250313e-16, cvmin=Math.min(...pts.map(p=>p.cv));
console.log({n:pts.length, c, delta:eps*cvmin, resolucao:Math.sqrt(eps*cvmin/c)});
```

Entrada: as linhas `CURVA_CV` de cada saida, anexadas em `tabelas/curva_cv_1e7.txt` para as
duas variantes do produto a 10⁷ (1201 pontos cada).

| corrida | pontos na janela | `c` | `CV_min` | `delta` | **resolucao `sqrt(delta/c)`** |
|---|---|---|---|---|---|
| `baseline` 10⁷ | 800 | `2.082281e+1` | `7.969773106022e-1` | `1.769645e-16` | **`2.915234e-9`** |
| `ambas` 10⁷ | 750 | `2.107760e+1` | `7.974054740253e-1` | `1.770596e-16` | **`2.898339e-9`** |

A contagem de pontos difere (800 contra 750) **porque a janela e fixa em `alpha` e a densidade
da curva densa e `passo/200`**, que difere entre as variantes. E o comportamento pedido por
`RC-T-093` Achado 1, e nao um descuido.

**Resolucao do instrumento a 10⁷: `~2.9e-9`.** Os dois nulos medidos (`4.458e-9`, `2.963e-9`)
sao dessa ordem, o que fecha a premissa por dentro. O produto de §3, `-3.050803e-3`, esta
**seis ordens de magnitude** acima dessa resolucao: nao ha leitura em que ele seja ruido do
minimizador.

**Curvatura nas escalas que rodei, na mesma receita e mesma janela** (`baseline`):

| escala | `c` | fonte |
|---|---|---|
| 10⁶ | `2.760845e+1` | medido aqui; reproduz o `2.76e+1` de `T-093` §13 item 4 |
| 10⁷ | `2.082281e+1` | medido aqui |
| 10⁸ | `1.070548e+1` | medido aqui |
| 10⁹ | `5.88e+1` | `T-093` §13 item 4 — **outra receita de janela**, a que `RC-T-093` Achado 1 mediu como contaminada |

**Isto e reportagem, e nao conclusao.** Registro a anomalia: nos tres pontos que medi com a
**mesma** janela, `c` **cai** monotonamente de 10⁶ a 10⁸, enquanto `T-093` §13 item 4 leu "a
curvatura dobra de 10⁶ para 10⁹". As duas leituras nao sao comparaveis — a de 10⁹ usa a janela
contada em pontos —, e reconciliar exigiria rerodar 10⁹, fora desta tarefa (`~3300s` por
corrida). **Nao afirmo tendencia de `c`.**

## 8. Os tres numeros de reportagem que o bundle pediu

Nenhum deles e o criterio; existem para que a ambiguidade de `OP-342` apareca resolvida em vez
de escondida. Comando: `node -e` sobre os valores das linhas `REFINO LINEAR` e as constantes
`6.638792e-4` e `4.989895e-4` do bundle.

| numero | valor |
|---|---|
| distancia a reta em `log10(N)` (alvo `6.089160e-4` a 10⁷) | **`3.659719e-3`**, isto e `366x` a tolerancia `1e-5` |
| distancia a reta em `N` (alvo `6.623937e-4` a 10⁷) | **`3.713197e-3`**, isto e `371x` a tolerancia |
| razao `valor(10⁶)/valor(10⁷)` | **`-0.217608`** |
| razao `valor(10⁷)/valor(10⁹)` | **`-6.113962`** |

As duas razoes sao **negativas**, e isso ja diz o essencial: a razao `1.330` de `OP-332` foi
calculada entre dois valores de mesmo sinal, e a terceira escala nao tem o sinal dos outros
dois.

## 9. O quarto ponto — 10⁸, **fora do criterio de morte**

Esta secao **nao pode salvar nem matar a tarefa**. O veredito e o de §3.

`baseline` e `ambas` a 10⁸ completaram (`223.0s` e `208.7s`), e a contagem de primos confere
com `5761455` nas duas (§4).

| quantidade | valor | fonte |
|---|---|---|
| `theta_ref(baseline)` 10⁸ | `0.836419592733` | `tabelas/saida_baseline_1e8.txt`, `REFINO LINEAR` |
| `theta_ref(ambas)` 10⁸ | `0.838253254687` | `tabelas/saida_ambas_1e8.txt`, `REFINO LINEAR` |
| **`ambas - baseline` a 10⁸** | **`+1.833662e-3`** | diferenca das duas |
| `c` (`baseline`) | `1.070548e+1` | receita de §7 |
| `c` (`ambas`) | `1.048438e+1` | idem |
| resolucao a 10⁸ | `3.740e-9` (`baseline`), `3.782e-9` (`ambas`) | idem |
| `vv` | **6** | §10 |

**Nao rodei `grade` nem `amostras` a 10⁸**, seguindo o bundle (a 10⁸ o par `baseline`/`ambas`
basta). Consequencia declarada: **nao ha controle de nulidade medido a 10⁸**, e o ponto de 10⁸
e portanto menos sustentado que o de 10⁷. Ausencia declarada, nao falta silenciosa.

## 10. `vv` e as sete contagens de janela, por corrida

Lidos da coluna `n` da tabela `M2` de cada saida (comando:
`sed -n '/M2 tabela/,/\[500M,1G\]/p' <saida> | awk '{print $1, $NF}'`).

| corrida | `[500,5K]` | `[5K,50K]` | `[50K,500K]` | `[500K,5M]` | `[5M,50M]` | `[50M,500M]` | `[500M,1G]` | **`vv`** |
|---|---|---|---|---|---|---|---|---|
| `baseline` 10⁶ | 295 | 363 | 363 | 109 | 0 | 0 | 0 | **4** |
| `ambas` 10⁶ | 260 | 303 | 302 | 91 | 0 | 0 | 0 | **4** |
| `baseline` 10⁷ | 242 | 279 | 279 | 279 | 83 | 0 | 0 | **5** |
| `grade` 10⁷ | 242 | 279 | 279 | 279 | 83 | 0 | 0 | **5** |
| `amostras` 10⁷ | 212 | 232 | 232 | 233 | 69 | 0 | 0 | **5** |
| `ambas` 10⁷ | 212 | 232 | 232 | 233 | 69 | 0 | 0 | **5** |
| `baseline` 10⁸ | 208 | 226 | 226 | 226 | 226 | 68 | 0 | **6** |
| `ambas` 10⁸ | 179 | 188 | 189 | 188 | 189 | 56 | 0 | **6** |

**A previsao do bundle esta confirmada: `vv = 5` a 10⁷**, e tambem `vv = 6` a 10⁸ e `vv = 4` a
10⁶. O bundle acerta ainda ao notar que 10⁶ roda **exatamente no limiar** do ramo `if(vv<4)`,
com zero janela de folga.

**As duas corridas de cada par tem o mesmo `vv`**, e e isso que torna `ambas - baseline` uma
diferenca honesta dentro de cada escala.

**Uma observacao estrutural que a tabela expoe, e que reporto sem interpretar:** a janela mais
alta povoada esta sempre **parcialmente** preenchida (`n = 109` contra `363` a 10⁶, `83` contra
`279` a 10⁷, `68` contra `226` a 10⁸), porque o topo do intervalo amostrado (`~0.99*MAX_P`) cai
no primeiro decimo de uma janela que se estende ate `10*MAX_P`. A unica escala em que isso
**nao** acontece e 10⁹, onde a ultima janela e `{5e8,1e9}` e termina exatamente em `MAX_P`: o
array `wins[]` (`m2_ec_logdetrend.cpp:246-250`) foi escrito para `MAX_P=1e9`. Encaminhado como
material para `OP-332` em `outbox/propostas.md`; **nao interpreto**, e nao afirmo que seja
causa de nada.

## 11. A razao entre escalas — com `vv` ao lado de cada ponto

O bundle e `agente-cientifico.md` §6 exigem que os pontos nao sejam apresentados como se
viessem da mesma funcao objetivo. Eles nao vem:

| escala | `ambas - baseline` | **`vv`** | fonte |
|---|---|---|---|
| 10⁶ | `+6.638792e-4` | **4** | `T-093` §12, **reproduzido aqui a 12 digitos** (§4) |
| 10⁷ | **`-3.050803e-3`** | **5** | esta tarefa, `REFINO LINEAR` das duas saidas de 10⁷ |
| 10⁸ | `+1.833662e-3` | **6** | esta tarefa, fora do criterio (§9) |
| 10⁹ | `+4.989895e-4` | **7** | `T-093` §7.1 |

Razoes consecutivas: `valor(10⁶)/valor(10⁷) = -0.217608`,
`valor(10⁷)/valor(10⁸) = -1.663776`, `valor(10⁸)/valor(10⁹) = +3.674751`.

**O que estes quatro numeros permitem dizer, e so isto:** a sequencia **nao e monotona** e
**troca de sinal duas vezes** (`+`, `-`, `+`, `+`). Nenhuma lei de escala e afirmada aqui.
**Nao ajustei** `s ~ N^-g` aos pontos e nao apresento formula fechada: fazer isso acionaria o
gate de tautologia — que nesta tarefa nao tem objeto, e continua sem ter — e quatro pontos com
quatro `vv` diferentes nao sustentam lei nenhuma.

**Nao concluo** que a dependencia de escala e — ou nao e — artefato da contagem de janelas. As
quatro medicoes tem quatro `vv` distintos, e nada aqui separa a causa "dados" da causa
"redefinicao da funcao objetivo". As duas tarefas que separariam estao propostas em
`outbox/propostas.md`, para o revisor decidir.

**Resposta a metade descritiva do objetivo.** A pergunta era *"decidir se a razao entre escalas
segue uma lei ou se `1.330` e ruido de dois pontos"*. A resposta e que **`1.330` nao sustenta
lei** — nao porque uma lei melhor tenha sido encontrada, mas porque a serie troca de sinal e
nenhuma razao entre dois pontos de mesmo sinal a descreve. Decidir entre as duas leituras nao
e publicar lei, e nao publico nenhuma.

## 12. Anomalia — reportada antes de interpretada

**O que era esperado:** `ambas - baseline` a 10⁷ entre `4.99e-4` e `6.64e-4`, positivo,
monotono entre os dois pontos existentes.

**O que foi observado:** `-3.050803e-3` — **sinal oposto**, e magnitude **`4.6x`** a do ponto
de 10⁶. A 10⁸, `+1.833662e-3`: positivo de novo, e `3.7x` o ponto de 10⁹.

**Por que e estranho:** as duas trocas sao as mesmas nas quatro escalas, o programa e o mesmo
fonte congelado, e nas duas escalas ja medidas a troca B empurrava `theta` **para cima**. A 10⁷
ela empurra **para baixo**, e por muito mais. `theta_ref(baseline)` tambem nao e monotono:
`0.914918165457` (10⁶), `0.966684837411` (10⁷), `0.836419592733` (10⁸), `0.893412647283` (10⁹).

**Os testes que distinguem bug de fenomeno, e o que cada um deu:**

| teste | resultado | o que elimina |
|---|---|---|
| reproducao de 10⁶ contra `T-093` §12 (§4) | **12 digitos exatos**, nas duas variantes | erro na cadeia patch/`sed`/compilacao |
| ground truth `pi(N)` nas oito corridas (§4) | confere nas oito | erro no crivo |
| bit-identidade a montante por `diff` (§6) | identico nos dois pares | a troca A tocando dado que nao devia |
| par de sanidade `baseline` vs `amostras` (§6) | difere, como tem de diferir | trocas que nao pegaram |
| controle de nulidade a 10⁷ (§6) | `4.458e-9` e `2.963e-9`, contra limiar `1e-6` | refinador quebrado na escala nova |
| resolucao por curvatura (§7) | `~2.9e-9`, seis ordens abaixo do efeito | o efeito ser ruido do minimizador |
| `vv` igual dentro de cada par (§10) | `5` e `5` a 10⁷ | a diferenca vir de funcoes objetivo distintas **dentro** do par |

**Nenhum teste disponivel nesta tarefa explica o sinal.** O que sobra e fenomeno da funcao
objetivo entre escalas. A separacao das causas candidatas — mudanca de `vv`, preenchimento
parcial da janela do topo, dependencia genuina dos dados — **nao e desta tarefa**, porque
qualquer uma delas muda a funcao objetivo sobre a qual o criterio foi pre-registrado. Esta
proposta em `outbox/propostas.md`.

## 13. Tempo de parede de cada corrida

Cronometrado pelo passo 9 do script (`date +%s.%N` em volta da execucao); a linha
`tempo_de_parede_s` esta no rodape de cada saida anexada. A coluna `Tempo:` e o cronometro
interno do proprio programa, so do crivo.

| corrida | `tempo_de_parede_s` | `Tempo:` interno |
|---|---|---|
| `baseline` 10⁶ | `2.6` | — |
| `ambas` 10⁶ | `2.6` | — |
| `baseline` 10⁷ | `18.7` | `17.7s` |
| `grade` 10⁷ | `22.7` | `21.7s` |
| `amostras` 10⁷ | `20.6` | `19.7s` |
| `ambas` 10⁷ | `20.9` | `20.1s` |
| `baseline` 10⁸ | `223.0` | `222.2s` |
| `ambas` 10⁸ | `208.7` | `207.8s` |

**Isto fecha as duas linhas que faltavam na tabela de custo do bundle**, marcadas "nao medido" e
declaradas ali como extrapolacao do montador: 10⁷ custa `18.7s` a `22.7s` (a montagem estimou
"dezenas de segundos" — acertou) e 10⁸ custa `208.7s` a `223.0s` (estimou "poucos minutos" —
acertou). As quatro corridas de 10⁷ rodaram em sequencia, sem concorrencia entre elas; as duas
de 10⁸ tambem. Material para `OP-341` registrado em `outbox/propostas.md`.

## 14. Limitacoes e o que ficou fora do escopo

1. **Nao ha controle de nulidade a 10⁸** — `grade` e `amostras` nao rodaram nessa escala (§9).
   O ponto de 10⁸ e mais fraco que o de 10⁷ por isso, e ja esta fora do criterio;
2. **Nao rerodei 10⁹.** A curvatura de 10⁹ que cito (§7) vem de `T-093` numa receita de janela
   que `RC-T-093` Achado 1 mediu como contaminada, e por isso a serie de `c` nao e homogenea no
   ultimo ponto. Rerodar custaria `~3300s` por corrida;
3. **As saidas de 10⁶ nao estao anexadas** — a allowlist da outbox nao as autoriza (§4). Os
   numeros do controle de reproducao sao reproduziveis pelo comando dado, mas, ao contrario de
   todo o resto deste relatorio, nao vem com `stdout` anexo;
4. **`theta` RAW nao foi quantificado.** Saturou nas oito corridas, como previsto; e escopo de
   `T-089` e de `OP-318`/`OP-198`;
5. **`LOG` e `LOGFIT`** foram reportados e nada foi concluido sobre eles;
6. **A causa do sinal a 10⁷ nao foi determinada** (§12), por decisao de escopo: separa-la exige
   mudar a funcao objetivo sobre a qual o criterio foi pre-registrado;
7. **`OP-342` nao foi resolvida** — so foi mostrado que nesta tarefa a ambiguidade nao mudou o
   veredito (§3);
8. **A curva densa `CURVA_CV` so existe para o modo LINEAR**, como no patch herdado: a
   curvatura de `LOG` e `LOGFIT` nao foi medida, e portanto esses dois modos nao tem barra de
   erro derivada.

## 15. Fronteiras respeitadas

| fronteira | como |
|---|---|
| `R-09` retratou a soma `Sigma a_p/sqrt(p)` | todo `theta` aqui e sobre essa soma; **nada** neste documento conclui que a soma e a certa, que `theta_lin` perto de `0.89` mede GRH, ou que `0.503` esta ao alcance. Mais digitos e mais escalas nao promovem nada |
| `C-013` retratado | esta tarefa mede deslocamento de minimizador entre configuracoes numa escala; nao reabre a interpretacao retratada |
| nao promover claim | nenhuma afirmacao deste documento e claim; o merito e do `revisor-critico`, e a barra de `AGENTS.md` §2.5 e do `revisor-integrador` |
| nao escrever em `legacy/` | escrevi **so** em `research/tarefas/T-094/outbox/`. A compilacao rodou em diretorio temporario fora do repositorio; o fonte congelado foi **lido** e copiado, nunca alterado — o `sha256` no topo das oito saidas e o do original, reconferido a cada bloco de corridas |
| nao abrir oportunidade nova sobre dependencia de escala | nao abri. Tudo foi para `outbox/propostas.md` como material para `OP-332` |
| gate de tautologia | sem objeto: nenhuma formula fechada foi proposta. A ressalva do bundle foi respeitada — **nao** ajustei `s ~ N^-g` e nao apresento lei |
| nao criar tarefa/oportunidade diretamente | so **propus**, em `outbox/propostas.md`; quem cria e o revisor, e nao confirmo as proprias propostas |

## 16. Saidas anexadas

| caminho | o que e |
|---|---|
| `tabelas/saida_baseline_1e7.txt` | 10⁷ sem troca — metade do produto |
| `tabelas/saida_ambas_1e7.txt` | 10⁷ trocas A e B — a outra metade |
| `tabelas/saida_grade_1e7.txt` | 10⁷ troca A — controle de nulidade |
| `tabelas/saida_amostras_1e7.txt` | 10⁷ troca B — segundo controle |
| `tabelas/curva_cv_1e7.txt` | `CV(alpha)` denso de `baseline` e de `ambas` a 10⁷, entrada do ajuste de curvatura de §7 |
| `tabelas/saida_baseline_1e8.txt` | o quarto ponto, fora do criterio |
| `tabelas/saida_ambas_1e8.txt` | idem |
| `codigo/medir-terceira-escala.sh` | os nove passos, com os `grep` de verificacao nos dois sentidos |
| `codigo/find_theta_refinado.patch` | o patch de `T-093`, extraido do bundle por `awk` |
| `propostas.md` | tudo que nao e desta tarefa |
