---
id: RC-T-163
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-163
ator: agente-2
severidade: menor
estado: aberta
origem: T-163, revisao de merito por agente-2 (revisor-critico)
criado_em: 2026-09-17T14:30:28-03:00
atualizado_em: 2026-09-17T14:30:28-03:00
---

# RC-T-163 — a secao 4 afirma que criada cruzava em 4 dos 8 pontos sob media e na maioria dos pontos onde algo cruzava; a propria tabela da entrega (secao 3) e RES-T-105 secao 5 dao 3 de 8 e 3 de 7

## Contrato e execução

**Prometido** (`tarefa.md`, `bundle/instrucoes.md`): rodar a varredura completa (dez estados x
oito pontos) sob `r = mediana_recente_horas / media_horas`, com o `T` de 15/ago corrigido
(`RC-T-105` achado 1), e responder se o conjunto que cruza e identico a `{top-1}` nos oito
pontos.

**Medido, conferido por mim.** Reexecutei `outbox/codigo/varredura-estados.js` a partir da
pasta da tarefa: `node outbox/codigo/varredura-estados.js` devolve saida **byte a byte
identica** a `outbox/tabelas/medicao.txt` (`diff` vazio). Os dois `sha256` de entrada
(`cadeia_congelada.csv` de T-114, `replay.js` de T-106) conferem contra `prova-contexto.md`. O
`diff` entre `bundle/arquivos/.../T-105/outbox/codigo/varredura-estados.js` e o instrumento
desta entrega confirma a alegacao da secao 2: a unica mudanca em codigo reusado e o numerador
de `razao` (`media_recente_horas` → `mediana_recente_horas`), e as duas adicoes
(`## 1.3` ground truth dos nove estados, `kEmbaralhadoMediana`) sao exigidas literalmente por
`bundle/instrucoes.md` ("Ground truth... reproduza para os NOVE estados" e "Controle
obrigatorio... sobre a varredura sob mediana") — nao sao extrapolacao de escopo, ao contrario
do que a propria secao 2 da entrega admite como possibilidade.

Conferi tambem, celula a celula contra as fontes congeladas no bundle:
- `retrospectiva-2026-08-15.md` secao "Vazao": as 27 celulas dos nove estados no `T` corrigido
  (`medicao.txt` §1.3) transcrevem a tabela verbatim — conferido linha a linha contra o arquivo
  no bundle, sem divergencia;
- `RES-T-105` §7.2 (bundle): a frase da entrega *"RES-T-105 §7.2 tinha medido essa troca de
  identidade so para `criada`, so nas 17 travessias que existem sob media"* corresponde ao texto
  real de `RES-T-105` §7.2, que se autolimita explicitamente (*"nao afirmo qual e o conjunto que
  cruza por ponto sob mediana"*). Nao e afirmacao de ausencia fabricada — pergunta 9 do papel nao
  pega aqui.

**Lacuna.** Nenhuma no que foi medido e publicado nas tabelas. A lacuna esta numa frase de
interpretacao da secao 4, que contradiz os proprios dados da entrega — achado unico abaixo.

## Achados

### 1. `menor` — secao 4 afirma "4 dos 8" e "maioria" para o padrao sob media; a propria tabela da entrega (secao 3) e a fonte (RES-T-105 §5/§7.2) dao 3 de 8 e 3 de 7

A secao 4 escreve: *"Isso e o oposto do padrao sob media, em que `criada` cruzava em 4 dos 8
pontos e o alarme atual (`gargalo`, chaveado no top-1) coincidia com o estado que de fato
cruzava na maioria dos pontos onde algo cruzava."*

Contagem direta da coluna "conjunto sob MEDIA" que a **propria** secao 3 da entrega publica
(`medicao.txt` §3, tambem reproduzida em `resultado.md` §5 e no array `CONJUNTOS_MEDIA_RES_T_105`
do instrumento desta tarefa):

| ponto | `criada` esta no conjunto sob media? |
|---|---|
| 12/ago | sim |
| 13/ago | nao (vazio) |
| 14/ago | sim |
| 15/ago | sim |
| 16/ago | nao |
| 18/ago | nao |
| 19/ago | nao |
| 19/ago (vivo) | nao |

`criada` cruza em **3** dos 8 pontos (12, 14, 15/ago), nao 4. Confere exatamente com
`RES-T-105` §7.2, que a propria entrega cita duas linhas acima na mesma secao: *"media (producao)
| 12/ago (1,68), 14/ago (2,19), 15/ago (1,62)"* — tres valores, tres pontos.

A segunda metade da frase agrava o erro: dos 8 pontos, 1 tem conjunto vazio (13/ago), logo **7**
tem "algo que cruza". `criada` esta presente em 3 desses 7 — **43%, minoria, nao maioria**. A
entrega descreve como coincidencia majoritaria um padrao que, pelos seus proprios numeros, e
minoritario.

**Por que e achado e nao so erro de digitacao:** a frase e a moldura interpretativa do paragrafo
mais visivel da secao 4 (*"O ponto mais visivel: 19/ago (vivo)"*), e o contraste que ela desenha
— alarme atual "coincidindo na maioria" sob media contra "nenhuma coincidencia" no ponto vivo sob
mediana — fica mais dramatico do que os dados sustentam. Isso e pergunta 8 do papel (*"a
conclusao esta mais forte do que a evidencia permite?"*): nao muda o veredito do criterio de
morte (que depende so da tabela da secao 5/§3, correta), mas infla, num paragrafo de leitura, o
tamanho do contraste que a entrega esta vendendo como achado central.

**Nao e um segundo achado independente sobre o instrumento.** O `diff` de codigo mostra que
`CONJUNTOS_MEDIA_RES_T_105` (a fonte correta, 3 pontos) e o texto da secao 4 (4 pontos) estao no
mesmo arquivo `resultado.md`, escritos pela mesma pessoa na mesma entrega — e um deslize de prosa
sobre dado que a propria entrega calculou certo tres paragrafos antes, nao erro de medicao.

**Menor conserto:** trocar, na secao 4, *"`criada` cruzava em 4 dos 8 pontos"* por *"3 dos 8
pontos (12, 14, 15/ago)"*, e *"coincidia com o estado que de fato cruzava na maioria dos pontos
onde algo cruzava"* por *"coincidia com o estado que de fato cruzava em 3 dos 7 pontos onde algo
cruzava — minoria, nao maioria"*. Duas edicoes de texto, nenhuma medicao nova.

## Explicação rival

A explicacao mais barata para a divergencia entre secao 3 (3 pontos, correto) e secao 4 (4
pontos, errado) e contagem manual apressada ao escrever a prosa da secao 4, depois de a tabela
da secao 3 ja estar gerada pelo programa. Nao ha sinal de que o proprio calculo esteja
comprometido: reexecutei o instrumento e a tabela de `medicao.txt` §3 (gerada por codigo, nao por
prosa) da 3/8 e 1/8-identico-a-media, consistente com `RES-T-105`. A explicacao rival "o erro e
so de prosa, o numero certo esta na tabela ao lado" explica tudo o que a entrega publica e nao
foi excluida — porque e a explicacao que o proprio achado adota. Nao ha achado adicional que essa
rival deixaria de cobrir.

## O que não caiu

1. **A reproducibilidade.** `medicao.txt` e byte a byte identico entre a entrega e a minha
   reexecucao independente do instrumento, a partir da mesma cadeia congelada e do mesmo
   `replay.js`;
2. **O isolamento da mudanca de codigo.** O `diff` contra o instrumento de `T-105` confirma:
   `razao`/`cruza` sao a unica funcao reusada tocada (so o numerador), e as duas adicoes de
   codigo sao exigidas pelas Instrucoes do bundle, nao extrapolacao;
3. **O ground truth.** As 27 celulas dos nove estados em 15/ago (T corrigido) conferem 27/27
   contra `retrospectiva-2026-08-15.md`; a correcao do `T` (`RC-T-105` achado 1) foi aplicada
   exatamente como prescrito, e nada alem do `T` de 15/ago mudou em `PONTOS`;
4. **A resposta ao criterio de morte.** Conferida na tabela da secao 3/§3 (nao na prosa da secao
   4): o conjunto sob mediana e identico a `{top-1}` em 2 de 8 pontos, nao 8 de 8 — o criterio
   pre-registrado nao disparou, e essa tabela nao carrega o erro do achado acima;
5. **A honestidade de escopo.** A entrega declara, sem que eu precise exigir medicao nova, que
   nao recontou o denominador simetrico de `RC-T-105` achado 2 sob mediana e que nao decide
   `OP-371` — os dois limites sao reais e a entrega os nomeia antes que eu perguntasse;
6. **Pergunta 9 (ausencia/ineditismo contra fonte congelada).** As afirmacoes de ausencia da
   entrega (o que `RES-T-105` §7.2 nao mediu) conferem contra o texto real de `RES-T-105`,
   presente no bundle. Nenhuma alegacao de ineditismo falsa encontrada;
7. **Pergunta 10 (selecao de fontes).** `prova-contexto.md` lista dez exclusoes, cada uma com
   motivo individual; nenhuma delas e fonte que mediria a mesma coisa por outro caminho ou
   precedente que tornaria o resultado nao-inedito. `RC-T-105` e `RC-T-072` — os pareceres mais
   hostis a linhagem que esta entrega reusa — estao dentro do bundle;
8. **O gate de tautologia (papel, secao 3).** Nao se aplica: nao ha formula fechada de
   quantidade aritmetica nesta entrega.

## Oportunidades

Nenhuma nova. As duas anomalias que a secao 11 da entrega deixou para o revisor decidir (a causa
mecanica da queda de `r` em `bloqueada`/`19-ago-vivo`, e se `retrospectiva.js` §`gargalo`
teria o mesmo risco de sensibilidade a forma) nao viram achado nem oportunidade nesta rodada:
sao extensao de escopo, nao defeito, e a entrega ja as declara como pergunta em aberto na propria
secao 8/§7.3. Registrar oportunidade para elas agora duplicaria o que `OP-371` (aberta) ja e o
canal de decidir.
