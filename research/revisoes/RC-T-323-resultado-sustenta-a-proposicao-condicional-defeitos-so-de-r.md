---
id: RC-T-323
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-323
ator: sub-crit-ad
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-12-08T12:36:06-03:00
atualizado_em: 2026-12-08T12:36:06-03:00
---

# RC-T-323 — Resultado sustenta a proposicao condicional; defeitos so de redacao e escopo do corolario em 5 e 7

## Contrato e execução

Prometido (tarefa.md): proposição condicional a F1–F3 de que (n, tr M, tr M²) de X_p determinam p para p ≥ 11, com decodificador, corolário sobre o polinômio característico (salvo {5,7,13}), reexecução regenerável e enumeração dos 32 vetores. Entregue: `outbox/resultado.md` com definição, proposição, prova em 5 passos, evidência, pendências. Chamado de proposição condicional, R2, não teorema, sem claim, sem originalidade: a conclusão cabe na evidência.

Reexecutei por conta própria (não confiei na transcrição):
- `cd outbox/codigo && node xp-volta-b-decodificador.js 3000 1000000` → 426 grafos medidos, falhas 0 em n, t1, t2 e no decodificador; 78494 primos pela fórmula, falhas 0; p=5,7 dão n=1 t1=3 t2=9 (29,5 s). Idêntico à saída arquivada.
- `node enumerar-32-vetores.js 3000` → ground truth π(10⁶)=78498 e π(3000)=430 OK; 32 pares (u,t1) distintos, 0 colisões; 32 de 32 padrões ocorrem nos 426 primos.
- `sha256sum outbox/codigo/* outbox/tabelas/*` bate com os hashes citados em resultado.md e no evento 000006; `diff` de `xp-ida-e-volta.js` contra o congelado no bundle é vazio (cópia fiel).
- Refiz a álgebra dos Passos 1–5 à mão: n = A + (2/3)c3 + (1/2)c4 confere com n = ⌊p/12⌋+{0,1,1,2} nas quatro classes mod 12; n(11)=2, n(17)=2, n(19)=2; u = c4+2c3+2c7+4c15; só c3, c4 e n entram em p = 12n+1−8c3−6c4. Corolário: n ≥ A ≥ 4/3 para p ≥ 17 dá n ≥ 2; n=1 só em 5, 7, 13.

As medições dos grafos usam raízes de Φ_2 por Cantor–Zassenhaus, independentes das fórmulas de F3; portanto a concordância em 426 grafos testa F1–F3 de fato (m ∈ {1,2,4}), não é tautologia. Gate de tautologia (papel §3): a fórmula depende de símbolos de Legendre em p, não é polinômio em p; erro zero aqui tem conteúdo aritmético.

## Achados

1. **menor.** `resultado.md` §3 Passo 5 diz "conferida em 667 grafos, §4", mas a §4 não traz os 667 grafos; eles vêm de `xp-ida-e-volta-p5000.txt` (transcrito em Instruções do bundle, sha256 136262d3… = `sha256sum` do original do lab; linha `n(p) = floor(p/12)+{0,1,1,2}: falhas 0` confere por `grep -n floor`). Menor conserto: trocar "§4" por "saída arquivada de xp-ida-e-volta.js 5000, §3 Passo 5, parágrafo seguinte".
2. **menor.** A frase final do Passo 5 ("O caso `p ≥ 5` e `p ∈ {5,7}` não entra na Proposição…") está truncada/ambígua. O parágrafo seguinte a corrige. Conserto: reescrever como "p ∈ {5,7} não entra na Proposição (p divide D); entra só no corolário via n=1, medido".
3. **menor.** O argumento de Dirichlet para infinitos primos em cada padrão (§4b, última observação) está corretamente rotulado como argumento, não medição. Sem ação além de manter o rótulo.
4. **menor (escopo, já declarado).** O corolário para p ∈ {5,7} é só numérico (n=1 medido), e o resultado diz isso explicitamente. Reconhecido; não rebaixa a conclusão.

Pergunta 9 (ausência/ineditismo): `resultado.md` não afirma ineditismo; a única frase de ausência (decodificador/corolário "não achados nas partes lidas") é citação da `fronteira.md` §7 congelada, com profundidade declarada, e a §5 diz "Precedência: não buscada". Passa. F1–F3 levam marcador `[LIDO — …]` por fato e Gross 1987 está `[NÃO LIDO]`, ficando condicional. Não pude reabrir Goren–Love/Ghantous nesta sessão; confio no marcador como leitura declarada (a medição em 426 grafos corrobora independentemente).

Pergunta 10 (exclusões): `bundle/prova-contexto.md` §Exclusões lista os três `.txt` de saída (congelados por transcrição integral nas Instruções, com sidecar de sha), notas de ponte e experimentos de outras linhas, OP-1072, e as fontes externas não congeladas. Nenhuma exclusão mediria a mesma coisa por outro caminho nem tornaria o resultado não inédito (o resultado não reivindica ineditismo). Passa.

## Explicação rival

Rival barata: n sozinho já deixa só 4 candidatos p = 12n+1−8c3−6c4, e o "decodificador" só resolve (c3,c4), duas paridades; logo o conteúdo novo é pequeno e é consequência direta da fórmula de traço publicada. Isso não contradiz a entrega: ela chama o resultado de proposição condicional, não afirma originalidade e a precedência da fórmula é declarada na fronteira. Outra rival, "o decodificador acerta por artefato de código", foi excluída: o ramo medido usa grafos construídos por Cantor–Zassenhaus, independentes da fórmula.

## O que não caiu

Os quatro critérios de morte pré-registrados (reexecutados por mim): 0 falhas em 426 grafos; fórmulas de t1 e t2 batem com tr M e tr M²; normalização lida consistente com a álgebra; 0 colisões em 32 vetores. Reprodutibilidade R2 adequada (várias escalas p ≤ 3000 e m ∈ {1,2,4}); a proposição fica condicional a Gross, sem promoção a teorema. A estrutura de decodificação e o corolário {5,7,13} sobrevivem.

## Oportunidades

- Gross 1987 Prop. 1.9 não aberta (fonte primária de F3): a proposta 1 do executor foi aceita por mim (`propor.js confirmar --aceitar 1`) e encaminha-se como oportunidade `registro` por `oportunidades.js criar --tipo registro`.
- Hipótese de transferência para ℓ=3 (resultado.md §5) é hipótese, não resultado; não gera bloqueio.
