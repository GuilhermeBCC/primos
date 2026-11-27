---
id: OP-1013
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: chat 2026-11-26 (analise da Tabela 5 de public/index.html)
papel_alvo: zelador
criado_em: 2026-11-26
atualizado_em: 2026-11-26
---

# OP-1013 — Tabela 5 do site: as colunas c2,c6,c30 so reescrevem p, e N mod primorial nao elimina nenhum par de classes

## Oportunidade

A Tabela 5 do site (`public/index.html` painel `tab-panel-tabela5`, gerada por `preencherTabela5`/`getCoefs` em `public/app.js`) apresenta as colunas c₂, c₆, c₃₀ de p e q como "anatomia" do semiprimo N = p·q, mas elas só reescrevem p: `p = 1 + 30·c₃₀ + 6·c₆ + 2·c₂` vale para todo primo testado, e o par (c₆, c₂) é exatamente p mod 30. Conhecer N mod M (M primorial) não elimina nenhum par de classes (p mod M, q mod M): para todo N coprimo a M, os φ(M) pares continuam compatíveis. Registra-se, a pedido do Guilherme, sem mudar o site.

Medido por `node research/avaliacoes/tabela5-roda-2026-11-26/medir.js` (saída em `research/avaliacoes/tabela5-roda-2026-11-26/medir.saida.txt`, `node v26.7.0`):

| quantidade | valor |
|---|---|
| falhas de `p = 1 + 30·c₃₀ + 6·c₆ + 2·c₂`, primos 5..200000 (contagem absoluta) | 0 em 17982 |
| pares (a,b) com a·b ≡ N mod M, para cada N coprimo a M (contagem) / classes de M | 8/8 (M=30), 48/48 (M=210), 480/480 (M=2310) |
| semiprimos p·q ≤ 10⁶ com 5 ≤ p ≤ q cujo par verdadeiro é compatível mod 30 (contagem) | 139833 de 139833 |
| fração de inteiros que a roda mod M deixa como candidato a fator (razão) | 0.2667 (30), 0.2286 (210), 0.2078 (2310) |

O que fica de pé: a roda corta uma fração fixa dos candidatos a fator (a razão φ(M)/M acima), e só isso; não há informação nas colunas para separar p de q além do que N mod 30 já dá.

Pendências de texto do painel, por §2.3 e §2.4 do AGENTS.md: "obedece rigorosamente a Função de Contagem π(x)" e "simetrias perfeitas do sistema" no cartão S(X); a fórmula de contagem de semiprimos do cartão é a contagem padrão por π(x) e não é marcada como conhecida [juízo; nenhuma fonte externa foi lida nesta anotação].

Semelhança não demonstrada [juízo]: a Tabela 5 separa p ≤ √N ≤ q, a mesma fronteira √ que separa A_n e B_n em C-091 e a soma de P-007 (OP-1000). Nada no repositório liga as duas; o `Grep` por `tabela5|Tabela 5` em todo o projeto só acha o site, `.playwright-mcp/` e menções sem relação em T-083/T-109.

## Por que vale

Evita que a Tabela 5 seja lida, por quem abre o site, como caminho para fatoração. Fecha a pergunta "dá para progredir nessa tabela pela roda?" com medição, para não ser refeita.

## Custo estimado

Baixo: trocar o texto de dois cartões e da descrição do painel; opcionalmente uma coluna "pares compatíveis com N mod 30".

## Critério de morte

Morre se algum N coprimo a M tiver menos de φ(M) pares compatíveis em `medir.js` (a roda passaria a carregar informação), ou se a identidade `p = 1 + 30·c₃₀ + 6·c₆ + 2·c₂` falhar em algum primo (as colunas carregariam algo além de p).

## Busca de duplicata

`grep -l -E "Tabela 5|tabela5|semi-?primo|getCoefs|preencherTabela5" research/oportunidades/OP-*.md` (GNU grep 3.0) sobre 1011 arquivos `OP-*.md` não-log, raiz `research/oportunidades/`: só acha esta OP-1013. Controle positivo: o mesmo caminho com `"mesma quantidade"` reencontra OP-058, OP-1000 e OP-359.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
