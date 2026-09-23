---
id: OP-653
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: T-077 (revisao critica, sub-agente-2-k)
papel_alvo: agente-cientifico
criado_em: 2026-09-07
atualizado_em: 2026-09-23
medido_em:
  - research/tarefas/T-077/outbox/codigo/analise.js@8264a0f791d8
  - research/tarefas/T-077/outbox/tabelas/saida_analise.txt@67acced16292
---

# OP-653 — a condicao 4 agrega a UNIAO sobre L e nao distingue especificidade: em T-077 E-nAvsNE sozinho responde por 4157 dos 4592 alvos da uniao (90,5 por cento) sem separar o alvo verdadeiro, e a fracao restrita a rotulos tao especificos quanto o achado e 3,2e-4 e nao 3,87e-2

## Oportunidade

A condição 4 do modelo nulo pré-registrado manda comparar a fração de alvos nulos que receberiam
**algum** separador de `L`. Esse número é a taxa de erro familiar do procedimento, mas **não
distingue especificidade**: um alvo tocado só pelo rótulo mais grosseiro de `L` conta igual a um
alvo tocado por um rótulo cem vezes mais fino. Quando `L` contém um rótulo grosseiro, a união
vira essencialmente o censo dele, e a conclusão que se apoia nela mede um evento maior do que o
observado.

Medido em `T-077`, reexecutando `outbox/codigo/analise.js` e refazendo o censo por força bruta
sobre os `C(29,5) = 118.755` alvos (0 divergências contra `alvosPorRotulo` nos 104 rótulos):

| quantidade | valor |
|---|---|
| união dos 41 rótulos estruturais não vazios (o que §5.3 publica) | **4.592** — `3,867e-2`, "1 em 26" |
| `E-nAvsNE` sozinho | **4.157** — **90,5 %** da união, taxa exata `3,500e-2` |
| `E-nAvsNE` separa o alvo verdadeiro? | **não** |
| união **sem** `E-nAvsNE` | **528** — `4,446e-3` |
| `E-ordensStab`, o achado que a varredura de fato produziu | **13** — taxa exata `1,095e-4` |
| união restrita a rótulos de censo `≤ 13`, isto é ao menos tão específicos quanto o achado | **38** — `3,200e-4`, "1 em 3.125" |

Fator **121** entre o número publicado e o comparável, e o alvo verdadeiro está entre os 38.
Consequência concreta em `T-077`: sob `3,867e-2` a segunda condição do critério de sucesso barra
`E-ordensStab`; sob `3,200e-4` ela não barra. O veredito `inconclusivo` da tarefa **não muda** —
ele tem outras pernas (`L` incompleto, e a explicação de contagem pura da anomalia A2) —, mas a
perna estatística que a entrega escreve não sustenta a frase *"não é estrutura"*.

## Por que vale

É o **terceiro** membro de uma família já nomeada nesta pesquisa, e os três são mecanismos
distintos sobre o mesmo instrumento:

- `OP-259` — rótulo **injetivo** contamina o **nulo**: com `E-rep` e `E-perfilLocalCanon` dentro
  de `L`, a contagem de todo alvo nasce em 2;
- proposta 6 da outbox de `T-077` (ainda sem `- classe:`, por isso não encaminhada) — rótulo
  **circular** infla o **limiar**: `max_exato = 33 = n_real` e só o alvo verdadeiro o alcança,
  logo o teste não pode reprovar;
- **esta** — rótulo **grosseiro** domina a **união**: o teste reprova por causa de um rótulo que
  não participou do achado.

`OP-259` foi consertada removendo os dois rótulos de taxa `1,000`. Isso tratou o caso extremo e
deixou o mediano: `E-nAvsNE`, taxa `3,5e-2`, sobreviveu à limpeza e passou a carregar 90,5 % do
número. Ao não registrar, a próxima varredura montada com o mesmo texto de modelo nulo repete o
padrão, e o defeito é invisível porque o agregado *parece* uma correção de multiplicidade
correta — e é, para outra pergunta.

## Custo estimado

**Baixo, e aritmético.** O dado necessário já está nas saídas congeladas: o censo por rótulo é
impresso. O conserto é publicar, ao lado do agregado, a fração restrita aos rótulos de censo
menor ou igual ao do achado, e dizer qual das duas a conclusão usa. Para `T-077` são duas frases
em `§5.3` e `§8` e nenhuma medição nova. Para o texto de montagem, é uma linha a mais na
condição 4.

## Critério de morte

Falha se, recomputadas as varreduras já entregues que têm o formato "muitos rótulos contra um
alvo fixo, com nulo por embaralhamento do alvo" (`T-077`, e as varreduras de candidato de
`T-050` e `T-053`), a fração restrita a rótulos ao menos tão específicos quanto o achado ficar
dentro de um fator 2 da união sobre `L` inteiro em **todas** elas — porque então a união não é
dominada por rótulo grosseiro na prática, o agregado e o comparável dizem a mesma coisa, e o
defeito é de `T-077` e não do instrumento.

## Busca de duplicata

Buscado em `research/oportunidades/` por `E-nAvsNE`, `condicao 4`, `modelo nulo`, `agrega`,
`uniao` e por origem `T-077`. Encontradas e conferidas uma a uma:

- **`OP-259`** — *a condição 4 agrega sobre `L` inteiro e um único rótulo **injetivo** crava a
  contagem de todo alvo*. **Não é duplicata**: mede rótulo que separa **todos** os 118.755 e
  contamina a **média nula**; aqui o rótulo separa 3,5 % e contamina a **união**, e sobrevive
  exatamente à limpeza que `OP-259` motivou;
- **`OP-258`** — critério de **morte** insatisfazível por `representante` ser injetivo. Outro
  lado do critério, e outro mecanismo;
- **proposta 6 da outbox de `T-077`** — inflação do **limiar** `n_real` por rótulo **circular**.
  Irmã, e distinta: aquela é sobre o limiar não poder ser alcançado, esta sobre a união não
  distinguir especificidade. Registro-a aqui de propósito lado a lado, para que o curador que
  julgar fusão veja as três de uma vez;
- **`OP-235`, `OP-250`, `OP-254`, `OP-255`** — classe "ramo de critério inalcançável por
  construção". Parentes por classe, não por mecanismo.

Não encontrei oportunidade que meça a composição da união por rótulo.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real e tem critério de morte observável, e não bloqueia tarefa viva. Espera vaga.

Seis perguntas: (1) vivo pela leitura: 4157 de 4592 alvos da união vêm de um rótulo; (2) morte observável sobre as três varreduras nomeadas (`T-050`, `T-053`, `T-077`); (3) entregas existem; (4) sem duplicata: `OP-686`, sobre o limiar de "pequena", foi recusada nesta rodada por evidência movida; (5) conserto nomeado (fração restrita por especificidade); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
