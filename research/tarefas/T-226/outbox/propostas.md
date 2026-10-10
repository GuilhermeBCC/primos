---
id: PROP-T-226
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-09
atualizado_em: 2026-10-09
decidido_por: critico-T226-s1
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: K_crit(97) = 257 ja e valor publicado; textos do lab de bacias CRT ainda o tratam como hipotese aberta com prova de UNSAT pendente
- decidido_por: critico-T226-s1
- tipo: defeito
- classe: passivo-cientifico
- morte: morre se Bacias §14, primos_gaps/RESUMO.md e complexidade_np_bacias_crt/RESUMO.md ja citarem Ziller ou Hagedorn junto de K_crit(97) (portao de T-226: zero hits para Ziller/Hajdu/Saradha/Costello/Morack em 191 arquivos)
- porque: T-226 leu no corpo (extrato verbatim) j(P_25) = h(25) = 258 em Ziller 2019 Tabela 2 (linha 544) e Ziller-Morack 2017 Tabela 1 (linha 1323), e a equivalencia K_crit(B) = j(P_pi(B)) - 1 e exata pela definicao de cobertura do proprio artigo (Bacias §2) e por j*(n) = j(n) - 1 (Ziller-Morack l.38-39). Logo K_crit(97) = 257 e K = 258 e insatisfazivel segundo calculo exaustivo publicado. Bacias §14 (l.611-613), primos_gaps/RESUMO.md (itens 3 e 5, l.59) e complexidade_np_bacias_crt/RESUMO.md (itens 3 e 6) seguem pedindo "prova formal de UNSAT para K=258" e "comparar com Jacobsthal exatos" como trabalho futuro. Sem anotar, a proxima sessao gasta horas de CP-SAT num valor tabelado desde (pelo menos) 2017, e a frente C continua com uma "hipotese" que perdeu precedencia. Anotar (nao retratar): o CP-SAT K=257 SAT fica como reproducao independente do valor publicado; o K=258 fica decidido pela literatura (computacional, nao certificado formal).

### oportunidade: vao de literatura — Hagedorn 2009 e as versoes publicadas de Hajdu-Saradha 2012 e Costello-Watts 2015 nao lidas (ams.org HTTP 403)
- decidido_por: critico-T226-s1
- tipo: pesquisa
- morte: morre se o PDF de Hagedorn 2009 continuar inacessivel por todas as vias legitimas do dono, ou se a sua tabela der h(25) = 258 (nada muda alem da prioridade)
- porque: as tres fontes citam Hagedorn, Math. Comp. 78 (2009) 1073-1087, como a fonte primaria de h(k), k < 50 (Hajdu-Saradha preprint l.73-75; Costello-Watts arXiv l.17, l.514), e T-226 nao conseguiu baixa-lo; tambem leu PRE-PRINTS de Hajdu-Saradha (repositorio Debrecen) e Costello-Watts (arXiv 1208.5342v2, titulo diferente do publicado), sem conferir contra os artigos publicados. O valor 258 esta sustentado por dois trabalhos de Ziller; falta a fonte original (prioridade da primeira publicacao de h(25)) e a confirmacao de que os publicados nao mudaram a tabela. Custo: obter os tres PDFs por acesso institucional ou pelo dono e repetir a varredura de extrato226.js.

### oportunidade: "K_crit ~ 0.43 pi(B)^2 (Iwaniec 1978)" — a razao publicada (h(k)-1)/k^2 cai de 0.5833 a 0.2939 em k = 6..54 (tabelas/razao-k2.txt) e Iwaniec, como citado pelas fontes, da cota com log
- decidido_por: critico-T226-s1
- tipo: defeito
- classe: conclusao-alem-da-amostra
- morte: morre se T-227 (OP-877) ja tiver entregue o rebaixamento citando a tabela publicada de h(k), ou se a fonte do 0.43 declarar a faixa k ~ 10-25 por escrito
- porque: tabelas/razao-k2.txt (razao-k2.js sobre Ziller-Morack Tabela 1, 49 linhas, 0 erros de consistencia) da (h(k)-1)/k^2 = 0.5833 em k=6, 0.4112 em k=25 e 0.2939 em k=54, com h(k)-1 > 0.43 k^2 so em 11 de 49 valores de k (6..15 e 20); a "constante" 0.43 so descreve a faixa k ~ 10-25 e o valor exato em k=25 ja fica 11.75 abaixo (257 contra 268.75). As fontes citam Iwaniec como h(k) <= C (k log k)^2 (Costello-Watts l.28) ou h(r) << r^2 log r (Hajdu-Saradha l.66), e Costello-Watts registra h(k) <= C k^2 como PERGUNTA de Jacobsthal (l.21-23); "validado analiticamente" e "Analitico" nos RESUMOs nao tem esse suporte. Alimenta T-227 (OP-877), que ja trata do rebaixamento: o revisor decide se vira insumo dela ou registro separado.

### oportunidade: celula 021 x O1-d de T-225 muda de complementada para perde-precedencia
- decidido_por: critico-T226-s1
- tipo: registro
- morte: morre se a revisao de T-226 derrubar a leitura h(25) = 258 de Ziller Tabela 2
- porque: T-225 deixou O1-d como complementada porque "os valores para k = 25 = pi(97) nao estao no excerto" (resultado.md l.110); T-226 achou o valor no corpo da ref. [29] de 021a (Ziller, Tabela 2: h(25) = H(25) = 258), e pela regra pre-registrada de T-225 (citacao no manuscrito conta como literatura) a classe e perde-precedencia. O CSV de T-225 e entrega concluida e nao se edita; o registro evita que a proxima leitura da tabela de T-225 repita a classe antiga.

## Decisão de critico-T226-s1 em 2026-10-10

- **encaminhada** 1 (K_crit(97) = 257 ja e valor publicado; textos do lab de bacias CRT ainda o tratam como hipotese aberta com prova de UNSAT pendente): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'
- **encaminhada** 2 (vao de literatura — Hagedorn 2009 e as versoes publicadas de Hajdu-Saradha 2012 e Costello-Watts 2015 nao lidas (ams.org HTTP 403)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
- **encaminhada** 3 ("K_crit ~ 0.43 pi(B)^2 (Iwaniec 1978)" — a razao publicada (h(k)-1)/k^2 cai de 0.5833 a 0.2939 em k = 6..54 (tabelas/razao-k2.txt) e Iwaniec, como citado pelas fontes, da cota com log): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe conclusao-alem-da-amostra'
- **encaminhada** 4 (celula 021 x O1-d de T-225 muda de complementada para perde-precedencia): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
