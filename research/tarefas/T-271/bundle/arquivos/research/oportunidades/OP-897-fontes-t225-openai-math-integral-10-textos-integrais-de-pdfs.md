---
id: OP-897
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: em_tarefa
origem: T-231 (proposta 1 do executor cientifico-T231-s1, confirmada por critico-T231-s1)
criado_em: 2026-10-11
atualizado_em: 2026-10-26
---

# OP-897 — fontes-t225/openai-math/integral: 10 textos integrais de PDFs rastreados no Git sem licenca de redistribuicao conferida

## Oportunidade

Os 10 arquivos de `fontes-t225/openai-math/integral/` (texto integral extraído por pdftotext dos PDFs do release openai/math, 2477564 B somados por `cat fontes-t225/openai-math/integral/*.txt | wc -c`) estão rastreados no Git sem licença de redistribuição conferida; a afirmação cai se o LICENSE do commit `fd4aeeb2` de openai/math, ou a licença de cada artigo, autorizar a cópia integral.

## Por que vale

O README congelado de openai/math não declara licença (medição do executor de T-231: `grep -c -i -E "licen|copyright|all rights|creative commons|cc[- ]by"` = 0, controle positivo `lean` = 2, GNU grep 3.0, 1 arquivo), e o LICENSE não foi baixado. T-226 deixou integrais fora do repositório pelo mesmo motivo. T-231 dá sidecar a esses arquivos com `licenca: nao_verificada` e não os apaga (`tarefa.md` proíbe apagar sem cópia conforme). O repositório hoje não tem remoto (`git remote -v` vazio em 2026-10-11, conferido por critico-T231-s1), então a redistribuição é potencial, não consumada; o risco se materializa no primeiro push ou bundle git compartilhado. Perde-se, ao não fazer: texto de terceiros possivelmente redistribuído sem permissão, e a decisão empurrada para quando já tiver sido publicado.

## Custo estimado

Pequeno para conferir (baixar um LICENSE e ler). A decisão é do dono: manter, tirar do histórico, ou trocar o integral por sha256 + comando de regeneração. A última quebra a regenerabilidade da pergunta 10 de RC-T-225 sem novo download, e é isso que a torna cara.

## Critério de morte

A tarefa derivada falha se, ao fim, algum dos 10 sidecars `fontes-t225/openai-math/integral/*.meta.md` continuar com `licenca: nao_verificada` sem decisão do dono registrada, ou se a decisão for retirar os integrais e a pergunta 10 de RC-T-225 deixar de ter comando de regeneração documentado.

## Busca de duplicata

`ls research/oportunidades | grep -v log.md | grep -i -E "licen|copyright|redistrib|nascid|porta|fonte-externa|fontes-extern|fontes-t"` (critico-T231-s1, 2026-10-11): nenhuma OP sobre licença; OP-265 trata de fonte externa fora do bundle, defeito diferente.

## Decisão

**Aceita pelo planejador em 2026-10-26 por `planejador-OP897-s1`.** Encaminhada para `T-271`.

**Decisão do dono em 2026-10-26 (chat):** "manter". Contexto: o dono foi informado de que o repositório openai/math tem LICENSE Apache-2.0 (`fontes-t270/openai-math/LICENSE`, sha256 `c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4`, OP-943) e de que a licença por manuscrito não foi conferida; a opção apresentada era manter acrescentando o aviso de licença aos arquivos.

**Critério da decisão:** manter os integrais com o aviso exigido pela Apache-2.0 §4 — (a) cópia da licença acompanhando os arquivos, (b) aviso de modificação (texto extraído por pdftotext dos PDFs, não os PDFs originais) e (c) preservação do NOTICE, se houver. A licença por manuscrito segue não conferida e o aviso não a substitui. Registro da decisão do dono, não ato do planejador.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
