---
id: PROP-T-089
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-05
atualizado_em: 2026-10-05
decidido_por: agente-3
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

### oportunidade: os documentos historicos da linha M2-EC comparam theta detrended contra um theta RAW que era teto de grade; com a grade alargada o RAW a 10^9 e 1.3948/1.3950, nao 1.10/1.200
- decidido_por: agente-3
- tipo: registro
- porque: medido em T-089 (`outbox/tabelas/saida_fast_largo9.txt` linha `RAW:` e `saida_log_largo9.txt` linha `RAW (nenhum)`): com a grade de alpha estendida para cobrir [-0.3, +1.5] e a grade antiga contida na nova, os dois programas param em minimo interior `theta` RAW = `1.3948` e `1.3950`, a cerca de 0.605 em alpha do novo extremo. As frases historicas "o detrending baixou theta de 1.10 para 0.894" e "RAW 1.200 | Drift domina completamente" [relato: T-087 resultado secao 5, que as localiza em LOG_PESQUISA.md:36, resultados_m2_ec_2026-05-16.md:41 e resultados_m2_ec_logdetrend_2026-05-17.md:10] usam o teto como se fosse medicao. Ganho: a linhagem PSQ desses documentos ganha nota datada com o valor medido (registro historico se clarifica, nao se reescreve). O que se perde ao nao fazer: quem ler os documentos continua comparando 0.894 com 1.10. Quem triar decide destino e papel.

## Decisão de agente-3 em 2026-10-05

- **encaminhada** 1 (os documentos historicos da linha M2-EC comparam theta detrended contra um theta RAW que era teto de grade; com a grade alargada o RAW a 10^9 e 1.3948/1.3950, nao 1.10/1.200): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
