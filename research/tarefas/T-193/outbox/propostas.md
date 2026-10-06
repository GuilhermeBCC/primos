---
id: PROP-T-193
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-06
atualizado_em: 2026-10-06
decidido_por: agente-4
decididas: 2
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

### oportunidade: horizonte_eventos_primos.md (blob d1ee4393, fonte declarada da 1a, 2a e 4a lei de C-044) publica 417441 primos novos no salto 3, acima de pi(4879681) = 340621
- decidido_por: agente-4
- tipo: defeito
- classe: passivo-cientifico
- porque: medido em T-193 por `node research/tarefas/T-193/outbox/codigo/conferir-anomalias.js` (saida em outbox/tabelas/anomalias-saida.json; crivo proprio com ground truth pi(1e6)=78498 e pi(1e7)=664579 conferidos): a linha 44 da copia recuperada diz 417.441 primos novos no dominio X^2 = 4.879.681, e pi(4879681) = 340621. A p(primo) = 37,43% da mesma linha e a H(bit) = 0,9539 derivam desse numero, e sao o unico dado medido no salto mais alto que sustenta a 1a lei. Na mesma tabela (linhas 42-44) a H(bit) sobe 0 -> 0,938 -> 0,9539, contra a "Segunda Lei" H_{k+1} < H_k da linha 288. NAO medi a causa (o script entropia_salto_quadratico.js nao foi executado, por pre-registro). Quem triar decide se a contagem vira tarefa (executar o script recuperado com ground truth) ou nota em C-044; perde-se, sem registro, a unica medicao direta que a derivacao de C-044 tinha.

### oportunidade: CONJECTURA_REPULSAO_FORMAL.md (blob ec1f4bb4, artefato de C-083) tem tres contradicoes internas entre texto e tabela
- decidido_por: agente-4
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: lido em T-193 na copia recuperada (outbox/artefatos-recuperados/): (1) a linha 104 diz que p=1217 foi omitido por c_{0,1}=1, e a linha 97 o lista com c_{0,1}=273; (2) a linha 159 diz que o excess ratio "flutua entre 1.04 e 1.70", e a tabela da secao 2 vai de 1.0323 (linha 77) a 2.5234 (linha 100); (3) a secao 5 se rotula R3 (linhas 167 e 169) por validar a IDENTIDADE em varias escalas, e o enunciado de C-083 e a CONJECTURA da linha 119, cuja razao C_V^2/omega o artefato nunca calcula (calculada por conferir-anomalias.js: 0,0054 a 0,1089 em 31 linhas, omega de 7 a 14). REGISTRY linha 132 da C-083 como confirmado apontando para este documento. Quem triar decide; o executor nao julga.

## Decisão de agente-4 em 2026-10-06

- **encaminhada** 1 (horizonte_eventos_primos.md (blob d1ee4393, fonte declarada da 1a, 2a e 4a lei de C-044) publica 417441 primos novos no salto 3, acima de pi(4879681) = 340621): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'
- **encaminhada** 2 (CONJECTURA_REPULSAO_FORMAL.md (blob ec1f4bb4, artefato de C-083) tem tres contradicoes internas entre texto e tabela): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
