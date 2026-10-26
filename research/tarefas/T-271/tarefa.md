---
id: T-271
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-271
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: A tarefa falha se algum dos 10 sidecars fontes-t225/openai-math/integral/*.meta.md ficar com licenca: nao_verificada, ou se o LICENSE de fd4aeeb2 não for Apache-2.0 (nesse caso relatar e não alterar nada).
criado_em: 2026-10-26T23:00:47.940Z
atualizado_em: 2026-10-26T23:08:28.437Z
---

# T-271 — Pôr o aviso da licença Apache-2.0 nos integrais de fontes-t225/openai-math/integral/

## Objetivo

Pôr o aviso da licença Apache-2.0 nos 10 integrais de fontes-t225/openai-math/integral/ (decisão do dono 2026-10-26: 'manter', ver OP-897 §Decisão): (1) confirmar que o LICENSE existia e era o mesmo no commit fd4aeeb2, de onde os PDFs vieram, comparando com fontes-t270/openai-math/LICENSE (sha256 c71d239d…, OP-943); (2) copiar o LICENSE verbatim para fontes-t225/openai-math/ com sidecar; (3) [… cortado pelo planejador: 394 de 939 caracteres; texto integral em research/oportunidades/OP-897-fontes-t225-openai-math-integral-10-textos-integrais-de-pdfs.md, secao Oportunidade]

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-897-fontes-t225-openai-math-integral-10-textos-integrais-de-pdfs.md (OP-897). Por que vale: O README congelado de openai/math não declara licença (medição do executor de T-231: `grep -c -i -E "licen|copyright|all rights|creative commons|cc[- ]by"` = 0, controle positivo `lean` = 2, GNU grep 3.0, 1 arquivo), e o LICENSE não foi baixado. T-226 deixou integrais fora do repositório pelo mesmo motivo. T-231 dá sidecar a esses arquivos com `licenca: nao_verificada` e não os apaga (`tarefa.md` proíbe apagar sem cópia conforme). O repositório hoje não tem remoto (`git remote -v` vazio em 2026-10-11, conferido por critico-T231-s1), então a redistribuição é potencial, não consumada; o risco se materializa no primeiro push ou bundle git compartilhado. Perde-se, ao não fazer: texto de terceiros possivelmente redistribuído sem permissão, e a decisão empurrada para quando já tiver sido publicado. Custo estimado pela oportunidade: Pequeno para conferir (baixar um LICENSE e ler). A decisão é do dono: manter, tirar do histórico, ou trocar o integral por sha256 + comando de regeneração. A última quebra a regenerabilidade da pergunta 10 de RC-T-225 sem novo download, e é isso que a torna cara. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: A tarefa falha se algum dos 10 sidecars fontes-t225/openai-math/integral/*.meta.md ficar com licenca: nao_verificada, ou se o LICENSE de fd4aeeb2 não for Apache-2.0 (nesse caso relatar e não alterar nada). Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.
