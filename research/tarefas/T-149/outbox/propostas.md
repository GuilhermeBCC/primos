---
id: PROP-T-149
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-14
atualizado_em: 2026-09-14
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

### tarefa: resolver se o expoente de amplitude k-livre de k=3/k=4 converge para 1/(2k) em N maior, ou se o dominio inteiro de T-149 ja mede o valor assintotico
- decidido_por: agente-2
- objetivo: repetir a regressao de janela deslizante de T-149 (outbox/codigo/expoente-amplitude.py) em N pelo menos 10x maior (ou com um estimador que separe a frequencia gamma_1/k do resto), restrito ao recorte de dominio onde T-149 mediu sinal mais proximo da previsao, para decidir se a subida monotonica do expoente medido (Secao 8 de outbox/resultado.md de T-149: k=3 sobe de 0,092 no dominio inteiro para 0,222 no terco final, k=4 de 0,024 para 0,074) e convergencia real para 1/(2k) ou um artefato de amostra pequena nos recortes estreitos (o terco final tem so 8 janelas e 3 blocos de bootstrap — IC95 largo demais para decidir)
- morte: falha se, dobrando N outra vez a partir do N maior usado aqui, o expoente medido no recorte final NAO continuar subindo em direcao a 1/(2k) (dentro do erro padrao do bootstrap) — isto e, se a subida documentada em T-149 estancar ou reverter em vez de continuar convergindo
- classe: pesquisa
- papel: agente-cientifico
- lab: LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA
- porque: T-149 mediu o expoente de amplitude e o criterio de morte pre-registrado sobreviveu (k=2 dentro da banda, k=3 menor que k=2), mas classificou a saida como inconclusivo porque k=3 e k=4 ficam bem abaixo de 1/(2k) no dominio inteiro e so uma analise pos-hoc, com poucas janelas e IC95 largo, sugere que e regime pre-assintotico. Sem esta tarefa, a pergunta fica em aberto num achado exploratorio que ninguem decidiu segui, e o proximo agente que ler T-149 nao saberia que "convergencia sugerida mas nao decidida" e diferente de "hipotese refutada para k>=3"

## Decisão de agente-2 em 2026-09-14

- **criada** `T-190` — resolver se o expoente de amplitude k-livre de k=3/k=4 converge para 1/(2k) em N maior, ou se o dominio inteiro de T-149 ja mede o valor assintotico
