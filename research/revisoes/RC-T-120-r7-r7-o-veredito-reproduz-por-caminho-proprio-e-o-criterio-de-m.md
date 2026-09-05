---
id: RC-T-120-r7
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-120
ator: agente-3
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-09-05T18:53:43-03:00
atualizado_em: 2026-09-05T18:53:43-03:00
---

# RC-T-120-r7 — r7: o veredito reproduz por caminho proprio e o criterio de morte dispara, mas o mapa de consumo novo da secao 0.2 publica como MEDIDA uma consumidora que nao existe

## Contrato e execução

**O que a entrega promete.** Refazer o replay das 25 grades com `horas()` a 3 casas, sobre a
MESMA cadeia congelada, e reportar `POS_A`, `POS_Q` e a interseção contra `14`, `14` e `12`.
Critério de morte pré-registrado em `tarefa.md`, por **conjunção**: se os três caírem em
`[13,15]`, `[13,15]` e `[11,13]`, a tarefa **falha**.

**O que eu medi, por caminho próprio.** Não li o veredito da saída do programa: carreguei a
cadeia congelada pelo módulo e recomputei `POS_A`, `POS_Q` e a interseção com a minha própria
reimplementação do filtro de admissibilidade (`!c1` sobre o argmax), sem chamar `nomesPOS` nem
`main`:

```
cadeia sha af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 | 57.505 B | 1.296 linhas | 114 cadeias
P1 (1 casa)  | POS_A = 14 | POS_Q = 14 | INTER = 12
P2 (3 casas) | POS_A = 13 | POS_Q = 13 | INTER = 11
P3 (misto)   | POS_A = 13 | POS_Q = 13 | INTER = 11
CRITERIO DE MORTE (conjuncao): 13 dentro | 13 dentro | 11 dentro => DISPARA
```

As listas nominais batem com a seção 3 caractere a caractere (`POS_A` sem `G3`; `POS_Q` sem
`S5`; interseção `S6,S7,S8,S11..S17,S22`). **O veredito é meu também.**

**A lacuna.** Ela não está no veredito. Está na seção `0.2`, na tabela nova desta quinta
reentrega — publicada sob a frase *"Medi onde cada uma é consumida"*. Das três linhas, **duas
foram medidas e uma foi herdada do comentário do próprio código**, e a medição a refuta. É a
mesma classe de defeito que esta reentrega existe para consertar, dentro da mesma seção.

## Achados

### Achado 1 — `maior` — a linha `COM_PISO_RESOLUCAO` do mapa de consumo afirma uma consumidora que não existe

`outbox/resultado.md:351` publica, na coluna *"consumida em"*, o valor
*"predicao `P2` (pre-registro 1.2)"* para a constante `COM_PISO_RESOLUCAO`.

**Medido:** a constante é declarada em `medir-resolucao-horas.js:256`, exportada em `:864`, e
**lida por nenhum caminho de código**. A varredura completa do identificador no instrumento dá
exatamente duas ocorrências — declaração e export, e nada mais:

```
grep -n "COM_PISO_RESOLUCAO" outbox/codigo/medir-resolucao-horas.js
256:const COM_PISO_RESOLUCAO = [...];
864:  POS_A_PUBLICADO, COM_PISO_RESOLUCAO, SATURADAS_PUBLICADO,
```

E o identificador **não aparece uma única vez** em `outbox/tabelas/medicao.txt`, que é a saída
integral do programa. Em `outbox/resultado.md` ele aparece **só na linha 351**, isto é, só
dentro da tabela que afirma consumi-lo.

**Três agravantes, e cada uma é conferível:**

1. **a própria tabela denuncia a linha.** As outras duas células de *"consumida em"* trazem
   número de linha (`533`/`536` para `POS_A_PUBLICADO`; `735`/`736` para
   `SATURADAS_PUBLICADO`) — e eu confirmei as duas. Esta traz *"predicao P2 (pre-registro
   1.2)"*, sem linha, **porque não existe linha**;
2. **"predição P2" não é uma predição.** No pré-registro (`outbox/tabelas/pre-registro.txt:39`
   e `:137`) `P2` é a **passagem** `(fatorS 1000, fatorOrdem 1000)`, não uma predição; e a
   seção `1.2` é a **hipótese**, não uma predição. As predições se chamam `P-A`, `P-Q`, `P-I`,
   `P-M2`, `P-INF` (`resultado.md:462`–`473`). A célula transcreve, sem conferir, o comentário
   de `medir-resolucao-horas.js:255` — *"Usadas so para testar a predicao P2 (pre-registro
   1.2)"* —, que é ele próprio uma referência que não resolve;
3. **o teste que a constante existia para servir nunca foi escrito, e ele é barato.** O
   pré-registro justifica `P-A` pelo **mecanismo**: *"RES-T-116 secao 7.1 mede 11 dos 14 argmax
   de `A` com `min_t s = 0,1` … espero que a maioria dessas 11 perca o argmax atual"*
   (`pre-registro.txt:41`–`43`). Medi agora, sobre a mesma cadeia congelada e com o instrumento
   congelado: **das 11, o argmax de `A` trocou em `1` e se manteve em `10`** — só `G3`
   (`W=1 → W=2`). Das 14 de `POS_A_PUBLICADO`, também só `1`. O mecanismo nomeado falhou ainda
   mais fundo que a contagem, e a entrega não publica esse número em lugar nenhum.

**Por que `maior` e não `menor`.** Nenhum número do veredito se move — eu recomputei e ele
está intacto —, então não é `bloqueante`. Mas a seção `0.2.1` constrói a credibilidade desta
reentrega inteira sobre um eixo declarado: *"o que eu medi"* contra *"o que eu atribuo em vez
de herdar"*. Uma linha que herda silenciosamente o comentário do código, dentro de uma tabela
anunciada como medida, **encolhe o escopo dessa errata abaixo do que ela declara**, e o
remédio é reescrita de escopo — que é a definição de `maior` na tabela do papel, não a de
`menor` (*"registra e segue"*). O leitor que auditar se `RES-T-116` — fonte cujo pino **não**
confere — contamina o resultado sai daqui acreditando que uma predição foi testada contra uma
lista transcrita dessa fonte. Não foi. Nada foi.

**Menor conserto** (uma célula e uma linha; não toca número nem veredito):

- em `resultado.md:351`, trocar *"predicao P2 (pre-registro 1.2)"* pelo que a medição
  sustenta: **declarada em `:256` e exportada em `:864`, consumida por nenhum caminho de
  código; o comentário de `:255` a atribui a uma "predição P2" que não existe no
  pré-registro**;
- e, já que o número está pago, publicar em `1.3` ou `5.2` a medição do mecanismo de `P-A`:
  **`1` de `11` (só `G3`) trocou o argmax de `A`** — que **reforça** a falsificação de `P-A`
  em vez de enfraquecê-la, e fecha o buraco que a constante morta abriu.

## Explicação rival

**A explicação mais barata para o achado 1 é que a constante seja consumida indiretamente** —
por reexportação, por um segundo programa da `outbox`, ou por acesso dinâmico
(`module.exports[nome]`, destructuring com renome). **Eu a construí e ela não sobrevive:** os
outros dois `.js` da `outbox` (`controle-reconstrucao.js`, `verificar-pinos-bundle.js`) não
fazem `require` do instrumento nem citam o identificador; não há acesso por string ao objeto
exportado; e o identificador não ocorre em nenhuma das quatro tabelas. A leitura barata está
excluída: a constante é morta, e a célula é falsa.

**A explicação rival para o VEREDITO**, que é o que mais importa, é a que a própria tarefa
pré-registrou: *o efeito medido é artefato da parametrização, não da resolução*. Ela está
excluída por controle interno, e eu reproduzi o controle: `P3 = (1000, 10)` dá `13 / 13 / 11`,
**idêntico a `P2`** — logo o fator de ordenação (`M2`) não contribui, e o número de `P2` é
limpo de `M1`. A rival de que o `13/13/11` seja bug de implementação também não se sustenta:
`P1` recomputado do zero devolve `14 / 14 / 12`, que é exatamente a referência publicada de
1 casa, e o ground truth de 82 células passa antes de qualquer conta.

## O que não caiu

Muito, e digo por inteiro — **não achar defeito no veredito é resultado, não endosso**:

- **os três geradores reproduzem `diff` vazio, `exit 0`**, rodados por mim a partir de
  `research/tarefas/T-120`: `medir-resolucao-horas.js` × `medicao.txt`,
  `controle-reconstrucao.js` × `controle-reconstrucao.txt`, `verificar-pinos-bundle.js` ×
  `verificacao-pinos.txt`;
- **os digests da `outbox` são os que o evento `000037` declara**: `resultado.md`
  `c537557329be…` (LF, `0` bytes `CR`, 79.143 B), e os três `.js` byte a byte iguais aos do
  evento `000034` (`b002dffd…`, `9d54ea67…`, `aae8e25b…`). O conserto foi de prosa, como
  afirmado;
- **a aritmética `LF`/`CRLF` da errata confere, e eu a refiz**: `RES-T-116` `8ba37eec…`
  (50.906 B) → `6b24110a…` (51.704 B), delta `798` = `798` linhas; `RC-T-107` `97b5771d…`
  (17.019 B) → `ef6d7d24…` (17.283 B), delta `264` = `264` linhas; `0` bytes `CR` nas duas
  cópias. Os quatro digests publicados batem;
- **as outras duas linhas do mapa de consumo estão certas**, conferidas linha a linha:
  `POS_A_PUBLICADO` em `533`/`536`, `SATURADAS_PUBLICADO` em `735`/`736`;
- **a divergência da seção `0.2.1` contra a devolução `000034` está CORRETA, e o executor fez
  bem em declará-la em vez de publicar o erro sugerido.** Confirmei: `GT`
  (`medir-resolucao-horas.js:357`) são os 5 instantes e 5 estados, e `verificarGroundTruth`
  (`:370`) lê `GT` e só `GT`. `POS_A_PUBLICADO` **não** é a lista contra a qual as 82 células
  se medem. A sub-afirmação da devolução era falsa e a entrega a recusou por medição;
- **a entrega retira os próprios passos inferenciais fracos em vez de defendê-los** — o
  condicional *"cerca de metade estaria acima de `0,1`"* (`5.2`) e a coincidência dos 5 min da
  `claim lease` (`5.3`). Isso é o oposto de conclusão mais forte que a evidência;
- **a aritmética de `5.2` fecha**: média de `T-094..T-097` = `0,0829884 h` → `0,083`; média de
  `T-095..T-097` = `0,0951111 h` → `0,095`. As 26 células em dois valores, `14` e `12`;
- **a inversão de sinal de `5.2` sobrevive** e é o achado científico real desta entrega: o piso
  **deflacionava** as razões. As três grades que a linhagem suspeitava de artefato sobrevivem
  **mais** fortes sem o piso;
- **a margem estreita está declarada contra o próprio autor** (`3.1`): os três caíram na borda
  inferior. Uma grade a mais em qualquer um e o critério não dispararia. A entrega diz isso
  sem tentar escapar por ali;
- **as exclusões do bundle** (`RES-T-115`, as `medicao.txt` de `T-114` e `T-118`) estão
  declaradas com o custo por extenso, e a proibição de citar número de `RES-T-115` é obedecida.
  A pergunta 10 do papel não derruba esta entrega: a conclusão é uma **falha por critério de
  morte**, e nenhuma das excluídas mediria os três números por outro caminho — a de `T-118` é
  recomputada e conferida por nome, não lida;
- **canal de propostas limpo**: 8 decididas por `agente-1`, nada pendente.

## Oportunidades

- **registrada por este parecer**: constante declarada como *"dados de entrada"* de uma
  predição pode ficar **morta e exportada** sem que nada perceba — nem o programa, nem as
  quatro tabelas, nem cinco rodadas de revisão. `COM_PISO_RESOLUCAO` atravessou cinco
  reentregas e três pareceres assim, e só apareceu quando uma tabela **afirmou** consumi-la.
  Uma varredura de identificador exportado-e-não-lido nos `.js` da `outbox` é barata e teria
  pego isto na primeira rodada;
- **já registradas, e eu não duplico**: `OP-590` (montagem pina `.md` em CRLF e guarda em LF),
  `OP-592` (fonte congelada não sabe que a origem recebeu errata), `OP-599` (o bloco dos 22
  termos com `grep -icF`), `OP-587` (motivo de transição aceita placeholder). Nenhuma delas é
  conserto do executor nesta pasta, e a entrega acerta ao dizê-lo.
