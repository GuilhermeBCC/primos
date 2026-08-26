---
id: T-074:outbox:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-074
ator: agente-1
criado_em: 2026-08-26
---

# T-074 — resultado

**Estado de execução:** `falhou`, pelo critério de morte pré-registrado, **segunda metade**.
**Rigor alcançado:** R2 (igualdade exata em inteiros sobre dado congelado, com controle
positivo e modelo nulo de 20 seeds; sem re-execução por segundo ator e sem enumeração própria
das órbitas).

`falhou` aqui significa **apenas** que o critério de morte pré-registrado disparou. Não é
claim, não é promoção, e a leitura de mérito é do `revisor-critico`.

**Aviso que a seção 7 detalha e que o revisor precisa ler antes do resto:** a segunda metade
do critério dispara, mas a **razão** que ela declara para si mesma — *"o que falhou foi o
método de ajuste"* — está **medida como falsa** neste documento. O mesmo pipeline, na mesma
base, ajusta e prediz 4 de 4 cegos em três colunas de forma fechada conhecida, incluindo uma
com expoente ímpar de `u`. O gatilho e o mecanismo declarado divergem, e eu não reescrevi o
critério para resolver isso.

Fonte de todo número deste documento: `outbox/codigo/ajuste_u_impar.js`
(sha256 `3b4191eb…`), saída completa em `outbox/tabelas/saida_ajuste_u_impar.txt`
(sha256 `1c1e66ed…`, 212 linhas). Ambiente: `node v26.7.0`, Windows 11,
`node research/tarefas/T-074/outbox/codigo/ajuste_u_impar.js`, **exit 0**, **0 falhas de
verificação**. Nenhuma leitura fora de `bundle/arquivos/`; nenhum ponto flutuante em
veredito (toda álgebra em `BigInt` sobre frações exatas).

---

## 1. Hipótese, predição e critérios (§2 do papel, escritos antes do código)

Estão no cabeçalho do próprio `ajuste_u_impar.js`, antes da primeira linha de implementação:

- **Hipótese:** se as 7 órbitas `102, 103, 224, 479, 491, 517, 547` admitem forma fechada em
  `Z[p,u]` com `u` de expoente **ímpar** (`u` = membro ímpar de `p = u² + v²`, normalizado por
  `u ≡ 1 mod 4`), então existe combinação exata de monômios `p^i u^j` com `j` ímpar permitido
  que reproduz `T_O` nos 16 primos de ajuste **e** prediz os 4 primos cegos, porque uma forma
  fechada é a mesma função algébrica dentro e fora do conjunto de ajuste.
- **Predição:** ajustando nos 16 e avaliando nos 4 cegos, espera-se 4/4 exatos em inteiros
  (apoiada) ou pelo menos um erro (não apoiada).
- **Critério de sucesso:** apoiada se alguma base com potência ímpar de `u` ajustar 16/16
  exato e predizer 4/4 exato **com menos de 16 termos**.
- **Critério de morte:** o da `tarefa.md`, **verbatim**, não reescrito — está copiado no
  cabeçalho do script e transcrito na §6 abaixo.
- **Rigor pretendido:** R2–R3.

---

## 2. Ground truth primeiro (§3 do papel) — 8 conferências, todas no output

O programa aborta antes de produzir qualquer resultado se qualquer uma falhar
(`process.exit(1)` no fim do BLOCO 0). Nenhuma falhou.

| # | conferência | resultado |
|---|---|---|
| 1 | a tabela do bundle traz 7 órbitas | `102,103,224,479,491,517,547` |
| 2 | a tabela do bundle traz 20 primos | 20 |
| 3 | os 20 primos são os 16 de ajuste mais os 4 cegos, nesta ordem | confere |
| 4 | `u²` recomputado × lista congelada de T-075 | **20/20** |
| 5 | `p = u² + v²` com `v` par e `u ≡ 1 mod 4` | **20/20** |
| 6 | `u_C = 2u² − p` reproduz a amostra congelada de C-074 (`41, 97, 101`) | **3/3** |
| 7 | formas fechadas das 29 órbitas irmãs reproduzem os 12 valores cegos congelados de T-075 | **12/12** |
| 8 | toda célula de `T_O` é inteiro seguro | **140/140** |

A conferência 7 é a que importa: ela valida o **motor de avaliação** deste script contra
resultado já congelado por outro ator, e não só a leitura do arquivo.

**Limitação declarada:** as 7 colunas `T_61..T_113` da tabela de entrada foram conferidas
célula a célula contra `gate_orbitas_s1_311.csv` (49/49) **por quem persistiu o dado**, não
por mim: aquele CSV não pôde ser congelado no bundle (T-053 está em `em_conformidade`, e o
portão `artefatoOutboxConcluida` só aceita `concluida` — exclusão declarada no manifesto,
defeito já registrado em `OP-448`). Eu herdo essa conferência, não a reproduzo.

---

## 3. `OP-419` recomputada, não assumida

O bundle traz `OP-419` como achado **aberto**. Recomputei em vez de aceitar:

> `T_O(p) = |O| · f(p)` exato, em **20 de 20** primos — **140 de 140 células**.

`f(p)` nos 20 primos:

```
13:-208    17:-648    29:-4848    37:5056     41:6984     53:11424
61:-31024  73:-10744  89:-60312   97:43608   101:-150720 109:206960
113:101304 137:-215160 149:-44064 157:-478192
173:474096 181:424864 193:-542568 197:-209280      (os 4 últimos são os cegos)
```

**Consequência medida, e ela é do desenho da tarefa, não do objeto:** as 7 órbitas não são 7
casos de teste independentes. Um veredito sobre `f` é o veredito sobre as sete. Ainda assim
avaliei as 7 uma a uma em todos os blocos, para que o número reportado seja o que a
`tarefa.md` pede e não o que eu achei mais econômico.

---

## 4. As bases, e quantos graus de liberdade cada uma deixa

Peso natural do objeto: `deg(p) = 2`, `deg(u) = 1`, porque `p = u² + v²`. Sob ele, a base de
6 termos que T-053 usou e T-075 congelou (`[1, p, u², p², p·u², u⁴]`) é exatamente
`{2i + j ≤ 4, j par}` — é a leitura que faz *"grau total até 4"* da `tarefa.md` bater com o
artefato congelado. A leitura alternativa (`deg p = deg u = 1`) também foi medida.

| base | termos | tem `u` ímpar | posto em 16 pontos | condições que a consistência testa |
|---|---:|---|---:|---:|
| W4-par (a de T-053/T-075) | 6 | não | 6 | 10 |
| W4-ímpar-só | 3 | sim | 3 | 13 |
| W4-todos (`2i+j≤4`) | 9 | sim | 9 | 7 |
| W5-todos (`2i+j≤5`) | 12 | sim | 12 | 4 |
| W6-par (`2i+j≤6`, `j` par) | 10 | não | 10 | 6 |
| **W6-todos (`2i+j≤6`) = "grau total 6 em (p,u)"** | **16** | **sim** | **15** | **1** |
| W8-par (`2i+j≤8`, `j` par) | 15 | não | 15 | 1 |
| TD6-todos (`i+j≤6`) | 28 | sim | 16 | **0** |

Os 16 termos de W6-todos: `1, u, u², p, u³, p·u, u⁴, p·u², p², u⁵, p·u³, p²·u, u⁶, p·u⁴,
p²·u², p³`.

Duas leituras merecem estar escritas, porque mudam o peso do resultado:

- **W6-todos tem 16 termos contra 16 pontos de ajuste**, e seria exatamente determinado — o
  ajuste não testaria nada. Ele **não** é: o posto do desenho é **15**, então existe uma
  relação linear exata entre os 16 monômios nesses 16 primos, e a consistência ainda testa
  **uma** condição. É teste, mas é o teste mais fraco da tabela;
- **TD6-todos tem posto 16 com 28 colunas**: subdeterminado, sempre consistente, e o ajuste
  não testa nada. O que ele produz nos cegos está reportado, e não vale como evidência.

---

## 5. O resultado

### 5.1 Controle positivo — o pipeline reproduz forma fechada conhecida

Sem isto, *"nenhuma das 7 foi predita"* seria indistinguível de *"o ajustador está quebrado"*,
que é exatamente a hipótese concorrente que a segunda metade do critério de morte nomeia.
Três colunas de forma fechada **conhecida por construção**, pelo **mesmo** pipeline, mesmos 16
primos de ajuste, mesmos 4 cegos:

| coluna de controle | forma | base esperada | ajusta 16/16 | cegos |
|---|---|---|---|---|
| família A de T-075, `|O|=24` | `−2·|O|·(p−5)·(u_C+2)`, grau 4, `j` par | W4-par | sim | **4/4** |
| família B de T-075, `|O|=6` | `2·|O|·(p−4)·(p−5)·u_C`, grau 6, `j` par | W6-par | sim | **4/4** |
| **sonda ÍMPAR** | `(p−5)·u`, grau 3, `j` **ímpar** | W4-todos | sim | **4/4** |

A sonda ímpar é o controle decisivo: o maquinário de **expoente ímpar de `u`** funciona, e
funciona no regime exato que a tarefa pergunta. Os controles também passam em W6-todos
(4/4 nas três) — ou seja, a base de 16 termos e posto 15 **é capaz** de conter e predizer
forma fechada; ela apenas não contém `f`.

### 5.2 As 7 órbitas, base por base

| base | termos | ajusta 16/16 nas 7 | cegos certos |
|---|---:|---|---|
| W4-par (a de T-053/T-075) | 6 | **não** em 7/7 | — |
| W4-ímpar-só | 3 | **não** em 7/7 | — |
| W4-todos | 9 | **não** em 7/7 | — |
| W5-todos | 12 | **não** em 7/7 | — |
| W6-par | 10 | **não** em 7/7 | — |
| W6-todos ("grau total 6") | 16 (posto 15) | **não** em 7/7 | — |
| W8-par | 15 (posto 15) | **não** em 7/7 | — |
| TD6-todos | 28 (subdeterminado) | sim em 7/7, por construção | **0/4** em 7/7 — **0/28** |

O `não` de W4-par reproduz, por caminho independente, o que T-053 mediu: estas 7 são o
resíduo. Nenhuma base **com potência ímpar de `u`** melhorou isso.

### 5.3 Removendo o fator `(p−5)`, que os dados autorizam

`f(p)` é divisível por `(p−5)` em **20/20** primos (§7, A-2). Removendo o fator e testando
`g(p) = f(p)/(p−5)` nas mesmas bases, cada base de grau `w` para `g` equivale a grau `w+2`
para `f` — isso **alarga o alcance do teste até grau ponderado 10** sem passar dos 16 pontos:

| base para `g` | grau equivalente para `f` | ajusta 16/16 | cegos |
|---|---|---|---|
| W4-par / W4-ímpar-só / W4-todos | `2i+j ≤ 6` | **não** | — |
| W5-todos | `2i+j ≤ 7` | **não** | — |
| W6-par / W6-todos | `2i+j ≤ 8` | **não** | — |
| W8-par | `2i+j ≤ 10` | **não** | — |
| TD6-todos | `i+j≤6` vezes `(p−5)` | sim (subdeterminado) | **0/4** |

`g(p)`: `13:−26 17:−54 29:−202 37:158 41:194 53:238 61:−554 73:−158 89:−718 97:474 101:−1570
109:1990 113:938 137:−1630 149:−306 157:−3146 | 173:2822 181:2414 193:−2886 197:−1090`.

### 5.4 Modelo nulo (§4 do papel) — 20 seeds, 200 ajustes

Dois nulos, na base de cada família com `u` ímpar, mesmos 16 pontos de ajuste, seeds `1..20`
com `mulberry32` determinístico (as seeds estão no script):

- **nulo 1 (permuta):** permuta os 20 valores medidos entre os 20 primos — preserva a marginal
  e destrói a dependência em `p`;
- **nulo 2 (sorteio):** inteiros sorteados na mesma ordem de grandeza da coluna medida.

| base | nulo | ⟨acertos cegos⟩ ± σ | min | max | consistentes 16/16 |
|---|---|---|---:|---:|---|
| W4-ímpar-só | permuta / sorteio | 0,000 ± 0,000 | 0 | 0 | 0/20 e 0/20 |
| W4-todos | permuta / sorteio | 0,000 ± 0,000 | 0 | 0 | 0/20 e 0/20 |
| W5-todos | permuta / sorteio | 0,000 ± 0,000 | 0 | 0 | 0/20 e 0/20 |
| W6-todos | permuta / sorteio | 0,000 ± 0,000 | 0 | 0 | 0/20 e 0/20 |
| TD6-todos | permuta / sorteio | 0,000 ± 0,000 | 0 | 0 | **20/20** e **20/20** |

Leitura, e ela é limitada de propósito: o nulo mostra que o procedimento **não é permissivo**
— coluna sem estrutura não passa nem na consistência, exceto na base subdeterminada, onde
passa sempre e acerta 0 cegos. Ele **não** sustenta o resultado negativo (nulo não confirma
negativo); quem sustenta o negativo é o controle positivo de §5.1.

⚠️ Piso não é licença: com 20 realizações o percentil extremo resolvível é p95. Nada aqui
depende de p99.

### 5.5 Guarda de R-13

`R-13` (retratação **confirmada**, no bundle) é o modo de falha mais caro desta linha: uma
relação exata que é identidade formal, sem conteúdo aritmético, atravessa predição cega sem
significar nada. A guarda estava armada — verificar, em todo ajuste que desse 16/16 **e** 4/4,
se algum coeficiente de monômio com `j` ímpar é não nulo. **Ela não produziu nenhuma linha,
porque nenhum ajuste atingiu 16/16 e 4/4.** A guarda não foi exercitada; fica armada no script
para quem estender o corpus.

---

## 6. Veredito contra o critério de morte

O critério, **verbatim** da `tarefa.md`:

> "falha se toda uma das 7 couber exatamente numa base com potencia impar de u, ajustada em 16
> primos e predizendo 4 primos cegos enumerados depois do ajuste, porque entao sao forma
> fechada em Z[p,u] como as outras 29 e o residuo desta linha e zero; falha tambem se,
> estendida a base ate grau total 6 em (p,u), nenhuma das 7 for predita corretamente em nenhum
> primo cego, porque ai o que falhou foi o metodo de ajuste e nao ha achado sobre as orbitas."

- **Primeira metade — NÃO dispara.** Nenhuma base com potência ímpar de `u` ajustou as 7 em
  16/16 e predisse os 4 cegos. Bases que satisfazem: **nenhuma**;
- **Segunda metade — DISPARA, nas duas leituras de "grau total 6".** Em W6-todos (`2i+j≤6`, a
  leitura que faz a base de T-053 bater com o congelado) o sistema é inconsistente nas 7 e há
  **0/28** predições corretas; na leitura alternativa TD6 (`i+j≤6`) o sistema é consistente por
  ser subdeterminado e há **0/28** predições corretas. As duas dão zero.

**Estado de execução: `falhou`.** O critério pré-registrado disparou, e eu não o reescrevi.

---

## 7. Anomalias (§7 do papel — reportadas antes de interpretadas)

**A-1 — o gatilho da segunda metade dispara, e a razão declarada por ela está medida como
falsa.** A segunda metade justifica-se em *"aí o que falhou foi o método de ajuste e não há
achado sobre as órbitas"*. Esperado, se essa razão valesse: o pipeline falharia também em
forma fechada conhecida. Observado: o mesmo pipeline, na mesma base W6-todos, ajusta e prediz
**4/4** em três colunas de forma fechada conhecida, uma delas com expoente **ímpar** de `u`
(§5.1). É estranho porque o critério ata um gatilho observável a um mecanismo que agora tem
medição contrária. *Teste que distingue defeito de fenômeno:* o controle positivo **é** esse
teste, e já rodou — o que resta é uma decisão sobre o texto do critério, que **não é minha
autoridade**. Registrada como proposta de oportunidade em `outbox/propostas.md`. Não
reinterpretei o critério a favor de um desfecho diferente.

**A-2 — `f(p)` é divisível por `(p−5)` em 20/20, e por mais nada testado.**

| divisor | primos em que divide `f(p)` |
|---|---|
| `p−5` | **20/20** |
| `8` | **20/20** |
| `24` | 13/20 |
| `16` | 12/20 |
| `u` | 8/20 |
| `48` | 6/20 |
| `u²` | 5/20 |
| `p` | 1/20 |
| `p−2` | 1/20 |
| `p−3`, `p−4`, `p−6` | 0/20 |

Esperado: nada em particular, já que estas 7 são o resíduo que não cabe em base nenhuma.
Observado: o **mesmo** fator `(p−5)` que as duas famílias fechadas de T-075 carregam
(`−2|O|(p−5)(u_C+2)` e `2|O|(p−4)(p−5)u_C`), e que T-053 §7.3 explica pelo gate
`mod (p−5)`. É estranho porque o resíduo compartilha com as 29 exatamente o fator que a teoria
do gate prevê, e diverge em todo o resto. *Teste que distingue defeito de fenômeno:* medir
`(p−5) | T_O` nas 571 órbitas, inclusive nas 190 que falham o gate. Não está no bundle;
proposto em `outbox/propostas.md`.

**A-3 — a base "grau total 6" tem posto 15 em 16 pontos.** Esperado: posto 16, e portanto um
ajuste exatamente determinado que não testa nada. Observado: existe uma relação linear exata
entre os 16 monômios `p^i u^j` (`2i+j≤6`) avaliados nesses 16 primos. É estranho porque a
relação não é consequência óbvia de `p = u² + v²` — ela depende do conjunto específico de 16
primos. *Teste que distingue defeito de fenômeno:* recomputar o posto em outro conjunto de 16
primos ≡ 1 mod 4; se o posto voltar a 16, a degenerescência é do conjunto e não da base. Não
está no bundle (só há 20 primos); proposto em `outbox/propostas.md`.

**A-4 — `sign(f(p)) = sign(u)` em 11/20**, indistinguível de moeda honesta nesse tamanho.
Reportado porque a hipótese da tarefa é justamente sobre dependência do sinal de `u`, e é o
único sinal direto disponível sobre ela; 11/20 não sustenta nada em nenhuma direção.

**A-5 — as 7 órbitas têm graus distintos (`7, 8, 7, 8, 12, 8, 11`) e tamanhos distintos
(`24, 12, 24, 6, 3, 24, 12`) e mesmo assim colapsam em uma coluna.** Já é o objeto de
`OP-419`, recomputado em §3; repito aqui porque a §7 do papel manda não deixar anomalia só na
referência de outro documento.

---

## 8. Limitações e o que ficou fora do escopo

1. **O teto é o corpus, não o método.** Com 16 pontos de ajuste, qualquer base além de grau
   ponderado 6 é subdeterminada e não testa nada — e W6-todos já testa **uma** condição só
   (posto 15). O alcance real deste resultado é: *não cabe em nenhuma base testável até grau
   ponderado 10 com `(p−5)` removido*. Ele **não** diz que não existe forma fechada de grau
   mais alto. Essa distinção é o limite da tarefa como foi escrita, não do que foi feito;
2. **Não reproduzi a conferência das 7 colunas antigas** contra `gate_orbitas_s1_311.csv` —
   herdei-a de quem persistiu o dado, porque o CSV não pôde entrar no bundle (§2);
3. **Só há uma coluna independente.** A tarefa nomeia 7 alvos; o dado tem 1. Nenhum número
   deste documento deve ser lido como 7 confirmações independentes;
4. **Não enumerei órbitas nem recomputei `T_O` do zero** — a entrada bruta (`hist_sinais`,
   5.185.649 B) está 5,19× acima do teto de bundle e ficou declarada como exclusão;
5. **Não corrigi nem promovi nada.** As três anomalias viraram propostas, não edições.

---

## 9. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.**

- **Estrutura abstrata:** *um critério de morte que ata um gatilho observável (`nenhuma
  predição correta`) a um mecanismo declarado (`o método falhou`) fica refutável no gatilho e
  não no mecanismo, a menos que a execução carregue um controle positivo pelo mesmo pipeline.*
  O controle positivo é o que separa "o objeto não tem a propriedade" de "o instrumento não
  mede a propriedade" — e um critério pré-registrado não pode escolher entre os dois sozinho.
- **Frentes candidatas:** toda tarefa desta fila cujo critério de morte tenha a forma *"falha
  se nenhum X for detectado"* — nesta rodada, `T-077` e `T-078` têm exatamente essa forma para
  a partição 24/5 (*"nenhum rótulo particionar…"*), e o mesmo risco: nenhum rótulo separar pode
  ser propriedade do objeto ou do enumerador.
- **Custo real de testar:** baixo. Uma coluna sintética com a propriedade procurada, passada
  pelo mesmo pipeline, antes de aceitar qualquer negativo. Aqui custou 3 colunas e ~30 linhas.
- **Risco de falsa analogia:** médio-alto. Aqui o controle positivo é barato porque a
  propriedade procurada (`caber numa base`) é construtível por definição. Onde a propriedade
  não for construtível — "existe um rótulo que separa" não se fabrica sem já ter o rótulo — o
  controle positivo não existe na mesma forma, e insistir nele viraria exigência vazia. A
  transferência gera hipótese, não prova.
