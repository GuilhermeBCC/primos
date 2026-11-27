---
id: PROP-T-305
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-27
atualizado_em: 2026-11-27
decidido_por: critico-t305
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: a mesma familia de escape de celula (pipe sem barra antes) existe em historico.js e em montar-contexto.js
- decidido_por: critico-t305
- tipo: defeito
- classe: nao-classificada
- porque: busca feita DEPOIS do congelamento do bundle, fora dele (declarado em `resultado.md` §7): `Grep` (ripgrep) do padrao `replace\(/\\\|/g` em `research/ferramentas/*.js` (41 arquivos no diretorio, por `Glob`) devolve 4 linhas; o controle positivo e `projetar-espinha.js:91` (o defeito de Z-107, que esta entrega conserta). As outras tres: `historico.js:62` (`String(value).replace(/\|/g, "\\|")...`) e `montar-contexto.js:995` (`tableMd`, `escape`), que escapam `|` sem escapar `\` antes — a anatomia de `Z-107` —, e `preparar-linhagem.js:382`, que troca `|` por `¦` e NAO e do mesmo tipo (outra decisao, sem escape). Nao medi se uma celula real dessas tabelas pode carregar `\|` (o valor vem de motivo de historico e de caminhos/finalidades de manifesto), por isso e hipotese: o ganho e o mesmo ataque `a\|b` de RC-T-304-r2 achado 1 nas duas tabelas que o validador e o montador leem. O que se perde ao nao fazer: dois escapes com o defeito ja conhecido, sem teste. Cuidado do conserto: `historico.js` alimenta o digest de `*.log.md` (nao alterar linhas antigas; so a escrita nova). Criterio de morte sugerido: morre se um teste com `a\|b` num motivo de historico e num campo de manifesto mostrar 7 celulas nas duas, no divisor que consome o par, sem mudar o codigo.

### oportunidade: contrato que NOMEIA entregavel nao o torna obrigatorio na entrega (consequencia declarada de OP-1010)
- decidido_por: critico-t305
- tipo: pesquisa
- porque: o conserto de `OP-1010` derivou do contrato so a PERMISSAO de escrever (`outbox_opcional`), de proposito: tornar `prova.md` e `evidencia.md` obrigatorios mudaria o que `validateDeliveryReady` cobra para tarefas novas e exige decidir quando um nome em prosa e promessa e quando e menção (`T-299` cita `prova.md` como modelo em `research/evidencias/_templates/prova.md`; o conserto ignora nome depois de `/`). O que fica: um executor de claim pode entregar `resultado.md` sozinho e a entrega passa. Vale decidir se a tarefa de claim declara `--outbox resultado.md,prova.md,evidencia.md` (hoje o montador escolhe) ou se `tarefas.js create` ganha um campo de entregaveis obrigatorios no contrato. Nao e desta tarefa: o contrato pedia aceitar, sem afrouxar, e nao mexer em `tarefas.js`.

### registro: OP-1010, OP-1012 e Z-107 podem fechar como resolvidas por esta entrega, com as ressalvas escritas
- tipo: registro
- porque: OP-1010: resolvida para os dois nomes bare (`prova.md`, `evidencia.md`) e para `` `outbox/<caminho>` `` entre crases, como OPCIONAIS; nao para nome em prosa fora dessa lista. OP-1012: E3.7/E3.8 pulam so quando a pasta nao tem `.git` (`2 skipped` em copia sem `.git`; `npm test` verde la, mas com dois testes que nao mediram nada); no checkout real rodam. Z-107: so `projetar-espinha.js` `celula()`; as outras duas celulas com a mesma anatomia estao na primeira proposta acima.

## Decisão de critico-t305 em 2026-11-27

- **recusada** 1 (a mesma familia de escape de celula (pipe sem barra antes) existe em historico.js e em montar-contexto.js): recusada por '--aceitar nenhuma'
- **recusada** 2 (contrato que NOMEIA entregavel nao o torna obrigatorio na entrega (consequencia declarada de OP-1010)): recusada por '--aceitar nenhuma'
