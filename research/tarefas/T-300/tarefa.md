---
id: T-300
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-300
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: Morre se, medindo, ja existir caminho no portao e na norma que aceite claim sem origem legada (o rito existe sob outro nome: apontar onde), ou se a unica forma de aceitar claim nativo exigir afrouxar a conferencia de propriedade ou alguma condicao de AGENTS 2.5 (isso e decisao exclusiva do dono: registrar e parar).
criado_em: 2026-11-24T20:43:36.296Z
atualizado_em: 2026-11-25T00:54:55.039Z
---

# T-300 — Escrever o rito de claim nativo (sem origem legada) em research/evidencias/ (OP-1001)

## Objetivo

Desenhar e entregar o menor rito escrito que permita criar um claim nascido depois da migracao (sem linha no REGISTRY legado), para que a barra de AGENTS 2.5 tenha onde terminar. Primeiro MEDIR por comando o que o portao ja exige de um dossie em research/evidencias/: o que validar.js, propriedade.js e o preflight conferem para pastas em research/evidencias/brain/ (linha obrigatoria em research/migracao/propriedade.md? hash? legado_id?), e o que reprovaria uma pasta nova sem origem legada. Com isso decidir, com justificativa: (a) raiz e namespace do ID (continuar C-NNN em brain/ com C-113 livre, ou namespace proprio) e quem atribui o proximo ID sem colisao; (b) como a propriedade e declarada (linha nova em propriedade.md com fase propria, ou registro separado) sem enfraquecer a conferencia de propriedade; (c) quem cria o dossie (o revisor-integrador da tarefa que passou a barra) e que provas o ato exige: as quatro condicoes de AGENTS 2.5 nomeadas por evento/parecer, rascunho na outbox, historico companheiro; (d) se alguma ferramenta precisa mudar, a menor mudanca, com teste. Entregar na outbox: o texto do protocolo (research/governanca/protocolos/claim-nativo.md proposto), o diff proposto de qualquer ferramenta, e um ensaio em seco: o rito aplicado ao rascunho research/tarefas/T-299/outbox/evidencia.md, mostrando o dossie que resultaria e a saida do validador sobre ele numa copia temporaria fora de research/ (ou explicando por que nao da).

## Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-24: 'Sim, levar OP-1001'. O arquiteto (sessao principal) fixa estas restricoes: o rito so ACRESCENTA passos; nao pode enfraquecer nenhuma das quatro condicoes de AGENTS 2.5 nem a conferencia de propriedade (AGENTS 2.5 e DEC-009 par. 10). Nao editar AGENTS.md, README.md, MANIFESTO.md nem OBJETIVOS. Preferir protocolo sem ferramenta nova; se ferramenta precisar mudar, o diff fica na outbox e quem aplica e o integrador, com teste. Nao criar o claim da T-299 nesta tarefa: isso e ato separado, depois do rito integrado. Toda afirmacao sobre o que o validador exige nomeia o comando (AGENTS 2.10); ausencia com motor, denominador e controle positivo. Nunca grep com -i e -F juntos. Sem git commit.
