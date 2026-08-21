---
id: RC-T-091
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-091
severidade: menor
estado: aberta
origem: T-091
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# RC-T-091 — reproduzi os 12 numeros de RES-T-091 com instrumento independente e todos batem; sobram dois defeitos menores, o titulo trocando razao por excesso (53x contra 52,26x) e a secao 6.2c absolvendo cornacchia quando ele co-determina a contagem 6589

> Parecer de **mérito**. Não julga conformidade — isso é do `revisor-integrador`.
> Preenche as seis seções (as cinco do papel §9 mais `## Menor conserto` do template), por
> `OP-272`, e grava em `research/revisoes/` e não na `outbox/`, por `OP-248`. Nenhuma das duas
> é re-registrada aqui: já estão abertas.

## Contrato e execução

**O que a tarefa prometeu.** `T-091` pede dois números: em quantos primos `p <= 10^6` os dois
motores de `a_p` (`compute_ap_fast` de `m2_ec_fast.cpp` e `compute_ap` de
`m2_ec_detrended.cpp`) devolvem valores diferentes, e quanto essa divergência move
`mu = média de a_p/sqrt(p)` sobre a faixa.

**O que o artefato mede.** Os dois, e mais um terceiro que a tarefa não pediu e que é o que dá
valor à entrega: um oráculo independente das duas implementações, que separa *"divergem"* de
*"qual dos dois erra"*. Sem ele a contagem 6.590 seria simétrica e muda.

**A lacuna: não há.** O contrato foi cumprido no escopo declarado, e a entrega declara
espontaneamente seis limitações (§9) e seis não-fazeres (§8), incluindo a cerca sobre `C-013`
que a montagem impôs.

### Verificação independente

Não conferi a entrega contra si mesma. Escrevi um verificador próprio
(`verify.cpp`, `setcheck.cpp`, `pivot.cpp`, `recon.cpp`, no scratchpad desta rodada),
partindo dos **fontes congelados do bundle**, não de `outbox/codigo/divergencia_ap.cpp`, com
duas diferenças deliberadas de implementação para que a concordância não fosse trivial:

- **oráculo formulado de outro jeito.** A entrega usa `a_p = -soma chi(x^3+7)` (soma de
  Legendre). Eu conto `#E(F_p)` ponto a ponto e devolvo `a_p = p+1-#E`. São a mesma
  matemática por caminhos aritméticos distintos;
- **raiz quadrada modular diferente dentro de `FAST`.** O fonte congelado inlina
  Tonelli-Shanks em `compute_ap_fast`; eu chamei `sqrt_mod`. Se o porte da entrega tivesse
  alterado semântica ali, os números divergiriam.

Compilador idêntico (`g++ 15.2.0 MinGW-W64 UCRT`, `-O2 -std=c++17`), 44,7 s.
Confiro também o sha256 declarado de `divergencia_ap.cpp`
(`1536011459ea…0e8eaf`): **bate**.

| grandeza | `RES-T-091` | meu instrumento | |
|---|---:|---:|:--:|
| primos `p <= 10^6` | 78.498 | 78.498 | ✓ |
| divergências | 6.590 | 6.590 | ✓ |
| fração | 0,083951 | 0,083951 | ✓ |
| balde 1 / 2 / 3 | 1 / 6.589 / 0 | 1 / 6.589 / 0 | ✓ |
| `nenhum-candidato \| ok` | 6.589 | 6.589 | ✓ |
| `FAST` erra o oráculo, `p <= 10^5` | 811 (0,084576) | 811 (0,084576) | ✓ |
| `DETRENDED` erra o oráculo, `p <= 10^5` | 4 (0,000417) | 4 (0,000417) | ✓ |
| devolveu 0 com verdadeiro ≠ 0 | 808 | 808 | ✓ |
| verdadeiro `== c[1]` | 809 | 809 | ✓ |
| `S2_fast` / `mu_fast` | 10089,403875 / 0,12853071 | 10089,403875 / 0,12853071 | ✓ |
| `S2_det` / `mu_det` | 195,187136 / 0,00248652 | 195,187136 / 0,00248652 | ✓ |
| `S2_oráculo` / `mu_oráculo` | 189,446416 / 0,00241339 | 189,446416 / 0,00241339 | ✓ |
| oráculo chamado / `FAST` errou / `DET` errou | 6.595 / 6.592 / 4 | 6.595 / 6.592 / 4 | ✓ |
| erro de drift `/sqrt(pi(X))` | 35,334914 / 0,020490 | 35,334914 / 0,020490 | ✓ |
| relativo `mu` vs oráculo | +52,257296 / +0,030303 | +52,257296 / +0,030303 | ✓ |
| `(s,t)` difere entre motores | 5.677 | 5.677 | ✓ |
| violações de Hasse | 0 / 0 | 0 / 0 | ✓ |
| `DETRENDED` com `nr > 1` | 6 | 6 | ✓ |

**Dezoito grandezas, todas idênticas, várias até o último algarismo impresso.** A tabela
`divergencias.csv` entregue tem 6.590 linhas de dado, e a agregação por par de caminhos que
§5 declara (`awk -F, 'NR>1{print $3" | "$7}' … | uniq -c`) reproduz `6589 nenhum-candidato | ok`
e `1 ok | ok` rodando sobre o CSV entregue.

## Achados

### Achado 1 — `menor` — o título troca a razão pelo excesso, e é a frase mais citável da entrega

**O que medi.** O título de `RES-T-091` diz que o `mu` de `m2_ec_fast.cpp` *"fica **53 vezes
acima** do verdadeiro"*. §6.1 do corpo distingue corretamente as duas grandezas: *"52,26 vezes
acima do verdadeiro em termos relativos, isto é, **vale** 53,26 vezes o verdadeiro"*. Os dois
números são `mu_fast/mu_oráculo = 53,257` e `(mu_fast-mu_oráculo)/mu_oráculo = 52,257`. O
título aplica o rótulo de um ao valor do outro.

**Por que conta.** O corpo está certo e se corrige sozinho; o título não. Como o título é o
que se transporta para resumo, projeção e qualquer leitura de segunda mão, é exatamente o lugar
onde a confusão sobrevive. É o mesmo tipo de defeito que `OP-325` registrou noutro documento —
rótulo que nomeia a grandeza errada.

**Menor conserto.** Trocar o título para *"o `mu` de `m2_ec_fast.cpp` **vale** 53 vezes o
verdadeiro"*, ou *"fica 52 vezes acima"*. Uma palavra. Nenhum número muda.

### Achado 2 — `menor` — §6.2(c) absolve `cornacchia`, e ele co-determina a contagem 6.589

**O que a entrega afirma.** §6.2(c): `(s,t)` difere entre os dois motores em 5.677 primos,
*"mas o conjunto dos seis candidatos é o mesmo — a divergência sobrevive à troca de
representante. Registro porque a nota de montagem §3 apontava `cornacchia` como possível
origem: **medido, ele não é**."*

**O que medi.** A primeira metade está certa e eu a confirmo com força: comparei os conjuntos
`{±(2s+t), ±(s+2t), ±(t-s)}` dos dois representantes em todos os 78.498 primos e eles são
**idênticos em 78.498 de 78.498** — zero diferenças. O conjunto é invariante, como a entrega diz.

Mas a regra de pulo de `m2_ec_fast.cpp:122` não é sobre o conjunto: é sobre `c[0]`. Ela descarta
`c[i] == c[0] || c[i] == -c[0]`, e o candidato inalcançável é `-c[0] = -(2s+t)`, que **depende de
qual representante `(s,t)` chegou**. Medi que `c[0]` difere entre os dois motores nos **5.677
primos inteiros** em que `(s,t)` difere — isto é, em todos eles.

Rodando a lógica de `FAST` **inalterada** com o representante de `eisenstein` no lugar do de
`cornacchia`:

| | representante de `cornacchia` (o que `FAST` usa) | representante de `eisenstein` |
|---|---:|---:|
| `nenhum-candidato` | 6.589 | **6.478** |
| `mu` | 0,12853071 | **0,11828358** |

e em **1.809 primos** a mesma regra de pulo devolve um `a_p` diferente conforme o representante.

**O que isso quer dizer.** `cornacchia` não *cria* o defeito — a entrega está certa nisso, e o
oráculo prova: um motor que só trocasse de representante não erraria contra contagem de pontos.
Mas `cornacchia` **seleciona qual candidato o pulo torna inalcançável**, e portanto co-determina
o tamanho da contagem. O número 6.589 é produto conjunto da regra de pulo *e* da escolha de
representante; não é propriedade só da regra. A frase *"medido, ele não é"* é mais forte do que
a medição que a sustenta, que mediu invariância de **conjunto** e concluiu irrelevância de
**pivô**.

**Isso invalida algo?** Nada do que a entrega reporta. 6.590 continua sendo exatamente o que
`m2_ec_fast.cpp` faz como está escrito, que é o que a tarefa pediu. O que muda é a leitura
causal, e uma limitação que §9 não lista: a fração 0,083951 não é transportável nem entre
faixas (limitação 1, declarada) **nem entre implementações de decomposição** (não declarada).

**Menor conserto.** Reescrever a última frase de §6.2(c) para: *"`cornacchia` não cria a
divergência — o conjunto dos seis é invariante —, mas escolhe `c[0]`, e portanto qual candidato
o pulo de `L122` torna inalcançável; a contagem 6.589 é conjunta da regra e do representante."*
E acrescentar a dependência de representante à lista de §9. Nenhuma reexecução é necessária: o
número já está nesta seção.

## Explicação rival

Papel §6 exige que eu construa a explicação mais barata que produziria o mesmo resultado.

**Rival A — "não é defeito, é rotulagem".** As 6.590 divergências seriam apenas as duas rotinas
escolhendo representantes diferentes de `p = s^2+st+t^2`, de modo que os dois estariam certos
e o desacordo seria de convenção, não de correção.

**Excluída, por dois caminhos independentes.** (i) Medi que o conjunto dos seis candidatos é
idêntico nos 78.498 primos, então a troca de representante não muda quais valores estão
disponíveis; (ii) o oráculo não usa representante nenhum — não usa `cornacchia`, não usa
`eisenstein`, não usa `find_point`, não usa multiplicação escalar — e contra ele `FAST` erra em
811 de 9.589 e `DETRENDED` em 4. Convenção de rótulo não erra contra contagem de pontos. Rival
morta.

**Rival B — "o oráculo é que está errado".** Se o terceiro cálculo tivesse o mesmo viés das duas
rotinas, a comparação seria circular.

**Excluída por construção desta revisão.** Meu oráculo é uma formulação diferente do da entrega
(contagem direta de `#E(F_p)` contra soma de símbolos de Legendre) e produz `mu_oráculo =
0,00241339`, idêntico aos oito algarismos. Duas rotas aritméticas distintas para o mesmo número.

**Rival C — "é ruído de ponto flutuante".** Limitação 4 da entrega admite não ter medido o erro
de arredondamento acumulado em `S2`.

**Excluída por magnitude.** A soma sequencial de 78.498 termos `double` acumula erro relativo da
ordem de `1e-13`; o efeito medido é um fator **53**. E os três acumuladores usam a mesma ordem de
soma, então o erro é comum e se cancela na diferença. A própria entrega diz isso, e eu confirmo:
meus `S2` batem bit a bit com os dela.

## O que não caiu

Ataquei e não derrubei:

- **a contagem 6.590 e a fração 0,083951.** Reproduzidas exatamente por instrumento independente;
- **a anatomia.** 6.589 das 6.590 são `nenhum-candidato | ok`, e o balde 3 é vazio. Confirmado
  no meu instrumento e no CSV entregue;
- **a explicação de §5.1.** `c[1] = -c[0]` por construção e `L122` a descarta sempre. Verifiquei
  além do que a entrega mediu: a regra também descartaria `c[2]`/`c[3]`/`c[4]`/`c[5]` se
  `|c[i]| == |c[0]|`, e resolvendo as seis igualdades isso só ocorre quando `s == t`, isto é
  `p = 3s^2`, primo apenas em `p = 3`, que as guardas já pegam. **`c[1]` é o único candidato
  espuriamente pulado** — a explicação da entrega é completa, não parcial;
- **a reconciliação 808 × 809, que a entrega apresenta sem declarar a interseção.** Suspeitei de
  contradição e medi: o conjunto A (*"devolveu 0 com verdadeiro ≠ 0"*, 808) está **contido** em B
  (*"verdadeiro `== c[1]`"*, 809). A diferença é `p = 28807`, onde o verdadeiro é `c[1]` **e** um
  candidato errado anulou primeiro, então `FAST` devolveu `260` em vez de `0`. Fecha:
  `811 = 808 + 1 + 2`, e os "dois que sobram" que §5.1 promete imprimir são exatamente `p=181` e
  `p=11833`. Sem contradição;
- **`p = 28807` não estar no CSV.** Confirmei que não está, e está certo: ali os dois motores
  devolvem `260` e portanto **concordam** — erram juntos. Consistente com §6.2(b);
- **o único balde 1.** `p = 12721`, `FAST = 209`, `DETRENDED = -178`, verdadeiro `209`. É o caso
  em que `DETRENDED` erra sozinho, e está no CSV como a entrega diz;
- **a cláusula 2 do critério de morte.** Li o porte linha a linha contra os dois fontes
  congelados: `why` é parâmetro de saída, `n_anula` roda em laço separado antes do laço de
  retorno, e nenhuma condição foi movida ou criada. A guarda de `FAST` está desdobrada em três
  ramos só para o rótulo, com a mesma ordem e o mesmo curto-circuito. **Porte fiel** — e o meu,
  escrito à parte com outra `sqrt_mod`, produz os mesmos números, que é a evidência mais forte
  disso;
- **as afirmações de ausência (papel §2, pergunta 9 — a bloqueante).** Não disparou. A entrega
  não faz nenhuma afirmação de ausência sobre fonte externa não lida: tudo que ela nega
  (*"nenhum imprime contador de falha"*, `RES-T-088` §4.1, `RC-T-061`) é sobre artefato
  **congelado no bundle**, cujo corpo está disponível. Conferi a mais forte delas nos fontes:
  `m2_ec_fast.cpp` imprime `mu` em `L219` (calculado em `L218`) e `m2_ec_detrended.cpp` imprime
  `mu_total` em `L134` (calculado em `L131`), e nenhum dos dois imprime contador de falha.
  **Verdadeira**;
- **as cercas de §8.** `C-013` não é arbitrado, `0.894` e `0.96` não são comparados, os fontes em
  `legacy/` estão inalterados, nada foi escrito em `obsidian/`, nenhum claim foi promovido.

Registro, como o papel §1 manda, que **não ter derrubado a entrega é resultado, não endosso**.
Mas registro também que esta é a entrega mais bem instrumentada que passou por este parecer: o
oráculo independente não foi pedido pela tarefa, e é ele que transforma *"os dois discordam"* em
*"um dos dois está errado, e por este mecanismo".*

## Menor conserto

O parecer é `menor` — a conclusão se sustenta como escrita e **não impede integração**. Os dois
consertos são de texto e não exigem reexecução:

1. **título:** *"fica 53 vezes acima"* → *"vale 53 vezes"* (Achado 1);
2. **§6.2(c), última frase:** trocar *"medido, ele não é"* pela formulação que separa criar de
   selecionar, e acrescentar a dependência de representante a §9 (Achado 2). Os números
   6.478 / 0,11828358 / 1.809 estão nesta seção e podem ser citados daqui.

## Oportunidades

Registro **uma** observação (papel §8: `observacao` vira oportunidade, não parecer). As duas
oportunidades que a entrega propôs sobre os defeitos dos motores já foram confirmadas por mim
neste despertar e encaminhadas em `outbox/propostas.md`; a proposta de tarefa virou `T-092`.

- **`m2_ec_fast.cpp:159` declara `corn_ok` e `corn_fail` e nunca os incrementa nem os imprime.**
  Medido com `grep`: as duas variáveis aparecem **uma única vez** no arquivo, na declaração. O
  contador de falha cuja ausência `OP-288` registrou não é esquecimento — foi **começado e
  abandonado**, e o compilador não reclama porque `-O2` as elimina. Isso reforça a leitura da
  entrega em §6.1 (*"nenhum imprime contador de falha"*) e dá a ela um mecanismo. Classe
  `passivo-cientifico`.
