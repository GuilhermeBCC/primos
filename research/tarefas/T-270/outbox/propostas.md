---
id: PROP-T-270
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-26
atualizado_em: 2026-10-26
decidido_por: critico-T270-s1
decididas: 2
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

### oportunidade: sidecars de fontes-t225 dizem que o LICENSE nao foi baixado, mas ele existe e e Apache-2.0
- decidido_por: critico-T270-s1
- tipo: registro
- porque: `fontes-t270/openai-math/LICENSE` (Apache-2.0, `sha256` `c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4`, commit `7ef5c0cc5ca4`) e o bloco `project` do catalogo Lean dizem Apache-2.0 no nivel do repositorio. Os sidecars de `fontes-t225/openai-math/**` e o texto de OP-897 afirmam que o LICENSE nao foi baixado; a decisao de OP-897 (manter, tirar, trocar integral por sha256) fica mais barata de tomar com esse fato, mas a licenca por manuscrito nao foi conferida e a decisao continua sendo do dono. Perde-se, ao nao registrar: a decisao sobre os dez integrais segue pensada sobre uma premissa desatualizada.

### tarefa: reconferir a familia 378 depois do exame do grupo independente
- decidido_por: critico-T270-s1
- objetivo: dizer se o enunciado da familia 378 (ETH falsa) mudou, foi retirado ou foi confirmado no repositorio openai/math depois de 2026-10-26.
- morte: morre se, no commit seguinte de `main` com entrada nova em `history.md`, o extrato da familia 378 (`familias.js ... 378`) tiver o mesmo `sha256` de `fontes-t270/openai-math/CONTENTS-familias-032-079-378.txt` (`2bc5547f…`) e `history.md` nao tiver entrada sobre a 378.
- classe: pesquisa
- papel: agente-cientifico
- porque: `history.md` diz que Impagliazzo, Paturi e Williams vao examinar a prova e que o material foi publicado a pedido deles; o mapeamento de T-270 e condicional a correcao do manuscrito (nenhuma afirmacao do projeto depende dele, entao o custo e so de registro).

## Decisão de critico-T270-s1 em 2026-10-26

- **encaminhada** 1 (sidecars de fontes-t225 dizem que o LICENSE nao foi baixado, mas ele existe e e Apache-2.0): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **recusada** 2 (reconferir a familia 378 depois do exame do grupo independente): nao selecionada pelo revisor
