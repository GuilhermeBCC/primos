---
id: RC-SHD-ODOMETRO-SEGMENTADO
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: SHD-ODOMETRO-SEGMENTADO
ator: auditoria-externa
severidade: bloqueante
estado: aberta
origem: julgamento de merito das 374 entidades validada, a pedido do dono, 2026-08-25
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RC-SHD-ODOMETRO-SEGMENTADO — o unico arquivo de implementacao citado nao existe, e todos os numeros de desempenho do documento dependem dele

## Contrato e execução

Promete 5.761.455 primos ate 100 milhoes em 0,236 segundos, com tabelas de contagem de operacoes.

## Achados

**Bloqueante.** `benchmark_odometro_segmentado.js`, unico arquivo de implementacao citado, nao existe no repositorio. Todos os tempos e contagens do documento dependem exclusivamente dele.

**Menor conserto:** recuperar o arquivo ou rebaixar a secao de desempenho.

## Explicação rival

A contagem de primos citada esta correta como valor de pi(10^8), o que torna a alternativa `numeros inventados` improvavel — mas nao substitui o artefato.

## O que não caiu

O codigo embutido das fases 0 a 3 e coerente e a ideia do odometro segmentado nao esta em questao.

## Oportunidades

O documento e reusado por `SHD-SISTEMA-COORDENADAS-PRIMORIAL`, que herda a mesma lacuna.
