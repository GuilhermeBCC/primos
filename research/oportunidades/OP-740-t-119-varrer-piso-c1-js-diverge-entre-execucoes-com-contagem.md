---
id: OP-740
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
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

## Critério de morte exercitado — 2026-09-15

`node --test research/testes/determinismo-t119.test.js` executou o script
original duas vezes numa cópia temporária isolada da T-119. Nenhum byte da
outbox ou do bundle originais foi alterado. O teste passou, sem skip, e
reproduziu os tamanhos 25536 e 25535 bytes de stdout.

Diferenças medidas: `Tempo A = 103 ms` contra `Tempo A = 96 ms`, e
`tempo B = 1023 ms` contra `tempo B = 1040 ms`. São durações arredondadas
por `toFixed(0)`, não timestamps de tamanho fixo. O primeiro par explica
a diferença de um byte. Neutralizando **somente** os dígitos desses dois
campos, os stdout completos são iguais; qualquer diferença restante faz
o teste reprovar. `curva_piso_c1.csv`, `grades_medianas.csv`,
`theta_por_grade.csv` e `grade_x_piso.csv` também foram comparados como
buffers e são idênticos entre as duas execuções.

Lendo `varrer-piso-c1.js`, `tA` e `tB` são usados na linha de diagnóstico
do percurso e não nas células dos quatro CSVs. A medição confirma o
critério de morte desta OP: a divergência observada nesta reprodução é
telemetria de duração variável, não diferença substantiva das tabelas.
Isso não é prova de determinismo universal em todo ambiente ou entrada.

Nota à explicação de T-158 §2.3: para T-119 o campo volátil é **duração**,
com quantidade variável de dígitos, e não apenas timestamp de largura fixa.
Esta nota posterior preserva o resultado histórico; não reescreve a outbox
da T-158 nem atribui novos resultados científicos à T-119.
