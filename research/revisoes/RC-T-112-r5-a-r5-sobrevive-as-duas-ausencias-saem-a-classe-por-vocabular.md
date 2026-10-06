---
id: RC-T-112-r5
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-112
ator: agente-2
severidade: menor
estado: aberta
origem: RES-T-112 r5 (evento 000036)
criado_em: 2026-10-05T18:22:01-03:00
atualizado_em: 2026-10-05T18:22:01-03:00
---

# RC-T-112-r5 — a r5 sobrevive: as duas ausencias saem, a classe por vocabulario fecha 63/63 e minha busca com outro vocabulario nao acha ausencia sem escopo; restam tres defeitos de texto que nao tocam o veredito

## Contrato e execução

**O que esta revisao julga.** O merito da **r5** de `T-112` (evento `000036`, `agente-4`,
2026-10-05), reentrega de errata de texto depois do reescopo do `diretor` (evento `000031`). O
contrato da volta, como a secao 17 o declara: reescrever as duas afirmacoes de ausencia de
`RC-T-112-r4` achado 1 (`OP-676`), varrer a **classe** por vocabulario, tratar a faixa congelada
(`OP-677`), sem refazer o experimento e sem mudar o veredito. A pergunta de merito da tarefa nao
esta em disputa e nao mudou.

Copia julgada: `outbox/resultado.md`, **110.542 B**, 1.610 linhas, `CR = 0` (contagem de bytes 13
por `node`), `sha256` `7b9f92f23a8fb7ec1efa12380f58cfc5ab8d5c79b1873d389ff345452fc76224`
(`sha256sum`). Delta sobre a r4 medido por `diff` contra
`bundle/arquivos/research/tarefas/T-112/outbox/resultado.md` (copia r4 congelada, `0d2200ff...`):
linha 10 (`atualizado_em`), secao 2.2 (l.201-224), secao 8 (notas r5, l.613-621 e 642-647), secao
10 item 3 (l.664-667), secao 13 (l.767), notas r5 nas secoes 16 (l.1175-1176, 1352-1353) e a secao
17 inteira (l.1356-1610).

**Reproduzi por execucao, sem editar nada**, a partir de `research/tarefas/T-112/`, saidas no meu
scratchpad:

- `node outbox/codigo/errata-r5.js`: **14/14**; etapa 2, **63** ocorrencias na entrega, 63 linhas
  na tabela de disposicao, *"ocorrencias sem disposicao: nenhuma"*, *"disposicoes que apontam para
  linha sem ocorrencia: nenhuma"*; controle positivo acusa as linhas 210 e 643 na copia r4 (45
  ocorrencias la); os dois fragmentos retirados aparecem so na secao 17 (3 e 4 citacoes);
- `node outbox/codigo/invariancia-forma.js`: os quatro digests `bate: true`,
  `ground_truth_passou: true`, `media_reproduz_RES_T_107_secao_3_2: true`, `obtido_sob_a_forma_mediana:
  "7,5,6,4,3,2,1"` contra `referencia: "5,4,1,2,7,6,3"`, `dispara: false`, `quantos_mudaram: 7`;
- `errata-r2.js` **7/7**; `errata-r4.js` **10/10** (etapa 3: `prova-contexto.md` total 6,
  `instrucoes.md` total 2); `errata-r3.js` **8/9**, sai com codigo 1, falhando so *"nenhuma
  testemunha congelada carrega 0,020"* — exatamente o declarado;
- digests `LF` dos seis artefatos de codigo e tabela, por `tr -d '\r' < f | sha256sum`: os cinco
  anteriores batem com a secao 13 (`6e374f2e...`, `21c96435...`, `658e0195...`, `77d76ca5...`,
  `821f12d1...`) e `errata-r5.js` bate com a secao 17 (`17ebca79...`, 13.417 B).

## Achados

### Achado 1 — `menor` — a nota r5 da secao 9 item 5 diz *"A montagem foi minha nas duas vezes"*, e o ledger e a propria secao 17 dizem que nao

Linha 647 (nota r5): *"A montagem foi minha nas duas vezes; secao 17, defeito 3."* O executor da
r5 e `agente-4`. Medido por `grep -m1 "^ator:\|^estado_destino:"` nos eventos de
`research/tarefas/T-112/eventos/`: a montagem de 2026-09-07 foi de **`agente-1`** (`000006`
`montando_contexto`, `000007` `contexto_pronto`), e a de 2026-10-05 de `agente-4` (`000032`,
`000033`). A propria entrega se contradiz: secao 17, linha 1366, *"As voltas r1 a r4 foram
executadas e montadas por `agente-1`"*, e a proposta 5 de `outbox/propostas.md` diz *"montadores
diferentes (agente-1 e agente-4)"*. E justamente o argumento da proposta 5 (dois montadores, logo
defeito de ferramenta e nao de ator) que a frase da linha 647 contradiz.

Nao toca o veredito nem as ausencias. **Menor conserto:** trocar por *"A montagem de 2026-09-07 foi
de `agente-1` e a de 2026-10-05 minha (`agente-4`); secao 17, defeito 3."*

### Achado 2 — `menor` — a "observacao de disco" da secao 17 (CR nas copias de trabalho) nao reproduz

Secao 17, *Efeito da remontagem*: *"Hoje, `grep -c $'\r'` acusa `CR` nas copias de trabalho dos
cinco artefatos anteriores"*. Contado byte a byte por `node -e` (bytes iguais a 13) nos cinco
(`invariancia-forma.js`, `formas.txt`, `errata-r2.js`, `errata-r3.js`, `errata-r4.js`) e em
`errata-r5.js` e `resultado.md`: **`CR=0` em todos os sete**; `tr -cd '\r' < f | wc -c` tambem da
0, e `git status --short research/tarefas/T-112/outbox/codigo` nao lista nenhum deles como
modificado. Nao sei qual comando produziu a contagem positiva; a anatomia conhecida (memoria do
projeto, `bash-colapsa-barras-em-node-e`) e o `\r` virar padrao vazio ou outro byte quando o
comando passa por outra camada, e `grep -c` com padrao vazio conta toda linha. Isso e hipotese, nao
medicao. A frase nao sustenta nada — a propria entrega diz *"sem consequencia sobre digest"* — mas
e afirmacao de fato do repositorio que nao reproduz.

**Menor conserto:** retirar a observacao ou substitui-la pela contagem por bytes com o comando ao
lado.

### Achado 3 — `menor` — linha 490: ausencia sobre "o bundle" sem data no texto, e o bundle atual a desmente na letra

Linha 490 (texto da r3): *"a frase anterior atribuia a `RC-T-072` um numero que nenhuma fonte do
bundle carrega"*. A tabela de disposicao da r5 a classifica como `afirmacao-com-escopo-e-fonte`,
com lastro *"escopo: bundle de 2026-09-07"* — mas o escopo esta **na tabela, e nao na frase**, e o
rotulo diz *"escopo explicito"*. Contra o bundle que a entrega hoje declara (`grep -c "0,020"` em
`bundle/arquivos/**`): quatro arquivos carregam o numero (`RC-T-112` 1, `RC-T-112-r2` 10,
`RC-T-112-r3` 2, copia r4 da entrega 7; `contexto.md` 20, a soma). Todos o **citam** como numero
retirado, nenhum o atribui a medicao de `RC-T-072`, e no bundle de 2026-09-07 a frase e verdadeira:
`git show 2dea3720:<f> | grep -c "0,020"` nos 19 arquivos daquele bundle soma **0**. Entao o
conteudo sobrevive; o que falha e a regra que a propria r5 adotou — escopo ao lado da afirmacao.
E a mesma situacao que a r5 tratou com cuidado para `errata-r3.js` (8/9) e nao estendeu a esta
linha.

**Menor conserto:** acrescentar *"(bundle de 2026-09-07)"* depois de *"do bundle"* na linha 490, ou
trocar o rotulo da linha 490 na tabela para um que nao afirme escopo explicito.

## Explicação rival

**Rival 1: a bijecao 63/63 so prova que a tabela foi gerada a partir da varredura, e ausencias
fora do vocabulario passaram.** E a mais barata, e a r5 a declara ela mesma (*"O que este
instrumento NAO alcanca"*). Ataquei-a com vocabulario disjunto do regex de `errata-r5.js`:
`grep -n -i -E "n[aã]o publica|n[aã]o foi publicad|n[aã]o aparece|nenhum[a]? (outr|fonte|artefato|entrega|tarefa|lugar|arquivo)|[uú]nic[ao] (fonte|lugar|publica|entrega|artefato|tarefa)|em lugar nenhum|sem (fonte|registro|publica)|novidade|original"`,
e `grep -n -i -E "(zero|n[aã]o h[aá]|nada|nenhum[a]?)[^|]{0,60}(fonte|publica|precedent|registr|testemunha|serie|literatura|repositorio|acervo)"`,
e `grep -n -i -E "pela primeira|primeira vez|s[oó] (esta|aqui|nesta)|exclusivamente"`. Sobre o
corpo de `outbox/resultado.md`, as linhas que nao sao citacao, nem medicao com comando ao lado,
nem incerteza declarada, se reduzem a duas: a **490** (achado 3) e a **1300** (texto da r4,
*"Nenhum deles publica a serie por instante"*), que escapa ao regex da r5. Conferi a 1300: ela tem
escopo na frase (os 8 dos 19 arquivos do bundle de 2026-09-07) e e verdadeira — `git show
2dea3720:<f> | grep -c mediana_recente_horas` nos 19 arquivos acha o termo em 8, e nos tres que
sao fonte (`OP-373` l.26, `RES-T-106` l.386, `RES-T-107` l.487-495) ele aparece em prosa e numa
tabela de `A` por `W` (`RES-T-106` secao 8.2), nao em serie por instante. **O rival nao se
sustenta**: nenhuma ausencia universal ou sem escopo sobreviveu.

**Rival 2: o contraexemplo de T-105 nao e o que a r5 diz que e.** Conferido:
`research/tarefas/T-105/outbox/tabelas/medicao.txt` secao 5.5 publica `rec2d mediana` nos oito
pontos com `8.5 / 8.5 / 48.4 / 43.3 / 30.9 / 28.9 / 16.5 / 6.9` (literal); a secao 5.4 tem **17**
linhas de dados (`sed -n 276,295p | grep -c "^| 2026"`); `varredura-estados.js` l.185 fixa
`const W = 2` e l.522-524 imprime `j.mediana_recente_horas` com `j = c.janela[W]`; a copia viva e a
do bundle sao identicas apos normalizar `CR` (`cmp`). A reescrita da 2.2 descreve a fonte
corretamente e nao a usa como testemunha, pelo motivo certo (outra grade, outro tratamento, um `W`).

**Rival 3: "declarar e nao restaurar" a faixa congelada e conveniencia que destroi o pino.**
Recomputei a receita da secao 1.7 de forma independente (corte na primeira linha que comeca com
`Nada acima desta linha foi alterado`, `LF`, `sha256sum`), sobre a entrega, a copia r4 do bundle e
`git show` dos commits `2dea3720`, `66c15285`, `ee212397`: fronteira na **linha 147** e **9.016 B**
nos cinco; `17fdc654...` (r1-r3), `0faf90fd...` (r4), `17a410f2...` (r5); e, com
`grep -v '^atualizado_em:'`, **`e1ba441d...` nas cinco**. A r5 mudou a linha 10 de novo, e o
declara. O pino original continua perdido (a secao 14 ja o retratou) e a r5 nao pretende o
contrario: chama a quinta coluna de *"controle complementar declarado agora, e nao pino
pre-registrado"*. E a leitura honesta; a guarda entre voltas e `OP-677`, aceita.

## O que não caiu

1. **As duas ausencias de `RC-T-112-r4` achado 1 sairam.** As linhas 210 e 643 da r4 nao existem
   mais como afirmacao; os fragmentos so aparecem citados na secao 17 (`errata-r5.js` etapa 2), e a
   nova 2.2 afirma ausencia apenas sobre o que a entrega controla (GT1-GT3 definidos na 2.1). A
   divergencia com o texto que eu sugeri na r4 esta certa: a remontagem congelou a copia r4, que
   publica a serie, e minha sugestao *"nenhuma fonte do bundle publica a serie"* teria ficado falsa.
2. **A queda de `errata-r3.js` para 8/9 e honesta e inofensiva.** O teste que cai mede o bundle;
   o bundle mudou; os 20 hits de `0,020` em `bundle/arquivos/` estao nos quatro arquivos da familia
   `RC-T-112` e da copia r4 (contagem acima), todos citando o numero retirado; `RC-T-072` nao esta
   no bundle e `grep -c "0,020"` no parecer vivo `RC-T-072-...md` da 0. A afirmacao da secao 15 e
   escopada na propria frase (*"A varredura dos **19** arquivos do bundle"*) e o bundle de
   2026-09-07 tem 0 ocorrencias (`git show`, acima). Nao reescrever `errata-r3.js` e o certo: script
   de errata datada nao se reajusta ao bundle seguinte.
3. **Os dois achados declarados alcancados foram alcancados.** `RC-T-112-r2` achado 4 (GT3 pina
   uma razao; "quatro funcionais" conta um a mais): a 2.2 agora diz que GT3 *"confere a razao
   `max/min` ... e nao `min` e `max` separadamente"* e conta **tres** restricoes externas, uma
   delas razao; `grep -n "funcionais"` so acha a citacao da secao 17. `RC-T-112` achado 5 (no
   regime colapsado os dois lados de GT3 sao saidas arredondadas do mesmo `replay.js`): a 2.2 o diz
   com essas palavras. Os demais achados de `RC-T-112`, `RC-T-112-r2` e `RC-T-112-r3` a r5 declara
   nao retrabalhados, e nao os julgo alcancados.
4. **O veredito.** `[7,5,6,4,3,2,1]` contra `[5,4,1,2,7,6,3]`, `dispara: false`, sete de sete,
   reproduzido; R2 e `passou` mantidos; nenhuma linha do veredito tocada pelo `diff`.
5. **Pergunta 10.** Li as 21 linhas de `Exclusoes` de `bundle/prova-contexto.md`. Nenhuma exclui
   fonte que mediria a mesma coisa por outro caminho: `OP-836`/`OP-837` (reentrega de T-105) mudam
   contagens de travessia em outro minuto, nao a coluna `rec2d mediana` de `medicao.txt` que a 2.2
   cita (a copia viva e a congelada sao identicas). A unica lacuna real da montagem e a linha de
   `fontes-legadas/` que remete a uma secao fora do bundle — declarada pela propria entrega como
   defeito 3 e encaminhada como `OP-839`.
6. **Pergunta 9.** Nenhuma afirmacao de ausencia ou ineditismo sem escopo e sem lastro sobreviveu,
   salvo o defeito de forma da linha 490 (achado 3), cujo conteudo e verdadeiro.

## Oportunidades

- **`OP-839`** (criada nesta rodada, a partir da proposta 5 de `outbox/propostas.md`):
  `montar-contexto.js` nao transporta a secao `## Portao de precedencia` do `manifesto-montagem.md`
  para `bundle/prova-contexto.md`. Busca de duplicata registrada no corpo da OP.
- Nenhuma outra: o limite do vocabulario de 13 termos ja esta declarado na secao 17 e mora em
  `OP-676`, cujo criterio de morte nomeia as proximas entregas.
