---
id: RC-T-236
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-236
ator: critico-T236-s1
severidade: maior
estado: resolvida
origem: T-236
criado_em: 2026-10-11T23:06:44-03:00
atualizado_em: 2026-10-12T10:47:48-03:00
---

# RC-T-236 — Atribuicao a T-226 exagerada: T-226 ja declarava Hagedorn 2009 como provavel fonte primaria e vao aberto

## Contrato e execução

Prometido: Hagedorn (Math. Comp. 78, 2009) publica h(25) = 258; Hajdu-Saradha 2012 e Costello-Watts 2014/15 não imprimem o valor; precedência de mais de dez anos sobre Ziller 2019; sem "primeiro a publicar".

Medido por este crítico: `node research/tarefas/T-236/outbox/codigo/verifica-trechos.js` (a saída termina em `falhas: 0`, EXIT 0). Na saída: 6 controles negativos com 0 ocorrências; Tabela 1 lida do bloco (49 pares, h(25) = 258, entre 234 e 264 na coluna); 15 de 15 valores h(n+1) iguais; 24 de 24 linhas da Tabela 2 de Ziller iguais. `grep -n "25 258"` no extrato de Hagedorn acha a linha 86 do extrato. Lacuna: uma frase de atribuição (achado 1).

## Achados

1. **maior** — A afirmação de que T-226 "atribuía a publicação de h(25) = 258 a Ziller 2019" (resultado.md §2, "Consequência para T-226") e a proposta de tipo `defeito` / `passivo-cientifico` ("omite a fonte primária") não procedem como escritas. Comando: `grep -n -E "Hagedorn" research/tarefas/T-226/outbox/resultado.md`. A linha 88 diz que a primeira publicação de h(25) é provavelmente Hagedorn 2009, não lido, e fica como vão; a linha 195 diz que a prioridade histórica de h(25) fica aberta. T-226 não atribuiu a primazia a Ziller: registrou o vão que T-236 fechou. A proposta também não cita nenhuma ocorrência concreta de texto do lab que afirme Ziller como origem (o portão de precedência só conta hits, não os classifica). Menor conserto: reescrever como "T-236 fecha o vão registrado em T-226 (linhas 43, 88, 195)"; a nota datada vira registro de fechamento de vão, e só é `defeito` se houver texto que afirme Ziller como origem. Não invalida nenhum número nem a conclusão sobre Hagedorn.
2. **menor** — O marcador [LIDO — texto completo] não carrega junto da afirmação que a leitura é de cópia do Internet Archive e que não houve conferência byte a byte com o PDF da editora; isso está só em §4 e no front matter. Mitigado: sha256 no front matter, cabeçalho da Math. Comp. no PDF e a linha "Article electronically published on November 20, 2008" no extrato (linha 4 do texto). Menor conserto: "(cópia IA)" nas linhas da tabela da seção 1.
3. **menor** — "Tabela 3/4" para a linha h(n+1) (extrato, bloco 795-803) não é verificável pelo bloco, que não mostra legenda. Menor conserto: dizer "linha h(n+1) do bloco 795-803".
4. **menor** — A morte da proposta é condicional a uma consulta não nomeada, não a uma medição.

## Explicação rival

(a) Hagedorn reimprimir valores de terceiros: afastada pelo texto lido (extrato, linhas 84-85 do bloco, 25 ≤ k ≤ 49 são "shaded entries" calculadas no artigo). (b) Snapshot do Internet Archive alterado: afastada pelo cabeçalho de revista, pelas datas internas e pela concordância com fontes independentes (Ziller, linha h(n+1)); não refutada byte a byte, e a entrega declara isso. (c) Ausência em Hajdu-Saradha e Costello-Watts: a entrega declara motor (RegExp Node v26.7.0), denominador (linhas do texto integral e arquivo único) e controle positivo reencontrado em cada um (234 e 742, relatados em resultado.md §1; tabelas na seção 5 dos extratos); restringe a afirmação a "varredura" e não a artigo inteiro. Satisfaz AGENTS.md §2.10 e §2.11 para o que declara.

## O que não caiu

h(25) = 258 na Tabela 1 de Hagedorn; a antecedência sobre Ziller 2019 (2008-11-20 contra 29 mar 2019 da v2); 24 de 24 e 15 de 15; ausência de 258, 257 e h(25) nos dois publicados com controle positivo; a entrega não afirma "primeiro a publicar" e declara que não varreu literatura anterior a 2008. Licença: `wc -l` dos extratos dá 131, 149 e 135 linhas, blocos curtos; `find` na pasta da tarefa não listou nenhum .pdf; PDFs e texto integral ficam fora, com sha256 no front matter.

## Oportunidades

Nenhuma nova. A proposta do executor é recusada na forma atual (achado 1); o executor pode reapresentá-la como registro de fechamento de vão.
