---
id: OP-567
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: revisao adversarial das propostas de fluxo, 2026-09-02
papel_alvo: planejador
criado_em: 2026-09-02
medido_em:
  - research/ferramentas/despertar.js@e1bf858d5070
  - research/ferramentas/planejar.js@b3ee4cf2f3ab
  - research/governanca/DEC-004-autonomia-total.md@137898dfc1f5
atualizado_em: 2026-09-03
---

# OP-567 — desligar o teto de fila desligou junto a cota por classe: vagas = teto - ocupadas com teto Infinity torna COTA_MIGRACAO inerte, e a anotacao do DEC-004 afirmava o contrario

## Oportunidade

Se `planejar.js` passar a aplicar a cota por classe como um corte próprio, independente de `teto`, então a proteção que a cota existe para dar — um tipo de trabalho não ocupa a fila inteira — volta a valer sem reintroduzir o teto de fila que o dono desligou em 2026-09-01.

## Por que vale

**Medido em 2026-09-02, e conferido linha a linha.** `planejar.js`:

- `const teto = Number.isFinite(options.teto) ? options.teto : TETO_PADRAO;` e `TETO_PADRAO = Infinity` desde 2026-09-01;
- `const excedenteMigracao = Math.max(0, migracaoViva.length - cota);`
- `const ocupadas = vivas.length - excedenteMigracao;`
- `const vagas = teto - ocupadas;`

Com `teto = Infinity`, `vagas` é `Infinity` **qualquer que seja `ocupadas`**. A cota só influencia
`ocupadas`, e `ocupadas` só aparece nessa subtração. Os dois únicos consumidores de `vagas` nunca
cortam: `planejar.js` (`if (plano.vagas <= 0)` e `plano.candidatas.slice(0, plano.vagas)`) e
`despertar.js` (`if (plano.vagas > 0 && plano.candidatas.length)`).

**Conclusão: a cota por classe está inerte desde 2026-09-01.** Não foi decidido assim — foi efeito
colateral de desligar o teto, e passou um dia sem ninguém ver.

O próprio teste do projeto já continha a prova e ninguém a leu: `research/testes/operacao.test.js`
passa `teto: 12` explícito, com o comentário de que sem isso as asserções "virariam
`Infinity === Infinity` — passariam sempre, medindo nada".

**Agravante de registro:** a anotação que este mesmo ator escreveu no `DEC-004` em 2026-09-01
afirmava, sob o título "O que NÃO caiu junto", que a cota continuava. Uma decisão de governança
passou 24 h carregando uma afirmação falsa sobre o próprio efeito. A anotação foi corrigida em
2026-09-02, e a correção aponta para esta OP.

**O que se perde sem consertar:** a razão escrita no próprio código — "teto compartilhado faz um
tipo de trabalho matar o outro por ocupação" — deixa de ter mecanismo. Hoje há 22 tarefas de
classe `migracao` no acervo e 630 entidades legadas em fila de migração; é exatamente a classe que
a cota existia para conter.

## Custo estimado

O conserto é pequeno: separar o corte da cota do corte do teto, de modo que a cota valha mesmo com
`teto` infinito, mais um teste que falhe com `teto: Infinity` e cota estourada. O que a torna cara
é **o julgamento, e ele não é do executor**: restaurar a cota reintroduz um limite sobre uma classe
logo depois de o dono ter removido o limite da fila. Pode ser exatamente o que ele quer, ou o
oposto. Por isso isto é oportunidade e não item de zeladoria.

**Três saídas legítimas, e a escolha é do planejador/dono:** (a) restaurar a cota como corte
independente; (b) declarar que ela caiu junto de propósito, e então **remover o código morto** e
corrigir o comentário que promete uma proteção inexistente; (c) substituí-la por outro mecanismo.
A pior saída é a de hoje: código que parece proteger e não protege.

## Critério de morte

A tarefa derivada FALHA se: (a) o conserto reintroduzir qualquer limite sobre a fila **total**, que
é o que o dono removeu — só a cota por classe pode cortar; (b) não houver teste que falhe contra o
`planejar.js` atual, isto é, com `teto` infinito e migração acima da cota (sem isso não há prova de
que o defeito existia); (c) a saída escolhida for "remover a cota" e o comentário que descreve a
proteção permanecer no código; (d) `npm test` ou `validar.js` regredirem.

## Busca de duplicata

Buscado em `research/oportunidades/` por `teto`, `cota`, `COTA_MIGRACAO`, `vagas`, e em
`research/zeladoria/` por `planejar`. Encontrado: o registro do desligamento do teto em
`research/governanca/papeis/planejador.log.md` entrada 14 (o ato de 2026-09-01), e a anotação do
`DEC-004` §4 — nenhum dos dois menciona o efeito sobre a cota, que é justamente este achado.
Nenhuma oportunidade ou item de zeladoria trata do assunto. Sem duplicata.

## Decisão

aceita. Reli `research/ferramentas/planejar.js` linha a linha em 2026-09-03 e confirmo a
medicao: com `TETO_PADRAO = Infinity`, `vagas = teto - ocupadas` e sempre `Infinity`, e os dois
consumidores (`plano.vagas <= 0` e `candidatas.slice(0, plano.vagas)`) nunca cortam. A cota
esta inerte.

Bloqueio real, nao de codigo: apurando o mecanismo mais a fundo, `excedenteMigracao` so
SUBTRAI de `ocupadas` (nunca soma) — ou seja, o unico efeito que a cota jamais teve foi
DEVOLVER vaga a pesquisa/defeito quando migracao (criada por canal proprio, fora de
`planejar.js` — `classeDaOportunidade` so devolve `"pesquisa"` ou `"plataforma"`, nunca
`"migracao"`) passava da cota. Isto so importa quando `vagas` e um recurso ESCASSO (teto
finito). Com teto infinito, nao ha escassez para proteger por essa via, e as tres saidas que a
propria OP lista dependem de uma escolha que ela mesma reserva ao planejador/dono, repetida
tres vezes no texto ("a escolha e do planejador", "o julgamento nao e do executor", "por isso
isto e oportunidade e nao item de zeladoria"):

(a) restaurar a cota como corte INDEPENDENTE exige inventar um novo ponto de corte — hoje
    `planejar.js` nao cria tarefa de classe `migracao` (vem de canal proprio), entao nao ha
    candidata de migracao para a cota cortar aqui; seria preciso decidir ONDE esse canal
    proprio vive e se a cota deveria migrar para la, o que muda a superficie do conserto alem
    do que a OP descreve;
(b) declarar que caiu de proposito e remover o codigo morto contradiz o comentario do proprio
    codigo (linha 56-63), que descreve a cota como protecao deliberada contra um incidente
    real medido (12/ago, fila 100% migracao) — remover exige o dono concordar que a protecao
    nao vale mais;
(c) substituir por outro mecanismo e desenho novo, nao conserto.

As tres mexem em quanto trabalho de uma classe entra na fila bem no dia seguinte a o dono ter
decidido, explicitamente, tirar o limite da fila (DEC-004, 2026-09-01) — e a OP-567 documenta
que essa remocao *silenciou* a cota sem ninguem escolher isso. Decidir por qual das tres tocar
agora e apostar no gosto do dono sobre um mecanismo de fila que ele acabou de mexer com a
propria mao. Nao apliquei conserto de codigo.

Registrado para quem retomar: a saida mais barata e reversivel, se o dono confirmar que a
protecao ainda deve valer, e (b) minima — corrigir o comentario das linhas 56-63 para dizer
"inerte desde 2026-09-01, nao removida" enquanto a decisao de fundo nao vem — mas mesmo essa
edicao muda um comentario que carrega a razao de ser da cota, e por isso fica para o
planejador/dono decidir, nao para este executor. O dono pode reverter esta triagem e mandar
consertar direto.
