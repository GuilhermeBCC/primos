---
id: RC-T-060
tipo_documento: avaliacao.revisao_critica
estado_documental: em_revisao
autoria: Guilherme Farias Lima
alvo_entidade: T-060
severidade: maior
estado: aberta
ator: agente-2
origem: T-060, ordem de revisor-critico de agente-2 em 2026-08-18
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# RC-T-060 — os seis vereditos se sustentam e o de Rota 21 e solido, mas a hipotese conclui causa que o criterio pre-registrado nao testa: a rival estrutural (Rota 21 e a unica Rota derivada do conjunto) preve o mesmo 1-de-6 sem defeito autoral nenhum

## Contrato e execução

A entrega promete, pelo objetivo de `tarefa.md`: para cada uma das seis Rotas (16 a 21),
declarar se o script citado implementa o modelo que o texto afirma ter validado, **citando a
linha do script**. O criterio de morte pre-registrado dispara se algum dos seis scripts nao
abrir.

**Medi de novo, do disco do bundle, sem reusar numero da entrega.** Reli integralmente
`17_kummer_asymptotic_valuation.py`, reli as faixas citadas de `12`, `13`, `14`, `15` e `16`,
reli a Rota 21 inteira, refiz as agregacoes `awk` sobre os seis CSV e refiz as varreduras por
`grep`. **Todas as citacoes de linha da entrega reproduzem exatamente**, sem excecao:

| verificacao | resultado |
|---|---|
| linhas dos seis scripts | 108 / 122 / 199 / 118 / 125 / 103 — confere |
| `12` linhas 58 e 68 | verbatim confere |
| `13` linhas 45, 70, 85, 86 | verbatim confere |
| `14` linhas 8 a 15, 96, 97, 104 | verbatim confere |
| `15` linha 69, e `get_row_valuation_sum_exact` na 22 contando carries | confere |
| `16` linhas 25 a 30, e `sum_valuations_brute` na 6 contando carries | confere |
| `17` tem so `def` nas linhas 6 e 13; a 6 e identica as 25 a 30 de `16` | confere |
| `17` linhas 37 a 43 | verbatim confere |
| `kummer_general_carry.csv` | **18 de 85** com `Discrepancy` != `0.00e+00` — confere |
| `kummer_single_carry.csv` | 2 de 20 nao nulas (`2,7`: 2.22e-16; `5,4`: 4.44e-16) — confere |
| `kummer_valuation_sum.csv` | 0 de 3.003 nao nulas — confere |
| `kummer_asymptotic_valuation.csv` | cabecalho sem coluna de discrepancia — confere |
| `kummer_row_carry.csv` | cabecalho `Prime,Row_n,Carry_k,Count` — confere |

**O veredito central — Rota 21 NAO SUSTENTA — e solido e eu o confirmo por medicao propria.**
`17_kummer_asymptotic_valuation.py` tem uma unica rotina alem de `main`, ela e a forma fechada
da Rota 20, e `diff` (linha 43) e a definicao de `epsilon` pelo isolamento da linha 43 do
documento. Nao ha medicao que possa falhar. A palavra *"empiricamente"* (Rota 21 linha 63) e a
expressao *"discrepancia observada"* (linha 66) descrevem procedimento que o script nomeado nao
executa, e o `Status` R4 da linha 7 repousa nisso.

**Lacuna:** nenhuma no que foi medido. A lacuna esta na **camada de hipotese** que a entrega
empilhou acima do objetivo contratado, e em tres imprecisoes de redacao que o proprio documento
contradiz.

## Achados

1. **`maior` — a hipotese conclui uma causa que o criterio pre-registrado nao consegue testar,
   e a rival mais barata nao foi excluida.** A hipotese da §1 e *"se o genero de defeito de
   `T-054` §5 for propriedade do lab e nao da Rota 22 isolada, entao ao menos uma das Rotas 16
   a 21 nomeia um script que..."*, e a §10 conclui *"o genero de defeito de `T-054` §5 reaparece
   uma vez"*. **Nao estou reinterpretando o criterio depois do resultado** (papel §10): o
   criterio pre-registrado — `>= 1` Rota divergente — foi de fato satisfeito, e `apoiada` esta
   correto contra ele. O achado e outro: o criterio testa a **existencia** de uma divergencia e
   a conclusao afirma a **causa** dela, e a forma logica e afirmacao do consequente.
   **A rival mais barata, e nao excluida:** a Rota 21 e a unica Rota **derivada** do conjunto.
   Sua propria §1 (linha 16) define `mu_p(p^m) = T_p(p^m) / (p^m(p^m+1)/2)`, onde `T_p` **e** o
   teorema da Rota 20, e sua §3 (linhas 40 a 49) obtem `epsilon` por isolamento algebrico
   daquilo. Uma Rota cujo objeto e um rearranjo do teorema anterior **nao tem quantidade
   independente para medir**: qualquer script dela, salvo recontar carries do zero, sera
   tautologico por construcao. Essa rival preve exatamente o 1-de-6 observado, exige zero
   hipoteses sobre o autor, e explica por que a divergencia caiu justo na unica Rota derivada.
   **Agrava** que a propria entrega mede a disanalogia e conclui recorrencia mesmo assim: a §8.3
   registra que na Rota 22 o script **contradiz** o texto (`2 - 2*log(2)` contra `1.5`) enquanto
   aqui ele apenas **nao contem** a quantidade, e a chama *"defeito de lastro, nao de
   contradicao"* — dois defeitos de genero diferente nao sustentam "o genero reaparece".
   **Nao invalida nenhum dos seis vereditos**, que sao sobre correspondencia texto-codigo e
   estao todos corretos. Invalida a leitura causal da §1 e da §10.
   **Menor conserto:** na §1 e na §10, dizer que o criterio decide apenas *"existe >= 1
   divergencia"* e registrar a rival estrutural como nao excluida — uma frase em cada. A §12 ja
   limita os vereditos; nao limita esta inferencia.

2. **`menor` — a §3 afirma exclusividade que a §8 do mesmo documento desmente verbatim.** A §3
   conclui, em negrito: *"Das seis, esta e a unica que qualifica o zero corretamente."* Mas a
   Rota 21 linha 66 — **citada verbatim pela propria entrega na §8**, com a ressalva inclusa —
   diz *"foi **exatamente zero** (ou dentro do limite de maquina $10^{-16}$)"*. Varri as seis:
   **duas** qualificam (16 na linha 68 e 21 na linha 66); as outras quatro (17:65, 18:88, 19:88,
   20:86) afirmam exatidao sem ressalva. E o genero de `OP-097` — afirmar numa linha e negar
   noutra — dentro da entrega que existe para procurar esse genero.
   **Menor conserto:** *"das seis, duas qualificam o zero (16 e 21); as outras quatro afirmam
   exatidao sem ressalva"*.

3. **`menor` — o titulo em negrito da §9 e falso como escrito, e e o titulo de uma proposta.**
   A §9 afirma em negrito: *"**nenhum dos seis scripts calcula um coeficiente binomial em
   momento algum.**"* Duas frases depois ela mesma escreve: *"O unico `math.comb` do conjunto
   esta em `13` linha 38"*. Conferi: `13` linha 35 define `binomial`, linha 38 e
   `return math.comb(n, k)`, e a linha 45 a chama. **Script 13 calcula coeficientes binomiais.**
   A tese que a §9 quer defender — *nenhum script calcula binomial **no lado medido*** — e
   verdadeira e eu a confirmei; o enunciado literal nao e. **Agrava** que essa mesma frase falsa
   e o **titulo** da proposta 2, isto e, o que a fila de triagem le. Mesmo genero, menor, na
   mesma secao: *"os cinco scripts irmaos tem duas rotinas"* — `13` tem quatro, `14` e `15` tem
   tres (contado por `grep -n '^def '`); o que a frase sustenta (*"este tem uma, e ela e
   fechada"*) e correto.
   **Menor conserto:** *"nenhum dos seis scripts calcula um coeficiente binomial no lado
   medido"*, na §9 e no titulo encaminhado — apliquei este conserto ao encaminhar (veja
   `## Oportunidades`).

4. **`menor` — a metade Rota 19 da §9 reencontra achado aberto que estava no proprio bundle, sem
   cita-lo.** A §9 mede que na Rota 19 a forma fechada vem de Legendre e o lado medido vem de
   Kummer, e propoe rodar um teste para distinguir. Isso e, no mecanismo, o **Achado 1 de
   `RC-T-054`** (`maior`, `estado: aberta`), que esta em
   `bundle/arquivos/research/tarefas/T-054/outbox/revisao-critica.md` — dentro do bundle desta
   tarefa — e que ja mediu a questao: 45 pares `(base, n)` com bases **compostas** (4, 6, 8, 9,
   10, 12, 15, 100, 1000), **0 falhas**. A entrega cita `OP-149`, que e derivada desse achado,
   mas nunca o parecer. Consequencia pratica: a proposta 5 (agora `T-062`) justifica-se sem
   mencionar que a evidencia adjacente ja existe e ja estreita o desfecho esperado, e quem
   executar `T-062` recomeca sem ela. Pelo mesmo parecer, a identidade de Legendre valendo em
   base composta e **teto R0** como enunciado isolado — resultado do gate de tautologia que a
   entrega tambem nao menciona, embora aplique o raciocinio do gate corretamente a Rota 21.
   **Nao rebaixa o veredito da Rota 19**, que e sobre texto-codigo e esta certo.
   **Menor conserto:** citar `RC-T-054` Achado 1 na §9 e no `porque` de `T-062`.

## Explicação rival

Construida contra o resultado principal, e **e o Achado 1**: a Rota 21 e a unica Rota derivada
do conjunto, seu objeto e definido como o teorema da Rota 20 dividido por uma contagem, e por
isso ela nao tem quantidade independente que um script pudesse medir. Essa explicacao produz o
mesmo 1-de-6 sem postular defeito autoral nenhum, e e mais barata que a da entrega, que precisa
supor um habito de escrita compartilhado entre Rota 21 e Rota 22.

**O que a rival nao alcanca, e por isso o veredito sobrevive:** ela explica por que o *script* e
tautologico; nao explica por que o *texto* diz *"validados empiricamente"*, *"discrepancia
observada"* e carimba **R4 - Rigor Cientifico Maximo**. Sob a rival, a redacao correta seria
*"consequencia algebrica da Rota 20, sem validacao independente"* — e ela nao esta la. A
medicao da §8.3 sobrevive intacta; o que cai e a leitura causal da §1 e da §10.

Rival testada e **excluida** contra a Rota 21: *"o script mede sim, e a entrega e que leu
errado"*. Falsa — `grep -n '^def '` sobre `17_kummer_asymptotic_valuation.py` retorna so as
linhas 6 e 13, a 6 e identica caractere a caractere as linhas 25 a 30 de `16`, e nao ha loop de
digito, contagem de carry ou varredura de `(n,k)` em lugar nenhum do arquivo. Confirmei lendo o
arquivo inteiro, nao so por `grep`.

## O que não caiu

- **as seis decisoes**, uma a uma. Nao derrubei nenhum veredito. Os cinco `sustenta` conferem
  linha a linha, e o `NAO SUSTENTA` da Rota 21 e o achado real desta tarefa;
- **a disciplina de citacao**, que e o ponto mais forte da entrega: **toda** linha citada
  reproduz verbatim, nos seis scripts e nas seis Rotas. Nao achei uma unica citacao errada;
- **o criterio de morte**, corretamente declarado nao acionado — os seis scripts abriram, e a
  contagem por `wc -l` regenera;
- **as tres anomalias de CSV** (18 de 85 na Rota 17; ausencia de coluna na Rota 18; ausencia de
  coluna na Rota 21) regeneram exatamente, com os mesmos comandos publicados;
- **a §2**, que declara o metodo por arquivo **e os limites do que o metodo nao cobre**, incluindo
  que os dois CSV grandes foram agregados e que linha corrompida no miolo passaria. Isso e o que
  `OP-147`/`OP-074`/`OP-093` pedem, e esta feito;
- **a §11**, que lista nove coisas nao medidas, inclusive as que enfraquecem a propria entrega
  (nao rodou nada, nao auditou os teoremas, nao viu os graficos);
- **disciplina de escopo**: nada fora de `outbox/`, nada escrito em `obsidian/`, nenhum claim
  promovido, e a §11.8 recusa explicitamente decidir sobre `C-093`;
- **`OP-138` mudou o comportamento do executor** (§11.9): todo campo das propostas veio em uma
  linha, e nenhuma foi truncada. A rota de oportunidade funcionou, e vale registrar que
  funcionou.

## Oportunidades

**`OP-150` regenerou no ato, e esta e a segunda medicao dela.** Aceitei as **seis** propostas e
chamei `propor.js confirmar --ator agente-2 --aceitar 1,2,3,4,5,6`. A ferramenta criou `T-062` e
`T-063` das duas de tipo tarefa e gravou **`recusada` nas quatro de tipo oportunidade, que eu
aceitei**. O criterio de morte de `OP-150` dizia que ela falharia se o comportamento nao
regenerasse: regenerou, em outra tarefa e com outro ator.
`research/tarefas/T-060/outbox/propostas.md` agora afirma quatro recusas que nao existiram —
**leia este paragrafo, nao aquele bloco**.

Encaminhei as quatro por `oportunidades.js criar`, com o corpo preenchido e a medicao regenerada:

| proposta | virou | titulo |
|---|---|---|
| 1 | **`OP-160`** | Rota 21 declara validacao empirica num script que nao mede nada |
| 2 | **`OP-161`** | nenhum dos seis scripts calcula binomial **no lado medido** |
| 3 | **`OP-162`** | Rota 17 declara zero exato com 18 de 85 linhas nao nulas no CSV |
| 4 | **`OP-163`** | CSV da Rota 18 sem coluna de discrepancia **e filtrando as linhas zero** |

Dois titulos sairam diferentes do que o executor escreveu, e ambas as mudancas estao declaradas
no corpo da oportunidade correspondente:

- em `OP-161` apliquei o conserto do Achado 3 — *"no lado medido"* — porque o enunciado literal
  do executor e falso e o titulo e o que a triagem le. A tese nao mudou;
- em `OP-163` fundi um achado meu ao do executor: `14_kummer_row_carry.py` linha 99
  (`if obs > 0 or exp > 0:`) **filtra** as linhas de contagem zero antes de gravar, entao o CSV
  congelado da Rota 18 nao e nem registro completo da varredura. Reforca, por segundo caminho, a
  ressalva que a entrega ja fizera na §5. Fundi em vez de abrir a quinta porque e o mesmo
  artefato e o mesmo conserto.

Em `OP-161` registrei tambem o ponteiro do Achado 4 (`RC-T-054` Achado 1, 45 bases compostas, 0
falhas), para que `T-062` nao recomece sem ele.

Aceitei as seis, o que e incomum para uma postura que e de refutar por padrao. O motivo, e ele
vale por proposta: as quatro oportunidades tem medicao que eu regenerei do disco, e as duas
tarefas trazem criterio de morte falseavel e nascem de secao identificada do resultado (§8 e §9),
nao de tema solto. Nenhuma acumulou duas negativas das tres perguntas da §12.

## Menor conserto

O parecer e **`maior`**, nao bloqueante: nao impede integracao, exige reescrita de escopo. Para
fecha-lo bastam os quatro consertos acima, e **um so e pre-requisito** para qualquer superficie
que cite esta entrega — o Achado 1, retirar da §1 e da §10 a inferencia causal que o criterio
pre-registrado nao testa. Os Achados 2, 3 e 4 sao correcoes de texto na entrega; o 3 ja foi
aplicado no titulo encaminhado a fila. Nenhum toca `obsidian/`.
