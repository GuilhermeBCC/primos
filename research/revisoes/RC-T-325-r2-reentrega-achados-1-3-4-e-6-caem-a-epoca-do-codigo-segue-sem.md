---
id: RC-T-325-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-325
ator: sub-crit-v
severidade: menor
estado: aberta
origem: reentrega de T-325 apos RC-T-325 (resultado_entregue)
criado_em: 2026-12-08T17:59:01-03:00
atualizado_em: 2026-12-08T17:59:01-03:00
---

# RC-T-325-r2 — Reentrega: achados 1, 3, 4 e 6 caem; a epoca do codigo segue sem numero medido, agora declarada como tal

## Contrato e execução

Reentrega de T-325 depois da devolução por RC-T-325 (3 achados `maior`, 3 `menor`). Conferi cada conserto no texto da outbox (`grep` em `evidencia-emenda.md` e `resultado.md`) e reconferi o que podia ter mudado: os `sha256` dos quatro scripts de `outbox/codigo/` são os mesmos de antes (`sha256sum codigo/*.js`), e as tabelas não foram regeradas; a reentrega só mexeu em texto. Os resultados que eu tinha reconferido (44 de 44 `true`/`true`, 109 nós, `B`) seguem valendo. Nenhum passo da Proposição ou da troca caiu; a explicação rival do parecer anterior segue a mesma.

## Achados

**Destino dos achados de RC-T-325**

1. (`maior`, independência e 1055 pares) **caiu.** `resultado.md` §3 e a tabela da emenda dizem agora que o script "reaplica a fórmula de B de T-324", que a linha de `eps`, `Y`, `lmax` coincide verbatim, "é cobertura dos pares, não fórmula independente"; a justificativa de R3 declara que os 1055 pares não contam como pontos de dados e apoia R3 nos 109 nós. Restam em `evidencia-emenda.md` cinco ocorrências de "independente", todas verificadas por `grep -o`: negações, ou referentes a conferências de outros atores (`crit.js`, `RC-T-320`, `RC-T-324`), nenhuma sobre o script de T-325.
2. (`maior`, época do código) **cai como `maior`, resta como `menor` (abaixo).** O executor não mediu e declarou "tamanho não medido pelo executor", apontando a fonte rastreada e citando meu indício como "a confirmar"; a frase da emenda já não afirma o que não sabe, e o item 6 (`.gitignore`) foi esclarecido na mesma frase.
3. (`maior`, H1-c/H1-d repetem H2) **caiu.** H1 ficou com H1-a e H1-b; estrutura de `Ã` e proveniência do `true` são "reforço de H2, uma condição só" (Limitações), com 109 nós; `grep -c "H1-c"` e `grep -c "H1-d"` dão 0 na emenda. H2 permanece com o texto de 72 nós e a nota de que a reexecução de T-325 está no item 7, o que é coerente com "texto inalterado".
4. (`menor`, amostra não mira a menor folga) **caiu**: a justificativa de R3 diz que os nós de λ mais perto do limite (ex.: `340/535`, folga 0.0001) entram só pelos 72 anteriores.
5. (`menor`, tempo denso) segue só registro.
6. (`menor`, frase do `.log`) **caiu**, ver 2.

**7. `menor` — o número de linhas de época de código não foi medido, e a tarefa pedia declará-lo.** O passo 2 de `tarefa.md` pede o número; a reentrega o devolve como "não medido" em vez de contá-lo, embora a fonte seja rastreada e a conta seja de um comando. Não bloqueia: a declaração agora é verdadeira e a ressalva é conservadora (a favor de quem lê). É um item de aceitação não cumprido, e a conformidade é do integrador. Menor conserto, se se quiser fechar: ler `rodada-alvo115-log.txt`, contar as linhas anteriores a 20:34:40 (a conta da terceira retomada deu 106) e citar `stat -c %y theta-escala.js` (`2026-12-03 20:32:47`) como indício.

## Explicação rival

Inalterada em relação a RC-T-325: a explicação mais barata para 44 de 44 é determinismo do mesmo código em ponto flutuante, e a emenda a diz. Reduzir H1 a duas condições e fundir (c)/(d) em H2 torna a troca mais legível e não muda o que foi medido.

## O que não caiu

Tudo o que não caiu em RC-T-325, mais o texto corrigido dos achados 1, 3, 4 e 6. O enunciado `ω(C1000.9) ≤ 114` condicional a H1–H3 segue inalterado.

## Enunciado e classificação

Sustentado como condicional. É emenda a C-114, não claim nativo novo. `afirmacao_condicional`, `apoiado`, `R3` (apoiado nos 109 nós, sem os 1055 pares, agora escrito assim), `originalidade: nao_avaliada`: de acordo. `tipo_mudanca: correcao`: aceitável como proposta; se o integrador entender que trocar o conjunto de hipóteses muda o enunciado condicional, a decisão de classe é dele. Sem `maior` nem `bloqueante` abertos após o fechamento de RC-T-325.

## Oportunidades

- Contar as linhas theta anteriores a 20:34:40 pelo log rastreado e gravar no `.meta.md` do TSV (o executor já tinha proposto; segue como registro).
