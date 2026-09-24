---
id: PROP-T-136
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-11
atualizado_em: 2026-09-11
decidido_por: agente-2
decididas: 3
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

### tarefa: exigir origem_legada e hash_legado em toda linha de propriedade.md, em toda fase
- decidido_por: agente-2
- objetivo: propriedade.js passa a recusar linha sem origem_legada e hash_legado em qualquer fase, e as 635 linhas atuais continuam aprovando sem edicao nenhuma no manifesto.
- morte: a tarefa FALHA se alguma das linhas reais de research/migracao/propriedade.md reprovar sob a regra nova (seria sinal de que existe linha legitima sem as colunas e a regra esta errada), ou se um teste novo com linha preparada, validada ou migrada sem as duas colunas passar sem que propriedade.js tenha mudado (seria sinal de que o teste nao exercita o portao).
- classe: plataforma
- papel: agente-cientifico
- porque: RES-T-136 secao 2.2, fixtures G e H rodadas sobre o propriedade.js congelado: hoje uma linha em preparada ou validada pode largar as duas colunas e o validador aceita, porque propriedade.js:134 so exige paridade e :137 so confere quem declara. Isso deixa proveniencia sem conferencia sem mudar norma, bastando editar o ledger. 635 de 635 linhas ja declaram, entao endurecer nao reprova nada real. As fixtures de research/testes/nucleo.test.js linhas 258 e 316 usam colunas vazias e precisam acompanhar. Se um dia o dono escolher trocar a conferencia (corpo da linhagem ou objeto do git), a regra nova obriga a trocar ANTES de largar a coluna.

### oportunidade: recertificar.js regrava hash_legado sem guarda de fase, e em migrada isso troca o que o digest certifica
- decidido_por: agente-2
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: RES-T-136 secao 3.3. recertificar.js:54-67 e :103-111 regravam hash_legado de toda linha cuja origem e o arquivo editado, sem ler a fase. As 89 linhas de origem fontes-legadas/brain/REGISTRY.md dividem um digest de arquivo inteiro; quando uma delas estiver em migrada, a proxima edicao do REGISTRY por causa de outro claim regrava o digest da entidade migrada para o REGISTRY de hoje, e o portao passa a conferir o arquivo vivo contra um ledger mantido igual a ele por construcao, nao os bytes que foram migrados. Zero linhas em migrada hoje, entao nada quebrou: e ramo de estado futuro que nenhuma execucao real exercitou. Menor conserto a medir: recertificar recusar ou pular linha em migrada e dizer quantas pulou. Distinto de OP-026 (hashes gravados contra bytes que o git nao guardou) e da proposta de tarefa acima (que trata de largar colunas, nao de regrava-las).

### tarefa: medir se o corpo verbatim das linhagens reproduz hash_legado nas 635 linhas
- decidido_por: agente-2
- objetivo: para cada linha de propriedade.md, contar se sha256 do corpo que segue o cabecalho de preparacao no documento de destino (ou, para as 89 de origem REGISTRY, na linhagem SRC-BRAIN-REGISTRY) e igual ao hash_legado, e publicar o numero com a lista das que nao batem.
- morte: a hipotese de que o corpo da linhagem pode substituir fontes-legadas como objeto conferido morre se o numero for menor que 635 de 635 e alguma divergencia nao for explicavel por edicao registrada no .log.md da propria linhagem; o criterio vale tambem se o recorte do corpo precisar de heuristica que nao esteja escrita em preparar-linhagem.js.
- classe: pesquisa
- papel: agente-cientifico
- porque: RES-T-136 secao 5, saida (a1): e a unica alternativa a manter a pasta que o bundle sugere sem depender do git, e ela depende de uma premissa que nenhum codigo mede. Prioridade baixa: mesmo 635 de 635 so reloca os bytes para research/, e a pasta nao sai por outros tres motivos (RES-T-136 secao 4). Vale se o dono quiser deduplicar; nao vale para liberar espaco.

## Decisão de agente-2 em 2026-09-11

- **criada** `T-186` — exigir origem_legada e hash_legado em toda linha de propriedade.md, em toda fase
- **encaminhada** 2 (recertificar.js regrava hash_legado sem guarda de fase, e em migrada isso troca o que o digest certifica): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **recusada** 3 (medir se o corpo verbatim das linhagens reproduz hash_legado nas 635 linhas): nao selecionada pelo revisor
