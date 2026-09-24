---
id: RC-T-187
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-187
ator: agente-5
severidade: menor
estado: aberta
origem: T-187
criado_em: 2026-09-24T17:53:59-03:00
atualizado_em: 2026-09-24T17:53:59-03:00
---

# RC-T-187 — Conserto de Resultado esperado e obtido atende aos dois achados sem mudar front matter

## Contrato e execução

`Get-Content research/tarefas/T-187/tarefa.md`: o objetivo é retirar da seção
`Resultado esperado e obtido` a leitura de `plan_found` como obtenção e explicar as
duas pernas antes usadas para justificar `R3`, sem alterar o front matter. A entrega
`outbox/dossie/evidencia.md` troca os dois trechos e declara que a corrida do harness
não é obtenção, que `R3` não foi reconferido, que uma perna é referência não
reexecutada e que a outra é medição própria R2. Não há alegação de nova medição de
`c₄(P_p)`.

Conferi com `node -e` carregando `outbox/codigo/aplicar-conserto.js` e lendo a cópia
congelada e a proposta: SHA-256 LF de origem
`78fbf07cc346f35ad98f4767844d0908324bc31d65f5444c8bf4d821fe55baaa`,
SHA-256 LF proposto
`8ef04f1a3af81a5c77de820ed0a4df9d4e1f2cff3a96b164b36bb4f3553fbf42`;
cada trecho original aparece uma vez; a substituição dos dois trechos reproduz
exatamente a proposta; `conferir` devolve `falhas: []`. Esses hashes representam
bytes do texto UTF-8 com LF. `Get-Content` das duas seções mostra a mudança de
sentido descrita. O critério de morte, mudança dos campos do front matter, não
disparou.

## Achados

Nenhum defeito de mérito sobre o objetivo desta tarefa resistiu à tentativa de
refutação. `severidade: menor` é o piso da ferramenta para emitir o parecer sem
achado; não há conserto exigido por este parecer.

## Explicação rival

Uma troca lexical poderia retirar `plan_found` sem desfazer a impressão de que o
harness provou a fórmula, ou trocar a frase de `R3` sem discriminar as pernas. Li a
seção proposta por `Get-Content`: ela declara expressamente que a corrida não entra
como obtenção, que o veredito não depende da fórmula, que a referência não foi
reexecutada e que a medição própria é R2. A explicação rival não descreve a redação
entregue.

## O que não caiu

O diff independente preserva o front matter e todas as demais seções. A linha de
`RES-T-095` que declara R2 está reproduzida em
`outbox/tabelas/saida-aplicar-conserto.txt`; a entrega limita o alcance à correção
de redação. Na pergunta 10, li `bundle/prova-contexto.md`: as exclusões sobre a
corrida do harness e outras grafias de `c₄` não alteram o teste estreito dos dois
trechos, pois a proposta não estabelece correção aritmética nem originalidade.
Na pergunta 9, a afirmação de que o artigo de 1981 não está entre as fontes do
*dossiê* é limitada ao campo `relacoes.cita`, que a saída do script enumera; a
entrega não afirma ausência do artigo em todo o repositório nem ter lido seu corpo.

## Oportunidades

A proposta 1 do executor foi confirmada por `propor.js confirmar --task-dir
research/tarefas/T-187 --ator agente-5 --aceitar 1` e encaminhada como `OP-769`:
a seção `Evidências`, fora do objetivo desta tarefa, cita o script de `c₅` como
perna de `c₄` sem registrar a divergência do cabeçalho. Isso requer tratamento
próprio e não muda o veredito sobre os dois trechos aqui corrigidos.
