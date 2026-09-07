---
id: OP-015
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: parecer RC-C-043, ao reproduzir os dois ajustes fora do C++
criado_em: 2026-08-11
atualizado_em: 2026-09-07
---

# OP-015 — auditoria conclui que ambos os ajustes contradizem o claim, mas so um contradiz

## Oportunidade

`auditoria_r_crivo.cpp` imprime que **ambos** os seus ajustes contradizem `R_crivo = -0.034`.
Só um contradiz — e é o pior dos dois.

## Por que vale

Achado ao reproduzir os dois ajustes fora do C++, com os dados do próprio fonte
(`Rc[]` e `xp[]`, linhas 63-64), ao emitir o parecer `RC-C-043`:

| ajuste | L (limite) | RMSE | contradiz -0,034? |
|---|---:|---:|:--:|
| 10 pontos | +0,034148 | 0,0195 | sim, no sinal |
| 9 pontos (sem x=10⁹) | **-0,028887** | **0,00065** | **não** |

O ajuste de 9 pontos dá o **mesmo sinal** do claim e ~15% de diferença em magnitude. O
script imprime `L2` corretamente — o defeito não está no cálculo, está na **linha de
conclusão** (linha 107): `AMBOS contradizem 'R_crivo -> -0.034'`.

**Por que isso é grave apesar de ser uma linha de `printf`:** a auditoria é o artefato que
tem autoridade para derrubar um claim. Quando ela resume os próprios números para além do
que eles dizem, o erro herda a autoridade. Um leitor que confie na conclusão retrata `C-043`
— e retratar seria errado, porque o sinal negativo sobrevive.

E o defeito é de uma classe específica: **o script está certo e o resumo do script está
errado.** Rodar o artefato não expõe isso; só comparar a saída com a conclusão expõe. É o
tipo de falha que a reprodutibilidade sozinha não pega.

## Custo estimado

Trivial para consertar: a linha 107 passa a distinguir os dois ajustes, e a linha 108 passa
a dizer onde o erro de sinal está (no ajuste de 10 pontos, cujo `|L|` coincide com o número
do claim em cinco casas).

O que vale mais que o conserto, e não está incluído: a auditoria também **não declara** que
excluir x=10⁹ é o que decide o sinal. Reportar os dois ajustes sem dizer qual é o defensável,
e por quê, deixa a conclusão a cargo de quem lê.

## Busca de duplicata

Buscado por `auditoria_r_crivo`, `AMBOS` e `ERRO DE SINAL` em `research/`: aparece em
`OP-010` e no parecer `RC-C-043`, ambos criados hoje. `OP-010` trata do claim; esta trata do
artefato que o audita. São entidades diferentes com consertos diferentes, e por isso não são
a mesma oportunidade — mas fecham juntas, na mesma tarefa.

## Decisão

**Decidida em 11/ago pelo arquiteto, por delegação explícita do dono.**

Encaminhada para **`T-008`**, junto com a reescrita de `C-043` — as duas entregas dependem
dos mesmos dois ajustes, e separá-las obrigaria a refazer a mesma reprodução duas vezes.
