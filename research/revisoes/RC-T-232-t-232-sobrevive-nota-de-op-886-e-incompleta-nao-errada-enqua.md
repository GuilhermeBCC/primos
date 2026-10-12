---
id: RC-T-232
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-232
ator: critico-T232-s1
severidade: menor
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-10-11T23:09:54-03:00
atualizado_em: 2026-10-12T10:49:22-03:00
---

# RC-T-232 — T-232 sobrevive; nota de OP-886 e incompleta, nao errada: enquadra o valor como pre-prints e nao nomeia nenhum primeiro

## Contrato e execução

Prometido: três notas datadas prontas (OP-883 no draft, OP-886 em três overlays PSQ, OP-888 como errata), sem aplicar nada, com trechos conferidos por script. Medido por mim: `node research/tarefas/T-232/outbox/codigo/verifica-t232.js` (node v26.7.0) saiu com `FALHAS: 0`. Razão `K_crit/n^2` recalculada por `node -e` sobre os pares (n, K_crit) das l.59-68 do draft: sobe em n=7→8 (0.5102→0.5156) e n=10→11 (0.4500→0.4711), 2 subidas em 9 passos; reproduz. Pontos de inserção conferidos contra o disco hoje (`sed -n` com numeração, `wc -l`): Bacias PSQ l.29 é a última linha do bloco e l.30 está em branco; primos_gaps l.51 ("Números: ...verifica-t227.js") e l.52 em branco; complexidade l.74 (fim da nota T-227) e l.75 em branco; os três `.log.md` têm 3 entradas, então o nº 4 está livre (a nota T-227 já ocupa o lugar que o executor previu). Draft: l.76 e l.178 são os parágrafos citados, l.77 e l.179 em branco, `git status` sem alteração no draft.

## Achados

**A1 (menor) — OP-886 enquadra o valor só como pré-prints e atribui a tabela a Ziller/Ziller-Morack; a nota está incompleta, não errada.** Lido literalmente: o núcleo comum diz "já está tabelado na literatura (pré-prints arXiv)", cita Ziller 2019 Tab. 2 e Ziller-Morack 2017 Tab. 1, e declara "Hagedorn 2009 não foram lidos (HTTP 403, OP-887)". Em nenhum ponto afirma que Ziller foi o primeiro: busca `grep -n -E "primeir|first|inedit"` em `nota-datada.md` só devolve "primeiros hex" e "first k primes" de citação. A errata de OP-888 diz que o valor está em [29] de 021a (Ziller), o que é fato sobre a referência que 021a cita e continua verdadeiro. O alerta de T-236 (Hagedorn 2008/2009, Tab. 1, h(25)=258), tratado como alerta e não como prova, torna "pré-prints" e "Os dois são pré-prints... condicional ao pré-print" um enquadramento menor que o real: a nota não sabe que existe publicação anterior em periódico, embora saiba que Hagedorn existe e não o leu. Atribuição de prioridade: não há nenhuma a retratar. A frase "valor publicado" pode ficar; o que pede ajuste é o escopo.
Menor conserto (sem reescrever pela autora): ao aplicar, o integrador acrescenta ao núcleo comum e à errata uma cláusula que diga que Ziller e Ziller-Morack são as fontes lidas por T-226, que Hagedorn (Math. Comp. 78, 2009) é citado como fonte anterior sem ter sido lido por T-232, e que a nota não afirma prioridade de nenhuma delas; e substitui "(pré-prints arXiv)" por "(fontes lidas: pré-prints arXiv; há fonte periódica anterior, não lida aqui)". Quando RC-T-236 passar a barra, a cláusula pode citar o resultado dela.

**A2 (menor) — "perde-precedencia" sobre Bacias l.613 usa o rótulo da classe com limite declarado.** O executor nomeou o rival `superada` e a consequência de contagem igual (nota §3, "Limite da classe"). Está bem: declarou o rival e não escolheu entre os rótulos além de OP-888/RC-T-226. Registro apenas que o limite fica visível no texto aplicado; não pede conserto.

## Explicação rival

(1) Para "decreasing": a explicação mais barata é que a l.76 fala de tendência, não de monotonia; o executor a registra ("verdadeira como tendência, falsa se monótona") e o bloco A diz exatamente isso, sem acusar erro. Excluída como crítica porque a nota não a contradiz. (2) Para Iwaniec: a explicação rival é que Iwaniec provou `O(n^2)` sem log no corpo e os três terceiros divergem por citarem outra versão. A nota se limita ao que as três fontes dizem, declara "o corpo de Iwaniec não foi lido por ninguém", não declara o critério de morte refutado e não propõe o texto como fato (Bloco B: "for the author to decide (NOT applied)"). Pergunta 9: cada ausência vem com profundidade (`[LIDO — excerto]`, `[LIDO — extrato]`), denominador declarado pelo executor [relato: resultado.md §3, 786/217/270 linhas, não re-medido por mim] e controle positivo. Pergunta 10: o bundle excluiu Hagedorn por 403, declarado em `OP-887`; isso não muda a conclusão de A1 porque a nota não alega ineditismo.

## O que não caiu

- Razão não monótona reproduz (acima). Extremos 0.583 e 0.411 do texto corretos.
- Atribuição a Iwaniec: nota restrita às fontes; expoentes do log divergentes declarados.
- OP-888: critério de morte não disparou; rival declarado; contagens 7→6 e 0→1 batem com a soma 138 declarada.
- `verifica-t232.js` reproduz, `FALHAS: 0`.
- Pontos de inserção válidos no estado atual dos três PSQ e do draft; a nota de T-227 já está dentro e não colide.
- As propostas (vão de Iwaniec; 1200 s contra 4 h) nascem do resultado, têm critério de morte.

## Oportunidades

Nenhuma nova além das propostas do executor: a cobertura de Hagedorn 2009 já é `OP-887`/T-236. Propostas do executor: ver confirmação em `propor.js`.
