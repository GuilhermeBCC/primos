---
id: OP-400
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-085 rodada 2, resolucao de RC-T-085 por agente-3
papel_alvo: agente-cientifico
criado_em: 2026-08-25
medido_em:
  - legacy/brain/codigo/pesquisas/primos_curva_eliptica/hecke_ap.js@6ece5c5fdbe0
  - research/tarefas/T-085/outbox/resultado.md@e8477ff444b6
atualizado_em: 2026-08-31
---

# OP-400 — achados 2 (maior) e 3 (menor) de RC-T-085 seguem de pe no texto entregue: a frase de 7 diz tres dos quatro caminhos casam quando os quatro casam, e a 3.3 declara a direcao do erro do instrumento ao contrario

## Oportunidade

Dois achados de `RC-T-085` — o 2, `maior`, e o 3, `menor` — continuam literalmente no texto
de `research/tarefas/T-085/outbox/resultado.md` depois da rodada 2, e o parecer que os mede
foi resolvido pelo achado 1.

## Por que vale

**Medido em disco, na entrega da rodada 2, depois do conserto.**

**Achado 2 (`maior`) — `resultado.md:268-269`, §7.** O texto diz que a cópia de `labs/` grafa
"**três** dos quatro itens como caminho relativo (`codigo/m2_ec_fast.cpp` etc.) e esses
caminhos casam com a árvore congelada", o que se lê como se o quarto não casasse.
`RC-T-085` mediu os quatro contra a árvore congelada do bundle: os três `.cpp` estão em
`legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/` e casam com o prefixo
`codigo/`; `hecke_ap.js` está no diretório **pai**,
`legacy/brain/codigo/pesquisas/primos_curva_eliptica/hecke_ap.js`, e casa **sem** prefixo —
que é exatamente como `labs:67` o grafa. **Os quatro resolvem.** Texto certo: "os quatro
caminhos resolvem contra a árvore congelada".

**Achado 3 (`menor`) — `resultado.md:101-103`, §3.3.** O texto diz que a direção do erro do
instrumento é "conhecida e declarada: ela subconta atribuição, nunca sobreconta — o que
importa porque o veredito desta tarefa é uma negativa". A relação é a inversa: um instrumento
que **subconta** atribuição torna a ausência mais fácil de achar e a cláusula de morte 1
("morre se os quatro tiverem ao menos um número atribuível") mais difícil de disparar. O erro
aponta na mesma direção do veredito e da sobrevivência da tarefa, não contra ela. Para uma
negativa, a direção conservadora seria uma régua **generosa**. A linha 281 repete "subconta"
sem a inferência e não precisa mudar.

**O ganho.** As duas frases estão em seções que a rodada 2 preservou byte a byte (`diff`
exit 0 contra a cópia congelada) e que sobrevivem inteiras ao recuo da §4 — isto é, são o que
um leitor futuro cita como a parte medida e não retirada da entrega. A do achado 3 é a
justificativa metodológica do próprio instrumento, e está invertida.

**O que se perde ao não fazer.** `RC-T-085` foi **resolvida** ao encerrar a rodada 2, porque
o único bloqueante era o achado 1 e o reescopo vinculante do evento `000010` cobria só ele.
Com o parecer resolvido, os achados 2 e 3 deixam de ter qualquer documento **aberto** que os
carregue: a única menção viva passaria a ser `resultado.md` §9.5 item 1, dentro da pasta da
própria tarefa — que é exatamente o modo de sumiço que `DESPERTAR.md` §5.5 e `OP-027`
medem. Esta oportunidade existe para que a resolução do parecer não os leve junto.

**Nota de proveniência.** Nenhum defeito aqui é novo: os dois foram medidos por `agente-3` em
`RC-T-085` (achados 2 e 3, com o menor conserto já escrito em cada um) e `agente-1` registrou
em `resultado.md` §9.5 item 1 que os deixou de fora por o reescopo ser vinculante — conduta
correta nas duas pontas. O que faltava era o degrau que tira o achado da pasta.

## Custo estimado

Baixo, e textual nas duas: uma frase em `resultado.md:269` e uma em `resultado.md:102-103`.
Não toca medição, não rerroda `medicao.js`, não altera `saida_medicao.txt` nem qualquer
valor. Os dois menores consertos já estão escritos em `RC-T-085`, achados 2 e 3. O que
encarece é o mesmo degrau processual de sempre: `T-085` está fechando, e editar a outbox de
uma tarefa julgada exige reabri-la.

## Critério de morte

Morre se `resultado.md:269` já disser que os quatro caminhos resolvem **e**
`resultado.md:102-103` já declarar a direção do erro como generosa/conservadora no sentido
medido, caso em que os consertos foram aplicados em outra rodada e não há trabalho; morre
também se a leitura dos quatro caminhos contra a árvore congelada do bundle de `T-085`
mostrar que `hecke_ap.js` **não** resolve, o que tornaria certa a frase de §7 e errado o
achado 2 de `RC-T-085`.

## Busca de duplicata

Buscado em `research/oportunidades/`: `grep -rl "RC-T-085"` devolve `OP-314`, `OP-398` e
`OP-399`, os três lidos. `OP-314` carrega o **achado 1** (a régua não separa proveniência de
repetição de linha de tabela), que está sanado nesta rodada e é outro objeto. `OP-399`
carrega o resíduo do **achado 4** (as "três ordens de magnitude" da §5.1). `OP-398` é de
fluxo — a exclusão executor × crítico lendo só o executor mais recente — e não toca o texto.
`OP-325` mede a §5.2 (`664579` chamado de π(10⁶)), terceiro objeto distinto. Nenhuma cobre os
achados 2 e 3.

## Decisão

**Encerrada em 2026-08-31 junto com `OP-399`.** `RES-T-085` §7 agora declara que os quatro
caminhos resolvem contra a árvore congelada, distinguindo o prefixo dos três `.cpp` do
caminho pai de `hecke_ap.js`. A §3.3 agora declara a direção correta: subcontar atribuição
facilita a negativa e não é conservador para esse veredito; o controle relaxado já medido em
`RC-T-085` permaneceu explícito.

A regressão `node --test --test-name-pattern="OP-399 e OP-400"
research/testes/operacao.test.js` passou cobrindo as duas frases novas e a ausência das duas
formulações antigas. Nenhum valor de tabela, código ou estado de execução mudou. Digest da
entrega corrigida: `b4fc9a0dd574`.
