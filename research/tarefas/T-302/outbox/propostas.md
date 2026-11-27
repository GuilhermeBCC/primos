---
id: PROP-T-302
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-26
atualizado_em: 2026-11-26
decidido_por: critico-t302
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: nucleo.test.js nao confere que o excedente da projecao e nativo
- decidido_por: critico-t302
- tipo: pesquisa
- porque: `research/testes/nucleo.test.js` linhas 181-182 afirmam `graph.claims.length == registry.claims.length + so_research.length` e `ambos + so_legado == registry.claims.length`; passa com qualquer ID `so_research`, inclusive um que venha de dossie com `legado_id` inventado (caso 5 do ensaio de T-302: o grafo o marca `so_research` e so o teste novo de `brain-file-backend` o recusa). A guarda (d) de `guardas-superficie.js` cobre o caso no preflight (K1), entao o risco e baixo e a decisao de duplicar a checagem no teste e do planejador.

### oportunidade: testes que usam git show quebram em copia sem .git
- decidido_por: critico-t302
- tipo: defeito
- classe: nao-classificada
- porque: `T-174 E3.7` e `E3.8` (`research/testes/frente-cientifica.test.js` linhas 253-254) falham em copia do repositorio sem `.git` (2 falhas nas tres rodadas de `npm test` do ensaio de T-302) e passam no repositorio (8 de 8 por `--test-name-pattern`). Ensaios em copia temporaria, que o fluxo manda fazer, nao conseguem um `npm test` verde sem copiar o historico git; vale registrar ou marcar o teste com `skip` e motivo quando nao houver `.git`.

### Nota sobre C-113
Nao criado. O dossie fica para o integrador, pelo rito de `claim-nativo.md`, depois de aceitar e instalar o diff desta tarefa; o ensaio mostra que, com o teste novo, o dossie nativo valido nao acrescenta falha ao `npm test`.

## Decisão de critico-t302 em 2026-11-26

- **encaminhada** 2 (testes que usam git show quebram em copia sem .git): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **recusada** 1 (nucleo.test.js nao confere que o excedente da projecao e nativo): nao selecionada pelo revisor
