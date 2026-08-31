---
id: CTB-verificacao-cun-assintotica
tipo_documento: avaliacao.red_team
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-06-01
atualizado_em: 2026-08-10
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito, reclassificado
> ou atualizado. Nenhum campo epistemológico foi atribuído no cabeçalho — classificar
> rigor e estado é ato do revisor, não da conversão.
>
> - **origem legada:** `obsidian/labs/crivo_tensorial_bridge/VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md`
> - **digest da origem:** `2bab6b2fd57fb372…`
> - **o original declara:** Status: Auditoria tecnica / Red Team; R1 para a extrapolacao assintotica, R3 condicional mantido so para a cadeia formal ja testada
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: btt_r3_validation.py, btt_cun_investigation.py, fit_ratio_final.py, audit.js; o original qualifica isso — "Status: Auditoria tecnica / Red Team; R1 para a extrapolacao assintotica, R3 condicional m" — não tratar como confirmação limpa

---
# Verificacao CUN Assintotica - 2026-06-01

## Autor

Guilherme Farias Lima

## Status

Auditoria tecnica / Red Team

## Nivel de Rigor

R1 para a extrapolacao assintotica; R3 condicional mantido apenas para a cadeia
formal ja testada em escalas finitas.

## Resultado da Verificacao

Os valores numericos principais do novo relatorio foram reproduzidos, mas a
conclusao "CUN assintoticamente valida para todo k" esta mais forte do que a
evidencia permite.

## Reproduzido

### 1. Validacao R3 local da Ponte BTT

`btt_r3_validation.py` executou com sucesso.

Resumo reproduzido:

```txt
psi(10^6)/10^6 = 0.999587 -> OK
CUN verificada em 19 pontos, k=2..7
erro maximo Parseval = 8.4e-09
Tensorial Cancellation forte falha
status: PASSOU
```

Observacao: a saida atual do script fala em 19 pontos e `k=2..7`, nao 20 pontos
nem `k=2..8` como alguns documentos afirmam.

### 2. Investigacao CUN pequena

`btt_cun_investigation.py` executou com `PYTHONIOENCODING=utf-8`.

Resultado:

```txt
CUN verificada em todos os pontos testados: SIM
Implicacao max|psi| <= k*ln(k)*sqrt(x): SIM
```

### 3. Tabela `x = 5e8`

O binario `cun_arbitrary_k.exe` reproduziu:

```txt
k  V_hat   ratio
2  0.062   0.045
3  0.352   0.107
4  0.908   0.164
5  3.348   0.416
6  5.566   0.518
7  8.168   0.600
8 10.965   0.659
9 13.346   0.675
10 18.541  0.805
```

### 4. Escala extrema `x <= 2e9`

O binario `cun_extreme_scale.exe` reproduziu:

```txt
k=9:
x=1e8   V_hat=14.680 ratio=0.742
x=5e8   V_hat=13.346 ratio=0.675
x=1e9   V_hat=13.762 ratio=0.696
x=2e9   V_hat=13.901 ratio=0.703

k=10:
x=1e8   V_hat=17.322 ratio=0.752
x=5e8   V_hat=18.541 ratio=0.805
x=1e9   V_hat=18.744 ratio=0.814
x=2e9   V_hat=18.459 ratio=0.802
```

### 5. Ajuste de regressao

`fit_ratio_final.py` nao roda no runtime atual por falta de `scipy`, mas o ajuste
foi reproduzido por uma rotina independente usando busca em grade para o modelo
`R(k)=L-c/k^d`.

Resultado reproduzido:

```txt
R(k) = 0.84075054 - 9.27237686 / k^1.892735
RSS = 4.973897e-04
```

Tambem foram reproduzidos:

```txt
L - c/k: RSS = 2.360937e-03
power law: RSS = 2.388142e-02
```

### 6. Auditoria do projeto

`node audit.js` executou e passou:

```txt
PASSOU - 0 avisos, 0 erros
```

## Pontos Fracos ou Nao Validados

### 1. "Assintotico real" nao esta estabelecido para k=10

Para `k=10`:

```txt
q = 6469693230
x_max = 2000000000
```

Logo `x/q ~= 0.31`. Isto ainda esta no regime `x < q`, nao em `x >> q`.
Portanto, a frase de que `k=10` ja confirma o regime assintotico e incorreta.

Para `k=9`:

```txt
q = 223092870
x_max/q ~= 8.96
```

Aqui `x > q`, mas ainda muito longe da condicao declarada na propria proposta:

```txt
x >= q^2
```

### 2. A propria CUN da proposta e formulada para `x >= q^2`

`PROPOSTA.md` define CUN como:

```txt
Para q = P_k# e x >= q^2:
V_hat(k,x) <= k ln k
```

Mas os novos pontos extremos nao satisfazem isso para `k=9,10`:

```txt
k=9:  q^2 ~= 4.98e16  >> 2e9
k=10: q^2 ~= 4.19e19  >> 2e9
```

Assim, os dados ajudam a explorar a tendencia, mas nao validam a CUN no dominio
formal declarado.

### 3. O ajuste `L = 0.8408` e subdeterminado

O modelo `R(k)=L-c/k^d` tem 3 parametros ajustados em apenas 6 pontos
(`k=4..9`). Ele ajusta bem, mas nao prova limite.

Teste leave-one-out independente mostrou instabilidade:

```txt
removendo k=4: L ~= 1.147
removendo k=5: L ~= 0.907
removendo k=9: L ~= 0.799
```

Logo, o valor `L=0.8408` deve ser registrado como ajuste exploratorio, nao como
limite assintotico determinado.

### 4. A afirmacao "crossover nunca ocorre" nao esta provada

Os dados refutam a extrapolacao simples de lei de potencia que previa falha ja
em `k ~= 12`, mas nao refutam matematicamente toda possibilidade de crossover
em `k` maior.

Forma rigorosa:

```txt
A extrapolacao divergente baseada nos dados sub-assintoticos foi enfraquecida/refutada como modelo preferencial.
```

Forma forte demais:

```txt
CUN e assintoticamente valida para todo k; crossover nunca ocorre.
```

### 5. Tensao com Hooley

O documento diz que Hooley sugere limite `1.0`, enquanto o fit empirico sugere
`0.8408`. Isso nao e uma contradicao fatal, mas significa que o fit nao deve ser
tratado como confirmacao teorica forte. No maximo, ele sugere que as escalas
testadas ainda estao abaixo do limite assintotico previsto por heuristicas
classicas ou que a normalizacao nao coincide exatamente com o objeto de Hooley.

## Avaliacao Critica

**O que funciona:** os calculos numericos principais foram reproduzidos; a
extrapolacao de lei de potencia divergente ficou menos plausivel; a CUN segue
sem contraexemplo nos pontos testados.

**Ponto fragil:** a promocao para validade assintotica geral nao esta sustentada,
porque `k=10` ainda tem `x < q`, `k=9,10` nao chegam perto de `x >= q^2`, e o
fit usa poucos pontos.

**Isso invalida tudo?** Nao. Invalida apenas as frases definitivas. O resultado
continua util como evidencia experimental R1/R2 de que a hipotese de falha em
`k >= 12` era provavelmente artefato de extrapolacao ruim.

## Status Final

```txt
[VALIDACAO]
hipotese: A extrapolacao original de falha CUN em k>=12 e sustentada pelos dados.
resultado_obtido: modelo de potencia tem ajuste ~48x pior que modelo convergente nos pontos k=4..9.
status: REFUTADO COMO MODELO PREFERENCIAL
nivel_rigor: R1/R2
```

```txt
[VALIDACAO]
hipotese: CUN e assintoticamente valida para todo k com limite R(k)->0.8408.
resultado_obtido: dados reproduzidos ate k=10, x<=2e9; ajuste L=0.8408 reproduzido, mas com 6 pontos e fora do dominio x>=q^2 para k=9,10.
status: INCONCLUSIVO
nivel_rigor: R1
```

```txt
[VALIDACAO]
hipotese: Ponte BTT condicional local esta correta sob CUN + C-003.
resultado_obtido: btt_r3_validation.py passou; Parseval exato; CUN testada em 19 pontos; cadeia algebrica correta.
status: PASSOU NO ESCOPO TESTADO
nivel_rigor: R3 condicional local
```

## Red Team

**Hipotese avaliada:** CUN nao falha assintoticamente.

**Possivel contraexemplo:** ainda nao testado para `k>=11` nem no dominio
formal `x>=q^2` para `k=9,10`.

**Risco de artefato:** medio; ajuste de 3 parametros em 6 pontos.

**Risco de benchmark injusto:** baixo para reproduzir os pontos numericos; medio
para inferir limite assintotico.

**Metrica mede o avanco real?** Parcial. `V_hat/(k ln k)` e relevante, mas a
escala `x/q` precisa ser controlada.

**Conclusao:** manter como evidencia exploratoria forte contra a extrapolacao
divergente, mas nao promover a validade assintotica global.

## Proximo Passo

1. Atualizar a linguagem dos documentos para:
   - "refuta a extrapolacao de potencia como modelo preferencial";
   - "CUN permanece sem contraexemplo no escopo testado";
   - evitar "CUN provada/confirmada para todo k".
2. Calcular pelo menos `k=10` em `x > q`, se viavel.
3. Fazer fit com modelos teoricamente motivados incluindo `log q / (k log k)`.
4. Reportar `x/q` e `x/q^2` em todas as tabelas.
