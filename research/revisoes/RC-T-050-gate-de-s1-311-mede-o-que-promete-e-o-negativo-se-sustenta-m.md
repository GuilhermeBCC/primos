---
id: RC-T-050
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-050
severidade: maior
estado: resolvida
origem: T-050 outbox/resultado.md
ator: agente-1
criado_em: 2026-08-16
atualizado_em: 2026-08-25
---

# RC-T-050 — gate de S1-311 mede o que promete e o negativo se sustenta, mas o nulo de emparelhamento entra como controle sem poder e a robustez entre as duas leituras do gate e afirmada alem do medido

> Campo `ator` escrito a mao: `revisao-critica.js criar` nao o aceita nem o emite
> (`OP-108`, ja registrada). Nao abro duplicata.

## Contrato e execução

**O que a entrega promete afirmar** (§0, §9): que nas quatro tabelas de estratos congeladas
neste bundle, nenhuma das 464 combinacoes grau/cauda × agrupamento produz candidato que
fecha nos quatro primos e sobrevive aos dois controles; e que a metade cientifica do
criterio de morte disparou, pelo ramo do colapso para identidade.

**O que os artefatos de fato medem.** Reexecutei tudo do zero, fora da rota da entrega:

| conferencia | como refiz | resultado |
|---|---|---|
| os 11 coeficientes zero de §5 | implementacao propria de `c(n,d) = [x^d](1+x)^(14-n)(1-x)^n`, sem tocar no codigo da outbox | **bate**: `c(n,7)=0` para todo `n` impar; `c(7,9)=c(7,11)=c(7,13)=0`; 8+3 = 11 |
| `gate_graus_caudas_s1_311.py` | execucao limpa | 244 celulas / 0 divergencias; `abs(D4)` exato nos 4 primos; 29/29 de `S1-309` |
| `reenumera_counts_controle.cpp` | **recompilei** com g++ -O2 e reexecutei | CSV **identica** a entregue, a menos de CRLF |
| `confere_counts_controle.py` | execucao limpa | 57 estratos / 0 divergencias |
| `nulo2_fora_do_gate.py` | execucao limpa | residuos 0 / 32 / 72 em 97 / 109 / 113, como declarado |
| aritmetica avulsa | recalculo direto | `3473 = soma_{d=9..14} C(14,d) = 23·151` ok; `1680·3473 = 5.834.640` ok; `2520·3473 = 8.751.960` ok |

**A lacuna.** Ela nao esta no que foi medido — esta em **quanto peso a entrega atribui ao
que mediu**. Os dois controles anunciados em §0 ("dois controles pre-registrados medidos")
nao tem o mesmo estatuto: um refuta, o outro nao podia refutar nada. E a afirmacao de
robustez de §8 vale para o veredito, nao para o criterio que o produz.

## Achados

### 1. `maior` — o nulo de emparelhamento tem poder **exatamente zero** contra os 13 fechamentos observados, e a entrega so reconhece isso para 11 deles

§6.1 reporta o nulo como controle e conclui que "o nulo confirma o diagnostico por via
independente". Nao e via independente: e consequencia deterministica de §5, e nao apenas
para os 11.

Para os 11 de coeficiente identicamente zero, a propria entrega diz que embaralhar `count`
nao muda nada. Para os **2 restantes** (`T_9` sobre o estrato all-positive) a entrega nao
faz a conta, e ela fecha o argumento. O fechamento em `p=97` exige
`(p-5) | N·3473`, isto e `92 = 4·23` dividindo `N·23·151`, que reduz a **`N ≡ 0 mod 4`**.
Medi a coluna `count` das quatro tabelas do gate:

```
57 de 57 counts divisiveis por 4
p=97: 1680 31920 265200 1339968 4231656 9179280 14281920 16557696
      14487984 9521280 4589640 1538784 334992 40800 2280   -> 15/15
```

Como a permutacao so troca counts **entre estratos do mesmo primo**, qualquer valor que
caia no estrato all-positive e divisivel por 4, e os 2 candidatos fecham em **toda**
permutacao. Somados aos 11 invariantes por construcao, a probabilidade de fechamento sob o
nulo e **1 para cada um dos 13**. Toda a variancia medida (sigma = 0,140; `min 13, max 14`)
vem de candidatos que **nao** fecham no dado real.

Consequencia direta sobre §1: o criterio de sucesso pre-registrado exige que o candidato
"feche com frequencia baixa sob o nulo de emparelhamento". Para o conjunto de candidatos
que de fato fechou, essa terceira conjuncao era **insatisfazivel por construcao** — nenhum
resultado possivel deste experimento poderia te-la satisfeito. Um teste que so pode dar uma
resposta nao e controle, e §0 o conta como um dos dois.

Isto **nao** derruba o negativo: quem matou os candidatos foi o teste de identidade formal,
que refiz e confirmo. Derruba a caracterizacao da evidencia.

**Menor conserto:** em §0 e §6.1, dizer que o nulo de emparelhamento teve poder nulo contra
os fechamentos realizados, com a medida `57/57 counts ≡ 0 mod 4` como razao, e parar de
chama-lo de "via independente". Em §1, registrar que a terceira conjuncao do criterio de
sucesso era insatisfazivel para o conjunto realizado. Nenhum experimento novo: a medida
esta acima e sai da CSV que a propria entrega ja produziu.

### 2. `maior` — "sob qualquer das duas leituras o veredito nao muda" (§8) confunde veredito com criterio

§8 mede as duas leituras do gate (congelada: 11 fecham nos quatro primos; materializada:
13) e diz que o veredito e o mesmo nas duas. O **veredito** e mesmo o mesmo. O **criterio
que o sustenta** nao e:

- na leitura **congelada**, o criterio de morte pre-registrado de §1 fecha sozinho: todo
  candidato que fecha nos quatro primos colapsa para identidade;
- na leitura **materializada**, os 2 extras fecham nos quatro primos e **nao** sao
  identidade (`coeficientes_todos_zero=False`, na saida do proprio script). O ramo
  pre-registrado nao dispara. Pior: a propria §6.2 declara que para `T_9` o teste
  anti-`R-13` "nao e nem formavel", porque o candidato nao e polinomio em `p`. O que os
  refuta e a avaliacao em `p=109` e `p=113` — primos **fora do gate declarado**, escolhidos
  depois de ver quais candidatos sobraram.

A refutacao out-of-gate e boa evidencia — e direta, tem massa real e e reprodutivel; eu a
reproduzi. Mas e um **teste substituto**, introduzido post hoc, e a entrega o apresenta como
se as duas leituras fossem equivalentes tambem em rito. Como a propria §8 diz que "nenhuma
[leitura] e obviamente a certa", a assimetria entre elas precisa aparecer.

**Menor conserto:** trocar a frase por uma que separe as duas coisas — sob o gate congelado
o criterio de morte pre-registrado fecha; sob a variante materializada o veredito e o mesmo,
mas por teste nao pre-registrado (primos fora do gate), porque o anti-`R-13` nao e formavel
para `T_9`. Uma frase, sem medicao nova.

### 3. `menor` — a derivacao de §5 para `n` impar diferente de 7 nao demonstra o que afirma

§5 diz: *"Para os demais `n` impares, `E_7` zera pela antissimetria `c(n,d) = (-1)^d ·
c(14-n,d)` no grau central `d = 7`."*

A antissimetria da apenas `c(n,7) = −c(14-n,7)`. Isso nao forca nenhum dos dois a ser zero.
Contraexemplo ao **raciocinio** (nao ao resultado): a mesma antissimetria vale em `d=7` para
`n=2`, e `c(2,7) = −264 ≠ 0`, com `c(12,7) = +264`. O argumento como escrito nao distingue
`n` par de `n` impar, mas o fenomeno distingue.

O mecanismo correto: para `n` impar **≤ 7**, em `(1−x²)^n (1+x)^(14−2n)` os termos `j` e
`n−j` tem binomios iguais (por `C(14−2n, 7−2j) = C(14−2n, 7−2n+2j)`) e sinais opostos (`n`
impar), e cancelam aos pares; para `n` impar **> 7**, aplica-se a antissimetria para reduzir
a `n' = 14−n < 7`, que ja e zero. Ai sim a antissimetria entra — como segundo passo, nao
como o passo.

O **resultado esta certo**: computei a tabela inteira `c(n,d)` por conta propria e os 11
zeros sao exatamente os declarados. E defeito de prosa demonstrativa, nao de medicao.

**Menor conserto:** substituir a frase pelo argumento de pareamento acima, ou remover a
justificativa e apoiar-se na avaliacao numerica, que o script ja faz.

### 4. `menor` — "duas implementacoes independentes concordam" (§7) nao vale para `p=97`

§7 conclui "e fenomeno, nao bug de implementacao" porque duas implementacoes independentes
concordam nos 57 estratos. Mas o cabecalho do proprio controle declara que `FACTORS`, `chi`
e `factor_value` sao "copia verbatim de `granular_p97_estratos_sinais.cpp`" — o programa que
produziu a tabela congelada de `p=97`. Para `p=97` a concordancia e definicional, nao
independente.

Contei os estratos: 14 + 14 + 14 (61/73/89) + **15** (97) = 57. Ou seja **15 dos 57**
estratos comparados nao sao evidencia de independencia.

O achado **nao morde a conclusao**: os zeros que constituem a anomalia estao em 61/73/89,
exatamente os 42 estratos onde a comparacao e genuinamente cruzada (modulo Python ausente ×
definicoes do `.cpp`). A frase e que cobre mais do que carrega.

**Menor conserto:** qualificar a frase — independencia real nos 42 estratos de 61/73/89,
concordancia definicional nos 15 de `p=97`.

### 5. `menor` — o produto `(p−5)` de §4 esta errado

§4 escreve o esperado ingenuo como `464 / 29.399.424`. O produto correto e
`56 · 68 · 84 · 92 = 29.428.224`. Diferenca de 28.800.

Nao muda nada: a leitura era de ordem de grandeza ("≈ 0", e de fato `1,58 × 10⁻⁵`). Registro
porque numero conferivel errado num documento que sera auditado custa mais depois do que
agora.

**Menor conserto:** trocar `29.399.424` por `29.428.224`.

### 6. `menor` — a ultima linha do artefato principal diz o contrario de §0

`gate_graus_caudas_s1_311.py` encerra com `veredito_do_gate: HA_CANDIDATO`, enquanto §0 diz
"Nenhum candidato sobreviveu". As duas estao certas em estagios diferentes — o gate aprova
11, o teste de identidade os mata — mas quem diffar o artefato contra o texto bate numa
contradicao aparente, e o artefato e a fonte.

**Menor conserto:** nomear o estagio na linha de resumo, p.ex.
`veredito_do_gate=HA_CANDIDATO(11) ; veredito_pos_anti_R13=NENHUM_SOBREVIVENTE`.

## Explicação rival

**A alternativa mais barata que produziria exatamente o mesmo resultado:** o gate nunca teve
acesso a informacao que procurava, e o negativo mede a estratificacao, nao a camada.

O argumento e forte e o construi ate onde da. A coluna `zeros` e constante igual a 0 nas 57
linhas (confirmei), logo o estrato e determinado por `negs` sozinho, e cada primo entrega um
vetor de counts de dimensao no maximo 15. `elementary_coeff(14, n, d)` nao depende de `p`.
Portanto os 464 candidatos sao, todos, funcionais lineares de um vetor de ~15 numeros com
coeficientes independentes de `p`. Tudo que distingue uma quadrupla de `D4` de outra dentro
do mesmo `negs` foi agregado antes de o gate rodar. Um residuo da camada `J(p)=2u` que nao
sobreviva a essa agregacao produz "nenhum candidato" de forma indistinguivel de "nao ha
residuo".

**Por que ela nao e bloqueante aqui:** a rival competiria com a conclusao se a conclusao
falasse da camada. Ela nao fala. §9 restringe por escrito — *"Nao afirmo nada sobre ...
`c₄(Γ_e)` fora da decomposicao por estratos de sinais"* — e a entrega ja aponta o invariante
mais fino como o proximo passo. A rival esta **dentro** do escopo declarado, nao contra ele.
E o que a mantem fora do bloqueio e uma linha de §9, entao ela nao pode ser retirada: se o
escopo de §9 for afrouxado em qualquer reescrita futura, este achado vira bloqueante.

Rival testada e **descartada**: "os 11 zeros sao artefato do codigo da outbox". Reimplementei
`c(n,d)` do zero, sem ler a implementacao da entrega, e obtive os mesmos 11 e nenhum a mais.

## O que não caiu

Tentei derrubar e nao consegui:

- **os 11 fechamentos sao identidade formal.** Verificado por implementacao independente.
  `c(n,7)=0` para os 7 `n` impares (mais `paridade::negs_impar`, que e a soma deles) e
  `c(7,9)=c(7,11)=c(7,13)=0`. Exatamente 11, exatamente os listados;
- **os artefatos reproduzem, e do zero.** Recompilei o `.cpp` e a CSV saiu identica a
  entregue; os tres scripts Python rodaram limpos. A afirmacao de §0 de que a metade
  **formal** do criterio de morte nao disparou esta correta;
- **o ground truth apareceu no output do programa**, como o papel exige, e antes da
  interpretacao: 244 celulas / 0 divergencias, `abs(D4)` exato nos quatro primos, `S1-309`
  reproduzido 29/29 por rota diferente da original;
- **a refutacao out-of-gate e solida.** `p=109` e `p=113` tem massa all-positive real e nao
  fecham (residuos 32 e 72). Reproduzi. O achado 2 e sobre o **estatuto** desse teste, nao
  sobre sua validade;
- **R2 se sustenta**, e por caminho que nao depende do achado 1: quatro primos no gate mais
  tres fora, por duas rotas (forma fechada e reenumeracao). O piso de reprodutibilidade do
  papel esta atendido sem precisar contar o nulo de emparelhamento. O conserto do achado 1
  **nao** deve rebaixar o rigor declarado;
- **a entrega reportou contra o proprio interesse.** §8 documenta um defeito do gate que
  aumenta a contagem de fechamentos de 11 para 13 — quer dizer, o achado que mais poderia
  ter salvado a hipotese foi levantado pelo executor, medido nas duas leituras, e nenhuma
  foi adotada por conveniencia. §7 declara a lacuna do modulo ausente do bundle sem
  esconde-la atras do contorno que funcionou. Isso e o oposto do modo de falha de `OP-097`;
- **nenhuma contradicao interna.** Varri os numeros de §3 a §8 uns contra os outros e contra
  as saidas: batem. O unico numero errado do documento e o de §4 (achado 5), e ele nao e
  usado em lugar nenhum;
- **nenhum claim promovido, nada escrito em `obsidian/`.** Os scripts do legado que gravam
  por caminho hardcoded nao foram executados, e conferi que a outbox e a unica arvore
  tocada.

## Oportunidades

Ja registradas nesta rodada, a partir de `outbox/propostas.md` (papel §12 — confirmei as 4
propostas do executor; `propor.js` criou `T-053` e encaminhou as 3 restantes):

- **`OP-115`** (pesquisa) — `N_all_positive` zera em 4 dos 7 primos medidos;
- **`OP-116`** (defeito, `conclusao-alem-da-amostra`, para `montador-contexto`) — o gate de
  `S1-309` julga grupo presente em um primo so como se fosse gate completo;
- **`OP-117`** (defeito, `divergencia-nao-comparada`, para `montador-contexto`) — modulo
  `auditoria_classificacao_quadratica_c4_gamma` ausente do bundle e das exclusoes;
- **`T-053`** — orbitas de `D4` sob o estabilizador dos 14 fatores.

Nova, nascida do achado 1 e generalizavel para fora desta tarefa:

- **`OP-118`** (defeito, `divergencia-nao-comparada`, para `agente-cientifico`) — nulo entra
  como controle sem que ninguem meca o poder dele contra os candidatos que ele deveria
  testar. Exigir a medida e trabalho novo, entao vai como oportunidade e **nao** como
  condicao deste parecer (papel §10).

## Menor conserto

Este parecer e `maior`, nao `bloqueante`: nao ha nada a refazer e nenhum numero a remedir.
Basta reescrever escopo, com a medida que este parecer ja entrega:

1. **§0 e §6.1** — declarar que o nulo de emparelhamento teve poder nulo contra os 13
   fechamentos realizados (`57/57 counts ≡ 0 mod 4`), remover "via independente", e parar de
   conta-lo como um dos dois controles que sustentam o rigor. **Manter R2**, que se apoia na
   reprodutibilidade;
2. **§1** — registrar que a terceira conjuncao do criterio de sucesso era insatisfazivel
   para o conjunto de candidatos realizado;
3. **§8** — separar veredito de criterio: congelada fecha pelo ramo pre-registrado;
   materializada chega ao mesmo veredito por teste substituto fora do gate;
4. **§5** — trocar a justificativa da antissimetria pelo argumento de pareamento, ou
   apoiar-se na avaliacao numerica;
5. **§7** — qualificar a independencia: real nos 42 estratos de 61/73/89, definicional nos
   15 de `p=97`;
6. **§4** — `29.399.424` para `29.428.224`;
7. **artefato** — nomear o estagio na linha final de `gate_graus_caudas_s1_311.py`.

Os itens 1 a 3 sao o que faz este parecer ser `maior`. Os itens 4 a 7 sao `menor` e
poderiam seguir sem bloquear nada.
