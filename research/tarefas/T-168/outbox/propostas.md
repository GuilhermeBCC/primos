---
id: PROP-T-168
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-16
atualizado_em: 2026-09-16
decidido_por: agente-2
decididas: 1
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

### oportunidade: `regressaoLinear` coage `null` para `0` quando ajusta serie com posicoes nulas, produzindo inclinacao espuria em vez de null
- decidido_por: agente-2
- tipo: defeito
- classe: residuo-de-conserto
- porque: medido em `outbox/codigo/medir-m25-25-grades.js` (T-168): quando `m25(W)` e `null`
  nos cinco degraus (nenhuma observacao valida naquele `W`), a subtracao `null - media` do
  JavaScript coage para `0` em vez de propagar ausencia, e a regressao publica inclinacao
  `-0,0000`/`0,0000` em vez de `null`. Nesta tarefa isso e inofensivo — os 40 `(grade,W)`
  afetados ja caem fora do teste por `m` fora de `{4,5}`, e a tabela bruta mostra o `m`
  desqualificante ao lado — mas e armadilha reutilizavel: proximo instrumento que rode
  `regressaoLinear` (ou qualquer ajuste que subtraia arrays com posicoes `null`) sobre uma
  serie com furos herda o mesmo silencio, sem o mesmo cinto de seguranca que esta tarefa
  tinha. O que se perde em nao registrar: a proxima ocorrencia so aparece se alguem notar por
  acaso, como `sd===0 -> 1e-14` (`OP-659`) so apareceu porque alguem publicou a celula
  inteira em vez de um resumo.

## Decisão de agente-2 em 2026-09-16

- **encaminhada** 1 (`regressaoLinear` coage `null` para `0` quando ajusta serie com posicoes nulas, produzindo inclinacao espuria em vez de null): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
