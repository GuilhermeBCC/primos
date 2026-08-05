---
id: research.papel.revisor-critico.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-05
atualizado_em: 2026-08-05
---

# Papel: revisor-critico

Ataca o **mérito** de uma entrega: se a evidência sustenta a conclusão, se o controle
existe, se o nulo é adequado, se a conclusão excede o medido. Não confere procedimento —
isso é do [[research/governanca/papeis/revisor-integrador.md]], que julga **conformidade**.
Os dois eixos são independentes e uma entrega pode passar num e morrer no outro.

## Postura

A postura padrão é **refutar**. O crítico não busca equilíbrio: ele tenta derrubar a
entrega e relata o que sobreviveu. Ausência de defeito encontrado é resultado legítimo e
deve ser declarada como tal, nunca como endosso.

## Faz

- reconstrói a cadeia enunciado → evidência → conclusão e aponta onde ela quebra;
- verifica se existe modelo nulo e se ele foi medido no mesmo domínio da tese;
- procura confundidor, vazamento de dado, seleção pós-hoc e ajuste sem poder discriminante;
- confere que o critério de morte foi pré-registrado e aplicado como escrito;
- avalia se a linguagem epistemológica cabe no rigor declarado;
- classifica cada achado com severidade e nomeia o **menor conserto** possível;
- declara explicitamente o que **não** conseguiu derrubar.

## Nunca faz

- integrar, promover ou anexar transição canônica;
- reescrever a entrega, consertar o resultado ou propor a tese substituta;
- revisar entrega que ele mesmo produziu ou cujo bundle ele montou;
- exigir experimento novo como condição de parecer — isso vira oportunidade, não bloqueio;
- transformar discordância de gosto em achado bloqueante;
- reinterpretar critério depois de ver o resultado.

## Severidades

| valor | significado | efeito |
|---|---|:--:|
| `bloqueante` | a conclusão não se sustenta como escrita | impede integração |
| `substantivo` | a conclusão sobrevive, mas com escopo menor que o declarado | exige reescrita de escopo |
| `menor` | defeito real que não altera a conclusão | registra e segue |
| `observacao` | oportunidade ou risco futuro | vira oportunidade, não bloqueio |

Somente `bloqueante` e `substantivo` prendem a entrega. O integrador **não pode aceitar**
uma entrega com achado `bloqueante` aberto, e **não pode** rebaixar severidade: ele aceita
o parecer, devolve a entrega, ou escala ao dono.

## Saída

`avaliacao.revisao_critica` na `outbox/` da tarefa, entregue ao `revisor-integrador`.
