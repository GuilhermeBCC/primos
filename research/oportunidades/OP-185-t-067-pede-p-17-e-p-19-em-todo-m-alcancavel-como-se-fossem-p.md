---
id: OP-185
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-067 (agente-2, montador-contexto)
papel_alvo: planejador
criado_em: 2026-08-18
medido_em:
  - research/tarefas/T-067/outbox/propostas.md@8771b3347d00
atualizado_em: 2026-08-31
---

# OP-185 — T-067 pede p=17 e p=19 em todo m alcancavel como se fossem primos intocados, e RC-T-065 ja publicou m=2 e m=3 nos dois por fatoracao real; a medicao do parecer nao chegou ao texto da tarefa

## Oportunidade

`T-067` pede `p=17` e `p=19` *"em todo `m` alcancavel"* como se fossem primos intocados, e
`RC-T-065` — escrito pelo mesmo ator que confirmou a proposta que criou `T-067` — ja publica
`m=2` e `m=3` nos dois, por fatoracao real, com valor exato.

## Por que vale

**Medido nesta montagem**, lendo `RC-T-065` secao *"O que nao caiu"*:

```
p=17 m=2: T=18.496      = fechada   diferenca_exata=0
p=17 m=3: T=11.319.552  = fechada   diferenca_exata=0
p=19 m=2: T=29.241      = fechada   diferenca_exata=0
p=19 m=3: T=22.223.160  = fechada   diferenca_exata=0
p=23 m=2: T=64.009      = fechada   diferenca_exata=0
p=23 m=3: T=70.665.936  = fechada   diferenca_exata=0
```

E o proprio parecer, na secao `Oportunidades`, escreve sobre `T-067`: *"Registro que os meus
`p=17`, `p=19` e `p=23` em `m<=3` ja sao um piso medido para ela"*. **A frase existe, e nao
chegou a `tarefa.md`.**

O campo `criterio_de_morte` e a secao `Instrucoes` de `T-067` reproduzem a proposta do executor de
`T-065` verbatim, e a proposta e anterior ao parecer. Entre a proposta e a criacao da tarefa, o
parecer entrou — mas so o veredito entrou; a **medicao** dele nao.

**O que se perde ao nao fazer.** O executor recebe uma faixa que ja tem piso publicado sem saber
disso, e gasta a rodada tratando replicacao como faixa nova. Nesta montagem o piso so alcancou o
bundle porque o montador leu `RC-T-065` a mao — e o montador desta rodada e o mesmo ator que
escreveu o parecer, o que torna a recuperacao **sorte de agenda**, nao propriedade do fluxo. Com
outro montador, os seis valores nao entrariam.

E a assimetria e a mesma que `DESPERTAR.md` §2 descreve para `OP-027`: um achado que so chega ao
destino porque um humano — ou, aqui, uma coincidencia de ator — o transporta a mao.

## Custo estimado

Baixo. O parecer ja publica os numeros e ja nomeia a tarefa filha. O que falta e o **transporte**:
quando um parecer registra medicao que serve de piso a uma proposta que ele confirma, essa
medicao entra na `tarefa.md` da filha, nao so no parecer. Ordem de grandeza: campo no rito de
confirmacao de proposta (`propor.js confirmar`), ou paragrafo no papel `planejador` e no
`revisor-critico`.

## Critério de morte

A tarefa derivada **falha** se:

1. `RC-T-065` nao contiver os seis valores acima — o que significaria que a leitura desta
   montagem esta errada;
2. `research/tarefas/T-067/tarefa.md` ja citar qualquer um deles — o que significaria que o
   transporte aconteceu e o achado nao existe;
3. o conserto proposto obrigar o critico a reescrever `tarefa.md` de outra tarefa, o que
   atravessaria a separacao de papeis: o transporte tem de ser ato de quem **cria** a tarefa.

## Busca de duplicata

| busca | achado |
|---|---|
| `OP-027` lida integralmente | mesma **classe** (achado que so chega ao destino por transporte manual), superficie diferente: la e bundle omitindo pareceres existentes, aqui e `tarefa.md` nascendo sem a medicao do parecer que confirmou a proposta. Nao e duplicata |
| `OP-028` | `despertar.js` nao entrega ao montador as oportunidades abertas — a rota de **oportunidade** para papel; esta e a rota de **parecer** para tarefa filha |
| `proposta`, `propor` em oportunidades abertas | `OP-036` (allowlist sem `propostas.md`) — sobre o canal de proposta existir, nao sobre o que ele carrega |
| `RC-T-065` e `PROP-T-065` | o parecer nomeia o piso; a proposta, anterior a ele, nao |

## Decisão

**Encerrada em 2026-08-31.** Defeito nao existe mais: T-067 foi reescopada pelo dono em 2026-08-24 (OP-360) e tarefa.md atual nao pede mais p=17/p=19 em nenhum m; texto verificado nao contem 'p=17', 'p=19' nem 'alcancavel'. T-067 ja esta concluida com escopo totalmente diferente do descrito na oportunidade.
