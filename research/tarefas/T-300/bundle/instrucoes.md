---
id: bundle:1564a349-4334-4ac2-bd91-07a4f2faa483:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:1564a349-4334-4ac2-bd91-07a4f2faa483
---

# Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-24: 'Sim, levar OP-1001'. O arquiteto (sessao principal) fixa estas restricoes: o rito so ACRESCENTA passos; nao pode enfraquecer nenhuma das quatro condicoes de AGENTS 2.5 nem a conferencia de propriedade (AGENTS 2.5 e DEC-009 par. 10). Nao editar AGENTS.md, README.md, MANIFESTO.md nem OBJETIVOS. Preferir protocolo sem ferramenta nova; se ferramenta precisar mudar, o diff fica na outbox e quem aplica e o integrador, com teste. Nao criar o claim da T-299 nesta tarefa: isso e ato separado, depois do rito integrado. Toda afirmacao sobre o que o validador exige nomeia o comando (AGENTS 2.10); ausencia com motor, denominador e controle positivo. Nunca grep com -i e -F juntos. Sem git commit.

PLANO DE EXECUCAO (anotado na etapa 0, antes de concluir qualquer decisao): (1) MEDIR por comando, em copia temporaria fora de research/ (scratchpad), o que o portao (validar.js, propriedade.js, guardas-superficie.js, projetar*.js) exige de research/evidencias/brain/: copia limpa (controle), dossie nativo bem formado SEM linha em propriedade.md (caso B), rascunho cru de T-299 sem log (caso C), dossie com linha nova de propriedade com origem fingida (caso D), linha com colunas legadas vazias e linha autorreferente (propriedade.js isolado). Precedente a conferir: C-020 tem dossie e nao tem linha em propriedade.md. (2) So depois decidir (a) raiz e namespace do ID e quem atribui o proximo, (b) como a propriedade e declarada, (c) quem cria o dossie e que provas o ato exige, (d) se ferramenta muda. (3) Escrever claim-nativo.md como PROPOSTA na outbox (nao em research/governanca: alterar protocolo e nivel 2, DEC-010, e quem aplica e o integrador). (4) Ensaio em seco: rito aplicado ao rascunho de T-299 em copia temporaria; saida do validador. (5) propostas.md. Restricoes do arquiteto: so ACRESCENTA passos; nao enfraquece quatro condicoes de AGENTS 2.5 nem a conferencia de propriedade; preferir protocolo sem ferramenta. Criterio de morte: o da tarefa, pela letra. Regras: AGENTS 2.1-2.5, 2.8, 2.10, 2.11; nunca grep com -i e -F juntos; sem git commit; nao criar o claim de T-299; nao editar AGENTS, README, MANIFESTO, OBJETIVOS. Autor de execucao: executor-t300. LIMITE DECLARADO: as medicoes de reconhecimento da etapa 0 (copia limpa e casos B, C, D rodados no scratchpad antes do congelamento) serao REFEITAS na etapa 1 por script na outbox (outbox/codigo/ensaio-portao.js), de modo que a saida publicada seja regeneravel; o objeto medido (o portao) e o proprio repositorio, copiado por git ls-files, e as ferramentas copiadas conferem por sha256 com as linhas TOOL-* deste manifesto.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)
- `obsidian/brain/ROADMAP.md` -> `fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
