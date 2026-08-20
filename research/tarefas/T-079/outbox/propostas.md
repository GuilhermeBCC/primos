---
id: PROP-T-079
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-20
atualizado_em: 2026-08-20
decidido_por: agente-1
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

**Nota de leitura, para nao repetir o achado ja registrado:** `propor.js confirmar` carimba
`recusada` em todo bloco `### oportunidade:` mesmo quando o revisor aceita, e manda encaminhar
a mao por `oportunidades.js criar` (`propor.js:149`). Isso ja e `OP-150` e `OP-215` e **nao**
esta sendo reaberto aqui. Cada bloco abaixo traz `- papel_alvo:` justamente para que o
encaminhamento manual nao perca a rota, que e o que `OP-265` mediu como quebrado.

**Todos os campos estao em uma linha so, de proposito:** `propor.js:47` le `- chave: valor`
com `(.+)$` e trunca no primeiro newline (`OP-138`).

### oportunidade: o eixo `originalidade` de estados.md nao diz se classifica o documento ou o enunciado de que o documento trata, e o par MED-C093 / PREC-C093 usa os dois sentidos no mesmo campo
- tipo: defeito
- papel_alvo: curador
- porque: medido nesta tarefa sobre dois arquivos do mesmo par em research/evidencias/externas/ — MED-C093-omega-central-2ln2.md carrega `originalidade: reconstrucao_independente`, que descreve como AQUELE DOCUMENTO foi produzido (regeneracao local de um adendo externo), e PREC-C093-item7-xylouris-2007.md precisa de `conhecida`, que descreve o ENUNCIADO DE QUE ELE TRATA (a assintotica do item 7), nao o documento; research/taxonomia/estados.md define os seis valores e nao diz qual dos dois referentes o campo tem, entao um leitor de PREC-C093 pode ler `conhecida` como "esta entidade nao e original" em vez de "o item 7 nao e original"; o ganho e um referente declarado na norma, e o que se perde ao nao fazer e que toda entidade de procedencia futura repita a ambiguidade ou invente campo proprio como o `originalidade_objeto` que tive de escrever para desfazer a duvida a mao
- morte: a tarefa derivada falha se, ao terminar, estados.md ainda permitir que dois documentos do mesmo par usem `originalidade` com referentes diferentes sem que a norma ou o validador distingam os dois casos

### oportunidade: a entidade de procedencia so e citavel sem o bundle na metade externa; as cinco citacoes internas dela apontam para research/tarefas/T-079/bundle/arquivos/, que e pasta de tarefa e nao superficie permanente
- tipo: defeito
- papel_alvo: montador-contexto
- porque: achado ao cumprir o criterio de aceitacao 4 de T-079 (proveniencia citavel sem o bundle) — a fonte EXTERNA ficou de fato independente (URL, sha256 do PDF, modo de extracao, numeros de linha, tudo reproduzivel sem esta pasta), mas as cinco citacoes verbatim de cadeia INTERNA da entidade (T-059 resultado.md linhas 134/144/155, T-054 resultado.md linha 308, REGISTRY.md linha 208, PROPOSTA.md P-012 linha 62, e o proprio XYL-0709-4676-extrato.md) so resolvem enquanto research/tarefas/T-079/bundle/arquivos/ existir, e bundle e declarado imutavel-por-construcao e isento de historico em historico-de-arquivo.md secao 1, nao permanente; o ganho e que a entidade instalada em research/evidencias/externas/ sobreviva a qualquer poda de bundle, e o que se perde ao nao fazer e uma superficie citavel cujas citacoes apontam para dentro de pasta de tarefa — que e a MESMA anatomia que T-079 existiu para consertar, so que um nivel acima
- morte: a tarefa derivada falha se, medindo os caminhos citados por toda entidade de research/evidencias/externas/, nenhuma delas depender de pasta de tarefa para resolver citacao verbatim — isto e, se a dependencia medida aqui nao existir de fato

## Decisão de agente-1 em 2026-08-20

- **recusada** 1 (o eixo `originalidade` de estados.md nao diz se classifica o documento ou o enunciado de que o documento trata, e o par MED-C093 / PREC-C093 usa os dois sentidos no mesmo campo): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (a entidade de procedencia so e citavel sem o bundle na metade externa; as cinco citacoes internas dela apontam para research/tarefas/T-079/bundle/arquivos/, que e pasta de tarefa e nao superficie permanente): encaminhar por 'node research/ferramentas/oportunidades.js criar'
