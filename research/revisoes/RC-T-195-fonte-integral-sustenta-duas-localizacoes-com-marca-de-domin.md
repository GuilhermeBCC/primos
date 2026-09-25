---
id: RC-T-195
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-195
ator: agente-5
severidade: menor
estado: aberta
origem: T-195
criado_em: 2026-09-24T18:32:30-03:00
atualizado_em: 2026-09-24T18:32:30-03:00
---

# RC-T-195 — Fonte integral sustenta duas localizacoes com marca de dominio e soma operacional 36

## Contrato e execução

`Get-Content research/tarefas/T-195/tarefa.md`: decidir os sete casos antes
indecidíveis de `RES-T-184` pela regra §1.2, usando fontes integrais dos candidatos,
e somar as novas localizações aos seis de T-184 e 28 B de T-129. `node -e` sobre
`bundle/arquivos/research/tarefas/T-195/fontes/colecao-blobs.md` confirmou 18
blobs e SHA-256 LF
`a45fb0639d5f4d8391dc475609034acb9fe3194b8a24cae66e395f8c6d50e731`.
São contagens de blobs distintos e bytes da coleção congelada, respectivamente.

Li `RES-T-184` §1.2 congelado: `localizado` exige linha de saída que imprime a
grandeza e vínculo ao objeto; domínio ou escala diversa devem ser marcados.
`Get-Content` da coleção integral mostra em `cm_engine.cpp` o filtro Legendre mod 3,
a curva `secp256k1 (D=7)`, a comparação `cm_ap` com `count_ap` e linhas de saída
para acertos/total, zero falhas e razão de tempos. Em `curvature_capstone.cpp`,
mostra `curv_medida`, `curv_teoria` e erro na saída, com grafo ER `G(30,80%)`.
A entrega marca ambas `escala` ou domínio diverso, sem atribuir os valores da
célula a uma corrida reproduzida.

As outras cinco decisões são negativas **dentro dos candidatos congelados** e
nomeiam a saída que faltaria; não afirmam ausência no acervo inteiro. O comando
`node -e` de soma reproduziu `B=28`, seis localizações anteriores, duas novas,
total de 36 claims contados, contra limiar 35. Assim o ramo 2 de T-129 passa a
disparar na leitura operacional adotada, como a entrega declara. Não é densidade
nem validação científica dos 36 claims.

## Achados

Nenhum defeito de mérito no escopo explicitamente limitado resistiu à leitura
adversarial. `severidade: menor` é o piso da ferramenta para parecer sem achado;
não há conserto exigido por este parecer.

## Explicação rival

Os dois casos poderiam parecer localizados só por título, comentário ou nome de
arquivo. A leitura integral refuta essa explicação: `cm_engine.cpp` imprime
acertos/total, falhas e speedup calculados após confronto com força bruta;
`curvature_capstone.cpp` imprime a curvatura medida e a teórica no corpo da
instrução que o índice anterior cortara. Outra explicação seria contar
evidência parcial de `C-045` como claim completo; a entrega a mantém negativa
porque os fontes examinados não imprimem as seis equivalências do enunciado.

## O que não caiu

As sete decisões estão expressas; as cinco negativas dizem qual linha faltaria
e restringem o denominador aos candidatos congelados. `bundle/prova-contexto.md`
lista `Exclusoes` e `Referencias nao resolvidas` vazias para esta montagem, sem
fonte nomeada omitida ali. A questão 9 foi respeitada: a entrega leu fontes
internas integrais e não reivindica ausência em fonte externa nem no acervo
histórico inteiro. A marca `escala` permanece essencial: `C-016` não tem os
números 14.351/14.351 e 700× reproduzidos; `C-021` foi calculado em ER, não
nos oito grafos Paley da célula. A soma operacional não remove essas limitações.

## Oportunidades

Nenhuma oportunidade nova desta revisão. As limitações de escala e domínio já
estão no resultado e precisam acompanhar qualquer uso posterior da contagem.
