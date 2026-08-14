---
id: OP-033
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-033
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-033 — REGISTRY linha 101 (C-013) e incoerente com seu proprio documento-base: datada 14/mai contra base de 17/mai, guarda 0.894 que a base chama insuficiente

## Oportunidade

A linha 101 do REGISTRY (C-013) esta incoerente com o documento que se declara sua base, independentemente da contradicao prosa contra tabela: e datada 14/mai enquanto a base e de 17/mai, guarda 0.894 (detrend LINEAR, que a base classifica como insuficiente) e cita como evidencia Drift residual e logaritmico, que e o achado que substitui esse valor por theta_LOG = 0.547.

## Por que vale

E separavel da decisao de merito sobre C-012/C-013: mesmo que o dono decida manter as duas linhas como confirmadas, a linha continua errada contra a sua propria fonte. Registrar em separado impede que o defeito seja enterrado junto com a decisao de merito, que e o que aconteceu ate agora. Alem disso os dois documentos-base discordam entre si na mesma corrida de 50.8M primos: o de 16/mai reporta theta_raw = 1.10 e detrended = 0.894; o de 17/mai reporta RAW = 1.200 e LINEAR = 0.893.

## Custo estimado

Baixo em execucao, alto em autoridade: uma linha do REGISTRY, que vive em obsidian/. Escolher qual valor vale (0.894, 0.893 ou 0.547) e revisao cientifica do dono, nao conserto de registro.

## Critério de morte

Comparar os dois documentos-base linha a linha para a mesma corrida. Se a diferenca 1.10 contra 1.200 e 0.894 contra 0.893 tiver explicacao declarada em algum dos dois (corridas distintas, arredondamento declarado), a incoerencia e aparente e esta oportunidade morre.

## Busca de duplicata

Buscado por C-013, por 0.894, por 0.893 e por linha 101 nas 47 fontes do bundle de T-033 e na fila OP-001..OP-030. OP-020 cobre a contradicao prosa contra tabela; este defeito e o que sobra depois de ela ser resolvida em qualquer direcao.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
