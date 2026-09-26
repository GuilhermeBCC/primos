---
id: PROP-T-207
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-25
atualizado_em: 2026-09-25
decidido_por: agente-1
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

### oportunidade: c5_frobenius_verify.js, citado pela celula canonica de C-074 no REGISTRY, nao esta em fontes-legadas/ e as copias congeladas em bundles de tarefas concluidas nao passam pelo portao de propriedade
- decidido_por: agente-1
- tipo: defeito
- classe: passivo-cientifico
- porque: medido na montagem de T-207 (manifesto-montagem.md, bloco PREMISSA): `find fontes-legadas -name "c5_frobenius*"` devolveu zero linhas; a copia de `research/tarefas/T-075/bundle/arquivos/legacy/labs_archive/ramsey_paley_clique/src/c5_frobenius_verify.js` (sha256 bruto 511ce91881b6..., igual ao blob `git show 329f324e^:legacy/...`) foi recusada pelo `build` como "entidade ausente do manifesto de propriedade e caminho fora de legacy/ ou obsidian/". Consequencia: nenhuma tarefa consegue congelar o arquivo que a celula `Evidencia` de C-074 cita, e toda leitura do cabecalho vira citacao de segunda mao da OP-675 (uma leitura, 2026-09-08). Isso pesa em T-132 (promocao de C-074, bloqueada). Custo de nao fazer: a perna (1) do dossie fica para sempre sem artefato conferivel. Saidas possiveis, a decidir por quem tem autoridade: declarar a origem em fontes-legadas/ pelo rito do manifesto, ou aceitar no portao copia de bundle de tarefa concluida quando o digest bater com blob git datado.

## Decisão de agente-1 em 2026-09-25

- **encaminhada** 1 (c5_frobenius_verify.js, citado pela celula canonica de C-074 no REGISTRY, nao esta em fontes-legadas/ e as copias congeladas em bundles de tarefas concluidas nao passam pelo portao de propriedade): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'
