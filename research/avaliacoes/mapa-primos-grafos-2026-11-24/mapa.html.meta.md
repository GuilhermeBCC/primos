---
id: research.avaliacoes.mapa-primos-grafos-2026-11-24.mapa.sidecar
tipo_documento: evidencia.codigo
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-24
atualizado_em: 2026-11-24
alvo: research/avaliacoes/mapa-primos-grafos-2026-11-24/mapa.html
---

# Mapa primos e grafos

Página pedida pelo Guilherme em 2026-11-24, numa conversa sobre ζ(2), e, fatorial e
combinatória. Ela mapeia as relações entre seis áreas: primos, zeta, binomiais, polinômios,
combinatória e grafos. Foi publicada como artifact privado em
`https://claude.ai/artifact/NkApA54hxeT88w3BRrGbab`.

A cópia desta pasta é a versão `1795552827-aad5`. Ela já traz as duas fichas que outra
conversa do Guilherme acrescentou no mesmo dia: "e pela série de Taylor" e "√e e o
triângulo de Pascal".

- **digest:** `sha256 b4e09637ed22676303588a147b9a0ed1a8646f0a71e3505a11c48f819c670a38`
  (`sha256sum mapa.html`);
- **conteúdo:** 23 fichas de literatura e 14 do projeto. A contagem vem dos arrays `LIT` e
  `PROJ` de `mapa.html`, lidos com `node` (`LIT.length`, `PROJ.length`);
- **abre sozinha:** é o arquivo inteiro do artifact, com o esqueleto HTML. Abra no navegador.

## O que a página afirma, e com que profundidade

- **Literatura:** cada relação foi conferida em 2026-11-24 por busca na web, lendo só os
  trechos devolvidos pela busca, com profundidade `[LIDO — trechos de busca]` (AGENTS.md §2.11).
  Nenhum artigo foi lido por inteiro. Nenhuma ficha afirma ausência no corpo de uma fonte.
- **Projeto:** as linhas vieram de `grep -nE "^\| *C-0NN" fontes-legadas/brain/REGISTRY.md`
  e de `grep -rn` em `research/labs/`. O status de cada ficha é o que o arquivo de origem
  declara. A marca ✅ do REGISTRY é status do legado: **nenhuma** dessas entidades passou pela
  barra de evidência (AGENTS.md §2.5).
- **Números de conferência:** as médias de simulação e as somas em Node da ficha de e foram
  rodadas em chat, com scripts no scratchpad da sessão, e não estão no repositório. São
  conferência, não fonte. Pela §2.4, ficam **não-verificadas** até alguém regenerar.

## O que a página não é

Não é claim, não é evidência de enunciado e não passou por revisor. É um mapa de leitura. As
relações marcadas como "síntese" e "derivação curta" são juízo de quem montou a página.
