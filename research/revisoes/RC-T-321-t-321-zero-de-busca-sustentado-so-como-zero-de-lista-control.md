---
id: RC-T-321
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-321
ator: sub-crit-j
severidade: menor
estado: aberta
origem: research/tarefas/T-321/outbox/resultado.md
criado_em: 2026-12-07T13:24:41-03:00
atualizado_em: 2026-12-07T13:24:41-03:00
---

# RC-T-321 — T-321: zero de busca sustentado so como zero de lista; controle positivo nao discrimina corpo e redacao de rotas independentes

## Contrato e execução

Prometido: dizer, com motor, denominador e controle positivo, se há teto publicado ≤ 114 para C1000.9 anterior a 2026-12-05. Medido: 16 consultas (WebSearch, WebFetch, API arXiv, OpenAlex), controle Krpan-Povh (2607.11726, 115) reencontrado, nenhum candidato lido além do abstract. O resultado declara "passou" só como zero de lista e diz que a ausência não fica estabelecida (resultado.md, abertura e §4). Conferi isso e a escrita é honesta. Reproduzi hoje, [relato: WebFetch próprio]: arXiv abs 2607.11726 mostra só v1 (13 jul 2026) e 122→115; a API arXiv (clique+DIMACS+upper bound) devolve só 2607.11726 e 2507.06898 (ponderado, sem C1000.9); OpenAlex cites:W7168269983 devolve meta.count 0; WebSearch própria reencontrou o controle e nada com ≤114. Dois itens de 2026 que a busca trouxe (2602.09863, 2602.11773) são sobre torneios, [LIDO — abstract], irrelevantes. Resultado da minha busca: nenhum teto ≤ 114; limitado pelos mesmos motores.

## Achados

1. **menor.** "Reencontrado por quatro rotas independentes" lista sete consultas (Q1,Q2,Q3,Q6,Q4,Q8,Q11), e as quatro de WebSearch usam um só motor e um só índice; independência é supervalorizada. Conserto: trocar por "reencontrado em 7 consultas, 2 famílias de motor (WebSearch e API/abs do arXiv)".
2. **menor.** O controle positivo é de nível título/resumo: o artigo de controle traz 115 no abstract. Um teto ≤ 114 que só viva no corpo (tabela de artigo sobre theta/SDP) não seria reencontrado por nenhuma das 16 consultas, então o controle não mede a capacidade de achar o alvo difícil. O resultado já limita o zero a "para estas consultas"; o defeito é que a seção 2 diz "o zero vale" sem dizer que o controle só cobre título/resumo. Conserto: uma frase na seção 2 com essa limitação.
3. **menor.** A referência [4] de Krpan-Povh (abordagem theta em SDP de grande escala com pós-processamento, que eles chamam a mais forte antes deles) não foi identificada nem lida por este ator; o "teto anterior 122" repousa na afirmação deles, lida só no abstract aqui e no corpo por outro ator. Conserto: nomear [4] na seção 6 como não lida.
4. **menor.** Q13 leu 50 de 91 títulos, Q7 e Q5 falharam; declarado na seção 6. Sem conserto além do já escrito.

Nenhum é bloqueante: nenhum muda o veredito do critério de morte, e a entrega não reivindica ausência.

## Explicação rival

A mais barata: o zero é artefato de instrumento que só indexa título/resumo, e daria zero com ou sem um teto ≤ 114 no corpo de algum artigo. Não foi excluída pela entrega nem por mim; é exatamente por isso que a entrega vale só como zero de lista (R1) e não pode fechar o critério 5 de T-320 como ausência de precedente. Dentro desse escopo ela sobrevive.

## O que não caiu

- O controle positivo foi reencontrado (reproduzido por mim).
- A ausência de v2 e de citantes no OpenAlex reproduz.
- O escopo declarado (R1, zero de lista, lacunas listadas, grafias não cobertas) é fiel ao medido; o ritual de marcadores de profundidade está presente.
- Nenhum precedente com ≤ 114 apareceu na minha busca independente.

## Oportunidades

Registrar (por quem couber) busca por corpo/tabela em teses e anais, e união de dois índices de citantes (OP-1015 já pede). Não bloqueia.
