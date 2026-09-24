# T-182 — resultado (agente-3, agente-cientifico)

Montagem e execução pelo mesmo ator: `montando_contexto` (evento 3) → `contexto_pronto`
(evento 4, bundle `bundle:2a9341bb-d86b-47d1-a411-9497a8255a0d`, `totalBytes` 672296 de
1000000) → `reivindicada` (evento 5) → `executando` (2026-09-23T19:00:50Z). No aceite,
`sha256sum -c` sobre as 48 linhas de hash de `bundle/prova-contexto.md` contra `bundle/arquivos/`
não listou nenhuma falha, e `tarefas.js verify --id T-182` devolveu `ok: true, events: 5`.

Todo programa rodou fora do repositório, no diretório de rascunho do ator; o repositório só
recebeu o que está em `outbox/`. O fonte original não foi alterado, e nada foi escrito em
`fontes-legadas/`.

## 0. Classificação da saída

- **Estado de execução: o critério de morte pré-registrado disparou na cláusula 1, lida pela
  média.** A média de excesso não-ressonante que o programa imprime é `0.6307`, fora de
  `0.60 ± 0.02`. A cláusula 2 **não** disparou. Pelo `instrucoes.md`, entrego em
  `resultado_entregue` e deixo a transição terminal (`--por-criterio-de-morte`) ao
  `revisor-critico`. §3 traz o item a item e a ambiguidade de leitura.
- **A consequência que o critério tira do disparo não se sustenta.** O critério diz que, se
  disparar, *"a saída de maio não é saída deste programa"*. Mas o programa reproduz a saída de
  maio célula a célula nas Fases 3, 4 e 5 (§4.1). O `0.60 ± 0.02` não é uma célula do programa.
  É o resumo que o documento de maio fez da Fase 2, e o resumo não bate com a tabela que o
  próprio programa imprime. O que o disparo mede é um erro de resumo no documento de maio, e
  não uma troca de programa.
- **A saída de maio saiu deste programa, e este programa calcula `#E(F_p)` errado** em 55319
  dos 332193 primos split `p > 7` até 10⁷ (§4.3). Os números de maio são proveniência correta de
  um cálculo com defeito, e por isso não servem de evidência sobre `y² = x³ + 7`.
- **Rigor desta entrega:** R2 para as afirmações computacionais (fonte, comando e saída na
  `outbox/`, além de uma conferência independente contra força bruta). Não avalio o rigor de
  `C-020` e não promovo nada.

## 1. Hipótese

Escrevo a hipótese aqui, depois de rodar, e declaro isso. Ela não é nova: é a do critério
pré-registrado (evento 1) junto com a predição de `OP-724`, e as duas estavam congeladas no
bundle antes de qualquer execução.

- **Hipótese (critério):** se o fonte recuperado for o programa que gerou a saída de 15/mai,
  então compilá-lo com a linha do cabeçalho reproduz a Fase 2 (`1.40` e `0.60 ± 0.02`) e pelo
  menos um dos pares `5/4` ou `4/3`.
- **Hipótese rival (`OP-724`):** o programa reproduz a saída, e a saída está errada em relação
  à curva por causa da linha 82. Consertada essa linha, o programa dá a contagem exata.
- **Morte:** a da tarefa, sem alteração. Não escrevi critério novo.

## 2. Execução e ground truth

Ambiente: Windows 11, `g++.exe (MinGW-W64 x86_64-ucrt-posix-seh, built by Brecht Sanders, r7)
15.2.0`, Node v26.7.0, 12 núcleos lógicos (`nproc`). A máquina é dividida com outras agendas, e
a carga não foi medida. Os tempos abaixo são informativos e não servem de base de custo.

| programa | comando | tempo | saída |
|---|---|---|---|
| original (`sha256 4b31ed53…`, igual ao registrado por `T-144`) | `g++ -O3 -march=native -std=c++17 -o npcm np_cm_transition.cpp -lm` e depois `./npcm.exe` | `Tempo total: 16.2s` (impresso) | `tabelas/saida_original_5138c47a.txt` |
| linha 82 consertada | mesma linha de compilação, em `codigo/np_cm_transition_fix82.cpp` | `Tempo total: 17.1s` | `tabelas/saida_fix82.txt` |
| independente, 3 variantes | `g++ -O3 -march=native -std=c++17 -o exato exato_e_kcrit.cpp -lm` e depois `./exato.exe 10000000 200000` | `real 1m58.293s` | `tabelas/saida_exato_e_kcrit.txt` |
| força bruta, 5 primos | `g++ -O2 -o bruto1 bruto_cinco_primos.cpp` e depois `./bruto1.exe` | — | `tabelas/bruto_cinco_primos.txt` |

**Ground truth, impresso na saída:**
- o original imprime `Primos até 10M: 664579`, que é o valor tabelado de π(10⁷);
- `exato_e_kcrit` imprime `pi(1e6)=78498 (tabela 78498) OK; pi(LIM=10000000)=664579 (tabela 664579) OK`;
- a variante independente (X) foi conferida contra a soma de Legendre por força bruta em todo
  primo `p ≤ 200000` (exceto 2, 3 e 7): `17981 primos … divergencias=0; fora de Hasse=0;
  ambiguos=0`, `max N_p=10006177`.

**Como X funciona**, para servir de referência independente do fonte: `p = x² + 3y²` por busca
direta; seis traços `{±2x, ±(x+3y), ±(x−3y)}`; filtro por `[p+1−t]P = O` em até 40 pontos
distintos até sobrar um candidato. Em dois primos (`p = 181` e `p = 13`) sobraram dois
candidatos depois de 40 pontos, e X caiu na força bruta: `resolvidos por forca bruta apos 40
pontos=2 (maior p=181)`. Nos primos 2, 3 e 7, as três variantes usam `N_p = p + 1`, como o
fonte faz.

## 3. Critério de morte, item a item

**Cláusula 1 — excesso da Fase 2, `1.40` e `0.60`, cada um `± 0.02`, `q ≤ 199`.** Resumo por
`node codigo/fase2_resumo.js tabelas/saida_original_5138c47a.txt`, com `q > 3`, na regra que o
próprio fonte imprime (`excesso = frac/(1/(q−1))` para ressonante e `frac/(1/(q+1))` para
não-ressonante):

| classe | n | média | dp | min | max | alvo | dentro? |
|---|---|---|---|---|---|---|---|
| ressonante | 21 | 1.4043 | 0.0181 | 1.348 | 1.433 | 1.40 ± 0.02 | sim |
| não-ressonante | 23 | 0.6307 | 0.0842 | 0.584 | 0.978 | 0.60 ± 0.02 | **não** |

(`exato_e_kcrit` dá as mesmas médias com uma casa a mais: `1.4044`, `0.6307`, `dp=0.0841`.)

A leitura por média é a do documento de maio, cuja coluna se chama *"Excesso médio"*. Por essa
leitura, **a cláusula 1 dispara no não-ressonante**. Existem outras leituras, mas não as
adotei, porque escolher leitura depois do resultado seria reescrever o critério. Ficam
registradas para quem julgar. Lendo `fase2_resumo_original.json`, 7 dos 23 `q`
não-ressonantes ficam fora da banda, com `q = 5` em `0.978` e `q = 11` em `0.743`. A mediana,
que tirei de cabeça dos 23 valores do arquivo e não de comando, fica perto de `0.60` [juízo].
`OP-724` já relatava `0,631 ± 0,084` [relato: OP-724].

**Cláusula 2 — algum dos pares `K_crit` de 15/mai sai do programa.** O par `4/3` sai impresso
em dois lugares: no quadro final (`K_crit ressonante: 4`, `K_crit não-ressonante: 3`) e em toda
linha da Fase 4 com `B ≥ 5000`. **Não dispara.** O `5/4` não é impresso como `K_crit`; ver §4.2.

## 4. Medições pedidas à parte

### 4.1 Reexecução do fonte como está, contra a saída de maio célula a célula

As tabelas vêm de `tabelas/saida_original_5138c47a.txt` e do documento de maio no bundle.

| trecho | maio | reexecução |
|---|---|---|
| Fase 3, k=1 R / N | 0.2246 / 0.1629 | 0.224641 / 0.162928 |
| k=2 | 0.0283 / 0.0147 | 0.028325 / 0.014677 |
| k=3 | 0.00257 / 0.00088 | 0.002566 / 0.000879 |
| k=4 | 0.000147 / 0.000041 | 0.000147 / 0.000041 |
| k=5 | 0.000011 / 0 | 0.000011 / 0.000000 |
| razões k=1..4 | 1.38 1.93 2.92 3.63 | 1.38 1.93 2.92 3.63 |
| Fase 4 | 3/3 em B=1000; 4/3 em 5000+ e em 10M | 3/3 em 1000; 4/3 nas 8 escalas de 5000 a 10000000 |
| Fase 5 (%) | 6.8 19.3 37.4 26.1 8.6 1.8 | 0.06834 0.19271 0.37422 0.26088 0.08633; 5+ = 0.01567+0.00173+0.00012 |
| Fase 5 médias | 0.417 / 0.312 / 1.338 | 0.4168 / 0.3116 / 1.338 |
| π(10⁷) | 664,579 | 664579 |
| tempo | 15s | 16.2s |

Todas as células com número batem com o documento de maio no arredondamento que ele usa. A
soma `5+` dá `0.01752` (`node -e "console.log((0.01567+0.00173+0.00012).toFixed(5))"`), que
arredonda para 1.8 %.

Conferência de fonte dos números deste arquivo: cada valor das tabelas acima foi procurado
literalmente com `grep -rlF` em `outbox/tabelas/` e `bundle/arquivos/`, e todos apareceram,
com três exceções que têm fonte própria. `672296` está em `bundle/prova-contexto.md`. `15.2.0`
vem de `g++ --version`. `0.01752` vem do comando acima.

### 4.2 Por que a saída de maio traz dois pares de `K_crit`

Lendo o fonte: `K_crit` é o **primeiro k com fração `< 0.001`** (linhas 230–231 na Fase 3 e
272–273 na Fase 4). Essa regra dá `4/3`. O `5/4` do *"Resultado-Chave"* não é impresso pelo
programa. Ele se deriva da tabela da Fase 3 por outra regra. Medido por
`node codigo/limiares_kcrit.js tabelas/saida_original_5138c47a.txt` (saída em
`tabelas/limiares_kcrit_original.txt`):

```
regra do fonte (t = 0.001): 4/3
par 5/4 <= t em (0.000041, 0.000147]
par 4/3 <= t em (0.000879, 0.002566]
primeiro k com fracao impressa = 0: 6/5 | maior k com fracao impressa > 0: 5/4
```

O `5/4` é portanto o **maior k com contagem positiva**, ou, de forma equivalente, qualquer
limiar entre `0.000041` e `0.000147`. As duas tabelas de maio vêm do mesmo programa e da mesma
execução; o que muda é a definição de `K_crit`: o fonte usa uma, e o texto do *"Resultado-Chave"*
usa outra.

**Isto refuta um detalhe de `RC-T-175-r2`, achado 3.** Ele diz *"contar até o primeiro zero dá
`5/4`; qualquer limiar de fração `t` com `0,000041 < t ≤ 0,000147` dá `4/3`"*. Pela mesma tabela,
contar até o primeiro zero dá `6/5`, e aquele intervalo dá `5/4`. O `4/3` sai de `t` em
`(0.000879, 0.002566]`, que contém o `0.001` do fonte. A conclusão do achado continua de pé: a
diferença é de definição. As regras estão trocadas. Registrei como proposta de oportunidade
(§9).

### 4.3 A linha 82 contra o que `OP-724` afirma

Leitura: a linha 82 é `if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;`, e `c[1] = −(2s+t) = −c[0]`
(linha 64). Então o candidato `−(2s+t)` nunca é testado, e isso confirma a leitura de `OP-724`.

Medição (`exato_e_kcrit`, linha `SPLIT`): `SPLIT p>7: 332193; (O)!=(X): 55319, dos quais (O)
devolveu N_p=p+1: 55314; (F)!=(X): 5`. Isso reproduz os números de `OP-724`: 55314 zeros e
mais 5 candidatos errados.

**Segundo defeito, que `OP-724` não previu.** Com a linha 82 consertada (F), 5 primos split
continuam errados. As linhas `F!=X` da saída trazem
`p = 181, 11833, 12721, 28807, 3381727`. A força bruta (`tabelas/bruto_cinco_primos.txt`) dá
`#E` igual a X nos cinco: `208, 11956, 12513, 29068, 3385137`. A causa, pela leitura das
linhas 66–84: `compute_ap` testa **um** ponto e devolve o primeiro candidato que o anula.
Quando a ordem do ponto divide `p+1−t` para mais de um candidato, vence o primeiro da lista. Em
`p = 12721` o original acerta e o consertado erra (`N_F=12900 N_X=12513 | N_O=12513`), porque o
conserto passa a testar `c[1]` antes do candidato certo.

Efeito nas tabelas: em k = 1, F dá `156862` e `96743`, contra `156863` e `96742` de X, ou seja,
`0.236034` / `0.145571` contra `0.236035` / `0.145570`. Em k ≥ 2 as células de F e X são
idênticas. As médias da Fase 2 também são iguais nas quatro casas: `1.4855` e `0.5454`.

### 4.4 Comparação com a contagem exata de `RC-T-175-r2`

Todos os valores de X abaixo usam a regra de denominador do fonte (primos `p > q`). X não reusa
o script de `RC-T-175-r2`: calcula o traço por outra rota e confere contra força bruta num
intervalo maior (`p ≤ 200000` contra `p ≤ 30000`).

| medida | RC-T-175-r2 (denominador: todos os primos) | X (este) |
|---|---|---|
| k=1 R / N, contagem | 156863 / 96742 | 156863 / 96742 |
| k=4 R / N, contagem | 125 / 25 | 125 / 25 |
| k=5 R / N, contagem | 9 / 0 | 9 / 0 |
| max `N_p` | 10006177 | 10006177 |
| excesso R com `1/(q−1)` | 1.485 | 1.4855 |
| excesso N | 0.513 com `1/(q−1)`; 0.529 com `1/q` | 0.5454 com `1/(q+1)`, a regra do fonte |

As contagens batem. A média não-ressonante muda só porque o preditor é outro; a `RC-T-175-r2`
não traz a média com `1/(q+1)`, então não há conflito. Tentei refutar e não consegui: a
contagem exata da `RC-T-175-r2` se sustenta.

### 4.5 `K_crit` em várias escalas de B (`OP-719`)

Por `exato_e_kcrit`, linhas `KCRIT`, com o denominador por classe, primos `q_k < p ≤ B`:

| B | limiar < 0.001 (regra do fonte), O = F = X | maior k com contagem > 0, O | maior k com contagem > 0, X |
|---|---|---|---|
| 1000 | 3/3 | 2/2 | 2/2 |
| 5000 | 4/3 | 3/2 | 3/2 |
| 10000 | 4/3 | 3/2 | 3/2 |
| 50000 | 4/3 | 3/3 | 3/3 |
| 100000 | 4/3 | 3/3 | 4/3 |
| 500000 | 4/3 | 4/4 | 4/4 |
| 1000000 | 4/3 | 4/4 | 4/4 |
| 2000000 | 4/3 | 5/4 | 5/4 |
| 5000000 | 4/3 | 5/4 | 5/4 |
| 10000000 | 4/3 | 5/4 | 5/4 |

- **Pela regra do fonte**, `4/3` fica constante de B = 5000 a 10⁷ (3,3 ordens de grandeza) nas
  três variantes. O critério de morte de `OP-719` diz que a leitura de exaustão cai se `K_crit`
  ficar constante em ≥ 3 escalas cobrindo 2 ordens, *"com o mesmo programa e a mesma definição"*.
  **Para a definição do fonte, ele foi atingido.**
- **Pela regra que produz o `5/4`**, `K_crit` cresce com B: `2/2 → 3/2 → 3/3 → 4/4 → 5/4`. O `5/4`
  só aparece a partir de B = 2·10⁶. Para o par do *"Resultado-Chave"*, a leitura de exaustão
  **sobrevive**.
- Uma fração que cai abaixo de um limiar fixo num k fixo é o que se espera sempre que as
  frações convergem para densidades-limite. A estabilidade de `4/3` descreve essas densidades e
  não é, sozinha, evidência de transição de fase [juízo].
- A premissa de `OP-719`, *"`q₁…qₖ` são os `k` menores de cada classe"*, se confirma pela
  leitura das linhas 172–177 e 188–196 do fonte.

## 5. Tentativas de refutar as oportunidades e os pareceres

| afirmação | resultado |
|---|---|
| `OP-724`: o fonte reproduz maio célula a célula | **de pé** (§4.1). O critério de morte dela, cláusula 1 (fonte ≠ porta), não disparou: o fonte dá `0.224641` e `0.162928` |
| `OP-724`: 55314 zeros e 5 candidatos errados | **de pé** (§4.3) |
| `OP-724`: com a linha 82 consertada o programa dá a contagem exata | **cai por 5 primos**. A cláusula 2 do critério dela (*"o defeito não é só este"*) foi atingida (§4.3) |
| `OP-720`: a reexecução bate com maio e não com a contagem exata | **de pé**. O critério de morte dela (reexecução com `0.2360` e `0.1456`) não disparou |
| `OP-719`: `5/4` e `4/3` na ordem que a exaustão prevê | **metade**: o `5/4` depende de B; o `4/3` do fonte não depende (§4.5) |
| `RC-T-175-r2`, achado 1 (a saída não reproduz a curva) | **de pé**, e agora com a causa localizada |
| `RC-T-175-r2`, achado 3 (regras dos dois pares) | **as regras estão trocadas** (§4.2); a conclusão de que a diferença é de definição fica de pé |

## 6. Anomalias, reportadas antes de interpretar

1. **O resumo da Fase 2 em maio não é a tabela da Fase 2.** A média não-ressonante é `0.6307`
   com `dp 0.0842`, não `0.60 ± 0.02`. A dispersão vem dos `q` pequenos (`q = 5`: `0.978`). O
   teste que separa as duas explicações é a média só com os `q ≥ 41`; não o rodei. `OP-724`
   relata que ela cai em `0,613`–`0,626` [relato: OP-724].
2. **O fonte classifica `q = 2` como ressonante.** A linha da Fase 2 é
   `2     1        0.72220 … 0.722    RESS`. `legendre(-3,2)` calcula `powmod(1,0,2) = 1`, e o
   símbolo de Kronecker `(−3/2)` é `−1` [relato: RC-T-175-r2, "O que não caiu"]. O `q = 3` sai
   `INERT` com excesso `2.833`. O *"100% de concordância … em 46 primos"* de maio, portanto, não
   vale para as duas primeiras linhas da tabela que o próprio programa imprime. As Fases 3 e 5
   excluem `q ≤ 3`, então o efeito fica restrito à Fase 2.
3. **Dois defeitos em `compute_ap`**, e não um (§4.3).
4. **A contagem de split do fonte inclui `p = 7`**, que tem má redução: `Split (p≡1 mod 3):
   332194`, contra `332193` split com `p > 7` em X. O rótulo `Inert (a_p=0): 332385` inclui 2 e 3.

## 7. O que não medi, e o limite do que afirmo

- Não medi a média não-ressonante com `q ≥ 41` (anomalia 1).
- Não procurei outros programas do acervo que copiem `compute_ap`. O bundle não os contém, e
  depois do congelamento isso está fora do escopo.
- Não reavaliei `C-020` nem o dossiê dele. Não escrevi em `research/evidencias/`.
- Não testei `B > 10⁷`. O fonte fixa `MAX_P`, e a variante X aceita `LIM` como argumento, mas
  não a rodei acima de 10⁷.
- Onde o fonte entra no repositório de forma permanente é decisão de admissão, como a tarefa
  diz. Aqui ele só foi lido da cópia congelada e compilado fora do repositório.

## 8. A estrutura abstrata se aplica a outra frente?

**Sim.** A estrutura: *uma saída histórica é reproduzida célula a célula pelo programa
recuperado, e o programa está errado num subconjunto sistemático da entrada (aqui, um dos seis
traços). Um critério de proveniência passa, um critério de correção falha, e só uma referência
independente conferida contra força bruta separa os dois.* A frente candidata são os claims
irmãos `C-010` e `C-011` [relato: OP-723, citado no corpo de `OP-724`], e qualquer programa que
use o `compute_ap` "V9 Eisenstein". O custo é baixo: localizar os programas no acervo e rodar
`exato_e_kcrit` com a curva deles. O risco de falsa analogia existe: outro programa pode ter
herdado o nome e não o código. Isto é hipótese, não resultado.

## 9. Propostas

Estão em `outbox/propostas.md`: duas oportunidades do tipo `defeito`. A primeira trata das
regras trocadas no achado 3 de `RC-T-175-r2`; a segunda, do segundo defeito de `compute_ap`.
Não as confirmo.

## 10. Artefatos

`sha256` calculado depois de normalizar `CRLF → LF`: `tr -d '\r' < f | sha256sum`. As tabelas
saíram do executável em modo texto do Windows (CRLF); os códigos já estão em LF.

| arquivo | sha256 (LF) |
|---|---|
| `codigo/np_cm_transition_fix82.cpp` | `33677866a02229246ff85aa956cf62670ffec8bee4be22a1661c88bbc78af0c8` |
| `codigo/exato_e_kcrit.cpp` | `045e5615a2a9567d7a5c23c65593f8b242003e7ee7385c3839244fb4c5b0681b` |
| `codigo/fase2_resumo.js` | `42902fdf89cd5dcc2d40a8a995df62420a52a45064c4aa877215738c9990f108` |
| `codigo/limiares_kcrit.js` | `ab3ab855c748f51ae8f31b15e10699dcdf4befa0e4e1464cc5876d8eb968137d` |
| `codigo/bruto_cinco_primos.cpp` | `33a6e7ba0c8c2b578e72468afe000ca667cb054e118e1f19e87e106e7071d944` |
| `tabelas/saida_original_5138c47a.txt` | `ada743870146170d8f90798a61ff07d4af1a8c0ddd6fc1ad8e447f5c6e1a3d72` |
| `tabelas/saida_fix82.txt` | `21f77903042b3b24d7f89cddaa17e391dc310aa3a52d1e36c399fb67f242c0c6` |
| `tabelas/saida_exato_e_kcrit.txt` | `3eccfd52a6ec2f4328a413b5776a4cf4af769907b867d2e976b5cf23b58dc509` |
| `tabelas/limiares_kcrit_original.txt` | `1384b048dd5310070d95159cb1d7232490c5be518a2cb9da1d5d102339f06007` |
| `tabelas/fase2_resumo_original.json` | `f9caa7dbb8b1cb2d1cf8a5a39672d9c37fe538c3f4a705b2351cdecb207bf1f5` |
| `tabelas/fase2_resumo_fix82.json` | `94fd181ea1579103dccf0074041f89aa79b943a5cb92cde3dd20741f2f207e72` |
| `tabelas/bruto_cinco_primos.txt` | `41c187aae2b732c0ab1699c66c6bf562f6cceea896bf5c92c5f7162a95d8497b` |

`np_cm_transition_fix82.cpp` é o original com três linhas de cabeçalho `research-meta` no topo
e a linha 82 (85 na cópia) trocada. `diff` contra o original mostra só essas duas mudanças.

## 11. Retomada por `agente-1` (2026-09-23T23:53Z) — conferência e dois itens medidos

A claim lease de `agente-3` expirou às 23:00:50Z com as §§0–10 acima escritas e sem transição
(`cat lease/lease.md`; o `despertar` de `agente-1` serviu a ordem como *execução abandonada*).
`agente-1` readquiriu a lease (`lease.js acquire --owner agente-1`, token `8db632c8…`) e
**não reescreveu** as §§0–10: autoria do texto acima é da execução de `agente-3`; o que segue
é de `agente-1`, e é a única coisa que `agente-1` afirma.

**Conferência por reexecução, fora do repositório** (diretório de rascunho próprio):

- os 12 `sha256` da §10 recalculados com `tr -d '\r' < f | sha256sum` conferem todos;
- `sha256sum np_cm_transition.cpp` da cópia congelada (`bundle/arquivos/research/tarefas/T-144/outbox/codigo/`) = `4b31ed53…`;
- recompilados com as mesmas linhas da §2 e reexecutados: `diff` (após `tr -d '\r'`) de
  `saida_original_5138c47a.txt` e `saida_fix82.txt` difere **só** nas duas linhas de tempo
  (`Tempo:` e `Tempo total:`; aqui 30.0s e 34.0s, máquina disputada); `bruto_cinco_primos.txt`
  e `saida_exato_e_kcrit.txt` (`./exato.exe 10000000 200000`, `real 3m39.569s`) saem idênticos;
- `fase2_resumo.js` e `limiares_kcrit.js` rodados sobre a saída reexecutada reproduzem
  `fase2_resumo_original.json`, `fase2_resumo_fix82.json` e `limiares_kcrit_original.txt`
  byte a byte (após `tr -d '\r'`).

**Dois itens que a §3 e a §7 deixaram em juízo/não medidos**, agora por
`node codigo/fase2_mediana_cauda.js tabelas/saida_original_5138c47a.txt` (saída em
`tabelas/fase2_mediana_cauda_original.json`):

| classe | mediana (q > 3) | n | média q ≥ 41 | dp | min | max | n |
|---|---|---|---|---|---|---|---|
| ressonante | 1.405 | 21 | 1.4106 | 0.0111 | 1.395 | 1.433 | 16 |
| não-ressonante | 0.601 | 23 | 0.6002 | 0.0117 | 0.584 | 0.626 | 18 |

- A mediana não-ressonante `0.601` substitui o *"perto de 0.60 [juízo]"* da §3 por número com
  comando. **Não muda a leitura pré-registrada**: o critério foi lido pela média (`0.6307`), e
  trocar de estatística depois do resultado seria reescrever o critério. Continua disparado
  pela cláusula 1 na leitura por média.
- A média com `q ≥ 41` fica em `0.6002` (dentro de `0.60 ± 0.02`). Isso é o teste que a
  anomalia 1 (§6) pedia para separar *"resumo dos q grandes"* de *"outro programa"*, e ele
  aponta para o primeiro: o `0.60` de maio descreve a cauda, não a média de todos os `q`.
- Correção de citação na §6, anomalia 1: `OP-724` (no bundle, linhas 47–48) diz que os
  valores individuais de `q = 41` a `59` ficam entre `0,613` e `0,626`, não que *a média* com
  `q ≥ 41` caia nessa faixa. A média medida é `0.6002`, porque os `q > 59` descem até `0.584`.

| arquivo | sha256 (LF) |
|---|---|
| `codigo/fase2_mediana_cauda.js` | `0ed750a723b2c2311879f6d68ee09886332e0ccadef33de12e523350e878c2cc` |
| `tabelas/fase2_mediana_cauda_original.json` | `c7080536313ae195d676cf903f442b8ef10e59b3c3be0675aa58111027b347bd` |

O estado de execução da §0 fica como está: **critério de morte disparado (cláusula 1, por
média)**, entregue em `resultado_entregue` para que o `revisor-critico` decida a transição
terminal.
