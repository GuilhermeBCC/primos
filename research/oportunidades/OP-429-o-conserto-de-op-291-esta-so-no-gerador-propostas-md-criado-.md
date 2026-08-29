---
id: OP-429
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-040 (agente-2, revisor-critico), medido ao decidir as propostas do executor
papel_alvo: revisor-critico
criado_em: 2026-08-26
atualizado_em: 2026-08-28
---

# OP-429 — o conserto de OP-291 esta so no gerador: propostas.md criado antes de 2026-08-25T19:11:59 conserva o template sem '- classe:', iniciar nao regenera arquivo existente, e confirmar recusou as duas propostas de defeito de T-040 escritas 23 minutos antes do conserto

## Oportunidade

`OP-291` foi encerrada consertando o **gerador** do `propostas.md`; o arquivo ja gerado
conserva o template velho, e `propor.js confirmar` recusa nele exatamente o que `OP-291`
media.

## Por que vale

Medido em `T-040` em 2026-08-26, com carimbo de tempo dos dois lados:

- `research/tarefas/T-040/outbox/propostas.md` entrou no repositorio no commit `88c1e76`,
  **2026-08-25T18:48:42-03:00**, com o bloco de comentario do template antigo: em
  `### oportunidade:` ha `- tipo:` e `- porque:`, e **nao** ha `- classe:`;
- o conserto de `OP-291` entrou em `research/ferramentas/propor.js` no commit `431db61`,
  **2026-08-25T19:11:59-03:00** (`git log -S'classe: divergencia-nao-comparada'`), 23
  minutos depois.

`iniciar` nao regenera arquivo existente, e o reescopo de `T-040` (evento `000013`) mandou
**preservar** a outbox — corretamente, porque ela era o alvo das edicoes. O executor
preencheu o template que encontrou. Ao decidir as propostas hoje:

    node research/ferramentas/propor.js confirmar --task-dir research/tarefas/T-040 --ator agente-2
      -> recusada 1 (...): proposta de defeito sem '- classe:'; quem mediu precisa declarar a classe antes do encaminhamento
      -> recusada 2 (...): proposta de defeito sem '- classe:'; ...

As duas propostas eram substantivas e foram recusadas por forma. `OP-291` esta `encerrada`
com a decisao *"O template de `propostas.md` passou a declarar `- classe:`"* — verdadeiro
para arquivos novos, falso para os que ja existiam.

O que se perde ao nao fazer: `propostas.md` e o unico canal do executor para o que ele notou
e nao podia fazer, e `revisor-critico` §12 diz que *"silencio nao e recusa: proposta sem
decisao trava o canal e some"*. Aqui a decisao existe e mesmo assim o achado some, pelo
motivo errado. E o defeito se reproduz sozinho: toda tarefa cuja outbox foi criada antes de
2026-08-25T19:11:59 e preservada carrega o template velho.

## Custo estimado

Baixo. Ou `confirmar` recusa com a linha do template a acrescentar em vez de so nomear o
campo faltante, ou `iniciar` reescreve o bloco de comentario quando ele diverge do template
corrente sem tocar nas propostas ja escritas abaixo dele, ou `confirmar` aceita
`nao-classificada` como padrao para `--tipo defeito` — valor que `oportunidades.js` ja lista
e que `OP-291` ja tinha apontado como uma das duas saidas.

## Critério de morte

Criar um `propostas.md` com o bloco de comentario anterior a `431db61`, escrever nele uma
proposta `### oportunidade:` com `- tipo: defeito` e sem `- classe:`, e rodar
`propor.js confirmar`. Morre se a proposta for encaminhada, ou se a recusa trouxer a linha
exata a acrescentar, ou se `iniciar` tiver atualizado o template do arquivo — em qualquer
dos tres o achado nao existe mais.

## Busca de duplicata

Buscado em `research/oportunidades/` por `propor`, `classe`, `template` e `propostas.md`.
`OP-291` (`encerrada`, 2026-08-25) e a origem: mede a mesma recusa, e esta oportunidade mede
o **residuo do conserto dela**, nao o defeito original — por isso a classe
`residuo-de-conserto`. `OP-150` e `OP-368`/`OP-374` (recusadas) medem o carimbo `recusada`
que `confirmar` grava, nao o campo que falta. `OP-348` mede idempotencia de `confirmar`.
Nenhuma cobre arquivo gerado antes do conserto.

## Decisão

Encerrada em 2026-08-28 pelo ramo seguro do criterio de morte: propostas antigas continuam
falhando fechadas, mas a recusa agora traz a linha exata `- classe: nao-classificada` a
acrescentar ao bloco antes de confirmar novamente. A regressao `OP-291: classe do defeito
viaja da proposta ao comando de encaminhamento` confere tanto o encaminhamento classificado
quanto a instrucao de recuperacao do template antigo.
