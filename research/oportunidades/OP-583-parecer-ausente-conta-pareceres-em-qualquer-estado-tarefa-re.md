---
id: OP-583
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: T-134, ao fechar RC-T-134
papel_alvo: revisor-integrador
criado_em: 2026-09-03
atualizado_em: 2026-09-14
---

# OP-583 — PARECER_AUSENTE conta pareceres em qualquer estado: tarefa reescopada e reexecutada satisfaz o portao com um parecer antigo ja resolvido, sem novo julgamento de merito

## Oportunidade

O portao `PARECER_AUSENTE` (`research/ferramentas/tarefas.js:1237`) so dispara quando
`!pareceres.length`, e `pareceresEm` (`research/ferramentas/revisao-critica.js:93-97`) filtra
por alvo e **nao por estado nem por vigencia**: um unico parecer antigo, ja `resolvida` ou
`retirada`, satisfaz o portao para sempre naquele alvo, mesmo que a entrega sob julgamento
seja posterior a ele.

## Por que vale

**Medido nesta rodada, por leitura de codigo:**

| porta | onde | o que conta |
|---|---|---|
| `PARECER_AUSENTE` | `tarefas.js:1237` | `pareceres.length` — qualquer estado, qualquer data |
| `PARECER_BLOQUEANTE_ABERTO` | `tarefas.js:1245` | so `estado === "aberta" && severidade === "bloqueante"` |
| vigencia (parecer anterior a entrega) | `despertar.js:1152-1180` | existe, mas **so no `porque` servido** |

As duas portas de `tarefas.js` sao as que **impedem** a transicao; a checagem de vigencia que
`OP-244` instalou vive em `despertar.js` e apenas **avisa**. Logo, um ator que transicione
`em_revisao -> em_conformidade` direto pela ferramenta — sem passar pelo despertar, que e
exatamente o que `DESPERTAR.md` §2 prescreve nos degraus de veredito, onde `proximo_estado` e
`null` e "voce transiciona voce mesmo" — atravessa com um parecer velho e fechado, e
`em_conformidade` **afirma que o merito foi julgado**.

O caso concreto que expos isto: `T-134` esta `bloqueada` e eu acabei de fechar `RC-T-134` como
`resolvida`. Se o diretor reescopar para `contexto_pendente` e a tarefa for reexecutada, ela
chega a `em_conformidade` com `RC-T-134` (resolvida, de 2026-08-31, julgando uma entrega que
nao existira mais) satisfazendo `PARECER_AUSENTE`, e nenhuma porta pede parecer novo.

O que se perde ao nao fazer: a garantia que `OP-035` comprou quando o portao foi criado — que
`em_conformidade` tenha lastro — vale apenas para a **primeira** entrega de cada alvo.

## Custo estimado

Baixo. O sinal ja esta escrito e testado em `despertar.js:1152` (`vigenciaDoParecer`, que
compara `atualizado_em`/`criado_em` do parecer contra o instante mais recente de entrada em
`resultado_entregue`). O conserto e mover essa funcao para um modulo compartilhado e aplica-la
tambem em `tarefas.js:1237`, trocando `!pareceres.length` por "nenhum parecer vigente para esta
entrega".

O que encarece: (i) tarefas anteriores a este controle passariam a ser barradas
retroativamente, entao o portao provavelmente precisa valer so a partir de uma data ou so
quando existe uma entrada em `resultado_entregue` posterior ao parecer; (ii) o caveat de
granularidade que a propria `Decisao` de `OP-244` registrou — parecer com `atualizado_em` so
com data resolve para meia-noite UTC — passa a ter consequencia bloqueante, e nao so de texto.

## Criterio de morte

Numa tarefa cujo unico parecer esteja `resolvida` e seja **anterior** ao ultimo evento de
entrada em `resultado_entregue`, rodar
`tarefas.js transition --status em_conformidade`: se a transicao **passar**, a derivada
falhou. Hoje ela passa — foi assim que este defeito foi medido.

## Busca de duplicata

Busquei `PARECER_AUSENTE`, `parecer`, `vigencia` e `reescopo` na fila:

- **`OP-244`** (`encerrada` em 2026-08-31) — **vizinha mais proxima, e nao cobre isto.** Ela
  mediu o mesmo fato (*"`PARECER_AUSENTE` ve um parecer e passa"*, escrito no corpo dela), mas
  o **criterio de morte dela era sobre o `porque` do `despertar.js`**, e foi ali que o conserto
  entrou. O portao de `tarefas.js` nunca foi tocado: confirmei com
  `grep -n "vigencia\|resultado_entregue" research/ferramentas/tarefas.js`, que nao devolve
  nenhuma checagem de vigencia de parecer. Guia consertado, porta nao;
- **`OP-035`** — origem do proprio portao (`T-033` chegou a `concluida` sem parecer nenhum).
  E o caso `length === 0`, que o portao ja pega. Este achado e o caso `length > 0 && nao
  vigente`;
- **`OP-100`** — parecer bloqueante nao reavaliado quando a causa e consertada fora da tarefa.
  Familia vizinha (parecer que envelhece), objeto diferente: la o parecer fica aberto de
  mais, aqui um parecer fechado vale de mais;
- **`OP-245`** — `revisao-critica.js` deriva `id` de `RC-${alvo}`, entao a segunda entrega do
  mesmo alvo nao tem onde receber parecer proprio. **Dependencia, nao duplicata:** se este
  achado for aceito, `OP-245` provavelmente precisa cair antes, senao o portao passa a exigir
  um parecer que a ferramenta nao sabe cunhar.

## Decisao

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
