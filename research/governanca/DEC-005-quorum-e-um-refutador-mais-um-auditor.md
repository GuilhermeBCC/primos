---
id: DEC-005
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# DEC-005 — a condição 3 passa a dizer o que o sistema faz: um refutador e um auditor de rito

O dono decidiu, ao ser confrontado com a divergência: *"§2.5 é reescrito para dizer o que o
sistema de fato faz — um refutador mais um auditor de rito."*

Esta decisão **enfraquece a barra escrita** e não muda uma linha do fluxo. É de propósito:
entre uma norma que promete uma proteção inexistente e uma norma que descreve a proteção
real, a segunda é a única sobre a qual se pode decidir alguma coisa.

## 1. A divergência

`AGENTS.md` §2.5 e `DEC-004` §3 exigiam, como condição 3:

> quorum adversarial de dois atores distintos, nenhum deles o executor, **cada um instruído a
> refutar e tendo falhado**.

O que `research/ferramentas/tarefas.js` constrói é outra coisa. `exigirSeparacao` garante
três atores por entrega — executor, crítico, integrador — e nada mais:

- o `revisor-critico` é o único instruído a refutar. O papel dele diz: *"a postura padrão é
  refutar; você tenta derrubar a entrega"*;
- o `revisor-integrador` confere proveniência, hashes, schema, contrato, ground truth,
  consistência e linguagem. O papel dele **proíbe** julgar mérito: *"mérito e conformidade
  são eixos independentes"*, e rebaixar achado crítico é o que ele não pode fazer.

Dois atores distintos, sim. Dois **ataques independentes ao mérito**, não — em tarefa
nenhuma, nunca. `ciclo-tarefa.md` afirmava que a terceira exclusão *"materializa o quórum
adversarial da condição 3"*; ela materializa a metade estrutural (atores distintos) e não a
metade epistêmica (refutação redundante).

## 2. As duas saídas, e por que esta

**Saída A — construir o segundo refutador.** Um estado a mais entre `em_revisao` e
`em_conformidade`, um quarto ator por entrega, dois pareceres de mérito independentes.
Custo: mais um ciclo por tarefa e mais um ator distinto por tarefa, num sistema que hoje tem
7 tarefas vivas e nenhuma entrega nova. A barra ficaria como escrita.

**Saída B — a norma passa a descrever o fluxo.** Custo zero de execução, e a barra cai para
o que ela sempre foi na prática.

Escolhida a **B**. O argumento decisivo não é custo: é que a redundância adversarial já não
existia, então a Saída A não *preservaria* uma proteção — ela **criaria** uma, e criar
proteção é decisão separada de corrigir um registro falso. Corrigir o registro é o que esta
decisão faz. Construir o segundo refutador continua disponível, e agora como proposta
honesta em vez de dívida escondida.

## 3. O texto novo

A condição 3 passa a ser:

> **um parecer de mérito** emitido pelo `revisor-critico`, ator distinto do executor,
> instruído a refutar e tendo falhado.

E a condição 4 assume por escrito o segundo ator:

> **conformidade verificada** pelo `revisor-integrador`, ator distinto do crítico **e** do
> executor — três atores por entrega, e o fluxo confere na transição e na seleção.

O termo **"quórum adversarial" sai da norma.** Ele nomeava a redundância que não existe, e
mantê-lo faria a mesma promessa por outro caminho.

## 4. O que esta decisão deixa desprotegido, dito com todas as letras

**Erro de mérito que um único crítico não enxerga atravessa a barra.** Não há segundo ataque
independente ao conteúdo. Se o crítico erra, ninguém corrige antes do canônico — o
integrador vai conferir que o parecer existe, não que ele está certo.

Isso não é hipotético. `DEC-004` §2 registra que, ao revisar oito entregas do próprio autor,
**duas foram reprovadas** — e o mecanismo que as pegou foi exatamente um crítico atacando.
Um crítico pega o que um crítico pega; o que ele deixa passar, hoje, passa.

Continua de pé, e é o que a barra realmente sustenta:

- ninguém julga o mérito nem atesta o rito do que produziu (`SEPARACAO_VIOLADA`);
- ninguém assina os dois pareceres (`QUORUM_INSUFICIENTE`);
- nenhuma promoção sem artefato regenerável;
- nenhuma promoção com parecer bloqueante aberto.

## 5. O que NÃO muda

- **o código.** `exigirSeparacao` já fazia o que a norma agora descreve. Nenhuma transição,
  nenhum estado e nenhum teste mudam de comportamento;
- **o identificador `QUORUM_INSUFICIENTE`.** O nome fica, embora o termo saia da norma:
  renomeá-lo invalidaria eventos já gravados e testes que o citam, e o que ele significa
  operacionalmente — *faltou o terceiro ator* — continua exato. A mensagem de erro foi
  reescrita para não citar um "quórum adversarial" que a norma não tem mais;
- **as condições 1, 2 e 4.** Intocadas;
- **`DEC-004`.** Não foi reescrita. Recebeu anotação apontando para cá, como manda o
  princípio 2 do manifesto: estado passado não se reescreve.

## 6. Superfícies alinhadas nesta decisão

| arquivo | o que dizia | o que diz |
|---|---|---|
| `AGENTS.md` §2.5 | quorum adversarial de dois refutadores | um parecer de mérito + conformidade por terceiro ator, com o desprotegido declarado |
| `DEC-004` §3 | idem | texto original preservado + anotação de substituição |
| `protocolos/ciclo-tarefa.md` | a terceira exclusão materializa o quórum adversarial | a terceira exclusão garante que mérito e rito não saiam do mesmo ator |
| `papeis/revisor-integrador.md` | confere "quórum de dois atores distintos" | confere que o parecer de mérito existe e é de outro ator |
| `ferramentas/tarefas.js` | comentário e mensagem citando o quórum da condição 3 | citam a condição 3 e 4 como elas ficaram |
| `ferramentas/despertar.js` | "segundo voto do quorum" | "atestado de rito, por um terceiro ator" |

## 7. Limite desta decisão

Não altera claim, não promove, não retrata e não muda o fluxo. Baixa a barra escrita até o
nível da barra real e nomeia o buraco resultante. Construir o segundo refutador — Saída A —
segue aberto e é decisão do dono, como toda mudança de norma protegida.
