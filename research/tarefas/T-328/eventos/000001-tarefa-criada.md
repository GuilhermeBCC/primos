---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-12-10T00:16:29.612Z
atualizado_em: 2026-12-10T00:16:29.612Z
id: d6445636-fd06-4f71-97e7-052953e051f4
evento_id: d6445636-fd06-4f71-97e7-052953e051f4
tarefa_id: T-328
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-12-10T00:16:29.612Z
hash_anterior: null
hash: e6b152185c3abb9d68ac7a7d85f878cf7908d1ded4d8d2edca7eb060d2fd8a63
titulo: Mover as raizes fontes-tNNN/ e fontes-legadas/ para fontes/ sem quebrar a resolucao de caminho (pedido do dono, 2026-12-09)
papel: agente-cientifico
classe: plataforma
prioridade: 2
criterio_de_morte: A tarefa falha se ocorrer qualquer uma destas, medida por comando reproduzivel em copia descartavel (gatilho observavel apenas): (1) algum arquivo de fontes-tNNN/ ou fontes-legadas/ muda de sha256 ou some depois do movimento (`sha256sum` de todos os arquivos antes e depois, comparados por caminho relativo; denominador declarado); (2) `node research/ferramentas/validar.js`, `npm run research:superficies`, `npm run research:testes-quorum` ou `npm test` passam a ter erro que nao tinham antes do patch; (3) wikilink, `origem_legada` do ledger ou caminho citado em acervo vivo ou historico pelo nome antigo (fontes-legadas/..., fontes-tNNN/...) deixa de resolver e a validacao nao o reconhece por compatibilidade; (4) a catraca normativa reprova AGENTS.md, ou passa com ancora de §4 que exige menos que a anterior, ou algum texto das quatro condicoes da §2.5 ou da lista da §2.12 muda; (5) `montar-contexto.js` recusa fonte valida em fontes/fontes-tNNN/ com sidecar, ou aceita raiz fora do padrao (fontes/lixo/, fontes/t999/) — fixtures positiva e negativa, a negativa vista vermelha antes do patch; (6) a excecao historica fontes-t225 deixa de ser nomeada ou passa a valer por analogia para outra raiz; (7) a entrega depende de reescrever registro historico datado (research/tarefas/**/bundle, eventos/, pareceres) ou de editar conteudo dentro de fontes-*.
objetivo_sha256: f81d69804342e04bb901e7312b750f840cf1b45f4e8e024e97efb6af6b0c57ba
instrucoes_sha256: c1d30e01e2606a8b2093657bf672da389ad56de1038df00a05ce56ea071c2e2a
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
