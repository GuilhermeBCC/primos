---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-08T00:34:03.264Z
atualizado_em: 2026-09-08T00:34:03.264Z
id: 119dc101-b668-4789-896b-e8e2d4bb0703
evento_id: 119dc101-b668-4789-896b-e8e2d4bb0703
tarefa_id: T-173
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-09-08T00:34:03.264Z
hash_anterior: null
hash: 57417a441bc8ffcf4730930db7f7196fe98f4819b977cc27058c9a1b2129e3db
titulo: OP-669: preparar restauracao de auditoria_r_crivo.cpp e censar citacoes de arquivo ausente em claims sustentados do REGISTRY
papel: agente-cientifico
classe: plataforma
prioridade: 5
criterio_de_morte: A tarefa FALHA se qualquer um dos cinco ocorrer, e cada um e medido por comando com hora na entrega: (1) o sha256 do conteudo devolvido por `git show 329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp` nao for 62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968; (2) a linha de manifesto proposta nao passar em `validateOwnership` de research/ferramentas/propriedade.js com ZERO erros e ZERO avisos, avaliada contra uma raiz de teste no scratchpad que contenha o arquivo extraido no caminho relativo declarado pela propria linha — zero aviso e exigido de proposito: em fase `legado` a divergencia de hash so vira aviso, e sem essa exigencia o portao passaria com hash errado, que e o oposto do que esta tarefa existe para garantir; (3) o censo nao devolver, para CADA citacao de arquivo encontrada em linha de claim com status sustentado, os tres campos {claim, caminho citado, veredito}, com veredito em {presente, ausente_recuperavel_do_git, ausente_irrecuperavel} e, em cada `ausente_recuperavel_do_git`, o commit e o caminho de recuperacao nomeados; (4) o censo nao reencontrar `auditoria_r_crivo.cpp` sob `C-043` classificado `ausente_recuperavel_do_git` — o caso que originou a tarefa e o CONTROLE POSITIVO do instrumento, e um censo que nao alcanca o proprio caso ja conhecido esta medindo outra coisa; (5) a entrega introduzir erro ou aviso novo em `node research/ferramentas/validar.js` alem da base de 1 erro (research/evidencias/brain/C-020/evidencia.md, OP-636, outro ator) e 2 avisos, com a base medida pelo proprio executor no inicio e no fim da execucao (ha outras sessoes escrevendo em paralelo: so conta erro atribuivel a esta entrega).
objetivo_sha256: f3a90c59641b88dd84df0b01bbd7b1bc8ce327e3088e11b8af5ba434563e71b5
instrucoes_sha256: 8f427c59e92c0642e17bb0c31af49402aef2832e1d54ba12115bb612f6cb3265
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
