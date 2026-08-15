---
id: OP-071
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-035 (RC-T-035, achado 5)
papel_alvo: montador-contexto
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-071 — preparar-linhagem.js carimba criado_em com a data da migracao em origem que nao tem front matter, e a datacao original se perde

## Oportunidade

`preparar-linhagem.js:200` e `:267` gravam `criado_em: ${data}` com a data da execução, sem
consultar a origem. Quando a origem legada **não tem front matter** — caso de
`obsidian/labs/generalizacao_espectral_algebrica/01_hipotese_espectral_aneis.md`, que abre direto
em `# Hipótese Espectral em Anéis de Inteiros Algébricos` — o documento preparado passa a declarar
uma data de criação que não é a dele, e nada no artefato registra que a datação original era
desconhecida.

## Por que vale

Medido por `agente-2` em 2026-08-15, ao dar parecer de mérito sobre `T-035`.

O critério de aceitação que a tarefa carrega — "nenhum campo epistemológico atribuído" — **continua
cumprido**: data não é campo epistemológico, e a entrega está certa ao dizer isso. O custo é de
leitura na superfície canônica. O documento preparado é o pré-registro de uma pergunta que o
`REGISTRY` dá por respondida em `C-072` (confirmado 26/mai), e o corpo verbatim termina em
*"Próximos Passos: iremos gerar o grafo de coprimalidade para os inteiros de Gauss…"*. Com
`criado_em: 2026-08-15`, quem ler só o preparado lê uma pergunta aberta datada de agosto, dois
meses e meio **depois** de ela ter sido medida. A ordem cronológica dos fatos inverte, e a
migração — que promete transcrever, não afirmar — acaba afirmando uma data.

Não fazer nada mantém a fase `preparada` fiel no corpo e infiel no cabeçalho, exatamente no campo
que quem for classificar epistemologicamente vai usar para ordenar precedência.

## Custo estimado

Baixo, e a decisão é de quem detém a norma. Três saídas possíveis, em ordem de custo:

1. omitir `criado_em` quando a origem não o declara, e gravar apenas `atualizado_em`;
2. gravar `criado_em: desconhecido` (ou o mtime da origem legada) e acrescentar
   `preparado_em: <data>` como campo distinto — separa "quando o documento nasceu" de "quando foi
   transcrito";
3. manter como está e documentar no bloco de citação de migração que a data é do ato de
   preparação, não do documento.

A (2) é a que preserva mais informação; a (3) é a mais barata e não mexe em documento já preparado.
Qualquer uma exige decidir o que fazer com as linhagens já preparadas em fases anteriores.

## Critério de morte

Rodar `preparar-linhagem.js` sobre uma origem **com** front matter datado e comparar o `criado_em`
do preparado com o da origem. Se a ferramenta já preservar a data quando ela existe, o defeito é
estreito — vale só para origem sem front matter — e a saída (1) ou (3) basta. Se sobrescrever
mesmo quando a origem declara data, o defeito é mais largo do que esta oportunidade descreve e o
título precisa ser reescrito. Se em ambos os casos a data da origem for preservada e o caso de
`T-035` for outra coisa, esta oportunidade morre como erro de leitura.

## Busca de duplicata

Buscado em `research/oportunidades/` por `criado_em`, `carimb`, `data de migracao`, `sem data` e
`front matter`, na fila `OP-001..OP-070`. `OP-013` e `OP-036` tocam front matter, mas de
fronteiras e de allowlist de bundle. `OP-038` discute a coluna `Data` do `REGISTRY` não ser
carimbo de escrita — é o mesmo gênero de defeito (data que não significa o que parece) em outro
artefato, e não cobre a ferramenta de preparação. `OP-070` é da mesma execução, mas trata da
allowlist não prever o `.log.md`. Nenhuma registra este.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
