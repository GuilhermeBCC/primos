---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-05T02:23:01.652Z
atualizado_em: 2026-10-05T02:23:01.652Z
id: 3589640b-48af-4059-a996-af8990cfaa54
evento_id: 3589640b-48af-4059-a996-af8990cfaa54
tarefa_id: T-216
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-10-05T02:23:01.652Z
hash_anterior: null
hash: c2d44d14ff30c5c3b9c08a37aacffe17ca11d4be22c1aab6a1d5cb1833d6014f
titulo: OP-824: normalizar de portao-precedencia.js separa comando LaTeX do vizinho, com instalacao no vivo e teste
papel: zelador
classe: plataforma
prioridade: 0
criterio_de_morte: a tarefa falha se, com o conserto em normalizar de research/ferramentas/portao-precedencia.js (separar por espaco o comando LaTeX do vizinho em vez de cola-lo; hoje linha 24, `.replace(/\\([A-Za-z]+)/g, "$1")`): (1) `buscar --termo ln --em fontes-legadas/brain/REGISTRY.md` nao devolver as linhas 156 e 157, ou `zeta` em fontes-legadas/labs/curvas_elipticas_schoof/MOTOR_SEA_CM_KERNEL.md nao devolver 43, 76, 195 e 338, ou `omega` em fontes-legadas/brain/shared/teorias/duas_forcas_padrao_N.md nao devolver 382; (2) `buscar --termo MAX_P` voltar a devolver REGISTRY.md:157, em fontes-legadas/brain/ ou na copia congelada de T-092; (3) as 20 consultas de precedencia de T-092 (research/tarefas/T-092/manifesto-montagem.md, secao 4, linhas 186-193), sobre as duas raizes, devolverem conjunto de hits diferente do que o vivo 107a90fe devolve (10 hits, tabela research/tarefas/T-214/outbox/tabelas/hits-antes-depois.md), ou um dos controles C-013 e 0.894 deixar de passar; (4) na varredura ampla (todos os .md/.txt/.tex UTF-8 de fontes-legadas/, lista de termos congelada antes de rodar a versao consertada), algum hit devolvido pelo vivo 107a90fe desaparecer na versao consertada, OU algum hit devolvido pela versao pre-T-214 2d5804c6 e ausente na consertada for classificado TOKEN INTEIRO pelo oraculo pre-registrado descrito nas instrucoes; (5) o teste novo nao falhar contra 107a90fe ou nao passar depois, ou algum teste de research/testes/operacao.test.js que passava deixar de passar, ou catraca-normativa ou research:preflight falharem onde passavam; (6) o diff do vivo tocar linha fora de normalizar, do teste novo e dos .log.md companheiros. Em (1) a (5): NAO instale, restaure o vivo ao sha256 inicial e entregue a medicao
objetivo_sha256: 2975982bdbaac3b8ebc2dcb3fdd95abbcbb8767bc36c005d41ebdf554c210f21
instrucoes_sha256: 8447171eabc3f61249294d47dad4bfd4258a53c64d136eaa32cb4789a1d03386
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
