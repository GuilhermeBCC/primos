---
id: OP-1088
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: zeladoria Z-099, Z-104, Z-116, Z-117 (rodada sub-orq1210-d)
papel_alvo: planejador
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# OP-1088 — validar.js: quatro guardas ausentes ou frouxas (Z-099 superficie T-242, Z-104 wikilink alvo de dossie, Z-116 rastro de arquivada, Z-117 comentario em recusada); nivel 3

## Oportunidade

Se `validar.js` ganhar as quatro guardas (superficie de T-242, alvo wikilink de dossie que resolve, entrada `oportunidades.js arquivar` no log de OP arquivada, comentario do template descontado em `recusada`), documentos que hoje passam por defeito passam a reprovar.

## Por que vale

Z-104: caso C do ensaio de T-300 passou com alvo `A-A-DEFINIR-PELO-REVISOR-INTEGRADOR` (alvo placeholder, citado sem Wikilink). Z-116 e Z-117: lidos de T-327 (PROP-T-327), no acervo real o efeito de Z-117 e zero (100 de 100 recusadas com texto real, segundo o item). Z-099 sem corpo preenchido.

## Custo estimado

`validar.js` e nivel 3 (FLUXO §14): tarefa com quorum de tres linhagens e catraca; cada guarda e pequena, o custo e o rito.

## Critério de morte

Cada guarda: o teste novo de regressao nao reprova o documento defeituoso, ou o validador passa a reprovar documento do acervo real sem correcao legitima.

## Busca de duplicata

Zeladoria: nao varri OPs por duplicata alem da conferencia de que nenhuma OP cita Z-099/104/116/117 (grep -l em research/oportunidades, leitura sem controle positivo).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
