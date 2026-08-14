---
id: OP-040
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-021
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-040 — preparar-linhagem.js aplicar gateia proveniencia em prefixo de 16 hex e ignora os 64 hex ja presentes no pedido de integracao

## Oportunidade

O ato `aplicar` reverifica a procedência contra o legado comparando apenas o prefixo de 16
hex — 64 bits — que o documento preparado carrega, com `startsWith`, enquanto o digest
SHA-256 completo já está registrado em `propriedade-pendente.md`, é parseado pela própria
ferramenta, e nunca é comparado.

## Por que vale

`aplicar` é o único portão entre a outbox e a superfície canônica, e a promessa escrita nos
preparados e no resultado de T-021 é *"se o digest declarado não bater com a origem, a
integração para"*. Ela vale a 64 bits, não a 256: o documento imprime `digest.slice(0, 16)`
(`preparar-linhagem.js:134`) e a comparação é `digestAgora.startsWith(digestDecl)`
(`preparar-linhagem.js:242,247`).

Suficiente contra corrupção acidental; não contra substituição dirigida do arquivo legado
entre a preparação e a integração. O dado forte já existe e está a uma comparação de
distância — não fazer é manter um portão declarado mais forte do que é, em cima do único
caminho por onde o legado entra na camada canônica.

## Custo estimado

Muito baixo. Uma comparação em `preparar-linhagem.js:247`, usando o campo de 64 hex que o
registro do pendente já traz e que a ferramenta já lê. Encarece só se for decidido alargar
também o digest impresso no corpo do documento preparado, o que muda o formato dos
preparados já emitidos (os 13 de T-021).

## Critério de morte

Injetar no pedido de integração um digest completo divergente do prefixo declarado no
documento preparado e rodar `aplicar`: se o comando integrar em vez de parar, o conserto não
foi feito. O teste equivalente sem forjar colisão: alterar a origem legada após a preparação
e conferir que `aplicar` recusa citando os 64 hex, não os 16.

## Busca de duplicata

Buscada a fila por `digest`, `proveniencia`, `aplicar` e `integracao`: nenhuma oportunidade
aberta trata do portão de integração. Distinta de `OP-039`, que é o transcritor de
declarações da mesma ferramenta.

## Decisão

**Consertada em 2026-08-14.** `aplicar` passou a comparar o digest **completo**, tirado da
linha de propriedade do pendente — que a propria ferramenta ja parseava e nunca olhava.

Tres guardas onde havia uma frouxa:

1. pendente sem digest de 64 hex **recusa a integracao** em vez de cair no prefixo;
2. `digestAgora !== digestPleno` — igualdade exata, nao `startsWith`;
3. o prefixo de 16 do documento tem de ser prefixo do digest do pendente: se as duas metades
   do pedido discordarem entre si, a integracao para.

A guarda 3 e nova e nao estava na oportunidade: o documento preparado e o pendente sao
escritos no mesmo ato, e discordarem significa que um dos dois foi tocado depois.
