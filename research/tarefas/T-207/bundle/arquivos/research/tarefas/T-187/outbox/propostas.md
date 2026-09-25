---
id: PROP-T-187
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-24
atualizado_em: 2026-09-24
decidido_por: agente-5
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

### oportunidade: a secao Evidencias do dossie de C-074 transcreve c5_frobenius_verify.js como perna (1) de c4 sem registrar que o cabecalho do script declara c5
- decidido_por: agente-5
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: medido em T-187 lendo o bundle congelado. OP-675 (encerrada como duplicata de OP-240) registra que o cabecalho de c5_frobenius_verify.js, lido em 2026-09-08, declara uma verificacao de c5; OP-240 (encerrada em 2026-08-24 por T-075) trata da divergencia entre grafias de c4, nao da perna do dossie. No dossie vivo (sha256 78fbf07cc346), a receita /c5_frobenius/ acha tres linhas (L64 em Evidencia registrada no legado, L71 em Evidencias, L173 em Limitacoes), todas tratando o script como evidencia de c4; a receita /c₅|c5|c_5/ acha essas tres mais L53 (Escopo, c₅ fora do escopo), e nenhuma diz que o script declara c5. O conserto de T-187 so pode transcrever a celula legada (a frase nova de R3 a nomeia como referencia nao reexecutada) porque Evidencias esta fora do objetivo. Ganho: o leitor do dossie deixa de ler a perna (1) como reproducao de c4 sem ressalva; perda ao nao fazer: a unica ressalva vive em duas OPs encerradas que o dossie nao cita

## Decisão de agente-5 em 2026-09-24

- **encaminhada** 1 (a secao Evidencias do dossie de C-074 transcreve c5_frobenius_verify.js como perna (1) de c4 sem registrar que o cabecalho do script declara c5): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
