---
id: PROP-T-240
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-12
atualizado_em: 2026-10-12
decidido_por: critico-T240-s1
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

### tarefa: aplicar nota datada com o corpo de Iwaniec 1971 e 1978 (draft l.23/76/190, dois RESUMO, notas de T-227 e T-232)
- decidido_por: critico-T240-s1
- objetivo: acrescentar, como nota datada (nunca reescrita) no draft da Frente C, nos overlays dos dois RESUMO e como errata das notas de T-227 e T-232, a forma da cota que o corpo de Iwaniec prova (C_0(r) << r^2 log^2 r em 1971, primos iniciais; C(r) << r^2 log^2 r em 1978, primos arbitrarios; r^2 sem log e a pergunta de Jacobsthal, nao resultado) conforme o resultado.md de T-240
- morte: morre se, ao reconferir `verifica-t240.js` contra os extratos de T-240, qualquer das tres formas (T1/T2, T6/T7, T13/T14) nao reencontrar o trecho, ou se as linhas do draft e dos RESUMO ja tiverem nota datada que cita o corpo lido de Iwaniec (conferir com `busca-literal.js buscar --termo "T-240" --em artigos --em research/linhagens` com controle positivo)
- classe: pesquisa
- papel: revisor-integrador
- porque: o corpo foi lido, as notas de T-227/T-232 ainda dizem "corpo nao lido" e atribuem a divergencia de expoentes a terceiros; o draft continua dizendo "O(n^2) proved by Iwaniec" na l.190 e "Analitico" no RESUMO l.22

### oportunidade: Hajdu-Saradha 2012 atribui h(r) << r^2 log r ao artigo de Iwaniec de 1971, cujo Teorema 2 diz r^2 log^2 r
- decidido_por: critico-T240-s1
- tipo: pesquisa
- porque: a divergencia de expoente entre os tres terceiros que T-232 registrou fica resolvida contra Hajdu-Saradha: nas paginas lidas do artigo de 1971 (1-3 e 28-30) o enunciado e a ultima linha da prova dizem log^2 r, e a forma "r^2 log r" so aparece no Teorema de 1978, multiplicada por prod(1-1/q_i)^{-1}. Falta conferir as paginas 4-27 do artigo de 1971 (nao lidas) e se existe errata de Hajdu-Saradha; sem isso cada citacao da literatura a esse artigo pode propagar o log errado

## Decisão de critico-T240-s1 em 2026-10-12

- **criada** `T-244` — aplicar nota datada com o corpo de Iwaniec 1971 e 1978 (draft l.23/76/190, dois RESUMO, notas de T-227 e T-232)
- **encaminhada** 2 (Hajdu-Saradha 2012 atribui h(r) << r^2 log r ao artigo de Iwaniec de 1971, cujo Teorema 2 diz r^2 log^2 r): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
