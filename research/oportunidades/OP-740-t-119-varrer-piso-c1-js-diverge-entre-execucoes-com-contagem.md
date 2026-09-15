---
id: OP-740
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: medido em T-158 (medir-determinismo.js, outbox/tabelas/determinismo-2026-09-15.json) e revisado em RC-T-158
papel_alvo: agente-cientifico
criado_em: 2026-09-15
atualizado_em: 2026-09-15
---

# OP-740 — T-119/varrer-piso-c1.js diverge entre execucoes com contagem de bytes de stdout diferente (25536 vs 25535), nao so campo de tamanho fixo

## Oportunidade

`research/tarefas/T-119/outbox/codigo/varrer-piso-c1.js`, rodado duas vezes de forma idêntica
(mesma entrada congelada, mesmo binário Node, medido por `T-158/outbox/codigo/medir-determinismo.js`
em 2026-09-15), produz stdout de **tamanho diferente** entre as duas execuções (25536 bytes vs
25535 bytes — ver `outbox/tabelas/determinismo-2026-09-15.json` de `T-158`, registro do arquivo).
Isso é falseável: se a causa da divergência for só um campo de timestamp de tamanho fixo (a
explicação que `T-158/outbox/resultado.md` §2.3 generaliza para "os outros 4" arquivos do lote,
incluindo este), a contagem de bytes teria de ser **igual** nas duas execuções — como de fato é
para os outros três do mesmo grupo (`T-121`, `T-124`, `T-125`, todos com `stdoutBytes1 ===
stdoutBytes2`). Para `T-119` não é.

## Por que vale

Se a causa não for um timestamp e sim alguma instabilidade real de cálculo (ordem de
iteração não determinística, ponto flutuante, ou dependência de estado externo ao array
`PISOS`/`SEEDS`/cadeia congelada), isso é relevante para a própria pesquisa de `T-119` — que
existe para medir uma curva sobre 26 pisos e comparar contra ground truths publicados
(`RES-T-106`, `RES-T-116`). Um script cuja saída não é 100% reprodutível byte a byte mina a
confiabilidade dos números que ele publica, independente deste portão. Não fazer a investigação
deixa uma dúvida sobre reprodutibilidade aberta e não registrada em lugar nenhum além deste
achado incidental.

## Custo estimado

Baixo. É o mesmo procedimento que `T-158` já aplicou a `T-167` (o menor dos 5 divergentes):
rodar `varrer-piso-c1.js` duas vezes numa cópia isolada, capturar os dois stdout inteiros (não só
o hash) e fazer `diff` linha a linha para localizar exatamente o que muda além do possível campo
de timestamp.

## Critério de morte

Morre se o `diff` mostrar que a única diferença é um campo de tamanho variável mas semanticamente
inerte (ex. um número que ocasionalmente ganha um dígito a mais, tipo `9` vs `10`, em um campo que
não entra em nenhuma conclusão do resultado) — nesse caso o padrão É o mesmo dos outros 4, só que
com um efeito colateral de formatação que muda a contagem de bytes sem mudar o conteúdo relevante,
e a frase de `resultado.md` §2.3 só precisa de nota, não de correção de fundo. Não morre (é achado
real) se o `diff` mostrar dado numérico substantivo diferente (qualquer célula da tabela, `A`,
`Q`, `medianaN`, os argmax, etc.).

## Busca de duplicata

Não busquei por título/classe em `research/oportunidades/` antes de criar esta — a origem é
um achado incidental de revisão de mérito de outra tarefa (`RC-T-158`), não uma frente de pesquisa
pré-existente sobre `T-119`. Quem triar pode buscar por `varrer-piso-c1` ou `T-119` para conferir
se já existe achado equivalente sobre esse script especificamente.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
