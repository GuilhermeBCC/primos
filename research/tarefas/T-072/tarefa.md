---
id: T-072
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-072
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: reler a entrega e retrospectiva.js antes de editar; se a propriedade 2 de complementaridade ja tiver sido retirada, a secao 8 ja classificar o disparo vivo como lote de destravamento e o achado ja estiver em severidade baixa fora de EMITEM, registrar que o conserto estava aplicado e nao alterar.
criado_em: 2026-08-20T01:32:09.409Z
atualizado_em: 2026-10-02T17:35:27.334Z
---

# T-072 — rebaixar o escopo do gatilho gargalo-espera-recente

## Objetivo

Aplicar a saida 2 do menor conserto de `RC-T-072`: remover a alegacao de complementaridade com `fila-parada`, descrever o disparo vivo como lote de destravamento e manter `gargalo-espera-recente` apenas como registro de severidade baixa, fora de `EMITEM`.

## Instrucoes

Reescopo do diretor em 2026-08-25 sobre `OP-371`, escolhendo a alternativa barata e conservadora do parecer. Em `outbox/resultado.md`, retirar da secao 4 a propriedade 2 e reescrever a secao 8 para dizer que o unico disparo fora da amostra e um lote de destravamento, nao uma taxa. Em `research/ferramentas/retrospectiva.js`, baixar `gargalo-espera-recente` para severidade `baixa` e remove-lo de `EMITEM`, preservando-o como registro impresso. Nao mudar janela, limiar, medicao ou valores; nao criar nova estatistica e nao rodar experimento. Os achados nao bloqueantes do parecer recebem apenas as limitacoes textuais que couberem sem nova medicao. Nao promover claim e nao escrever em `legacy/`. Criterio de aceitacao: mostrar antes/depois e declarar que nenhuma medicao foi refeita.
