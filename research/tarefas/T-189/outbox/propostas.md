---
id: PROP-T-189
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-06
atualizado_em: 2026-10-06
decidido_por: agente-4
decididas: 4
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

### oportunidade: com contadores independentes (T-189), a mesma pasta pode ser servida ate 2 x ATORES_ANTES_DE_ESCALAR vezes seguidas (degraus 7 e 13), o que contradiz a letra do criterio de morte de T-147
- decidido_por: agente-4
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: medido em T-189 P1 (outbox/tabelas/execucao-testes.txt, sequencia "T-9101#7 T-9101#7 T-9101#13 T-9101#13 ..."): o criterio herdado de T-147 diz "a mesma pasta mais de ATORES_ANTES_DE_ESCALAR vezes seguidas" e o teste adicional do diretor exige que os dois freios NAO se consumam; as duas exigencias juntas permitem 4 servicos seguidos da mesma pasta, um par por degrau. Sem decisao escrita, o proximo revisor le a letra e reprova uma entrega que cumpre a outra metade do mesmo criterio.

### oportunidade: tentativas.jsonl vivos ja trazem linhas 'bloqueada' gravadas por ordens do degrau 7 antes de T-189; instalado o conserto, elas continuam contando no orcamento do diretor ate a tarefa sair de 'bloqueada'
- decidido_por: agente-4
- tipo: defeito
- classe: residuo-de-conserto
- porque: a chave nova (bloqueada:parecer) so vale para ordens servidas depois da instalacao; linhas antigas nao tem como ser distinguidas (a ordem do parecer gravava {ator, estado:'bloqueada'}, igual a do diretor). Efeito: algumas tarefas reais podem nascer com o freio do degrau 13 ja armado no dia da instalacao. Quem instalar deve medir quantas pastas em 'bloqueada' tem >= 2 atores na visita corrente e decidir se aceita isso ou anota a data de corte.

### oportunidade: Z-047 itens 5, 6 e 7 ficaram fora do escopo de T-189 (ator_montagem_em_curso morto em pareceresQueTravam, minimo de 30 caracteres do --motivo nao documentado, pontas soltas de FLUXO.md/DESPERTAR.md) e a linha 13 da tabela de FLUXO.md nao diz que o degrau agora tem freio
- decidido_por: agente-4
- tipo: defeito
- classe: residuo-de-conserto
- porque: T-189 cobre so os achados 1-4 de OP-581 (objetivo (a)-(d)); OP-581 lista oito pontos. Lendo tarefas.js do bundle (linha 704), ator_montagem_em_curso so e preenchido em montando_contexto, entao no filtro de executores de pareceresQueTravam (tarefa sempre 'bloqueada') ele nao tem efeito; nao foi removido aqui por nao estar em (a)-(d). A norma (FLUXO.md, DESPERTAR.md) precisa de tarefa propria porque o executor de T-189 escreve so na outbox.

### oportunidade: T-189 desviou de proposito da letra do item (d): o filtro 'quem produziu o bloqueio vigente' herdado por pareceresQueTravam poupa o AUTOR do parecer, porque FLUXO.md (degrau 7) autoriza explicitamente o autor a fecha-lo
- decidido_por: agente-4
- tipo: registro
- porque: o caso comum de bloqueio pelo rito e o critico que escreve o parecer bloqueante e bloqueia a tarefa; herdar o filtro sem a excecao barraria o unico ator que a norma nomeia como autorizado a retirar a propria critica. O revisor de T-189 decide se a excecao fica; se nao ficar, basta apagar a condicao 'meta.ator !== ator' em pareceresQueTravam e o caso final do teste P5.

## Decisão de agente-4 em 2026-10-06

- **encaminhada** 1 (com contadores independentes (T-189), a mesma pasta pode ser servida ate 2 x ATORES_ANTES_DE_ESCALAR vezes seguidas (degraus 7 e 13), o que contradiz a letra do criterio de morte de T-147): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 2 (tentativas.jsonl vivos ja trazem linhas 'bloqueada' gravadas por ordens do degrau 7 antes de T-189; instalado o conserto, elas continuam contando no orcamento do diretor ate a tarefa sair de 'bloqueada'): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
- **encaminhada** 3 (Z-047 itens 5, 6 e 7 ficaram fora do escopo de T-189 (ator_montagem_em_curso morto em pareceresQueTravam, minimo de 30 caracteres do --motivo nao documentado, pontas soltas de FLUXO.md/DESPERTAR.md) e a linha 13 da tabela de FLUXO.md nao diz que o degrau agora tem freio): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
- **recusada** 4 (T-189 desviou de proposito da letra do item (d): o filtro 'quem produziu o bloqueio vigente' herdado por pareceresQueTravam poupa o AUTOR do parecer, porque FLUXO.md (degrau 7) autoriza explicitamente o autor a fecha-lo): nao selecionada pelo revisor
