---
id: T-319
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-319
estado_operacional: montando_contexto
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: Morre se o critico mostrar que a regra escrita (texto efetivamente gravado nos arquivos) deixaria passar, sem arquivo de fronteira, a abertura do lab de clique como ela aconteceu em 2026-10-29, ou o trabalho da familia espectral sem citar Zagier 2017; ou se a conferencia da catraca (conferir) ou o preflight acusar que alguma ancora de AGENTS.md 2.5 ou 2.12 saiu ou foi afrouxada; ou se a regra escrita exigir decisao humana para abrir linha (diretriz 3). Escopo: mede o texto da norma gravado, nao o conserto de ferramenta.
criado_em: 2026-12-02T22:44:23.975Z
atualizado_em: 2026-12-02T22:45:23.277Z
---

# T-319 — Escrever a regra 'estado da arte primeiro' (progresso contra a fronteira publicada) na norma

## Objetivo

Escrever, nos lugares certos da norma, a regra 'estado da arte primeiro' proposta na OP-1051, com as palavras do dono: (1) definicao de progresso contra o estado da arte publicado ((a) resolver/refutar enunciado que fonte publicada declara aberto; (b) melhorar numero publicado contra o melhor valor publicado; (c) prova nova ou contraexemplo para afirmacao publicada; reproduzir/reformular/medir objeto que so o lab define e instrumento, nao avanco); (2) arquivo de fronteira antes de qualquer linha de pesquisa (lab, tarefa ou exploracao em chat, ideia do dono incluida) com melhor resultado publicado com marcador de leitura da secao 2.11, problema aberto como a fonte o enuncia e delta alvo, sem delta nomeado a linha nao abre, ideia do dono e posicionada e nao recusada; (3) busca externa antes do experimento, precedente achado depois e defeito de processo registrado como oportunidade defeito; (4) prazo de delta declarado na fronteira, passado sem mover numero a linha fecha ou troca de alvo com registro. Lugares: AGENTS.md (secao nova, nivel 3), FLUXO.md, papeis/diretor.md secao 2, papeis/planejador.md (pergunta 'qual e o delta sobre o estado da arte?'), papeis/agente-cientifico.md secao 0.2, e DEC-015 em research/governanca/DECISOES.md com as palavras verbatim do dono. Cada arquivo tocado ganha entrada no seu .log.md via node research/ferramentas/historico.js registrar.

## Instrucoes

Origem: research/oportunidades/OP-1051-estado-da-arte-primeiro-nenhuma-linha-de-pesquisa-exige-a-fr.md (palavras do dono verbatim ali). NAO afrouxar AGENTS.md 2.5 nem 2.12 (a catraca reprova; qualquer ancora existente de ANCORAS que saia ou afrouxe e falha). A mudanca toca AGENTS.md, entao e nivel 3: vale o quorum de 3 linhagens (FLUXO.md 14, DEC-014); o executor e uma linhagem, e concluida sera recusada abaixo de 3. A regra nova mora so nos tres lugares (AGENTS.md, FLUXO.md, arquivo do papel), nunca em arquivo novo de norma. Antes de acrescentar regra, procure a que pode sair (FLUXO.md 14, ultimo paragrafo) e registre no historico o que procurou e o que achou; se algo sair, o motivo vai no .log.md. A regra NAO pode exigir decisao humana para abrir linha (diretriz 3): o delta e nomeado pelo papel competente, e ideia do dono entra posicionada na fronteira sem esperar por ele. Cobranca em codigo e opcional nesta tarefa; se nao for feita, registrar como oportunidade propria por npm run research:oportunidade (tipo pesquisa|defeito|registro conforme o caso). DEC-015 registra as palavras do dono verbatim, o que decidiu e como serve a diretriz 1. Ao fim rodar npm run -s research:preflight e declarar a saida. Nao promover claim, nao classificar, nao escrever em legacy/. Criterio de aceitacao: o texto escrito, aplicado como regra, faria a abertura do lab de clique de 2026-10-29 e o trabalho da familia espectral (Zagier 2017) exigirem arquivo de fronteira antes do primeiro experimento; a entrega declara o que mediu, o que nao mediu e o limite do que afirma.
