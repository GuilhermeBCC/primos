---
id: RC-T-234
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-234
ator: critico-T234-s1
severidade: menor
estado: aberta
origem: T-234
criado_em: 2026-10-11T22:51:47-03:00
atualizado_em: 2026-10-11T22:51:47-03:00
---

# RC-T-234 — Nota T-234 sustenta-se; divergencia pt/en confirmada; tensao incondicional x RH aberta nao aparece no texto da nota

## Contrato e execução

Prometido: bloco LaTeX pt da nota A4 (Teorema 1.1 verbatim, marcador de profundidade, Lean não compilado, sem sorry_count), em pt/main.tex entre l.98 e l.99, com critério de morte medido com controle positivo. Medido por mim: `node research/tarefas/T-234/outbox/codigo/verif-bundle.js` (52 de 52) e `verifica-nota.js` (falhas: 0). Comparei o bloco com o excerto: l.102-104 do excerto trazem o Teorema 1.1 e l.110 traz "The Riemann hypothesis remains open [5]." (`sed -n 98,112p bundle/.../003a.excerto.txt`); batem, com o radical transliterado. Compilei o artigo com a nota inserida (pdflatex MiKTeX, `scratchpad/critico-t234/ins.js` + `pdflatex main.tex`): rc=0, sem erro nem referência indefinida, depois de retirar amsthm do preâmbulo (ver achado 3). Sem lacuna de contrato.

## Achados

1. (menor) Divergência pt/en CONFIRMADA por leitura direta: pt/main.tex l.95-98 é "Colapso Prematuro por Contradição", enunciado "Nenhum zero não-trivial ... Re(rho_0) > 1/2, provando que theta = 1/2", sem hipótese; en/main.tex l.94-98 é "Geometric Contradiction --- Conditional on C_k = O(k)", "Assuming the Tensorial Uniformity Conjecture". O resumo de pt (l.50) ainda diz "framework condicional", então o próprio pt é internamente inconsistente (comando: `grep -n "Conditional|Assuming" pt/main.tex` dá zero; `sed -n 50p`). A nota trata isso corretamente: não aplica "superada", troca a frase de A4 por "enunciado sem hipótese" e diz "nada muda" abaixo de 7/8, "não confirma, não retrata e não enfraquece". Não aplicou o texto de en a um enunciado diferente. A divergência fica fora do escopo e foi proposta.
Menor conserto: nenhum bloqueante. Mas o texto da nota, para um leitor do pt, apresenta o enunciado como incondicional e a fonte como excluindo Re>7/8 sem dizer que um enunciado incondicional de Re>1/2 seria a própria RH, que 003 diz não estabelecer; essa tensão só está em resultado.md §4.3, que o leitor do artigo não vê. Acrescentar ao bloco uma frase com essa tensão (ou o integrador decidir omitir de propósito).
2. (menor) A omissão acima não torna a nota falsa; é escopo de leitor, não de mérito.
3. (menor) Resultado.md §5 diz não verificado se pt carrega amssymb: carrega (pt/main.tex l.9, amsmath,amssymb,amsthm). Separado: o pt/main.tex ORIGINAL falha em pdflatex com "Command proof already defined" (amsthm contra llncs), antes e independente do bloco; defeito preexistente, fora desta entrega.
4. bundle/instrucoes.md truncado em "Conditional on $C_k = O(k": não afeta o mérito, pois a anomalia foi medida de novo nos dois .tex congelados (acima) e o executor declarou o trecho cortado como não verificado. Defeito de montagem real (`tail -c 600 bundle/instrucoes.md`), confirmo a proposta 2.
5. Critério de morte aplicado como escrito: controle positivo (T-228 em en) e 4 zeros em pt, 147 linhas, mesmo caminho de leitura; reconferi `verifica-nota.js`. Não disparou. Pergunta 9: as afirmações de ausência da nota ("não declara contagem de sorry", "nenhuma revisão externa é declarada") vêm de T-228 e estão marcadas como estado de 2026-10-09 com profundidade; as de ausência do excerto não foram estendidas ao corpo. Pergunta 10: bundle exclui o texto completo de 003a; a nota não afirma nada sobre o que o corpo não trata.

## Explicação rival

Rival mais barata: o bloco é cópia de T-228 traduzida. Excluída: a frase condicional foi de fato substituída, o teorema é verbatim completo (3 frases) e o estado do enunciado em pt foi medido, não herdado.

## O que não caiu

Teorema 1.1 e l.110 verbatim; critério de morte; ponto de inserção (l.98/99 conferidas por igualdade); compila no preâmbulo de pt (amssymb presente); tratamento honesto da divergência; ressalvas de Lean e sorry_count; R1 declarado sem inflar.

## Oportunidades

Preâmbulo de pt/main.tex não compila com llncs + amsthm (proof já definido): defeito preexistente, a registrar. O gate de tautologia não se aplica (sem fórmula aritmética).
