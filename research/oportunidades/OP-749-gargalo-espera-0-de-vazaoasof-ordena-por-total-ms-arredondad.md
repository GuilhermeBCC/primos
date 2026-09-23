---
id: OP-749
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: recusada
origem: T-164, RC-T-164 achado 1 (Oportunidades)
criado_em: 2026-09-17
atualizado_em: 2026-09-23
---

# OP-749 — gargalo (espera[0]) de vazaoAsOf ordena por total_ms arredondado a 0,1h, mesmo piso que T-164 mediu para P25/P75 — a escolha do estado-gargalo em si pode trocar sob o piso

## Oportunidade

Em `replay.js` (`vazaoAsOf`, linhas 122-147), o estado `gargalo` publicado como `espera[0]` é
escolhido ordenando `espera` por `x.horas = horas(x.total_ms)` — a MESMA função `horas()`
(`Math.round((ms/HORA)*10)/10`, linha 34) cujo piso de resolução T-164 mediu e descartou como
irrelevante, mas só para o denominador de `Q` (P25/P75 de `mediana_recente_horas`). A escolha
de QUAL estado é o gargalo nunca foi testada sob o mesmo piso: se dois estados tiverem
`total_ms` verdadeiros a menos de 0,05h de distância um do outro, o arredondamento pode
determinar a ordem entre eles (ou empatá-los) de forma que o valor exato não sustentaria.
Falseável: para os instantes de `grade("primaria")` (ou outra grade já congelada), o gargalo
`espera[0]` identificado com `total_ms` desarredondado é o MESMO estado que o publicado com
`total_ms` arredondado.

## Por que vale

T-164 mediu resolução do denominador de `Q` e concluiu (corretamente, dentro do escopo) que o
piso de 0,1h não move o `argmax`. Mas todo esse resultado repousa sobre `gargalo_por_instante`
importado sem questionar de `R.vazaoAsOf` — ou seja, herda a identidade do estado-gargalo como
dada. Se a MESMA classe de arredondamento puder trocar qual estado é chamado de gargalo (um
objeto anterior na cadeia, do qual `mediana_recente_horas` do gargalo é só uma leitura), o
resultado de T-164 responde a pergunta certa sobre o objeto errado se o gargalo publicado não
for robusto. O que se perde ao não fazer: ninguém sabe se `RES-T-106`/`RES-T-112` publicaram o
estado-gargalo certo, ou um artefato do mesmo piso de arredondamento que T-164 já provou ser
relevante o bastante para justificar uma tarefa inteira.

## Custo estimado

Baixo. O padrão de T-164 se aplica quase sem alteração: cópia aditiva de `vazaoAsOf` que expõe
`total_ms` desarredondado por estado (não por janela desta vez), reordena `espera` por esse
valor exato, e compara o `espera[0]` resultante contra `gargalo_por_instante` já publicado, para
os mesmos 5 instantes da grade primária. Reusa a mesma cadeia de eventos congelada e os dois
instrumentos já congelados nesta tarefa.

## Critério de morte

Se, com `total_ms` desarredondado, o estado-gargalo (`espera[0]` exato) permanecer idêntico ao
publicado (`gargalo_por_instante`) nos 5 instantes da grade primária, a tarefa derivada falha
por não acrescentar decisão — o piso de resolução da ESCOLHA de gargalo, como o do denominador
de Q, fica como nota de precisão, não como fragilidade.

## Busca de duplicata

Busquei por `gargalo` e `total_ms` em `research/revisoes/` e `research/oportunidades/` (títulos
e corpo, via leitura dos arquivos já carregados nesta rodada — não rodei `busca-literal.js` fora
do escopo desta revisão). Nenhuma oportunidade ou parecer aberto nomeia a robustez da SELEÇÃO de
gargalo sob arredondamento; RES-T-112 seção 7.1 e T-164 tratam do denominador de Q, que é uma
leitura posterior a essa seleção, não a seleção em si.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: duplicata de `OP-746` no conserto.** As duas medem o piso de 0,1 h de `horas()`: `OP-746` sobre a travessia de `RAZAO_MIN`, esta sobre a escolha do estado-gargalo em `vazaoAsOf`. O conserto de `OP-746` (`aceita` nesta rodada: `horas()` a 3 casas no instrumento de produção) remove o mesmo piso da ordenação. `T-164` está `falhou`. A pergunta desta (o gargalo troca sob o piso?) pode entrar como segundo controle na tarefa derivada de `OP-746`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
