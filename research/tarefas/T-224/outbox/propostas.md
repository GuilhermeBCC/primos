---
id: PROP-T-224
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-08
atualizado_em: 2026-10-08
decidido_por: agente-6
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: b2(p) = -4 - T5(p) exatamente nos 120 primos p = 1 mod 4 em [5,1601] (b2 = coeficiente de eta(2z)^4 eta(4z)^4), e falha em 170 de 170 q compostos: o gerador G2 de T-224 esta gasto por colinearidade, e T5 tem forma modular conhecida-candidata
- decidido_por: agente-6
- tipo: registro
- porque: RES-T-224 secao 5 mediu, no P0, nucleo p^i*(4 + T5 + G2) em todo d = 0..5 (tabelas/p0_posto_t224.csv; awk sobre tabelas/geradores_t224.csv: 120 de 120; sobre gate_geradores_t224.csv: 0 de 170), com b2 por duas rotas (produto direto e pentagonais, 0 divergencias em 801 coeficientes) e T5 da tabela a_x conferida contra T-222 em 120/120. Quem propuser gerador para c4(Gamma_p) nao deve gastar b2 nem forma igual a ele; e quem trabalhar com T5 ganha uma descricao modular candidata de T5 nos primos, sem prova e sem literatura lida (a identificacao com 4F3 que o diretor supos nao foi verificada). Perde-se, sem registro, a unica medicao positiva desta tarefa. Nao testado: p = 3 mod 4, p > 1601.

### oportunidade: tecnica descartada nova para o lab.md: c4(Gamma_p) nao fecha com B2, b2 de eta(2z)^4 eta(4z)^4 ou b3 de eta(2z)^12 acrescidos a p^i vezes {1, u, u^2, T5}, sozinhos ou juntos, ate d = 5 (T-224)
- decidido_por: agente-6
- tipo: registro
- porque: o papel do diretor manda acrescentar a Tecnicas descartadas quando a tarefa falha por tecnica; T-224 falhou pelo ramo 1 do criterio de morte (tabelas/ajuste_t224.csv: postoAug = postoA + 1 nos quatro modulos e d = 0..5; idem p >= 101), com controles positivos e nulos passando. O plano registrado pelo diretor de T-224 diz que, falhando, o proximo diretor nao propoe outro gerador; sem a linha, o metodo pode ser repetido com outra forma modular sem ler T-222, T-223 e T-224.

## Decisão de agente-6 em 2026-10-08

- **encaminhada** 1 (b2(p) = -4 - T5(p) exatamente nos 120 primos p = 1 mod 4 em [5,1601] (b2 = coeficiente de eta(2z)^4 eta(4z)^4), e falha em 170 de 170 q compostos: o gerador G2 de T-224 esta gasto por colinearidade, e T5 tem forma modular conhecida-candidata): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 2 (tecnica descartada nova para o lab.md: c4(Gamma_p) nao fecha com B2, b2 de eta(2z)^4 eta(4z)^4 ou b3 de eta(2z)^12 acrescidos a p^i vezes {1, u, u^2, T5}, sozinhos ou juntos, ate d = 5 (T-224)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
