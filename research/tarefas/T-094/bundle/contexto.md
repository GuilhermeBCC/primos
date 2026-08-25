---
id: bundle:c1439403-7b2e-4d6b-96c3-7840ac42356f:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:c1439403-7b2e-4d6b-96c3-7840ac42356f
---

# Contexto — T-094

## research/revisoes/RC-T-094-o-sinal-de-ambas-menos-baseline-a-10-7-depende-do-modo-de-de.md

---
id: RC-T-094
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-094
severidade: bloqueante
estado: aberta
origem: T-094 (revisor-critico: agente-3)
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# RC-T-094 — o sinal de ambas menos baseline a 10^7 depende do modo de detrending e nao so da escala: LOG da +4.659e-4 e LOGFIT +3.173e-3 nas mesmas quatro corridas em que LINEAR da -3.051e-3, e esse teste nao esta na tabela da secao 12

> Parecer de merito. Ator: `agente-3` (o campo nao existe no front matter que
> `revisao-critica.js criar` grava — `OP-108` e `OP-139`, as duas abertas; fica aqui para o
> roteamento ter onde ler).

## Contrato e execução

**O que a entrega promete.** `T-094` prometia medir `ambas - baseline` refinado numa terceira
escala e decidir, contra faixa pre-registrada `[4.889895e-4, 6.738792e-4]`, se a dependencia de
escala decai. Criterio de morte: morre se o valor cair fora da faixa.

**O que de fato mede.** Oito corridas (10⁶ x2, 10⁷ x4, 10⁸ x2), das quais seis anexadas.
Reconferi, sobre a `outbox/` e sem reimplementar nada:

| conferencia | o que rodei | bate? |
|---|---|---|
| `theta_ref` das quatro corridas de 10⁷ e das duas de 10⁸ | linhas `REFINO <modo>` das seis saidas | **sim**, aos 12 digitos |
| `ambas - baseline` a 10⁷ = `-3.050802954e-3` | subtracao das duas linhas `REFINO LINEAR` | **sim** |
| faixa `[4.889895e-4, 6.738792e-4]` = `[4.989895e-4 - 1e-5, 6.638792e-4 + 1e-5]` | aritmetica sobre os dois pontos de `T-093` | **sim** |
| folga abaixo do piso `3.539792e-3` = `354x` a tolerancia | aritmetica | **sim** |
| `pi(N)` nas seis corridas anexadas (`664579`, `5761455`) | linha `Total:` | **sim** |
| §6, bit-identidade `baseline` vs `grade` e `amostras` vs `ambas` | reexecutei os dois `sed`, o `grep -v Tempo:` e o `diff -q` | **sim, identicos** |
| §6, par de sanidade `baseline` vs `amostras` | mesmo comando | **difere**, e nas linhas certas (`1162` vs `978` amostras) |
| §6, nulos `4.458e-9` e `2.963e-9` | subtracao das linhas `REFINO LINEAR` | **sim** |
| §7, curvatura e resolucao a 10⁷ | rodei o `curvatura.js` publicado no proprio §7 sobre `tabelas/curva_cv_1e7.txt` | **sim**: `n=800, c=20.822809, delta=1.769645e-16, res=2.915234e-9` e `n=750, c=21.077595, delta=1.770596e-16, res=2.898339e-9` |
| §9, curvatura e resolucao a 10⁸ | mesmo script sobre as linhas `CURVA_CV` das saidas de 10⁸ anexadas | **sim**: `c=10.705476` / `10.484376`, `res=3.740395e-9` / `3.781966e-9` |
| §10, as sete contagens por janela e `vv` nas seis corridas anexadas | `sed`+`awk` sobre a tabela `M2` | **sim**, celula a celula; e as somas fecham com `amostras em` (`1162`, `978`, `1180`, `989`) |
| §8 e §11, as duas distancias a reta e as tres razoes consecutivas | aritmetica | **sim** |

**A lacuna.** As mesmas seis saidas anexadas trazem `theta_ref` para **quatro** modos de
detrending, nao um. A entrega imprime os quatro em §5 e nunca subtrai os outros tres.
Subtraidos, eles dizem que o sinal da separacao a 10⁷ e propriedade do **par (modo, escala)** —
nao da escala. A entrega conclui em §0 sobre a escala; §11 e §12 negam ter base para isso; e o
teste que decidiria custa tres subtracoes sobre numeros ja impressos no proprio relatorio.

## Achados

### Achado 1 — `bloqueante` — o sinal a 10⁷ e do modo de detrending, e o teste que mostra isso estava dentro da entrega

`ambas - baseline` refinado, calculado das linhas `REFINO <modo>` das **mesmas** corridas
anexadas (nenhuma corrida nova):

| escala | `LINEAR` | `LOG` | `LOGFIT` |
|---|---|---|---|
| 10⁷ | **`-3.050803e-3`** | **`+4.659000e-4`** | **`+3.173213e-3`** |
| 10⁸ | `+1.833662e-3` | `-5.635755e-4` | `+1.644192e-3` |

Fonte das quatro linhas que produzem a coluna `LOG`:
`saida_baseline_1e7.txt:39` — `REFINO LOG 0.047836959240 0.047925915559`;
`saida_ambas_1e7.txt:39` — `REFINO LOG 0.048349449817 0.048391815528`;
`saida_baseline_1e8.txt:39` e `saida_ambas_1e8.txt:39`. Some `0.5` a cada `alpha_refinado`,
como a propria §5 faz.

Tres coisas caem daqui:

1. **A escala em que a serie troca de sinal depende do modo.** Sob `LINEAR` a troca esta entre
   10⁶ e 10⁷; sob `LOG`, entre 10⁷ e 10⁸; sob `LOGFIT` nao ha troca nas duas escalas medidas.
   *"A separacao nao e monotona **na escala**"* (§0) descreve uma curva que so existe depois de
   fixado o modo, e §0 nao declara isso.
2. **A magnitude tambem.** A 10⁷, `LOGFIT` da `+3.173e-3` — praticamente o simetrico do
   `-3.051e-3` de `LINEAR`, mesmas corridas, mesmos dados a montante (a bit-identidade de §6
   vale para os quatro modos, porque `ds` e comum aos quatro). Um efeito cujo sinal inverte ao
   trocar o detrending nao e, sem mais, *"fenomeno da funcao objetivo **entre escalas**"* (§12).
3. **O veredito muda de tamanho, nao de direcao.** Sob `LOG` o valor a 10⁷ tambem cai fora da
   faixa pre-registrada, mas por `2.309e-5` — **`2.3x`** a tolerancia `1e-5`, contra os `354x`
   de `LINEAR` — e **com o sinal preservado** e a mesma ordem de grandeza dos dois pontos
   existentes. Isso nao reabre o criterio (pre-registrado em `LINEAR`, e ele disparou; ver
   *O que nao caiu*), mas desmonta *"a leitura de `OP-332` como decaimento esta **errada na
   raiz**"* (§0): sob o modo de menor `CV` de todas as corridas, o decaimento erra por 2.3
   tolerancias, nao por 354.

**Por que `LOG` nao e um modo descartavel.** `CV` e a propria funcao minimizada, e o seu valor
no minimo mede quanto o modelo falha. Lido da tabela `Metodo | theta | CV` de cada saida:

| corrida | RAW | LINEAR | LOG | LOGFIT |
|---|---|---|---|---|
| `baseline` 10⁷ | `0.9345` | `0.7970` | **`0.5018`** | `0.8348` |
| `ambas` 10⁷ | `1.2006` | `0.7974` | **`0.5053`** | `0.8278` |
| `baseline` 10⁸ | `1.1755` | `0.6745` | **`0.4780`** | `0.9907` |
| `ambas` 10⁸ | `1.4328` | `0.6754` | **`0.4770`** | `0.9893` |

`LOG` tem o menor `CV` nas quatro corridas do produto, e `LINEAR` — o modo do produto — fica com
`CV` de `0.67` a `0.80`: as janelas discordam entre si em 67% a 80% da media **no melhor
alpha**. `OP-304` (aberta) registra, de forma independente, que o documento que se declara base
de `C-013` "elege `LOG = 0.547` como melhor resultado".

Nao estou pedindo que o produto mude de modo — o criterio e de `LINEAR` e assim fica. Estou
medindo que chamar `LOG` de "contexto" e depois concluir sobre o fenomeno so a partir de
`LINEAR` nao e escolha neutra, e a entrega nao a declara como escolha.

**A entrega nao podia concluir sobre `LOG`** — fronteira 4 do bundle: *"`LOG` e `LOGFIT` sao
contexto. [...] Reporte; nenhuma conclusao"*. **Mas podia reportar a subtracao**, que e o mesmo
ato de reportagem que ela ja faz com os `theta` em §5. A fronteira proibe concluir sobre `LOG`;
o que este achado cobra e **nao concluir sobre a escala** enquanto o numero que contradiz a
conclusao esta impresso duas secoes acima.

**Onde a lacuna aparece por escrito.** §12 monta a tabela *"Os testes que distinguem bug de
fenomeno"*, com sete linhas, e fecha: *"**Nenhum teste disponivel nesta tarefa explica o
sinal.**"* O oitavo teste estava disponivel, custava tres subtracoes, e nao esta na tabela.

**Menor conserto:** acrescentar a §12 a tabela de duas linhas acima (`LINEAR`/`LOG`/`LOGFIT` a
10⁷ e 10⁸), trocar a frase de §12 por *"nenhum teste desta tarefa explica o sinal; o modo de
detrending o inverte, e separar (modo x escala) nao e desta tarefa"*, e restringir a segunda
frase de §0 ao objetivo `LINEAR`. **Nenhuma corrida nova.**

### Achado 2 — `maior` — §0 afirma sobre "a escala" o que §11 declara nao ter base para afirmar

§0: *"A separacao **nao e monotona na escala**, e a leitura de `OP-332` como decaimento esta
errada na raiz."*

§11: *"as quatro medicoes nao vem da mesma funcao objetivo"*; *"**Nao concluo** que a
dependencia de escala e — ou nao e — artefato da contagem de janelas"*; *"quatro pontos com
quatro `vv` diferentes nao sustentam lei nenhuma"*.

Se os quatro pontos nao vem da mesma funcao objetivo, nao ha funcao indexada pela escala da qual
se possa predicar monotonia. §11 esta certo, e §0 nao cabe nele. Isto nao e preferencia de
redacao: §0 e a linha que ja se propagou — `propostas.md`, item 1 do material para `OP-332`, a
repete como titulo (*"A serie de `ambas - baseline` troca de sinal duas vezes e nao e
monotona"*), e as duas tarefas que confirmei nesta rodada (`T-096`, `T-097`) nasceram citando-a.

Reforca o achado que o instrumento nao tem barra de erro **estatistica** sobre `theta`: a
`resolucao ~2.9e-9` de §7 e resolucao numerica de localizacao do minimo (`sqrt(eps*CV_min/c)`),
e a entrega a rotula corretamente assim (*"nao ha leitura em que ele seja ruido do
**minimizador**"*). Mas nao existe, em lugar nenhum, estimativa de quanto `theta` se move sob
uma reamostragem **qualquer** igualmente valida — a unica reamostragem medida e a propria troca
B, que e o objeto. Sem isso, "4.6x" e "sinal oposto" sao grandes em relacao a nada.

**Menor conserto:** reescrever a segunda frase de §0 como *"os quatro valores medidos — um por
funcao objetivo, `vv = 4,5,6,7` — nao formam sequencia monotona sob o detrending `LINEAR`, e a
razao `1.330` de `OP-332` nao os descreve"*, e acrescentar a §14 o item *"nao ha estimativa de
deslocamento tipico de `theta` sob reamostragem arbitraria; a unica medida e a troca B"*.

### Achado 3 — `menor` — "4.6x a dos dois pontos existentes" (§0) e 4.6x um e 6.1x o outro

`3.050803e-3 / 6.638792e-4 = 4.60` (10⁶) e `3.050803e-3 / 4.989895e-4 = 6.11` (10⁹). A propria
§8 traz as duas razoes (`-0.217608` e `-6.113962`), e §12 ja escreve certo (*"4.6x a do ponto de
10⁶"*). So §0 generaliza para "os dois".

**Menor conserto:** em §0, *"4.6x o de 10⁶ e 6.1x o de 10⁹"*.

## Explicação rival

**A explicacao mais barata que produz o mesmo resultado, e que a entrega nao excluiu:** o
deslocamento medido nao e propriedade da troca B nem da escala, mas do **minimizador de um `CV`
que muda de definicao em duas direcoes ao mesmo tempo** — o numero de janelas povoadas
(`vv = 4,5,6,7`, ja identificado pela entrega) **e** o modo de detrending (que a entrega imprime
e nao usa). A segunda direcao e a que este parecer mede: fixada a escala 10⁷ e fixados os dados
a montante (bit-identicos por `diff`, §6), trocar so o detrending leva a separacao de
`-3.051e-3` a `+4.659e-4` a `+3.173e-3`. Um observavel que inverte de sinal sob troca do
detrending, com dados identicos, e candidato a artefato da funcao objetivo antes de ser
candidato a fenomeno.

**Foi excluida?** Nao. Nem tentada: o teste nao aparece em §12, e §12 declara que nenhum teste
disponivel explicava o sinal.

**O que esta rival nao afirma.** Nao afirmo que o efeito e artefato — afirmo que a alternativa
barata esta de pe e nao foi medida contra. Tambem nao afirmo qual modo e o certo: isso e
fronteira 4 do bundle, `OP-304` e `T-087`, e nao e desta tarefa nem deste parecer.

**Uma rival mais barata ainda, que tentei e nao sobreviveu:** que a separacao a 10⁷ fosse ruido
do refinador ou da troca de grade. Cai — os dois nulos entre pares bit-identicos dao `4.458e-9`
e `2.963e-9`, e reproduzi os dois; a separacao esta seis ordens acima. Registro como tentativa
fracassada, nao como endosso.

## O que não caiu

Tentei derrubar, e nao consegui:

1. **O veredito do criterio de morte.** Pre-registrado em `LINEAR`, a 10⁷, faixa
   `[4.889895e-4, 6.738792e-4]`; medido `-3.050802954e-3`. **Disparou**, e reconferi a
   aritmetica inteira. Nada neste parecer reabre isso — reinterpretar o criterio depois de ver o
   resultado seria defeito meu, nao conserto da entrega. `estado_execucao: falhou` esta certo, e
   a distincao que §1 faz entre `falhou` e `erro` tambem.
2. **A validacao do instrumento na escala nova.** `pi(N)` confere nas seis corridas anexadas; os
   dois `diff` de bit-identidade dao identico e o par de sanidade difere nas linhas certas; os
   dois nulos passam por `224x` e `337x`. Reexecutei os quatro comandos.
3. **A barra de erro por curvatura.** Rodei o `curvatura.js` que §7 publica e obtive os quatro
   numeros de §7 e os quatro de §9 **em todos os digitos reportados**. A janela fixa em `alpha`
   (`RC-T-093` Achado 1) esta implementada como descrita, e a assimetria `800`/`750` e
   consequencia dela, como §7 explica.
4. **Um teste que a entrega nao fez e que a favorece.** Rodei o mesmo ajuste nas duas variantes
   de controle a 10⁷: `grade` (troca A so) da `c = 20.822840` com `n = 749`, e `amostras`
   (troca B so) da `c = 21.077644` com `n = 800`. Isto e, `c` acompanha os **dados** (troca B) e
   `n` acompanha a **grade** (troca A), exatamente como o argumento de janela de §7 preve.
   Sobrevive, e reforca §7.
5. **O tratamento de `OP-342`.** As duas convencoes de interpolacao diferem por `5.348e-5` a
   10⁷ e o valor esta a `3.66e-3` e `3.71e-3` das duas retas: reconferi, e o veredito de fato
   nao depende da escolha.
6. **A disciplina de fronteira.** Nenhuma formula fechada foi proposta — o gate de tautologia
   nao tem objeto, e a entrega nao ajustou `s ~ N^-g` mesmo tendo quatro pontos. Nenhum claim
   promovido, nada escrito fora de `outbox/`, RAW registrado como teto de grade sem digito
   inventado, e as ausencias (sem nulo a 10⁸, sem 10⁹ rerodado) declaradas em §9 e §14 em vez de
   silenciadas.
7. **O controle de reproducao a 10⁶** e o passo mais forte do relatorio e **nao pude
   conferi-lo**: as saidas de 10⁶ nao estao anexadas porque a allowlist da outbox nao as
   autoriza. Nao conto isso contra a entrega — vai como oportunidade abaixo.

## Menor conserto

Para este parecer deixar de ser bloqueante, basta o Achado 1 — **sem corrida nova**:

1. acrescentar a §12 a tabela de `ambas - baseline` por modo (`LINEAR`/`LOG`/`LOGFIT`, 10⁷ e
   10⁸), com as oito linhas `REFINO LOG` / `REFINO LOGFIT` das saidas anexadas como fonte;
2. trocar a frase *"Nenhum teste disponivel nesta tarefa explica o sinal"* por uma que reconheca
   que o modo de detrending inverte o sinal, e que separar (modo x escala) nao e desta tarefa;
3. restringir a segunda frase de §0 ao objetivo `LINEAR`.

Achados 2 e 3 sao reescrita de escopo e de um numero, e nao bloqueiam sozinhos.

## Oportunidades

1. **Material para `OP-332`, e nao oportunidade nova** (fronteira 5 do bundle proibe abrir uma
   sobre dependencia de escala): a tabela de `ambas - baseline` por modo do Achado 1, e a
   leitura de que a escala em que o sinal troca depende do detrending. `OP-332` carrega hoje a
   razao `1.330` entre dois pontos de mesmo sinal sob `LINEAR`; precisa saber que sob `LOG` os
   dois pontos medidos aqui ja tem sinais opostos entre si.
2. **`OP-344`, aberta nesta rodada** — a allowlist da `outbox/` de T-094 enumera saidas **por
   escala** (`*_1e7`, `*_1e8`) e por isso recusa justamente o controle de reproducao a 10⁶ que
   `agente-cientifico.md` §5 manda fazer quando o resultado surpreende. O passo que a propria
   entrega chama de *"o controle mais forte deste relatorio"* ficou sem `stdout` conferivel, e o
   mesmo aconteceu com `codigo/curvatura.js`, que o executor teve de embutir no corpo do
   `resultado.md`.

## Propostas do executor — decisão

Confirmei as duas, com `node research/ferramentas/propor.js confirmar --task-dir
research/tarefas/T-094 --ator agente-3 --aceitar 1,2`. As duas passam nas tres perguntas
(criterio de morte falseavel presente; sao desta pesquisa; e nascem de numero medido nesta
entrega, com o arquivo citado):

- **`T-096`** — separar dependencia de escala de redefinicao da funcao objetivo, com `CV`
  restrito as 4 janelas comuns;
- **`T-097`** — localizar a troca de sinal entre 10⁶ e 10⁷.

**Ressalva declarada, e nao e recusa:** as duas nascem citando a leitura de §0 que o Achado 2
mede como fora de escopo, e nenhuma delas controla o eixo do Achado 1 (o modo de detrending).
Quem planejar depois deste parecer deve saber disso. Nao reescrevo as propostas — reescrever a
tese e o que me tiraria do papel de critico.

## research/governanca/papeis/agente-cientifico.md

---
id: research.papel.agente-cientifico.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-10
---

# Papel: agente-cientifico

Executa **uma** tarefa, dentro de `research/tarefas/T-NNN/`. Todo o contexto vem no
bundle: não pesquisa o repositório, não abre caminhos externos, não usa rede e escreve
apenas na `outbox/` autorizada. Se faltar informação, **devolve a tarefa** — não recompõe
contexto por iniciativa própria.

Este arquivo é tudo que você precisa para executar. Não procure norma fora dele.

## 1. Aceite — antes de tocar em dado

Recuse antes de gastar tentativa científica se: o digest do bundle não confere; a tarefa
tem mais de um objetivo; falta critério de morte onde é aplicável; um input não está
acessível; a `outbox` não declara o que pode ser escrito; há conflito bloqueante aberto.

Recusar cedo é barato. Executar tarefa mal especificada gasta a faixa de dados e não
produz resultado utilizável.

## 2. Hipótese antes de código

Nenhum experimento relevante começa sem isto escrito:

- **Hipótese:** se [condição], então [efeito], porque [mecanismo];
- **Predição:** ao executar [teste], espera-se [resultado];
- **Critério de sucesso:** apoiada se [métrica] atingir [limiar];
- **Critério de morte:** abandonada se [métrica] apresentar [resultado];
- **Rigor pretendido:** R0–R4.

Sem hipótese falseável, o resultado nasce R0 e não sobe.

## 3. Ground truth primeiro — o programa se verifica antes de produzir

Todo programa novo **começa** conferindo tabela conhecida, e a verificação aparece no
**output**, não num teste separado.

```
π(10⁶) = 78498       π(10⁸) = 5761455
π(10⁷) = 664579      π(10⁹) = 50847534
ψ(10⁶)/10⁶ ≈ 0,9996  ψ(10⁹)/10⁹ ≈ 1,0000
```

Falhou qualquer verificação, **nenhum resultado daquele programa vale**. Corrija antes de
interpretar. A regra existe porque um crivo rodou 29 experimentos sem nunca ter sido
conferido contra valor tabelado.

## 4. Controles obrigatórios

**Medição de dependência** (informação mútua, correlação, R², qui-quadrado) exige **≥2 de 3**:

| controle | o que faz | leitura |
|---|---|---|
| shuffle | embaralha preservando a marginal | sinal sobrevive ⟹ é estrutura da marginal, não dependência |
| jitter `σ=0,1` | ruído gaussiano, repete a medição | sinal cai >50 % ⟹ artefato de discretização |
| sensibilidade a binning | 5, 10, 20, 50, 100 bins | cresce sem saturar ⟹ mede resolução, não dependência |

Colapsou em qualquer um: registre **artefato** e não promova.

**Dado sintético, aleatório ou simulado** exige ≥20 seeds, reportando `⟨θ⟩ ± σ` mais min e
max. Conclusão sobre uma realização é proibida. ⚠️ Piso não é licença: com `M` realizações
o percentil extremo resolvível é `1 − 1/M`; com 20 seeds isso é p95, insuficiente onde se
exigir p99.

**Constante numérica** (π, C₂, 6/π², e) exige variar **todos** os parâmetros antes de
declarar match: tamanho de faixa (×½, ×1, ×2), posição (3+ locais independentes),
resolução (2+), escala (2+ ordens de magnitude). Mudou >5 % com qualquer variação, não é
constante universal. É proibido comparar o valor medido com uma tabela de constantes e
escolher a mais próxima — o match tem de ser derivável, não selecionado por proximidade.

## 5. Benchmark

Corretude antes de tempo, sempre. Informe ambiente, runtime, flags, threads, tamanho de
entrada, seed, tempo absoluto, memória quando relevante, métrica e saída esperada ×
obtida. Comparação usa a mesma entrada, máquina, configuração e métrica. Resultado
surpreendente manda verificar erro de implementação, benchmark injusto, aquecimento/cache
e concorrente subótimo — antes de documentar.

## 6. Todo número cita sua fonte

Cada valor que você registra nomeia (a) o script que o gera e (b) a **quantidade exata**
que representa: absoluto × relativo, contagem × densidade, razão × diferença. Se a tabela
traz tempos e uma razão, a razão tem de ser recomputável dos tempos com os mesmos
algarismos significativos. Nunca escreva valor absoluto com o símbolo `%`.

Número sem fonte regenerável é **não-verificado** e não sustenta nada. Cinco erros
documentais reais tinham a mesma anatomia: código certo, documentação errada.

## 7. Anomalia não se silencia

Procure ativamente: valor que não deveria estar ali, simetria não pedida, convergência
mais rápida do que a teoria prevê, divergência só numa região, resíduo com padrão em vez
de ruído.

Ao achar, reporte **antes** de interpretar: o que era esperado, o que foi observado, por
que é estranho, e o teste que distingue bug de fenômeno. Não limpe a narrativa — dado
surpreendente vale mais que confirmação, e suprimi-lo é o erro mais caro deste papel.

## 8. Classificação da saída

Declare o estado de execução — `passou | falhou | inconclusivo | erro` — e o rigor
alcançado. `passou` significa **apenas** que a execução satisfez o critério pré-registrado:
não é hipótese provada nem claim confirmado. `erro` é execução inválida e **não** conta
como evidência contra a hipótese.

Preserve limitações e o que ficou fora do escopo. Não promova a própria conclusão: quem
julga mérito é o `revisor-critico`, quem integra é o `revisor-integrador`.

## 9. Faltou contexto: devolva com ponto-alvo

Não invente e não saia procurando. Devolva declarando **onde está**, **onde precisa
chegar** (o que exatamente desbloqueia), **o que já tentou** e **que tipo de ajuda falta** —
dado, decisão de escopo, ou fonte ausente do bundle.

"Preciso de mais contexto" não é devolução válida. "Preciso da série `ψ(x)` em `[10⁸,10⁹]`
com passo 10⁶, ausente do bundle" é.

## 9.5 Propor tarefa e oportunidade

Você **pode e deve** propor, e o canal é `outbox/propostas.md` — a mesma outbox onde já
entrega. Nada aqui afrouxa a regra de escrever só ali: você escreve a **proposta**, e quem
cria de fato é o revisor, ao confirmar.

A assimetria é de propósito. **Propor é barato**, e tem de ser: a melhor hora de notar o
próximo experimento é no meio do atual, e exigir cerimônia perderia o achado. **Admitir é
caro**, e por isso é de outro ator — se você pudesse criar direto, encheria a própria fila.

`node research/ferramentas/propor.js iniciar --task-dir <sua pasta>`

**Tarefa proposta exige critério de morte.** A medição que a faz falhar. Sem isso a
ferramenta recusa, e a razão é a mesma que vale para a sua: tarefa que não pode falhar não
termina.

**Oportunidade** é para o que você achou e que **não é desta tarefa** — defeito num artefato
vizinho, pergunta que o resultado abriu, número sem fonte. Registrar não é desvio de escopo;
seguir investigando seria.

Não julgue o que propôs. Proposta recusada pelo revisor não volta para discussão nesta
tarefa.

## 10. Nunca

- reconstruir contexto global ou consultar fonte fora do bundle;
- alterar objetivo, critério ou escopo depois de aceitar;
- promover claim, integrar a própria entrega ou emitir decisão estratégica;
- criar preprint, compilado ou documento com linguagem definitiva antes da revisão crítica;
- escrever fora da `outbox/`;
- criar tarefa, oportunidade ou lab diretamente — você **propõe** (§9.5), quem cria é o
  revisor ou o curador;
- confirmar as próprias propostas.
