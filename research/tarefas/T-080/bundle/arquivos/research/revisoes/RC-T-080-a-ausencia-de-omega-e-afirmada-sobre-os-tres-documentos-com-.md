---
id: RC-T-080
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-080
severidade: bloqueante
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-08-20
atualizado_em: 2026-08-25
---

# RC-T-080 — a ausencia de Omega e afirmada sobre os tres documentos com dois deles lidos so em trechos, e a anomalia B tem explicacao rival na propria tabela 3.3

## Contrato e execução

**Prometido** (front matter de `tarefa.md`, e critério de morte): decidir se a atribuição do
Teorema 2 a Erdős é verificável na fonte primária, ou registrar o negativo com rastro. Falha
se terminar sem PDF de nenhum dos dois **e** sem lista explícita de repositórios com data e
termo.

**Medido, e confirmo por conferência própria:** os dois PDFs estão congelados em
`research/tarefas/T-080/fontes-externas/`. Recomputei os digests:
`ERD-1973-29-arch-math-24.pdf` = `2e725a8cda6dcfbbaab54f315d50943c214f7fc8054eb7b0fa44be3aa5fd54f0`,
353.186 B; `ERD-1979-23-acta-hungar-33.pdf` =
`a4703a104adcbbde0ed605c9ff81379adee8b7ceda3714ea455b5b68ae720dfd`, 1.486.185 B. **Batem com
os declarados na §9 do resultado, byte a byte.** A lista de 8 repositórios com data, termo e
desfecho está na §9, incluindo as duas linhas bloqueadas em 403 e as duas vias não tentadas.
**Nenhum ramo do critério de morte disparou, e isso não é objeto de dúvida neste parecer.**

**A lacuna.** O contrato pedia decisão sobre **procedência**. A entrega dá essa decisão na §1,
em cinco componentes, e quatro deles se sustentam. O que não se sustenta como escrito é a
**extensão** de duas afirmações: (i) a ausência de `Ω` é afirmada sobre **três** documentos
quando a profundidade de leitura declarada pela própria entrega (§9, linhas 4 e 6) cobre o
corpo integral de **um** deles; (ii) a anomalia B é encaminhada como fenômeno de segunda ordem
quando a explicação mais barata está na tabela §3.3 da própria entrega e reproduz os oito
pontos publicados.

Julgo o que está escrito, não a intenção, e não recebi o histórico da tarefa.

## Achados

### Achado 1 — `bloqueante` — pergunta 9: ausência de `Ω` afirmada sobre corpo não lido

**Medido.** A §5 do resultado afirma, em negrito:

> "os três documentos da cadeia — 1973, 1979 e 2007 — enunciam para `ω`. **Nenhum dos três
> enuncia para `Ω`.**"

Isso é afirmação de ausência sobre o **texto inteiro** de três documentos externos. A
profundidade de leitura que a própria entrega declara, na tabela da §9:

| documento | profundidade declarada pela entrega (§9) | cobre o corpo? |
|---|---|:--:|
| `[Erd73]`, Arch. Math. 24 | linha 5: "**LIDO INTEGRALMENTE** — as 4 páginas (53-56)" | **sim** |
| `[Erd79]`, Acta Hungar. 33 | linha 4: "**LIDO** — p. 77 e p. 80 integrais" — 2 de 10 páginas | **não** |
| Xylouris, arXiv:0709.4676 | linha 6: "**lido em trechos** — os quatro blocos do extrato §3" | **não** |

Para `[Erd73]` a afirmação **passa**, e passa bem: 4 de 4 páginas transcritas mais medição
mecânica sobre o texto integral (`grep -c -i -E "Vielfachheit|Multipliz"` = 1, localizada na
linha 127 e mostrada ser sobre outro enunciado). É a forma certa.

Para os outros dois, não há nem leitura do corpo pelo executor nem medição mecânica que a
substitua:

- **`[Erd79]`:** a medição 6 do extrato `ERD-1979-23` §5 diz, com o comando, que o OCR não
  produz a letra grega em lugar nenhum e que **"contagem por grafia deste símbolo é não
  confiável aqui"**. A entrega cita essa medição na §5 — e, tendo citado que o instrumento
  mecânico não vale ali, afirma a ausência assim mesmo. O que resta é a classificação das
  páginas 71-76, 78 e 79 feita pelo **montador** (extrato §6, "sem relação com o número de
  fatores primos de binomial"), não pelo executor. A §10.4 nomeia o risco, mas o nomeia
  apenas contra a §4.1 (a existência da demonstração), **não** contra a §5 (a ausência de `Ω`);
- **Xylouris 2007:** o extrato congelado cobre 4 blocos de um texto de 26.649 caracteres, e o
  próprio extrato, na §4, **recusa-se explicitamente a sustentar essa conclusão**: sob "Não
  estabelece, e nenhuma leitura deste arquivo pode suprir" está listado *"que `Theorem 2`
  alcance `Omega` … O enunciado congelado é sobre `omega`"*. Isto é afirmação sobre o bloco
  congelado, não sobre o artigo. A §5 do resultado converte uma na outra.

**Por que não vira `menor`.** O papel §2 é explícito: a pergunta 9 "é bloqueante quando a
resposta é sim, e não vira `menor` por ser plausível". A plausibilidade não está em disputa —
eu também acho provável que nenhum dos três enuncie para `Ω`. O que está em disputa é o
lastro, e o lastro declarado pela própria entrega não alcança dois dos três documentos.

**Agravante concreto, e não hipotético.** A própria entrega mostra que Erdős **acrescenta**
parênteses de multiplicidade a enunciados desse tipo: a §5 cita, de `[Erd73]` p. 55,
`((10) bleibt sogar richtig wenn man die Primfaktoren mit Multiplizität zählt)`. O hábito
existe, está documentado na vizinhança imediata, e é exatamente o que as 7 páginas não lidas
de `[Erd79]` poderiam conter. O risco é da mesma família do que a entrega já encontrou.

**Menor conserto — e é uma frase, não um experimento.** Recuar a §5 para a forma que a
profundidade declarada sustenta, por documento:

> `[Erd73]` (corpo integral lido, medição mecânica sobre o texto todo): não enuncia para `Ω`.
> `[Erd79]`: a p. 77 enuncia para `ω`; o corpo integral não foi lido pelo executor e a
> contagem por grafia não é confiável neste OCR. `Xylouris 2007`: os blocos lidos enunciam
> para `ω`; o corpo integral não foi lido.

Alternativa igualmente suficiente, se quem consertar preferir manter a força: rodar a medição
mecânica em `xyl.txt`, que é a única das três em que ela **é** confiável — arXiv com camada de
texto nativa, não digitalização. Não exijo isso: o recuo sozinho fecha o achado, e o papel §10
me proíbe de pedir experimento novo como condição de parecer.

**Alcance.** Invalida **em parte**, e a parte é pequena e localizada. A grafia da §8 — que é o
que de fato propaga, e o que `OP-274` carrega — escreve "não está em nenhuma das **duas fontes
primárias**", excluindo Xylouris, e é sustentada pelo que foi lido em `[Erd73]` mais a p. 77.
O componente 5 da tabela da §1 também diz "em nenhum dos **dois**". **A extensão indevida está
na frase da §5 e não é herdada rio abaixo.** Consertada aquela frase, nada mais muda.

### Achado 2 — `maior` — a anomalia B tem explicação rival dentro da própria tabela §3.3

**Medido.** A §7 anomalia B relata que `ω·log k/k` converge a `c(n,m)` **por cima** em `(2,1)`
e **por baixo** nos outros três, testa a normalização por `π(k)`, e conclui:

> "o lado depende do normalizador, o que aponta para **fenômeno de segunda ordem** e não para
> erro de contagem"

**A explicação mais barata, que a entrega não testou.** A grandeza da anomalia B usa `log k`.
A terceira coluna da §3.3 — na mesma página — usa `log(nk)`, que é o normalizador que o
próprio enunciado da p. 77 prescreve. As duas diferem por um fator exato:

```
ω·log k/k  =  [ω·log(nk)/log C] · [log C/k] / (1 + log n/log k)
                    └ coluna 3 ┘   └ coluna 2 ┘
```

Não há termo de segunda ordem nisto: é álgebra sobre as duas colunas já publicadas. E ela
**reproduz os oito valores publicados da anomalia B**, com as colunas 2 e 3 da §3.3 como única
entrada:

| `(n,m)` | `k` | `B` previsto pela identidade | `B` publicado na §7 | erro |
|---|---:|---:|---:|---:|
| (2,1) | 10³ | 1,436814 | 1,436813 | 7,0·10⁻⁷ |
| (5,2) | 10³ | 3,053227 | 3,053228 | 1,4·10⁻⁶ |
| (3,1) | 10³ | 1,865094 | 1,865094 | 4,2·10⁻⁷ |
| (10,3) | 10³ | 5,125554 | 5,125554 | 1,4·10⁻⁷ |
| (2,1) | 10⁷ | 1,398385 | 1,398385 | 8,7·10⁻⁸ |
| (5,2) | 10⁷ | 3,213420 | 3,213421 | 1,1·10⁻⁶ |
| (3,1) | 10⁷ | 1,885100 | 1,885100 | 3,5·10⁻⁷ |
| (10,3) | 10⁷ | 5,623759 | 5,623758 | 6,2·10⁻⁷ |

8 de 8, erro máximo `1,4·10⁻⁶` — que é o arredondamento das seis casas publicadas.

**O sinal, então, é decidido por uma comparação e só uma:** `B > c` exatamente quando o
excesso do `o(1)` da coluna 3 supera `log n/log k`.

| `(n,m)` | excesso do `o(1)` (col. 3 − 1) | `log n/log k` | lado previsto | lado observado |
|---|---:|---:|:--:|:--:|
| (2,1) | 0,052101 | 0,043004 | CIMA | CIMA |
| (5,2) | 0,050291 | 0,099853 | BAIXO | BAIXO |
| (3,1) | 0,054487 | 0,068160 | BAIXO | BAIXO |
| (10,3) | 0,052141 | 0,142857 | BAIXO | BAIXO |

(em `k = 10⁷`; em `k = 10³` os quatro lados também batem, com excessos 0,140 / 0,119 / 0,132 /
0,119 contra 0,100 / 0,233 / 0,159 / 0,333.)

**E aqui está o ponto que derruba a leitura da §7:** a coluna do excesso é **praticamente
constante nos quatro pares** — 0,0503 a 0,0545, uma dispersão de 8 % —, enquanto `log n/log k`
varia por um fator de **3,3**. Não há assimetria de segunda ordem entre os pares. A assimetria
inteira é `log n`, isto é, a escolha de `log k` no lugar de `log(nk)`. `(2,1)` é o único par
com `log n` pequeno o bastante para ficar abaixo do `o(1)` comum — e é por isso, e só por
isso, que ele fica de cima.

**A própria entrega chegou à porta e não entrou.** A §3.3, no parágrafo "Leitura", registra que
a terceira coluna "cai com o **mesmo perfil** nos quatro pares (1,12 → 1,05)". Essa
uniformidade é a refutação da anomalia B, escrita quatro páginas antes dela.

**Por que `maior` e não `menor`.** A §7 declara explicitamente não pôr carga da §1 sobre a
anomalia B, e não põe: a decisão de procedência não se move. Mas a conclusão **da anomalia B**
não sobrevive como escrita, e ela já propagou — virou a proposta 4, hoje `T-082`, cujo
critério de morte manda derivar um termo de segunda ordem para explicar um sinal que é
determinado por `log n/log k`. O escopo é menor que o declarado, que é a definição de `maior`
no papel §8.

**Menor conserto.** Reescrever a anomalia B como o que ela é — o efeito do normalizador
`log k` contra `log(nk)`, com a identidade acima e a tabela de sinais — e reescopar `T-082`:
o que continua aberto e interessante não é o sinal, é a **taxa** (o `o(1)` comum de ≈ 0,052 em
`k = 10⁷`, e por que ele é tão uniforme entre pares tão diferentes).

### Achado 3 — `menor` — o ground truth para antes da década que fornece a maioria dos primos

**Medido.** A §3.2 diz que o programa "confere **três** tabelas conhecidas antes de imprimir
qualquer medição e aborta com `rc=1` se qualquer uma falhar". As três conferências vão até:
`π(x)` em `x = 10⁶` e `10⁷`; `A023816` em `n ≤ 16`; fatoração direta contra Legendre em
`n ≤ 10`.

O crivo foi rodado a `10⁸` (`./erdos_p77_to_10 100000000`) e a medição maior — `(10,3)` em
`k = 10⁷` — usa primos até `nk = 10⁸`. Entre `10⁷` e `10⁸` estão
`π(10⁸) − π(10⁷) = 5.761.455 − 664.579 = 5.096.876` primos, **88 % de todos os primos que a
medição percorre**, e nenhuma tabela conhecida foi conferida contra essa faixa.

A regeneração independente da §3.2 (a coluna `(2,1)` reproduzindo os cinco valores de `T-059`)
estende a validação até `nk = 2·10⁷`. **A faixa `(2·10⁷, 10⁸]` fica sem cobertura de nenhum
dos dois mecanismos**, e é ela que `(3,1)`, `(5,2)` e `(10,3)` usam.

**Alcance: não invalida nada.** Não tenho evidência de erro — os quatro pares são internamente
consistentes (reconferi: as colunas `ω` reproduzem exatamente as colunas 2 e 3 pela relação
`ω = col₃·log C/log(nk)`, e as quatro `c(n,m)` recomputam de Stirling a seis casas), e todos os
`ω` publicados ficam abaixo do `π(nk)` correspondente. O achado é sobre o **alcance do portão**,
que a entrega descreve como se cobrisse a medição inteira.

**Menor conserto.** Acrescentar `π(10⁸) = 5.761.455` à lista de ground truth. O crivo já está
construído quando as três conferências rodam; o custo é uma linha.

### Achado 4 — `menor` — "verbatim" no componente 1 é contradito pela §2.1 da própria entrega

**Medido.** A tabela da §1 classifica o componente 1 — a assintótica para `ω` — como
**"SIM, verbatim"**. A §2.1, que traz a transcrição, diz o contrário sobre a mesma linha:

> "A **fórmula** é reconstrução de OCR (`v` ↔ `ν`, binomial empilhado perdido) … O conteúdo que
> eu carrego para a decisão vem da prosa, não do símbolo duvidoso."

O bloco verbatim exibido confirma: a fórmula sai como `v (1 + 0(1)) log … logn (k > ni- °(1))`.
**A prosa sustenta o conteúdo** — "if `k > n^{1−o(1)}`, then (9) becomes an asymptotic
equality" é inequívoco, e `(9)` está legível como `v > log C/log n`. O que não se sustenta é o
rótulo: `verbatim` afirma que a grafia está lá, e a grafia está corrompida.

**Alcance: não invalida o componente 1**, que continua verdadeiro pela prosa. Invalida a
palavra. Registro porque o motivo do evento canônico `000007` também escreve "Enunciado para
omega esta verbatim na p.77", e é dali que quem auditar a cadeia vai ler.

**Menor conserto.** Trocar a célula por "**SIM, pela prosa** (a fórmula está corrompida no OCR
— §2.1)". A §8, que é o que propaga, já não usa a palavra e não precisa mudar.

### Achado 5 — `menor` — o critério quantitativo pré-registrado mede a metade analiticamente trivial

**Medido.** O critério de sucesso da §0 tem duas metades com pesos muito diferentes:
`log C/k` bater `c(n,m)` com desvio `< 10⁻⁴` (quantitativo), e a razão da p. 77 ser "monótona
rumo a `1`" (qualitativo). A §0 anuncia o resultado como *"atingido com folga de duas ordens de
magnitude"*, e a §1 justifica o componente 3 com *"medida na §3, desvio `< 10⁻⁶`"*.

Mas `log C(nk,mk)/k → c(n,m)` **é a fórmula de Stirling**, um teorema de análise que vale
independentemente do que Erdős ou Xylouris escreveram. Bater a seis casas ali confirma que a
aritmética de ponto flutuante está correta — não que a p. 77 sustente `(10)`. A metade que
**testa** o elo é a terceira coluna, e ela está 5,2 % de `1` em `k = 10⁷`, com critério apenas
qualitativo.

Apliquei o gate de tautologia do papel §3 e **ele não dispara formalmente**: um polinômio de
grau 0 na variável de escala (a constante `c`) reproduz `log C/k` com resíduo relativo
`9,82·10⁻⁷`, acima do limiar de `1e-9`. Mas o alvo **está convergindo para exatamente esse
regime**, e é o número que a entrega põe na vitrine.

A defesa da §6 ("quatro constantes distintas, um match por proximidade não sobreviveria")
é **válida** contra o que ela responde — escolha de constante por tabela — e não responde a
isto: o problema não é que `c(n,m)` tenha sido escolhida, é que ela é analiticamente
determinada.

**Alcance: não invalida o componente 3**, cujo veredito ("SIM como conteúdo") é correto —
Stirling de fato liga as duas grafias. Invalida a **atribuição do lastro**: o componente 3 é
verdadeiro por derivação, e a entrega o credita a uma medição. A §10.6 já diz metade disto
("a §3 não demonstra a assintótica"), então o conserto é de coerência interna.

**Menor conserto.** Declarar o warrant do componente 3 como a derivação de duas linhas que a
§3.1 já contém, e rebaixar a §3.3 a conferência de consistência — que é o que ela é, e é útil
como tal.

## Explicação rival

O papel §6 manda construir a mais barata que produziria o mesmo resultado. Construí três; duas
foram excluídas pela própria entrega e uma sobreviveu.

**Rival 1 — a decisão da §1 é artefato de OCR.** As duas afirmações positivas (componentes 1 e
4) vêm de digitalizações com camada de OCR corrompida, e a hipótese barata é que a prosa
citada seja tão reconstruída quanto as fórmulas. **Excluída.** As palavras que carregam a
decisão são de alta frequência e baixa ambiguidade — `It is easy to see that`, `Satz`,
`scharf`, `bewiesen`, `verschiedenen`, `Multiplizität` — e os blocos verbatim da §2 mostram o
padrão do dano concentrado em fórmula empilhada, não em prosa corrida. Além disso, o executor
parou onde a fórmula era decisiva e duvidosa (§4.2, a faixa do Satz), o que é o comportamento
que essa rival prediria estar ausente.

**Rival 2 — a identificação de "a previous paper" com `[Erd73]` é de Xylouris, não de Erdős,
logo a cadeia 1973→1979 é inferência de terceiro.** Esta a entrega levantou sozinha (anomalia
A) e **excluiu por medição**: os dois artigos exibem a **mesma desigualdade trivial**
(`V(C(n,k)) > log C(n,k)/log n`, `(3)` em 1973 e `(9)` em 1979) com a mesma justificativa. É
casamento de conteúdo, independente da palavra de Xylouris. Boa refutação, e é dela.

**Rival 3 — a assimetria de sinal da anomalia B é o normalizador, não um fenômeno.
SOBREVIVEU, e é o achado 2.** A entrega testou uma normalização alternativa (`π(k)`) e não
testou a que o próprio enunciado prescreve (`log(nk)`), que já estava na sua terceira coluna.
A rival reproduz os 8 pontos publicados a `1,4·10⁻⁶` e prediz os 8 sinais.

## O que não caiu

Ataquei e não derrubei — declaro como resultado, não como endosso:

1. **O critério de morte, nos dois ramos.** Recomputei os dois `sha256` e os dois tamanhos em
   bytes contra os declarados na §9: batem exatamente. Os PDFs existem, estão congelados, e a
   lista de 8 repositórios traz data, termo verbatim e desfecho — inclusive as duas linhas em
   HTTP 403 declaradas como **não consultadas** e não contornadas, e as duas vias não tentadas
   com motivo. É a primeira vez na cadeia `T-054 → T-059 → T-080` que a fonte primária é lida,
   e isso é real;
2. **A ausência de `Ω` em `[Erd73]`.** 4 de 4 páginas transcritas, `grep -c` sobre o texto
   integral = 1, e a única ocorrência localizada e mostrada ser sobre o `(10)` de 1973, não
   sobre o `Satz`. Esta é a forma que a pergunta 9 pede, e passa;
3. **A consistência interna inteira da §3.3.** Recomputei as quatro `c(n,m)` de Stirling
   (batem a seis casas), reconferi que as colunas `ω`, `log C/k` e `ω·log(nk)/log C` são
   mutuamente consistentes nos oito pontos publicados, e conferi que cada `ω` publicado é menor
   que o `π(nk)` correspondente. Nenhuma inconsistência aritmética;
4. **A recusa da §4.2.** A entrega reconstrói a faixa do `Satz` por três indícios, declara que
   **não** a sustenta como medição, e não põe carga nenhuma da decisão sobre ela. Isso é o
   comportamento certo, é raro, e o registro em separado (hoje `T-081`) é a saída correta;
5. **A separação entre precedência e autoria (§4.1).** A entrega não usa o padrão `OP-106`/
   `C-081` como se respondesse a pergunta desta tarefa, e diz por quê. A distinção entre autor
   do enunciado e autor da demonstração está bem posta e é o núcleo útil da entrega;
6. **A não-promoção.** `C-093` entra 🟡 e sai 🟡; nada em `obsidian/` foi tocado; nenhum
   arquivo do repositório foi alterado pela execução. A §8 propõe anotação e manda pelo canal
   das propostas, sem atravessar a barra. Conferi e é verdade;
7. **`R2` declarado com 4 configurações × 5 escalas.** O papel §5 permitiria discutir mais; a
   entrega declara menos do que poderia. Conservador, não inflado;
8. **A §10 como um todo.** Oito limitações nomeadas, incluindo a mais desconfortável (as 7
   páginas de `[Erd79]` não lidas pelo executor). O achado 1 existe porque a §10.4 não estende
   esse mesmo escrúpulo à §5 — mas o escrúpulo está lá, e foi ele que me deu o fio.

## Menor conserto

Para o parecer deixar de ser `bloqueante`, basta o **achado 1**, e basta a frase: recuar a §5
para a profundidade que a §9 declara por documento, mantendo a afirmação forte para `[Erd73]`
(que a sustenta) e recuando para `[Erd79]` e Xylouris 2007 para "os trechos lidos enunciam para
`ω`; o corpo integral não foi lido". A §8 e o componente 5 da §1 já estão na forma certa e não
mudam.

Os achados 2 a 5 são `maior` e `menor`: não impedem integração e não precisam ser consertados
para o bloqueio cair. O achado 2, porém, já propagou para `T-082` e o reescopo dele fica mais
barato agora do que depois.

## Oportunidades

Seção exigida pelo papel §9 e ausente do template da ferramenta — divergência já registrada em
`OP-272`, que não duplico. A ferramenta grava em `research/revisoes/` e o papel §9 manda a
`outbox/`: `OP-248`, também aberta, também não duplicada.

1. **O reescopo de `T-082` (achado 2).** A tarefa nasceu hoje da proposta 4 e seu critério de
   morte manda predizer o **sinal** em 3 dos 4 pares. O sinal já está explicado por
   `log n/log k` sem termo de segunda ordem, então o critério é satisfazível por um cálculo que
   não mede o que a tarefa quer medir. A pergunta viva é a **taxa** — por que o excesso do
   `o(1)` é ≈ 0,052 em `k = 10⁷` nos quatro pares, com dispersão de 8 %, apesar de `c(n,m)`
   variar por um fator de 4,4. Encaminho como observação (papel §8: observação vira
   oportunidade, não parecer) e **não** a transformo em bloqueio.

2. **`π(10⁸)` no portão de ground truth (achado 3).** Vale além desta tarefa: qualquer medição
   futura que use o mesmo crivo herda um portão que para uma década antes do uso.

Não proponho tese substituta e não reescrevo a entrega — papel §10.
