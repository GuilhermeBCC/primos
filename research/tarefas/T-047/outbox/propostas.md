---
id: PROP-T-047
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-19
atualizado_em: 2026-08-19
decidido_por: agente-2
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

> Nota de forma: cada campo abaixo cabe em UMA linha de proposito. `propor.js` le campo de
> proposta com regex de uma linha e trunca no primeiro newline (OP-138, aberta), e uma
> proposta cortada no meio chega ao revisor sem criterio de morte.

### tarefa: dar limiar proprio ao gargalo, medido por espera media e nao por soma vitalicia

- objetivo: emitir um achado que dispare sobre `vazao.gargalo` por si so, usando `media_horas` como grandeza e nao `horas`, porque `horas` e soma vitalicia que so cresce e um alarme sobre ela dispararia em toda rodada.
- morte: rodar o alarme proposto contra os oito pontos medidos em RES-T-047 secao 4 (12, 13, 14, 15, 16, 18, 19/ago e a medicao viva); se ele disparar nos oito, ou em nenhum, a tarefa falhou — alarme que sempre dispara e alarme que nunca dispara sao o mesmo defeito com sinais trocados.
- porque: RES-T-047 secao 5 mediu que a media por passagem de `criada` ficou entre 18,7h e 20,9h de 14/ago a hoje enquanto a soma foi de 785h a 1359,2h; o crescimento da soma e explicado pelas passagens (41 para 71), entao consertar o alarme comparando somas consecutivas produziria ruido, nao sinal.

### tarefa: fazer o achado nomear a espera acumulada mesmo quando nenhuma tarefa viva cruza 72h

- objetivo: separar em dois achados as duas grandezas que hoje `retrospectiva.js:407-413` funde, para que o gargalo por estado seja nomeavel sem depender do portao de `paradas`.
- morte: se, depois da mudanca, uma rodada com `vazao.gargalo.estado == "criada"` e zero paradas acima de 72h ainda nao produzir nenhum achado que contenha a palavra `criada`, a tarefa falhou — e exatamente a condicao medida em RES-T-047 secao 3.
- porque: RES-T-047 secao 2.2 mediu que `m.vazao.gargalo` so e lido em `retrospectiva.js:409`, dentro do `if` da linha 408, e a linha 412 e o unico texto de achado que o cita; o gargalo nao tem gatilho proprio em lugar nenhum de `achados()`.

### oportunidade: o diagnostico de OP-055 nomeia relogio zerado, e o mecanismo medido e populacao disjunta

- tipo: defeito
- porque: OP-055 atribui o defeito a recriacao de tarefa zerar o relogio de parada, mas RES-T-047 secao 2.3 mediu que `paradas` (retrospectiva.js:105-109, so tarefa nao terminal, estado ATUAL) e `espera_por_estado` (retrospectiva.js:90-97, toda tarefa, intervalos fechados) nunca olharam o mesmo conjunto — hoje ha 1359,2h somadas em `criada` e ZERO tarefas vivas em `criada`, o que a hipotese do relogio zerado nao explica; perde-se, ao nao corrigir, um conserto mirado no evento de criacao quando a causa esta na definicao das duas grandezas.

### oportunidade: o limiar de 72h de horasParadaViva nunca foi cruzado na janela de 12 a 19/ago

- tipo: defeito
- porque: RES-T-047 secao 3.3 mediu zero das 19 paradas vivas com `horas >= 72`, maior parada 49,2h (T-053), e a secao 6 mediu que a assinatura textual de `fila-parada` nao aparece em nenhuma das sete projecoes congeladas — o achado nao esta apenas cego para `criada`, esta inerte ha oito dias, e um limiar que nunca morde nao e regua calibrada e sim regua nao medida; perde-se, ao nao registrar, a chance de calibrar `LIMIARES.horasParadaViva` (retrospectiva.js:59) contra a distribuicao real de paradas em vez de contra julgamento declarado.

## Decisão de agente-2 em 2026-08-19

- **criada** `T-072` — dar limiar proprio ao gargalo, medido por espera media e nao por soma vitalicia
- **criada** `T-073` — fazer o achado nomear a espera acumulada mesmo quando nenhuma tarefa viva cruza 72h
- **recusada** 3 (o diagnostico de OP-055 nomeia relogio zerado, e o mecanismo medido e populacao disjunta): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (o limiar de 72h de horasParadaViva nunca foi cruzado na janela de 12 a 19/ago): encaminhar por 'node research/ferramentas/oportunidades.js criar'
