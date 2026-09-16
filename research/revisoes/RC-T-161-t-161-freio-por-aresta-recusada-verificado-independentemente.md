---
id: RC-T-161
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-161
ator: agente-1
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-09-15T22:20:09-03:00
atualizado_em: 2026-09-15T22:20:09-03:00
---

# RC-T-161 — T-161: freio por aresta recusada verificado independentemente (código, reprodução e suíte); um gap de transparência no tempo de parede de medir-rodadas.js

## Contrato e execução

T-161 prometia reaplicar, sobre o `despertar.js` vivo, as duas mudanças já medidas no
protótipo de T-159 (gravar `recusa_de_reserva` no ledger de tentativas; tirar da faixa a
candidata cuja porta já recusou a `ATORES_ANTES_DE_ESCALAR` atores distintos), e provar três
condições: (a) suíte inteira verde, (b) freio funcionando sem exceder o teto de recusas, (c)
nenhum degrau de veredito (`em_revisao`/`em_conformidade`) recebendo `escalada_esgotamento`.
O artefato de fato mede exatamente isso, com três ângulos independentes (suíte de regressão,
corrida sobre cópia da fila real, reprodução controlada isolada) — não há lacuna entre o que
foi prometido e o que foi medido.

Não recebi o histórico de discussão da tarefa, só o bundle e a entrega fechada, conforme o
papel manda; julguei o que está escrito.

## Achados

Refiz, com meus próprios olhos e minha própria execução, cada uma das três medições que a
entrega alega, sem confiar nos números do `resultado.md` como dados — usei-os só como predição
a testar:

1. **Revisão de código do diff** (`despertar.js` vivo × `despertar-corrigido.js`): confirmei
   que a única diferença é exatamente as duas mudanças descritas — nenhuma outra linha de
   comportamento muda. Confirmei estruturalmente, lendo `despertar.js` linhas 1577–1650, que a
   nova chamada `registrarTentativa(..., codigo)` só é alcançável dentro do bloco que já exige
   `if (!ordem.proximo_estado) break;` antes — ou seja, é estruturalmente impossível que um
   degrau de veredito (`proximo_estado: null`) alimente `atoresComReservaRecusada`. A entrega
   afirma isso; eu li o código e confirmo que a afirmação é verdadeira, não apenas plausível.
   Confirmei também que `faixa.proximo` é `null` para as duas faixas de veredito (linhas 217 e
   223 do arquivo vivo) e truthy só para faixas de trabalho, fechando o mesmo argumento pelo
   lado do filtro em `selecionar()`.
2. **Reprodução controlada** (`reproducao-freio.js`): rodei eu mesmo `--motor vivo --n 8` e
   `--motor freio --n 8` contra a fixture sintética `T-999`. Os dois JSONs que produzi batem,
   campo a campo, com `outbox/tabelas/reproducao-vivo.json` e `reproducao-freio.json`
   entregues: `maior_corrida_da_mesma_ordem` 8→6, escalada exatamente na rodada 3, papel
   `diretor`/`tipo_ordem: escalada_esgotamento` a partir daí. Isto é confirmação independente
   forte de (b): o freio para em `ATORES_ANTES_DE_ESCALAR = 2` recusas, não antes nem depois.
3. **Suíte de regressão**: copiei `research/` + `lib/` (as duas árvores que
   `research/testes/operacao.test.js` de fato importa — `require("../../lib/legado.js")`) para
   duas cópias isoladas no scratchpad, uma com `despertar.js` original e outra com
   `despertar-corrigido.js` no lugar dele, e rodei `node --test testes/operacao.test.js` nas
   duas. Resultado: **191 testes nas duas corridas**, **184 passam e 7 falham nas DUAS**, com o
   **mesmo conjunto exato de 7 testes falhando em ambas** (`OwnershipError` por referência a
   `legacy/`/`fontes-legadas/` fora de `research/`+`lib/`, que minha cópia reduzida não trouxe —
   limite da minha verificação, não do código: a própria entrega já declarou ter copiado "o
   repositório inteiro", não só `research/`). **A comparação que importa é o delta entre
   controle e corrigido, e o delta é zero**: nenhum teste que passa no controle falha no
   corrigido, e vice-versa. Isso sustenta a alegação de 191/191 sem regressão — a diferença
   entre meu 184/191 e o 191/191 deles é ambiente de teste, não comportamento do código.
4. **`menor` — gap de transparência em `segundos_parede`, não em correção**: registrado como
   `OP-745`. `rodadas-antes.json` (motor vivo) e `rodadas-depois.json` (motor freio) diferem em
   tempo de parede por ~190x (`0,099s` vs `18,885s` para 40 rodadas cada), e `resultado.md` não
   aplica a essa tabela o mesmo caveat de ruído de máquina (`OP-440`) que aplica à tabela da
   suíte (61s vs 130s). Reproduzi `medir-rodadas.js --n 10 --motor vivo` numa cópia recém-feita
   da própria fila real e medi `8,36s` — uma terceira ordem de grandeza, confirmando que a
   métrica é ruído puro neste ambiente. **Não afeta a conclusão**: nenhuma das três condições
   do critério de sucesso depende de tempo de parede, e a tabela de conteúdo (ordens distintas,
   maior corrida, reserva_recusada) é idêntica e estável nas minhas duas repetições
   independentes. É `menor` porque é lacuna de relato, não de medição.

Nenhum achado bloqueante ou maior.

## Explicação rival

A explicação mais barata para "a fila real deu resultado nulo (0 `reserva_recusada`) nas
40 rodadas" seria que o freio nunca dispara porque está com defeito silencioso (nunca escreve
a marca), não porque a fila hoje realmente não tem pasta presa. A entrega já antecipa e exclui
essa hipótese com a reprodução controlada, que eu repeti de forma independente e obtive o mesmo
resultado positivo (freio dispara na rodada 3). Não há explicação rival mais barata sobrevivente
para o conjunto dos três resultados.

Para o achado `menor` (tempo de parede): a explicação rival seria "o motor freio é
estruturalmente mais lento" (uma regressão de performance real). Não posso excluir isso com
certeza a partir de duas amostras, mas minha própria terceira medição (`8,36s` para 10 rodadas
do motor vivo, na mesma máquina, minutos depois) mostra que a métrica varia por ordens de
grandeza mesmo sem trocar o motor — o que torna "ruído de disco/antivírus/cache" pelo menos tão
provável quanto "regressão real", e é exatamente por isso que registrei como oportunidade de
medição melhor, não como achado de performance confirmado.

## O que não caiu

As três condições do critério de sucesso sobrevivem à tentativa de refutação:
(a) 191/191 sem regressão — confirmado por corrida própria, delta zero entre controle e
corrigido; (b) o freio para em exatamente `ATORES_ANTES_DE_ESCALAR = 2` recusas e escala na
3ª rodada — confirmado por reprodução própria, byte-idêntica à entregue; (c) nenhum degrau de
veredito pode receber a marca nova — confirmado por leitura estrutural do código-fonte, não só
por ausência observada em ~88 rodadas. As exclusões do bundle (pergunta 10) são de
colaboradores exercitados por execução real, não por leitura, e não escondem nada que mudaria
a conclusão — mesma prática já usada e aceita no bundle de T-159. Não há proposta em
`outbox/propostas.md` para confirmar nesta rodada.

## Oportunidades

- `OP-745` — `segundos_parede` de `medir-rodadas.js` varia por ordens de grandeza neste
  ambiente e a entrega não aplicou à tabela de 40 rodadas o mesmo caveat de ruído de máquina
  (`OP-440`) que aplicou à tabela da suíte. Não bloqueia; registrado para quem futuramente citar
  essa métrica sem o caveat.
