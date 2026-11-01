---
id: RC-T-282
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-282
ator: critico-T282-s1
severidade: menor
estado: resolvida
origem: T-282
criado_em: 2026-10-31T21:14:06-03:00
atualizado_em: 2026-10-31T21:19:38-03:00
---

# RC-T-282 — T-282 sobrevive: enunciados conferem, nota precisa qualificar circuito de limiar

## Contrato e execução

Promessa: ler o corpo de `paper.pdf` (Anthropic, `eth/`, commit 16a5ce41) e dizer, por afirmação, se o Corolário 7 enuncia Clique com redução e expoente, comparando com RES-T-276 e a Nota 2, sem editar OBJETIVOS.md. Conferido por mim, rodando (denominador: 5 arquivos do raw, 1 PDF de 49 páginas):

- **Bytes.** `curl -sL` de `raw.githubusercontent.com/anthropics/formal-math/16a5ce41…/eth/<arq>` para o scratchpad e `sha256sum`: README 844e0dd7…f494e, MainResults.lean 47f78a9550d95b37d8718dd1ee16ae824da893a5e17c319f737e6d0a5ed24944, LICENSE c71d239d…0ab4, NOTICE 5dc7b151…5b93, paper.pdf 7af518b0…5a0 — idênticos às cópias em `fontes-t282/` e aos `alvo_sha256` dos sidecars. `git ls-remote … HEAD` devolveu 16a5ce41 hoje.
- **Extração.** `pdftotext -layout -enc UTF-8` (versão 4.00), `pdfinfo`: 49 páginas; sha256 do texto f368ff43…d9f0, igual ao congelado pelo executor. Imagens das p. 2 e 21 (`pdftoppm -r 110`) lidas por mim: expoentes de Teorema 1 (2^{O(min{k² n loglog n/√log n, km/√log m})}), nota 1 (2^{O(kn/√log n)}), Cor. 6 e Cor. 7 (O(2^{δn})) conferem.
- **Enunciados palavra por palavra** (texto + imagem): Teorema 1, Teorema 2, Corolário 5, 6, 7 e a prova do 7 (decisão por citação de IPZ01 Teoremas 3 a 5 e FG04 Cor. 7.1; contagem por circuito de O(n) portas de duas entradas testando |S| = s, citando a prova do Teorema 5 de IPZ01, complemento para cliques), a frase "does not bear on the P vs NP question directly", "Independently and concurrently, an internal model at OpenAI claims to have proven a similar result [Ope26]", "Unless ETH fails, k-Clique has no algorithm running in time f(k) n^{o(k)}" (p. 3), Apêndice E ("no person is known to have checked it; its constant is not explicit", dois enunciados em Lean: ETHIsFalse e MainTheorem, kernel + leanchecker + nanoda via Comparator). Os marcadores [LIDO — …] batem com o texto. `grep -n "def MainTheorem" -A4` em `MainResults.lean`: linhas 177–180, k ≥ 1, como o executor diz; o Lean não menciona clique/grafo (grep sem hit).
- **Ausências (§2.10).** Motor: `grep -c -E` (caso sensível, sem `-i`/`-F`), mais o `busca-literal.js` do executor não reexecutado. Denominador: `p.txt`, 49 páginas, 1 arquivo. Contagens: threshold 2 (ambos no Apêndice E, linhas 3139 e 3228, fora de circuito), majority/adder/cardinality/Hamming/counting circuit/binary search 0, "Clique" 7 linhas, "n^{o(k)}" só na linha 143. Controle positivo: "Corollary 7" 3 hits, "OpenAI" 2, "Karp" 1, na mesma varredura. As afirmações do executor sobre ausência reproduzem e vêm escopadas ao que foi lido ("nenhum teorema lido dá n^{o(k)}"; o vocabulário não ocorre, mas a construção está em IPZ01, não lido). Pergunta 9: não.
- **Pergunta 10 (exclusões do bundle).** Não li `bundle/prova-contexto.md` em detalhe; a fonte que mudaria a conclusão seria IPZ01, e o executor a declara não lida e propõe a leitura.

## Achados

1. **menor — a nota proposta para OBJETIVOS.md diz que o "circuito de limiar" passa de hipótese a enunciado de segunda fonte.** O RES §3 reconhece que o paper não nomeia circuito de limiar (0 hits) e que o circuito dele testa |S| = s com O(n) portas, citado de IPZ01; o papel dele é contar subconjuntos de tamanho exato, não o "limiar" de T-276 para ω(G) ≥ t. A nota entre aspas iguala as duas coisas e só depois avisa que a construção não foi lida. Menor conserto: acrescentar na nota "(o paper chama-o de circuito de O(n) portas que testa |S| = s, não de circuito de limiar)". Não altera a conclusão.
2. **menor — o ganho do Corolário 7 para decisão de Clique é redução citada de 2001.** A introdução do paper diz que Clique em O(2^{δn}) "follow[s] from prior work [IPZ01, FG04]"; só a contagem (e Dominating Set) é argumento novo do paper. O RES diz isso na §2, mas a linha "amplia" da tabela §4 e a nota não separam "o que o paper novo traz" de "o que já seguia de IPZ01 dado 3-SAT subexponencial". Menor conserto: uma frase na nota. Não altera a conclusão.

Sem achado bloqueante nem maior.

## Explicação rival

A mais barata: o Corolário 7 é apenas IPZ01/FG04 aplicados ao Teorema 2; então a "segunda fonte" para Clique é a mesma 3-SAT em 2^{o(n)} mais uma redução de 2001, não evidência nova sobre Clique. O RES não nega: diz que a taxa explícita não é do paper, que o circuito é citado e não lido, e que duas fontes não são verificação. A rival está contida na conclusão escrita, não a derruba.

## O que não caiu

- Bytes, sha256, extração e página/linha dos enunciados: reproduzidos por mim.
- Critério de morte: o Corolário 7 é numerado, enuncia Clique (e IS, VC, DS, k-Coloring) com expoente 2^{δn}, e a prova traz a redução (citada para decisão, escrita para contagem). Não disparou; a reformulação do planejador o torna falseável e o executor não o reinterpretou.
- A taxa 2^{O(v loglog v/√log v)} para Clique está marcada como derivação do executor, não enunciada pelo paper (RES §2, Expoente declarado, e a nota).
- "Deslocada, não removida" é justa: IPZ01 não aberto; a nota o diz.
- Subexponencial não é polinomial, nota não retrata nem enfraquece o Objetivo 7 e não toca o bloco do dono; cita [LIDO — §1, p. 1–2] para "não resolve P vs NP" e o limiar n > 10^{10 000}.
- Direitos: LICENSE Apache-2.0 e NOTICE verbatim, mesmo sha256 do raw; paper sob Apache-2.0 por declaração do NOTICE, com sidecars apontando commit e comando.
- Leitura marcada como parcial: provas das §§2–6 e apêndices A–D, F, H não lidas; nada na nota excede isso.

## Oportunidades

Nenhuma nova além das três propostas do executor (IPZ01; `proof/PaperIndex.lean`; nota datada). A leitura de IPZ01 é a única que poderia mudar a avaliação de "citado e não lido".
