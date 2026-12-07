---
id: RC-T-322
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-322
ator: sub-crit-n
severidade: menor
estado: aberta
origem: research/tarefas/T-322/outbox/resultado.md
criado_em: 2026-12-07T20:56:19-03:00
atualizado_em: 2026-12-07T20:56:19-03:00
---

# RC-T-322 — T-322: rascunho condicional sustenta ω<=114; candidato a claim nativo com cinco menores

## Contrato e execução

Prometido: rascunho de dossiê nativo (`outbox/evidencia.md`, entregue como `outbox/tabelas/evidencia-rascunho.txt`, sha256 `b2edd57e…0e30` conferido por `sha256sum`) para ω(C1000.9) ≤ 114, na forma incondicional se a fonte do teorema da Cholesky fosse lida além do abstract, senão condicional. Medido: fonte primária não lida (9 endereços falharam; só nota de aula de Darve, via resumo do WebFetch), logo forma condicional `afirmacao_condicional`, R3, `apoiado`, com H1 (teorema), H2 (rótulo theta ⇒ Cholesky completa; leitura de código) e H3 (grafo por contagem) nomeadas. A escolha da forma condicional segue o critério da tarefa; a lacuna honesta é a fonte primária, declarada.

Conferi por execução, não por leitura:
- `THETA=<caminho absoluto> node research/tarefas/T-322/outbox/codigo/cota-refeita.js` reproduz a saída byte a byte (`diff` vazio; sha256 `6e3c96b2…f7b3`): cota máxima 8.2209e-9 (m 809, a 113), razão margem/cota 1.387e+4, (B) 240 pares sem divergência, (C) razão máxima 3.119e-1 sem violação. O script confere o sha256 de `theta-escala.js` (44d70087…) e aborta se diferir; ground truth π(10^6) e π(10^7) passa.
- Contagens do enunciado contra `research/labs/clique-maximo-espacos/experimentos/arvore-c1000/rodada-alvo115.tsv` (script próprio, 1 arquivo): 75314 linhas; {livre 10651, dsatur 16137, theta 48438, grande 77, falhou 11}; m máximo nos theta 809 e mínimo nos ramificados 810; theta com a=112: 47819 e a=113: 619; todo theta com λ < a+1, menor folga 1.0e-4.
- Completude da árvore, independente do lab: 1000 nós com a=113 e 74314 com a=112; a soma de |S| sobre os 88 nós ramificados (grande+falhou) é 74314, igual ao número de filhos. Controle: o mesmo script recontou 75314 = 1000 + 74314.
- Dedução da cota: ‖ΔA‖₂ ≤ γ/(1−γ)·tr(Â), tr(Â) = m·fl(t−1), mais ε_f da diagonal; reli e refiz o passo (|ΔA| ≤ γ|L||L|ᵀ ⇒ ‖L‖_F² ≤ tr(Â)/(1−γ)); M tem diagonal 1 e arestas 1 por construção (`tetoTheta`: M = 1, só `livres` = não-arestas mudam) e `choleskyOk` não tem tolerância de pivô além de d > 0; o Lema do indicador de clique (xᵀMx = |K|²) vale. Não achei erro.
- `node research/ferramentas/revisao-critica.js bloqueios` (26 linhas na saída; `grep -c -E "T-320|T-321|OP-1062|T-322"` = 0): nenhum bloqueante aberto contra T-320 nem T-321; RC-T-320 e RC-T-321 são `menor` abertos. OP-1062 não aparece na lista de bloqueios (a lista tem 26 entradas, e o controle positivo é a presença de `CCL-ONDE-ESTA-O-PADRAO` na primeira linha); não li OP-1062 em si.

Fonte externa: tentei confirmar H1 sem SPD em Rump & Jeannerod (SIMAX 2014): `[LIDO — só resultados de busca / abstract do índice; corpo não lido]`; nada novo sobre a hipótese de SPD. Mantenho `[NÃO LIDO]` para a fonte primária; não afirmo ausência nem presença do enunciado sem SPD lá.

## Achados

1. **menor — H1 "tomada como publicada" excede o que o próprio dossiê leu.** O enunciado diz que H1 (sem exigir Â definida positiva a priori) é "tomada como publicada (Higham, Teorema 10.3; Rump & Jeannerod)", mas a Evidência 2 diz que o livro, pelo que a busca devolveu, enuncia 10.3 para SPD e que a forma sem SPD só é apoiada por uma nota de aula lida por resumo. Pergunta 8. Menor conserto: no enunciado, trocar "tomada como publicada" por "atribuída a Higham 10.3/10.7 e a Rump & Jeannerod 2014; não lida na fonte primária e, na forma sem SPD, só apoiada por nota de aula `[LIDO — resumo do WebFetch]`". Não muda a condicionalidade nem o número.
2. **menor — a classificação deixa a decisão pendurada.** A tabela diz `apoiado` "ou `em_teste`, se o crítico pesar H2" e R3 que "cai a R2" se alguém exigir cobertura da população. R0–R2 não entram em `research/evidencias/brain/` (FLUXO.md §12 passo 4) e a criação não pode mudar classificação, então a frase condicional é uma classificação aberta. **Decisão do crítico [juízo]:** `afirmacao_condicional` + `apoiado` + R3 ficam. R3 pela letra de `revisor-integrador.md` §5 é cumprido (72 nós reexecutados, ≥ 5 pontos; método de conferência estrutural independente, que refiz acima); o escopo do R3 está escrito (72 de 48438; H1–H3 como condições) e `em_teste` não se justifica porque as condições estão no enunciado, não escondidas. Menor conserto: apagar, na linha `estado_epistemico`, "Se o crítico pesar … `R3` cai com ele" e, na linha `rigor`, "Se alguém exigir cobertura da população, o rigor cai a R2"; manter a frase "o que R3 significa aqui".
3. **menor — o enunciado-alvo não é autossuficiente.** Usa "nó de aresta (S_w, a = 112)" e "ordem de degenerescência" sem definir S_w nem o desempate; quem só tem o dossiê não reconstrói a árvore. A definição está em `arvore-c1000-2026-12-03.md` §2: S_w = {x ∈ S depois de w, adjacente a w}, filho com a − 1; o desempate é o menor índice (RC-T-320, `[relato]`). Menor conserto: acrescentar essas duas definições ao enunciado-alvo, sem mudar número nem escopo.
4. **menor — afirmação sobre fonte externa sem marcador de leitura junto dela (AGENTS.md §2.11).** Na linha `originalidade` da tabela: "Krpan & Povh (arXiv:2607.11726) já têm o método de descascar por theta" e, em Evidência 6, "teto 115", sem marcador. O marcador só aparece em Limitações (`[LIDO — texto completo, nota do lab]`, §9.2). Menor conserto: repetir o marcador `[relato: lab, fronteira.md; LIDO — texto completo pelo lab, não por este ator]` ao lado das duas afirmações.
5. **menor — pergunta 10: fonte omitida do dossiê que T-320 já nomeava.** `T-320/outbox/resultado.md` §4 cita Rump (2006) sobre verificação de positividade como `[NÃO LIDO]`; o dossiê não o menciona nem em Limitações, e `prova-contexto.md` só exclui Higham/Demmel. É o caminho publicado mais direto para a mesma passagem "Cholesky completa ⇒ matriz definida positiva" sem H1 enunciado à mão. Não muda a conclusão condicional. Menor conserto: uma linha em Limitações nomeando-o como fonte alternativa não lida e a oportunidade correspondente.

Nenhum achado é bloqueante nem `maior`: nenhum exige mudar número, escopo ou classificação, então o critério de morte 4 não dispara; o 1 não dispara (a forma condicional se sustenta como escrita); o 2 não dispara (o dossiê afirma ausência só como zero de lista e diz que ela não está estabelecida); o 3 não dispara (varredura acima).

## Explicação rival

A mais barata: o teto 114 é artefato de rótulo. As 48366 saídas `theta` não reexecutadas são um rótulo escrito pelo lab; se `processaNo` gravasse `theta` sem Cholesky completa em algum nó (ou M assimétrica), o teto cai sem que nenhuma medição daqui o veja. **Não foi excluída por medição**: foi excluída só por escrita, porque H2 é hipótese nomeada do enunciado (leitura de código de RC-T-320 + 72 reexecuções, que não são taxa). Dentro do enunciado condicional ela não derruba nada. Rival secundária, a de aritmética (H1 falso ou fora das hipóteses): excluída para 39 nós pela cota a posteriori e, para o enunciado de H1, só por consistência em m ≤ 60 (não excluída para m ≈ 800). Terceira, a de que a árvore tem buraco: excluída por mim (soma de |S| = 74314 = filhos; 1000 nós a=113).

## O que não caiu

- A saída de `cota-refeita.js` reproduz byte a byte e a cota a priori máxima 8.2209e-9 contra margem 1.14e-4 (razão 1.387e+4) não é artefato de implementação do script: o passo analítico foi refeito.
- Todos os números do enunciado (75314; 10651/16137/48438; 77 + 11; a=112/113; 47819 e 619) reproduzem a partir do TSV.
- A estrutura da árvore é completa e o argumento "primeiro vértice" (a − 1 nos filhos) é correto.
- A afirmação de precedência é limitada a zero de lista, como RC-T-321 exige; o dossiê não afirma ineditismo.
- O dossiê não chama o resultado de teorema, não cria C-N, não afirma originalidade, e separa H1/H2/H3.

## Oportunidades

- Registrar o vão de Rump (2006), item 5 (a ser encaminhado por `oportunidades.js criar --tipo pesquisa` pelo integrador ou por quem herda a proposta 1, já encaminhada).
- Fechar H2 por reexecução de `choleskyOk` nos 48438 nós theta (custo: reotimizar M por nó, `~34 h` [relato: arvore-c1000-2026-12-03.md]); é oportunidade, não condição deste parecer.
- Proposta 3 de T-322 (conferência de bloqueios por filtro) recusada em `propor.js confirmar`: é divisão de trabalho (o integrador confere na criação, FLUXO.md §12 passo 2), não defeito de ferramenta. Propostas 1 e 2 encaminhadas.

## Veredito

**Candidato a claim nativo: sim**, `afirmacao_condicional`, `apoiado`, R3, `originalidade: nao_avaliada`, com os cinco menores acima aplicados na criação (FLUXO.md §12 passo 7: o conserto de cada um está escrito neste parecer). Enunciado e classificação julgados: sustentam.
