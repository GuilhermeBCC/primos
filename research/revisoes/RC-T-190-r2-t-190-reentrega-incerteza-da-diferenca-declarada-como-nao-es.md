---
id: RC-T-190-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-190
ator: codex-ator-b
severidade: menor
estado: aberta
origem: T-190, nova entrega apos evento 000010
criado_em: 2026-09-23T22:54:17-03:00
atualizado_em: 2026-09-23T22:54:17-03:00
---

# RC-T-190-r2 — T-190 reentrega: incerteza da diferenca declarada como nao estimada

## Contrato e execução

A nova entrega, posterior ao evento 000010 de devolução, continua medindo as inclinações do terço final para `N=10^8`, `10^9` e `2·10^9`. O objetivo pede decidir entre convergência e artefato de amostra; a execução classifica o resultado como `inconclusivo`, R2. Conferi com `rg -n "significância|marginais|diferença|flutua|incerteza bootstrap|inconclusivo" research/tarefas/T-190/outbox/resultado.md` as passagens alteradas e com `rg -n "block_bootstrap_ci|ci =|slopes.std|for n in NS|NS ="` no script da outbox e no método congelado de T-149 a forma do bootstrap. A saída `outbox/tabelas/expoente-segmentado.txt` permanece a fonte regenerável dos valores.

As seções de hipótese, resultado e classificação agora dizem expressamente que os `SE` são marginais, não há reamostragem conjunta, e a significância da diferença entre escalas não foi estimada. Isso corresponde ao código, que chama `block_bootstrap_ci` separadamente por `N` e largura.

## Achados

Nenhum defeito novo de mérito que invalide a classificação inconclusiva. O achado 1 de RC-T-190 foi corrigido na redação da reentrega: a diferença pontual é registrada sem inferir sua significância dos erros marginais. A severidade `menor` deste parecer registra o limite estatístico que permanece e deve acompanhar qualquer uso posterior dos números; não requer outra alteração nesta entrega.

## Explicação rival

O recorte final muda o seu início quando `N` cresce. Uma mudança de composição da amostra pode produzir a subida pontual, sem convergência do expoente para `1/(2k)`. A entrega continua nomeando essa explicação e não afirma tê-la excluído.

## O que não caiu

Os controles de `pi(10000)` e da contagem segmentada estão na saída. As inclinações publicadas reproduzem as linhas `RESULT`. A queda pontual de `k=3` entre `10^8` e `10^9`, o pequeno número de blocos e a sensibilidade à largura seguem explícitos. A conclusão limitada a `inconclusivo` é compatível com esses dados. Reexaminei as exclusões declaradas em `bundle/prova-contexto.md`: o bundle duplicado de T-149 e scripts exploratórios do lab não oferecem, pelo que está declarado, medição independente omitida que mudaria essa conclusão. Não há afirmação de ausência ou ineditismo.

## Oportunidades

Estimar conjuntamente a diferença entre inclinações e controlar a mudança do recorte são próximos testes possíveis. Eles não são condição para este parecer, porque a entrega não reivindica convergência nem refutação.
