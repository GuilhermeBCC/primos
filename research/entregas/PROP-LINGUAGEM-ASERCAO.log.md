---
id: research.historico.entregas-prop-linguagem-asercao
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/entregas/PROP-LINGUAGEM-ASERCAO.md
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# Histórico — PROP-LINGUAGEM-ASERCAO.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-31 | arquiteto | ordem direta do dono em 2026-08-31; ideia dele, medicoes de T-138 e T-139 | criacao | a proposta de linguagem de asercao existia so espalhada em tres entregas e numa conversa: os numeros em RES-T-139, o teste de viabilidade em T-138 e a fronteira com o harness em nenhum lugar escrito, o que ja tinha me feito errar a leitura do harness uma vez | f10e57932a86 |
| 2 | 2026-08-31 | arquiteto | avaliacao critica da proposta, 2026-08-31 | correcao | o numero da vitrine estava errado por um filtro p<29 que eu apliquei e nao declarei, e o erro escondia que tres linhas do CSV tem numerador zero e passam com qualquer denominador: a proposta recriava na propria saida a falha que ela existe para matar, um veredito com cara de conteudo que nao e conteudo | 55f92dbfe589 |
| 3 | 2026-08-31 | auditoria-externa | RC-PROP-LINGUAGEM-ASERCAO, conferencia do livro | correcao | re-selagem do livro: o digest_depois da entrada 2 (55f92dbf) nao corresponde a estado nenhum do arquivo no git — ele teve exatamente dois (f10e5793, da entrada 1, e f8343042, o de agora), entao a entrada 2 foi gravada no meio da edicao e o intermediario nunca foi capturado. NAO descrevo o delta que falta porque nao consigo ve-lo; esta entrada carimba o conteudo de agora, que corrige a vitrine da secao 3 (39/0 e 3/36), acrescenta a secao 3.1 de poder discriminante e a secao 9 dizendo que os quatro passos dependem do passo 1. A secao 8 segue com o argumento que RC-PROP-LINGUAGEM-ASERCAO contesta, e o parecer continua aberto | f8343042cb63 |
| 4 | 2026-08-31 | auditoria-externa | ordem direta do dono, 2026-08-31 | correcao | secao 8 reescrita: o achado 3 de RC-PROP-LINGUAGEM-ASERCAO. A conclusao nao muda, o motivo muda inteiro — o argumento antigo (misturar recriaria a confusao de RC-T-126) nao sobrevive ao codigo, porque motor.py ja mistura conferencia deterministica com o veredito do motor sem recriar confusao nenhuma. O motivo certo e que audita() roda em subprocesso e recebe so spec e report, entao o auditor nao enxerga o CSV e verdadeiro seria auto-relato. Isso abre a bifurcacao A/B que a primeira versao nao formulava, e a rota A dissolve o bloqueio da secao 7 no mesmo problema. RESSALVA DE PAPEL: escrito pelo mesmo ator que levantou o achado, por ordem direta do dono; o parecer segue aberta para fechamento por terceiro | 9f7af14d68e4 |
