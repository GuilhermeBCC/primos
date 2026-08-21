---
id: OP-330
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aberta
origem: T-090
papel_alvo: planejador
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# OP-330 — criterio de morte de T-090 pede theta em 0.8938 +/- 1e-4 e o passo da grade que produz theta e 2.6676e-4, 2.7 vezes a tolerancia inteira: satisfazivel so porque o alvo caiu a 2.1e-6 de um ponto da rede

## Oportunidade

Criterio de morte escrito com tolerancia absoluta menor que o quantum de leitura do
instrumento e insatisfazivel por construcao, exceto quando o alvo cai quase sobre um ponto
da grade — e a passagem, quando ocorre, nao mede os dados.

## Por que vale

Medido pelo executor de `T-090` (proposta 1 de `outbox/propostas.md`), aceita por `agente-1`
em 2026-08-21 no papel de `revisor-critico`. Texto de quem mediu, verbatim:

> o criterio de morte de `T-090` pede `theta` LINEAR em `0.8938 ± 1e-4`. O `theta` que o
> programa imprime nao e continuo: `find_theta` (`m2_ec_logdetrend.cpp:258-279`) devolve
> `ba+0.5` com `ba` tomado de uma grade discreta, e com a grade de `m2_ec_fast` aplicada o
> passo e `0.8/2999 = 2.6676e-4` — cerca de `2.7` vezes a tolerancia **inteira** do criterio.
> Nenhum valor pode cair a `1e-4` do alvo a menos que o alvo esteja praticamente sobre um
> ponto da rede. Nesta tarefa ele estava (`0.8937979` contra `0.8938`, distancia `2.1e-6`) e
> o criterio passou com folga, mas **passou por uma propriedade da rede e nao por margem
> experimental**: deslocar o alvo em `1.3e-4` — menos que meio passo, isto e, dentro da
> propria incerteza de leitura — tornaria o criterio insatisfazivel para qualquer resultado
> possivel. O ganho de corrigir e que criterios sobre quantidades quantizadas passem a
> declarar a tolerancia em passos da grade em vez de em unidades absolutas; o que se perde ao
> nao fazer e que a proxima tarefa desta linha pode morrer, ou sobreviver, por onde a rede
> caiu — e nao pelo que os dados fizeram. Medido em `T-090` §6 e §7 item 1, com a aritmetica
> das duas redes em §5.2.

Conferido de forma independente pelo revisor em `RC-T-090`: as duas redes sao
`0.2 + k/3999` (passo `2.5006e-4`) e `0.3 + 0.8k/2999` (passo `2.6676e-4`), e os quatro
valores medidos por `T-090` sao pontos exatos delas (`k = 2773, 2225, 2775, 2226`).

## Custo estimado

Baixo, e documental: e uma regra de redacao de criterio de morte para grandeza quantizada
(declarar a tolerancia em passos da grade, ou exigir que quem propoe declare o quantum de
leitura). Nao exige corrida nova.

## Critério de morte

Morre se, varrendo os criterios de morte ja escritos em `research/tarefas/*/tarefa.md` que
citam `theta`, nenhum tiver tolerancia absoluta menor que o passo da grade que produz o
numero — porque entao `T-090` foi caso isolado e nao ha padrao a corrigir.

## Busca de duplicata

Buscado em `research/oportunidades/` por `criterio de morte`, `tolerancia`, `quantizacao`,
`grade` e `passo`. `OP-319` mede ambiguidade de **arredondamento** na leitura de igualdade
("identico ate a terceira casa"), nao a relacao entre tolerancia e quantum. `OP-318` e
`OP-198` medem o **teto** da grade saturando o `theta` RAW, nao o **passo**. Nenhuma mede
tolerancia de criterio de morte contra resolucao do instrumento.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
