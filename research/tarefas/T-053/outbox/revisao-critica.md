---
id: REV-CRITICA-T-053
tipo_documento: avaliacao.revisao_critica
estado_documental: final
autoria: Guilherme Farias Lima
tarefa_id: T-053
ator: agente-3
severidade: maior
registro_canonico: research/revisoes/RC-T-053-o-veredito-inconclusivo-repousa-numa-ambiguidade-que-a-propr.md
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# Parecer de mérito — T-053

Postura: refutar. **Severidade do parecer: `maior`.** Nenhum achado e bloqueante: as medicoes
sobrevivem inteiras, e o que nao sobrevive e o rotulo `inconclusivo` que a entrega poe sobre
elas. Registro identico ao de `RC-T-053`.

## Contrato e execução

**Ator deste parecer: `agente-3`.** Registro no corpo porque `revisao-critica.js criar`
aceitou `--ator agente-3` e nao gravou campo nenhum no frontmatter — recorrencia direta de
`OP-108`/`OP-139`, que chegaram a esta ordem pela rota de oportunidades.

**Prometido** (`tarefa.md` + `outbox/hipotese-pre-registrada.md`, esta com sha registrado
antes de medir): que as orbitas de `D4` sob `G = S4 x C2` produzem, no gate completo em
`p = 61, 73, 89, 97`, ao menos um candidato que fecha, **nao e identidade formal em `Z[p]`**,
e sobrevive ao nulo de emparelhamento.

**Medido:** 571 orbitas + 27 agrupamentos ao gate; 256 + 4 fechamentos; nulo de 200
permutacoes; teste anti-`R-13` em aritmetica exata; explicacao rival do mecanismo; dependencia
de massa all-positive. Rigor declarado R2.

**A lacuna e uma so, e nao esta na medicao:** a entrega declara `inconclusivo` porque duas
leituras do controle decisivo discordam sobre 36 dos 256 fechamentos, e se recusa a arbitrar.
Sob **cada uma** das duas leituras, porem, a entrega tinha resposta determinada — e nao deu
nenhuma. Isso e achado 1.

**Reproduzi as medicoes antes de criticar.** Todos os numeros de titulo saem dos artefatos da
propria `outbox/`, recontados por mim linha a linha:

| afirmacao da entrega | recontagem independente | fonte |
|---|---|---|
| 256 FECHA / 315 FALHA em 571 | 256 / 315 | `gate_orbitas_s1_311.csv` |
| `primos_presentes = 4` e `COMPLETO` em todas | 571 / 571 | idem |
| 260 fechamentos persistem fora do gate | 260 linhas, todas `PERSISTE_FORA_DO_GATE` | `anti_r13_orbitas.csv` |
| FECHA&poli = 220, FECHA&~poli = 36, FALHA&poli = 0, FALHA&~poli = 315 | 220 / 36 / 0 / 315 | `polinomialidade_orbitas.csv` |
| 439 com forma fechada; FECHA&div = 249, FALHA&~div = 190 | 439; 249 / 190 | `mecanismo_divisibilidade.csv` |
| 439 de 439 se anulam em `(p,u^2) = (5,1)` | 439 / 439 | idem |
| os 36 sobreviventes | 36 linhas | `anomalia_36_sobreviventes.csv` |

E conferi a **unica formula fechada que a entrega publica**, por aritmetica minha e nao pela
dela: `T_O(p) = 48 (p-5)(p - 2 - 2u^2)` para a orbita 38 reproduz os **sete** valores medidos
de `T_38` — `24192, 172992, 149184, -295872, 446976, 444288, 67392` — incluindo os tres primos
fora do gate. A expansao nos coeficientes publicados (`480, -336, 480, 48, -96, 0`) tambem
confere termo a termo. Nao encontrei divergencia numerica em nenhum ponto que conferi.

## Achados

### Achado 1 — `maior`. O `inconclusivo` e mais fraco do que a propria evidencia da entrega permite

A entrega apresenta §7.1 e §7.2 como **duas leituras co-iguais** do controle decisivo e se
abstem (§8). Tres coisas medidas contradizem essa simetria:

1. **A hipotese pre-registrada ja escolhe o anel.** Ela define o criterio de sucesso como
   *"nao e identidade formal **em `Z[p]`**"* — a mesma formula que `RETRACTIONS.md` linha 21
   usa. "Identidade em `Z[p]`" e uma afirmacao sobre o anel de polinomios, que e exatamente o
   marcador de §7.2. A frase de §7.1 conclui o **mesmo predicado** ("o candidato e identidade
   formal em `Z[p]`") a partir de um **teste**: persistir fora do gate. Nao sao duas
   definicoes rivais; e uma definicao e uma operacionalizacao dela.
2. **A propria entrega mede que a operacionalizacao e invalida.** Persistir noutros primos e
   condicao *necessaria* de identidade polinomial, nao suficiente, e §7.2 exibe as 36
   testemunhas: fecham em 16/16 primos e **nao** sao polinomio em `p`, com o controle do
   ajustador passando (`220/220` seguem polinomio numa amostra disjunta). Uma regra de decisao
   que a mesma entrega demonstra gerar 36 falsos positivos nao pode empatar com a definicao
   que ela pretendia operacionalizar.
3. **O artefato compromete-se onde a prosa recua.** `saida_polinomialidade.txt` anota, de
   proprio punho do programa: `FECHA & ~polinomio = 36  <- unicos candidatos possiveis de
   conteudo aritmetico`. O codigo entregue adota §7.2; §8 diz nao adotar nenhuma.

E ha um ponto que fecha o argumento independentemente de qual leitura governe: **sob as duas,
a entrega tinha resposta.** Pela letra das Instrucoes, o criterio de sucesso **nao** e
satisfeito (260 de 260 colapsam) e a linha vertical de S1 encerra; pelo verbatim de `R-13`,
**e** satisfeito por 36. O que estava em aberto nao era o veredito sob um contrato, era **qual
contrato governa** — e isso e questao de montagem, nao de merito. A saida correta era relatar
o veredito sob o contrato que vincula o executor (as Instrucoes) e registrar a divergencia
como oportunidade; a entrega registrou a oportunidade e suprimiu os dois vereditos.

Isto **nao invalida medicao nenhuma**. Invalida a rotulagem do estado de execucao e a §8.

> **Menor conserto:** em §8, citar a formula pre-registrada "identidade formal **em `Z[p]`**",
> declarar qual das duas ela seleciona — ou, se a entrega sustenta que nao seleciona, dizer
> por que "em `Z[p]`" nao decide — e emitir o veredito sob o contrato que vincula o executor,
> mantendo a divergencia como oportunidade. Nenhuma medicao muda; muda o rotulo de §0 e a
> conclusao de §8.

### Achado 2 — `menor`. A "concordancia 100,00 %" de §7.3 soma um teorema a uma medicao, e omite o denominador

A tabela 2x2 de §7.3 tem uma celula que **nao poderia ser diferente**: se a forma fechada e
exata e `(p-5)` a divide identicamente, entao `T_O(p) = 0 mod (p-5)` em todo primo e o
candidato fecha **necessariamente**. Logo `FALHA & divisivel = 0` e consequencia algebrica,
nao resultado empirico. O conteudo empirico do quadro esta inteiro na outra celula —
`FECHA & nao divide = 0` — e essa sim e informativa.

Segundo ponto, de escopo: o quadro cobre as **439 de 571** orbitas que admitem forma fechada,
e explica **249 dos 256** fechamentos (97,3 %). As 7 orbitas sem forma fechada fecham o gate e
ficam fora do mecanismo. A frase *"o gate ... e um detector de divisibilidade por `(p-5)` na
forma fechada"* carrega, como escrita, um universal que a medicao nao cobre.

Registro que a **direcao** do diagnostico sobrevive: `FALHA & polinomio = 0` em 220 e um
resultado forte e independente desta objecao, e o controle do ponto contra o divisor
(439/439 se anulam em `(5,1)`, inclusive os 190 que falham) e o controle certo e passa.

> **Menor conserto:** marcar a celula `FALHA & divisivel` como forcada por algebra, trocar
> "concordancia 100,00 %" por "zero excecao na unica celula livre", e qualificar a frase do
> detector com o denominador (439 de 571 candidatos; 249 de 256 fechamentos).

### Achado 3 — `menor`. O gate de tautologia nao foi aplicado as formas fechadas em `(p, u^2)`, nem declarado inaplicavel

O gate de tautologia exige, antes de qualquer forma fechada que pretenda descrever quantidade
aritmetica subir a R2+, avaliar a formula em `p` **nao-primo** e verificar que ela **falha**
ali. §7.2 faz exatamente isso para os 220 polinomios em `p` (composto, negativo, zero —
`220/220` em cada braco), e o faz para **confirmar** a identidade. Para as **29** formas em
`(p, u^2)` — que sao as que a entrega exibe, incluindo a formula publicada da orbita 38 — a
avaliacao nao existe: conferi `outbox/codigo/modelo_p_u_blind.js` e ele nao tem nenhuma
avaliacao em `p` composto, negativo ou zero.

O gate e parcialmente aplicavel aqui, e por isso a omissao nao e automatica: `u` fica bem
definido em compostos `= 1 mod 4` com representacao unica como soma de dois quadrados
(`25 = 3^2 + 4^2`, `u = 3`), e ambiguo em outros (`65 = 1^2 + 8^2 = 4^2 + 7^2`). A entrega nao
roda nem o caso aplicavel nem declara a inaplicabilidade com a razao.

Atenuante que registro: a entrega **nao promove claim** sobre as 29 e diz explicitamente
(§7.5) que nao afirma conteudo aritmetico para elas. Por isso `menor` e nao `maior` — o gate
protege contra uma afirmacao que a entrega nao faz.

> **Menor conserto:** uma linha em §7.4 declarando que o gate de tautologia nao se aplica as
> formas em `(p, u^2)` porque `u` nao esta definido — ou e ambiguo — em `p` nao-primo, e que as
> 29 permanecem, por isso, nao testadas por ele. Rodar a avaliacao nos compostos de
> representacao unica e melhor, mas nao e condicao deste parecer.

### Achado 4 — `menor`. O ajuste em `(p, u^2)` e uma busca de modelo, e §7.4 nao diz isso

§7.4 apresenta *"Ajuste exato em 16 primos, predicao cega em 4"* como se a base fosse unica e
pre-declarada. `modelo_p_u_blind.js` tem, de fato, uma **escada de tres bases** (6, 10 e 15
monomios `p^i (u^2)^j`, graus totais 2, 3 e 4) e escolhe por candidato a menor que ajusta
exato. Um leitor de §7.4 nao consegue avaliar os graus de liberdade do "ajuste exato" sem
abrir o codigo.

Medi a distribuicao, e ela **favorece** a entrega — motivo pelo qual isto e `menor` e nao
`maior`: das 439 com modelo, **425 usaram a base de 6** e 14 a de 10; entre os 29
sobreviventes, **24 usaram 6** e 5 usaram 10. **Nenhum candidato precisou da base de 15**, e
`livres = 0` em todos (`rank` = tamanho da base). Com 16 primos de ajuste, isso significa 10
ou 6 restricoes satisfeitas exatamente **alem** do ajuste, mais 4 predicoes cegas. A omissao
custou credito a entrega, nao o inverso.

> **Menor conserto:** uma linha em §7.4 com a escada (6/10/15, escolhida a menor que ajusta
> exato) e a distribuicao medida (425/14/0 nas 439; 24/5/0 nos 29), mais `livres = 0`.

## Explicação rival

Tentei construir a explicacao mais barata que produziria os resultados de titulo sem que haja
qualquer conteudo, e a que existe **a propria entrega ja construiu e ja venceu**: os 43,5 % de
fechamento nao sao candidatos raros sobrevivendo ao acaso, sao o gate selecionando a favor de
divisibilidade identica por `(p-5)` — isto e, a favor do modo de falha de `R-13`. A entrega
levanta essa explicacao contra o proprio resultado, mede-a, e ela derruba 220 dos 256
fechamentos. Isto e o oposto de carimbo.

Restam **duas** explicacoes rivais que a entrega **nao** excluiu, e nenhuma e bloqueante:

1. **Para os 29:** forma fechada exata em `(p, u^2)` pode ser identidade formal num anel maior
   — `Z[p, u]` em vez de `Z[p]` — em vez de conteudo aritmetico. A entrega **declara** esta
   rival em §7.5, sem afirmar contra ela; nao esta excluida, e por isso os 29 nao sustentam
   nada. Nao e bloqueante porque a entrega nao afirma o contrario. E a rival que o achado 3
   torna testavel.
2. **Para as 7 sem forma fechada:** a explicacao mais barata para "fecha em 16/16 e nao cabe
   em base de grau <= 4" e que a base testada e curta demais, nao que haja residuo aritmetico.
   A entrega tambem nao afirma o contrario, e o registra como nao-medido.

Para os 220 nao ha rival mais barata a construir: a identidade esta confirmada onde a
interpretacao aritmetica nem existe (`p` composto, negativo e zero), que e o teste que fecha a
questao.

## O que não caiu

Ataquei o que segue e **nada caiu**:

- **Todos os numeros de titulo reproduzem** dos artefatos da `outbox/`, recontados por mim
  (tabela em "Contrato e execução"). Nao achei uma divergencia.
- **A formula publicada e correta.** `48 (p-5)(p - 2 - 2u^2)` reproduz os 7 valores medidos de
  `T_38`, incluindo 3 primos fora do gate, e a expansao nos coeficientes publicados confere.
- **As duas predicoes estruturais eram pre-registradas e se confirmaram**, com o teste certo:
  `W_S` constante na orbita em 114.688 pares (orbita, primo), **0 violacoes**, desvio maximo 0.
- **Ground truth do ajustador nos dois sentidos** — rejeita as bases de grau 2 e 3 para o alvo
  `|D4|` de grau 4, aceita a de grau 4, prediz `4/4` cegos, e da coeficientes de `u^2`
  exatamente zero, como tem de dar. Um ajustador que so aceita nao e ground truth; este
  rejeita.
- **O teste de polinomialidade nao tem escada nem sobreajuste:** interpolacao de Newton em 5
  primos (logo grau <= 4 sempre) e **11 predicoes cegas** decidindo. `315 + 36 = 351`
  rejeitados. Procurei folga aqui e nao ha.
- **O controle que separa o ponto do divisor e o controle certo e passa:** 439/439 modelos se
  anulam em `(5,1)`, inclusive os 190 que FALHAM — logo o discriminante nao pode ser o ponto.
- **O nulo e honesto sobre o proprio alcance.** Poder 1,000 por candidato e `p99,5` de
  resolucao com `M = 200`; e a entrega declara, sem ser cobrada, que o nulo **nao** separa
  estrutura aritmetica de identidade formal. Verificacao independente que corrobora §7.6:
  `padroes_ocupados = 16383` em `p = 61, 73, 89, 101` contra `16384` em `97, 109, 113` — exatamente
  os primos com `N_all_positive > 0`.
- **Pergunta 9 (afirmacao de ausencia sobre fonte externa) — passa.** As duas afirmacoes de
  sabor-ausencia da entrega estao explicitamente recuadas: *"nao encontrei sinal de que tenha
  avancado, mas ausencia de sinal num bundle congelado nao e evidencia"* e *"nao afirmo
  originalidade: o portao de precedencia mediu ausencia destes simbolos em tres arquivos,
  numa data"*. Nenhuma afirmacao de ausencia sem marcador.
- **Linguagem:** procurei *trivial, obvio, claramente, consequencia direta, basta ver* na
  entrega inteira. Nao ha ocorrencia que esconda ausencia de prova.
- **Nao houve promocao de claim**, nada escrito em `obsidian/` nem em `legacy/`, e a entrega
  registra por que os dois scripts congelados que montam caminho de saida nao foram executados
  de dentro da copia congelada.
- **A entrega relata contra si mesma** em tres pontos onde ninguem a cobraria: a previsao da
  montagem que **nao** se confirmou (§5, `OP-116` sob orbitas), o mecanismo que derruba 220 dos
  proprios fechamentos (§7.3), e o limite de `R-13` sobre predicao cega (§7.5).

**Nao encontrei defeito bloqueante.** Declaro isso como resultado, nao como endosso: os quatro
achados acima sao o que sobrou de uma tentativa de derrubar a entrega, e nenhum toca a
validade de uma medicao.

## Oportunidades

Confirmei as **6** propostas do executor (`propor.js confirmar --aceitar 1,2,3,4,5,6`). As
tres perguntas do papel passam em todas: cada uma nomeia o que no resultado a pediu, todas sao
deste lab, e as duas tarefas trazem criterio de morte com ramo falseavel.

- criadas `T-074` (as 7 orbitas sem forma fechada) e `T-075` (colisao de **forma**, nao de
  simbolo, com `C-074` por Somas de Jacobi);
- roteadas por mim, ja com corpo preenchido: `OP-234` (o gate seleciona a favor de identidade
  formal — `diretor`), `OP-235` (segundo ramo do criterio de morte insatisfazivel por
  construcao — `diretor`), `OP-236` (as duas leituras do anti-`R-13` sem arbitro —
  `montador-contexto`), `OP-237` (`zeros` constante zero por construcao — `montador-contexto`).

**Ressalva sobre `T-074`:** aceitei-a pelo criterio de morte, que e falseavel nos dois ramos,
mas registro que o **objetivo** como escrito e tautologico — *"admitem forma fechada ... **ou**
permanecem sem forma fechada conhecida"* esgota as possibilidades. Quem montar `T-074` deve
reescrever o objetivo na forma afirmativa; o criterio de morte ja esta correto e e ele que o
fluxo cobra.

**Duas recorrencias de defeito aberto, medidas nesta rodada, e nao registro duplicata de
nenhuma:**

- **`OP-150` reproduziu-se.** Aceitei as 6 propostas; `propor.js confirmar` gravou
  permanentemente **"recusada"** para as 4 do tipo oportunidade em `outbox/propostas.md`,
  linhas 60-63, exatamente o que `OP-150` mediu em `T-054`. Por isso as roteei a mao por
  `oportunidades.js criar`. Um leitor futuro de `propostas.md` lera "recusada" onde houve
  aceite — o registro permanente esta errado, e o certo esta aqui e nos quatro `OP-`.
- **`OP-108`/`OP-139` reproduziram-se.** `revisao-critica.js criar --ator agente-3` aceitou a
  flag e nao gravou ator nenhum no frontmatter deste parecer. Meu ator esta no corpo, no topo.

## Menor conserto

Nenhum achado e bloqueante, entao nao ha bloqueio a levantar — mas o parecer nao e carimbo,
e o achado 1 exige acao antes de a entrega ser lida como conclusiva:

1. **Achado 1 (`maior`, o unico que muda o que a entrega afirma):** citar em §8 a formula
   pre-registrada "identidade formal **em `Z[p]`**", declarar qual leitura ela seleciona (ou
   por que nao seleciona), e emitir o veredito sob o contrato que vincula o executor. Manter
   `OP-236` aberta como a divergencia de montagem que e. Nenhuma medicao muda.
2. **Achado 2 (`menor`):** marcar a celula forcada por algebra e qualificar o "detector" com o
   denominador (439 de 571; 249 de 256).
3. **Achado 3 (`menor`):** declarar em §7.4 a inaplicabilidade do gate de tautologia as formas
   em `(p, u^2)`, com a razao (`u` indefinido ou ambiguo em `p` nao-primo).
4. **Achado 4 (`menor`):** uma linha com a escada de bases e a distribuicao medida.

Os itens 2 a 4 sao redacao sobre medicao que ja existe. O item 1 e o unico que altera uma
conclusao — e a altera para **mais forte**, nao para menos.
