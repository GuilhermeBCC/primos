---
id: OP-097
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: painel de refutadores da OP-023
papel_alvo: revisor-critico
criado_em: 2026-08-15
medido_em:
  - research/entregas/T-012-w3.md@38c77dafbd6b
atualizado_em: 2026-08-31
---

# OP-097 — entrega de T-012 afirma na linha 60 e nega na linha 70 que 34 features foram medidas, e rotula como outro conjunto um conjunto identico

## Oportunidade

A entrega `research/entregas/T-012-w3.md` carrega quatro defeitos que o parecer único não
registrou, achados por painel de revisores com modo de falha atribuído (`OP-023`). O pior é
uma contradição interna a dez linhas de distância:

- **linha 60**, dentro da seção que aplica o critério de morte e conclui *"causa (a)
  refutada"*: *"1 feature e 34 features falham igualmente contra o limiar"*;
- **linha 70**, na seção seguinte: *"a condição de 34 features nunca foi medida (…) não
  existe script de 34 features no lab"*.

Falseável: se existir execução com 34 features no lab, a linha 60 está certa e este achado
morre. Confirmado por listagem: os únicos `cross_validate_*` do lab são os cinco citados na
tabela, e nenhum tem 34 features.


## Por que vale

É `residuo-de-conserto`, e mostra como a classe nasce. O parecer único **pegou** a lacuna e
exigiu que fosse declarada; a declaração entrou na linha 70 e **a afirmação contrária na
linha 60 ficou de pé**. O conserto tratou a divulgação, não a asserção.

Os outros três achados, mesma entrega:

| linha | achado | severidade |
|---|---|---|
| 24 | `cross_validate_W3` é rotulada *"7 (outro conjunto)"*, mas o array `selected_fnames` é **item por item idêntico** ao de `cross_validate_7feat`. O que difere é o split treino/teste — **7/3 contra 14/5** —, e a tabela apresenta as seis linhas como comparáveis no mesmo desenho | maior |
| 43-45 | *"não há regime testado — de 1 a 34 features — (…) falha em todo o intervalo"*: os pontos medidos são 1, 4, 7, 12 e 15. **19 das 34 unidades** nunca foram tocadas | maior |
| 15 | *"critério de aceitação declarado pelos próprios scripts: resíduo máximo de teste < 10,0"* — dois scripts imprimem 10,0 e **decidem por 15,0**; um imprime 5,0 e decide por 10,0; dois não declaram critério algum | menor |

Verificado por leitura direta ao fechar `OP-023`: os dois arrays `selected_fnames` são
idênticos, e `cross_validate_7feat.py:143` imprime `< 10.0` enquanto `:134` decide por
`> 15.0`.

**O que se perde ao não fazer:** a conclusão *"causa (a) refutada"* sobrevive — o argumento
de que 1 feature já falha basta —, mas a entrega afirma cobertura que não tem, e é ela que
instrui quem for decidir sobre `DOSSIE_C6.md` §2. Quem parar na seção do critério aceita
como medido um caso com zero observações.


## Custo estimado

**Baixo, e é reescrita de três frases, não medição nova.** A entrega já contém, na seção
*"O que não foi feito"*, tudo que as frases precisam para ficarem verdadeiras. As saídas:

1. a linha 60 passa a dizer o que a linha 70 já diz — que 34 não foi medido e que a refutação
   se apoia no ponto de 1 feature;
2. a linha 24 diz *"mesmo conjunto de 7, split 7/3"* em vez de *"outro conjunto"*, ou a linha
   sai da tabela por não ser comparável;
3. a linha 15 nomeia o limiar que o **código** usa, não o que ele imprime, ou declara que os
   scripts divergem entre si.

Nada disso muda o veredito da entrega. Se mudasse, seria outra tarefa.


## Critério de morte

Procurar no lab uma execução com 34 features. Se existir — script, log ou dataset com 34
colunas de feature —, a linha 60 está certa, a linha 70 é que erra, e esta oportunidade
morre invertida: o defeito seria da declaração, não da afirmação.

E abrir os cinco scripts da tabela: se `cross_validate_W3.py` e `cross_validate_7feat.py`
tiverem arrays `selected_fnames` diferentes, o achado da linha 24 morre.


## Busca de duplicata

Buscado por `T-012`, `34 features`, `cross_validate` e `w3` na fila `OP-001..OP-096`.

- `OP-023` é a origem — o painel que achou —, e foi encerrada com o resultado do experimento,
  não com o conserto da entrega;
- `REVISAO-T008-T015.md` registrou a **omissão** da lacuna e a fez declarar; não registrou a
  afirmação remanescente na linha 60, nem os achados das linhas 24, 43-45 e 15.

Nenhuma oportunidade aberta trata da entrega de `T-012`.


## Decisão

**Encerrada em 2026-08-31.** Corrigida a contradicao interna em research/entregas/T-012-w3.md: linha 60 agora diz que 34 features nunca foi medido (refutacao apoia-se no ponto de 1 feature); cross_validate_W3 deixa de ser rotulado 'outro conjunto' e passa a dizer que selected_fnames e identico ao de cross_validate_7feat, diferindo so o split 7/3 vs 14/5; o limiar '<10,0 dos proprios scripts' foi substituido pela declaracao de que os 5 scripts divergem entre print e decisao; e a alegacao de regime testado de 1 a 34 features foi restrita aos 5 pontos efetivamente medidos (1,4,7,12,15).
