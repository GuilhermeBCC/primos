---
id: Z-100
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: tarefas.js
origem: planejador-OP941-s1; OP-941 e T-268
ator_fechamento: sub-orq1210-d
criado_em: 2026-10-26
atualizado_em: 2026-12-10
---

# Z-100 — Tarefa criada por tarefas.js create a partir de OP aberta, sem decisao do planejador nem vinculo em_tarefa (caso OP-941/T-268)

## O que esta errado

`node research/ferramentas/tarefas.js create` aceita criar tarefa cuja origem e uma OP em estado `aberta`, sem exigir decisao `aceita` do planejador e sem mover a OP para `em_tarefa`. Caso medido: OP-941 (research/oportunidades/OP-941-*.md, estado `aberta` ate 2026-10-26) virou T-268 em 2026-10-14 por criacao direta do arquiteto; T-268 chegou a `concluida`, e `oportunidades.js sem-desfecho` recusou porque a OP nunca esteve em `em_tarefa` (protocolo oportunidades.md §5). Leitura do protocolo e do .log.md da OP-941, nao varredura do conjunto: a frequencia do descompasso nao foi medida.

## O menor conserto

Fazer `tarefas.js create`, quando recebe OP de origem, recusar se a OP nao estiver `aceita` (ou mover para `em_tarefa` no mesmo ato). Alternativa sem mexer na ferramenta: documentar no papel do arquiteto que criacao direta exige antes o aceite do planejador. Regularizacao do caso: OP-941 aceita retroativamente por planejador-OP941-s1 em 2026-10-26; encerramento pendente do revisor-integrador. Busca de duplicata: busca-literal.js, motor node, 1893 arquivos em research/oportunidades, termos "sem passar pela decisao", "descompasso de rito", "tarefas.js create direto"; controle positivo: "descompasso de rito" reencontrado na propria OP-941; nenhuma outra ocorrencia (zeladoria nao varrida).
