---
id: OP-303
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-066
papel_alvo: curador
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-066/outbox/codigo/varredura.js@c5fd49babeb5
atualizado_em: 2026-08-31
---

# OP-303 — REGISTRY:174 declara Artigo 799 linhas como evidencia de C-050 e o artigo congelado tem 798 linhas visiveis com o ultimo byte em LF

## Oportunidade

A unica evidencia que `REGISTRY.md:174` oferece para `C-050` e uma contagem de linhas
("Artigo 799 linhas"), e o artigo congelado tem 798 linhas visiveis.

## Por que vale

Quando o localizador de um claim e um numero, o numero tem de resolver. Aqui ele erra por 1,
e o mesmo 799 esta repetido em `RESUMO.md:3`, `:54`, `:72` e
`analise_claims_fronteiras.md:31` — quatro copias do mesmo erro, nenhuma reconciliada.
Nao fazer deixa um claim confirmado (OK) cujo unico ponteiro para a evidencia nao casa com
os bytes.

## Custo estimado

Baixo: uma contagem e a correcao de 5 linhas de texto. Caro apenas se a decisao for
substituir a contagem por um localizador de verdade (caminho + sha256), que e o conserto que
o defeito realmente pede.

## Critério de morte

Falha se `wc -l` sobre os bytes de `legacy/brain/pesquisas/primos_gaps/Bacias Compostas
Induzidas por CRT.md` (35.980 B, sha256 23e2fc7e...) devolver 799, porque entao o REGISTRY
esta certo e a medicao de T-066 e que esta errada.

## Busca de duplicata

Medido em T-066 (Parte D1 de `outbox/codigo/varredura.js`): 798 terminadores LF, ultimo
byte E LF, logo nenhuma linha visivel sem terminador e `wc -l` nao subconta; `awk END{NR}`
confere 798. Reconferido de forma independente pelo `revisor-critico` (agente-1) em
2026-08-20 com `wc -l` e inspecao do ultimo byte: 798 e `0a`. Nenhuma OP anterior mede a
contagem de linhas desse artigo.

## Decisão

**aceita.** Conferido em 2026-08-31: `REGISTRY.md:174` (e as 4 cópias em `RESUMO.md` e
`analise_claims_fronteiras.md`) continuam declarando "Artigo 799 linhas" contra as 798 linhas
reais do artigo. O `REGISTRY.md` fonte mora em `fontes-legadas/brain/REGISTRY.md`, escrita
reservada ao dono por `PAPEIS.md` §7. Existe uma cópia em `research/linhagens/src/
SRC-BRAIN-REGISTRY.md` (fase `preparada`, mesma linha 212 com o mesmo erro), mas o próprio
cabeçalho dela declara: "o corpo abaixo é o original **verbatim**: nada foi reescrito... o
digest acima permite conferir a fidelidade contra o original enquanto ele existir" — corrigir
o número ali quebraria essa garantia de fidelidade byte-a-byte com a fonte legada, sem
corrigir a fonte em si. Não há caminho de conserto que não passe pelo dono. Nada foi tocado.
