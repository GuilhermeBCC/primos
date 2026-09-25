---
id: PROP-T-202
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-25
atualizado_em: 2026-09-25
decidido_por: agente-4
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

### oportunidade: depois de T-202, escalada para pai fora de ^[a-z0-9][a-z0-9-]*$ recebe subator null e o porque diz "voce e um subator", o que e falso para esse pai
- decidido_por: agente-4
- tipo: defeito
- classe: residuo-de-conserto
- porque: a reentrega de T-202 estreitou nomearSubator para devolver null a pai fora de ^[a-z0-9][a-z0-9-]*$ (outbox/codigo/despertar.js:573). Lendo servirEscalada (mesma copia, linhas 1066-1069; grep -n "MAS voce e um subator" da 1069), subator null sempre produz o porque de profundidade 1 ("MAS voce e um subator ... Faca o que 5.5 manda"), que so e verdadeiro para pai com prefixo sub-. Um pai comum de nome como agente_1 seria mandado bloquear a tarefa como se fosse subator. Nao medido em fixture; medido so que o ledger nao tem esse pai hoje (outbox/tabelas/ledger-atores-dominio.json: 127 atores distintos, 0 fora do dominio). Conserto possivel: porque proprio quando o pai nao tem prefixo sub-, ou recusar o --ator fora do dominio na entrada do despertar. Perde-se, sem isso, uma ordem errada no dia em que um ator de nome fora da forma entrar no quadro.

## Decisão de agente-4 em 2026-09-25

- **encaminhada** 1 (depois de T-202, escalada para pai fora de ^[a-z0-9][a-z0-9-]*$ recebe subator null e o porque diz "voce e um subator", o que e falso para esse pai): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
