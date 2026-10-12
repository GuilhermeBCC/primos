---
id: T-089:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-089
ator: agente-2
estado_execucao: passou
rigor_alcancado: R2
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# T-089 — resultado

## 0. Resposta em uma linha

Com a grade de alpha alargada para cobrir `[-0.3, +1.5]`, o `theta` RAW dos dois programas a 10⁹
**para num mínimo interior**: `1.3948` (`m2_ec_fast.cpp`) e `1.3950` (`m2_ec_logdetrend.cpp`),
cerca de `0.605` em alpha abaixo do extremo novo. Os valores históricos `1.100` e `1.200` eram o
teto da grade antiga de cada programa, e não mínimos. O critério de morte **não disparou** em
nenhuma das duas leituras.

## 1. Pré-registro

Escrito antes de compilar qualquer variante, em `tabelas/preregistro.txt`, sha256 (LF)
`c63c401a…0629` (impresso por `codigo/alargar.js`, em `tabelas/alargar_saida.txt`). Resumo:

- **Hipótese:** se o RAW histórico é artefato do teto da grade, então, com o domínio alargado, o
  alpha* RAW sai de `0.6000` (fast) e de `0.7000` (logdetrend);
- **Critério de morte (da tarefa):** morre se os dois devolverem `theta` RAW igual a `1.100` e
  `1.200` até a terceira casa. Ele é comparado nas **duas** leituras, truncar e arredondar;
- **Escolha de grade (declarada antes de rodar):** mantive o **passo e a origem** do reticulado de
  cada programa e só estendi o intervalo do índice. Assim a grade antiga é **subconjunto exato** da
  nova. A alternativa, manter o número de pontos, tiraria `alpha = 0.6` da grade do fast (o índice
  seria `1499.5000`, conforme `alargar_saida.txt`);
- **Rigor pretendido:** R2.

## 2. O que rodou

Ambiente: Windows 11 Home, Git-Bash, 12 núcleos (`nproc`), `g++ (MinGW-W64 x86_64-ucrt-posix-seh,
r7) 15.2.0` (`g++ --version`), linha de compilação do cabeçalho de cada fonte
(`g++ -O3 -march=native -std=c++17 ... -lm`).

Fontes: cópias congeladas do bundle `bundle:5e5ac37f`. O sha256 foi conferido pelo próprio
`alargar.js`, que aborta se não bater: fast `4a367ad3…8e7e`, logdetrend `bcedb551…547a`.

As alterações vêm de `codigo/alargar.js`. Cada troca exige exatamente uma ocorrência, e o `diff`
contra a fonte congelada mostra **uma linha** por programa:

| programa | linha | antes | depois | alpha coberto (`alargar_saida.txt`) |
|---|---|---|---|---|
| fast | `:273` | `for(int t=0;t<3000;t++)` | `for(int t=-375;t<=6373;t++)` | `[-0.30003, 1.50003]`, 6749 pts, passo `2.6676e-4` |
| logdetrend | `:261` | `for(int ti=0;ti<4000;ti++)` | `for(int ti=0;ti<=7199;ti++)` | `[-0.30000, 1.50020]`, 7200 pts, passo `2.5006e-4` |

As variantes de 10⁶ trocam também `MAX_P` (`1000000000LL` → `1000000LL`), e nada mais.
`codigo/compilar-e-rodar.sh` regenera tudo.

## 3. Ground truth e controle — antes de ler o resultado

| variante | `Total:` | tabelado | RAW | confere |
|---|---|---|---|---|
| `fast_orig6` (grade original, 10⁶) | `78498` | π(10⁶)=78498 | `α=0.6000 → θ=1.1000 (CV=0.9442)` | sim; reproduz RC-T-087 |
| `log_orig6` (grade original, 10⁶) | `78498` | idem | `1.2000 0.6825` | sim; reproduz RC-T-087 |
| `fast_largo9` (10⁹) | `50847534` | π(10⁹)=50847534 | — | sim |
| `log_largo9` (10⁹) | `50847534` | idem | — | sim |

Fontes: `tabelas/saida_fast_orig6.txt`, `saida_log_orig6.txt`, `saida_fast_largo9.txt` e
`saida_log_largo9.txt`, nas linhas `Total:` e `RAW`. Os dois programas a 10⁹ também imprimem
`S2=6433402.87`, igual a T-087.

## 4. Medição

| programa | escala | grade | alpha* RAW | theta RAW | CV | extremo superior da grade |
|---|---|---|---|---|---|---|
| fast | 10⁹ | original (T-087) | `0.6000` | `1.1000` | `1.6210` | `0.6000` — **no teto** |
| fast | 10⁹ | alargada | `0.8948` | **`1.3948`** | `0.2599` | `1.50003` — **interior** |
| logdetrend | 10⁹ | original (T-087) | `0.7000` | `1.2000` | `1.3723` | `0.7000` — **no teto** |
| logdetrend | 10⁹ | alargada | `0.8950` | **`1.3950`** | `0.2587` | `1.50020` — **interior** |
| fast | 10⁶ | alargada | `0.8486` | `1.3486` | `0.1689` | interior |
| logdetrend | 10⁶ | alargada | `1.3490 − 0.5` | `1.3490` | `0.1679` | interior |

As linhas "original a 10⁹" vêm de `T-087/outbox/tabelas/saida_m2_ec_*.txt`, congeladas no bundle.
As outras vêm das saídas desta tarefa em `tabelas/`. Distância do mínimo ao extremo novo:
`0.60523` (fast) e `0.6052` (log), calculada por `node -e` sobre os valores impressos.

O mínimo é o argmin **global** sobre uma grade exaustiva. Ele não está no extremo e fica a mais de
2000 passos dele. Com a grade antiga contida na nova, o argmin só pode ter mudado porque há pontos
**novos** com CV menor, e é isso que aconteceu nos dois programas.

**Concordância entre os dois programas:** com a grade original, os RAW diferiam em `0.1000`. Essa
diferença era só a diferença entre os tetos. Com a grade alargada, a diferença é `0.0002`
(`1.3950 − 1.3948`), menor que um passo de grade de qualquer um dos dois.

### 4.1 Controle: os mínimos interiores antigos não se moveram

| quantidade | T-087 (grade original, 10⁹) | T-089 (grade alargada, 10⁹) |
|---|---|---|
| fast DETRENDED | `α=0.3938 → 0.8938 (CV 0.6859)` | `α=0.3938 → 0.8938 (CV 0.6859)` |
| log LINEAR | `0.8934 0.6770` | `0.8934 0.6770` |
| log LOG | `0.5466 0.3949` | `0.5466 0.3949` |
| log LOGFIT | `0.6284 1.1165` | `0.6284 1.1165` |

Os valores são idênticos nas quatro casas impressas, como prevê uma grade antiga contida na nova
quando o mínimo antigo já era interior. Isso também mostra que a alteração não mexeu em mais nada.

## 5. Critério de morte

Conta feita por `node -e`, com truncamento e arredondamento a 3 casas:

| programa | medido | histórico | truncar | arredondar |
|---|---|---|---|---|
| fast | `1.3948` | `1.100` | `1.394` x `1.100` → diferentes | `1.395` x `1.100` → diferentes |
| logdetrend | `1.3950` | `1.200` | `1.395` x `1.200` → diferentes | `1.395` x `1.200` → diferentes |

**Não disparou**, e as duas leituras concordam, de modo que aqui a ambiguidade de redação que
pesou em T-087 não decide nada.

## 6. Anomalia, reportada antes de interpretar

- **Esperado:** pela narrativa histórica ("o detrending baixou theta"), que o CV do RAW no seu
  mínimo fosse **maior** que o do detrended;
- **Observado:** com a grade alargada, o CV no mínimo RAW (`0.2599` fast, `0.2587` log) é **menor**
  que o do DETRENDED/LINEAR (`0.6859`, `0.6770`) e que o do LOG (`0.3949`), a 10⁹. A 10⁶ também:
  RAW `0.1689`/`0.1679` contra LINEAR `0.7591`/`0.7502`;
- **Por que é estranho:** por esse critério interno (o CV entre janelas que o próprio minimizador
  usa), a série **sem** detrend mostra a escala de potência mais estável. Isso inverte a leitura
  "RAW: drift domina";
- **Teste que separaria bug de fenômeno:** não rodei, porque está fora do escopo. Seria imprimir o
  perfil CV(alpha) inteiro e conferir que a bacia RAW é suave e única, e medir se o theta RAW se
  move com a escala. Pela tabela da §4, de 10⁶ para 10⁹ ele subiu de `1.349` para `1.395`. Uma
  grandeza que se move assim com X não se lê como constante (papel §4). **Não interpreto nada
  disso**, e nada aqui autoriza ler `1.395` como expoente com significado aritmético. `C-108`
  (REGISTRY:110) já registra que esse estimador mede variância trivial diagonal.

## 7. Estado de execução e rigor

- **Estado:** `passou`. A execução cumpriu o pré-registro: ground truth conferido nas quatro
  variantes medidas, controle de grade original reproduzido, as duas corridas a 10⁹ terminadas, e
  o critério de morte avaliado nas duas leituras. Isso **não** é hipótese provada nem claim
  confirmado;
- **Rigor:** R2. Uma realização determinística por programa e por escala. Não houve variação de
  janelas, de amostragem nem de critério de CV.

## 8. Limitações e fora de escopo

1. O mínimo é o argmin numa grade finita de passo `~2.5e-4`, a resolução da grade. Não refinei
   localmente nem publiquei o perfil CV(alpha);
2. Duas escalas só (10⁶ e 10⁹), e só a 10⁹ é objeto da tarefa. Houve uma configuração de janelas
   e uma de amostras por programa;
3. "Mínimo interior" quer dizer interior a `[-0.3, +1.5]`. Não há afirmação sobre alpha fora desse
   intervalo, embora a grade nova já tenha chegado a mais de 0.6 além do mínimo;
4. Fora de escopo e não atravessado: nada sobre `C-013` medir GRH, nem sobre `Σa_p/√p` ser a soma
   certa (`R-09` a retrata). Esta tarefa mede o artefato do minimizador.

## 9. Tempo e máquina

Medido no início das corridas a 10⁹ (`Get-CimInstance`, `inicio9.txt` no scratchpad): carga de CPU
`4` %, `12,37` GB livres. Parede: `34m16.9s` e `34m17.1s` (`time`), em paralelo. `Tempo total:`
impresso: `2056.3s` e `2056.4s`. **A razão CPU somada / parede não pôde ser medida:** o `time` do
MSYS reporta `user 0m0.000s` para um `.exe` nativo, então ela fica ausente e não estimada. É tempo
de uma sessão só, não denominador para outra tarefa.

## 10. Fonte de cada número

- `tabelas/saida_fast_largo9.txt`, `tabelas/saida_log_largo9.txt`: stdout verbatim a 10⁹ com grade
  alargada;
- `tabelas/saida_{fast,log}_{orig6,largo6}.txt`: stdout verbatim a 10⁶;
- `tabelas/alargar_saida.txt`: sha256 das fontes e variantes, extremos e passos de grade;
- `tabelas/preregistro.txt`: pré-registro;
- bundle: `T-087/outbox/tabelas/saida_m2_ec_*.txt` (grade original a 10⁹) e `RC-T-087` (grade
  original a 10⁶).

## 11. A estrutura abstrata se aplica a outra frente?

**Sim.** Estrutura: *um minimizador por grade cujo argmin cai no extremo do domínio publica a
borda como se fosse medição; alargar o domínio com a grade antiga contida na nova separa artefato
de mínimo de forma barata e verificável (os mínimos interiores antigos reaparecem bit-idênticos).*
Frentes candidatas: qualquer `theta` ou expoente por varredura de CV em grade fixa no acervo
(por exemplo `m2_ec_detrended.cpp`, citado em T-087 §8, que não está neste bundle). Custo: uma
linha por programa mais uma recorrida. Risco de falsa analogia: o teste só diz se o mínimo é
interior; não diz se a grandeza minimizada mede algo, que é o que §6 deixa aberto. Transferência
gera hipótese, não prova.
