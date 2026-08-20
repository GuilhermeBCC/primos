---
id: PROP-T-076
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-20
atualizado_em: 2026-08-20
decidido_por: agente-3
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: o limiar do criterio de morte de T-076 e cruzado pela uniao de classes disjuntas, e nao pela dispersao de nenhuma delas
- tipo: defeito
- porque: medido em T-076 com scratchpad/T076/analise.js: nenhuma classe isolada passa de 6 assinaturas (220->5, 190->4, 125->6, 7->1, 29->2), e assinaturas_presentes_em_mais_de_uma_classe=0 de 18, logo a contagem sobre a uniao e aditiva por construcao (5+4=9 nas 410; 5+4+1+6=16 nas 542) e o limiar 8 e cruzado por agrupar classes, nao por dispersao; o ganho e que todo criterio de morte que conte elementos distintos passe a declarar a particao sobre a qual conta, e o que se perde ao nao fazer e que a proxima tarefa desta linha volte a disparar um limiar cujo texto afirma um mecanismo ("artefato do recorte anti-R-13") que a propria medicao nao sustenta
- papel-alvo: planejador

### oportunidade: nenhuma das 18 assinaturas de T_O/|O| tem multiplicidade 1, e nenhuma e multiplo racional de outra
- tipo: pesquisa
- porque: medido em T-076: a distribuicao das 18 assinaturas sobre as 571 orbitas nao tem cauda alguma (assinaturas_com_multiplicidade_1=0 de 18, a menos frequente aparece em 5 orbitas), e as definicoes D1 (tupla exata), D2 (a menos de sinal) e D3 (projetiva, razao exata reduzida) dao contagem identica em todos os 8 grupos medidos, o que so acontece se nenhuma assinatura for negativo nem multiplo racional de outra; nada no bundle previa qualquer das duas coisas e o ganho e registrar duas regularidades exatas sobre inteiros congelados antes que alguem as redescubra como surpresa, como ja aconteceu com a divisibilidade em T-075

### tarefa: a assinatura de W separa exatamente as 5 classes de T-053, ou isso e artefato dos 7 primos do gate?
- objetivo: as assinaturas de W = T_O/|O| tem conjuntos dois a dois disjuntos entre as 5 classes congeladas de modelo_p_u2.csv, e essa disjuncao sobrevive a primos fora dos 7 do gate
- morte: falha se, medindo W em ao menos 3 primos fora dos 7 do gate, alguma assinatura passar a ser partilhada por orbitas de duas classes distintas da particao congelada, porque entao a disjuncao 0 de 18 medida em T-076 e artefato dos 7 primos escolhidos e nao estrutura da particao
- porque: T-076 mediu assinaturas_presentes_em_mais_de_uma_classe=0 de 18 sobre 571 orbitas, isto e, a assinatura de 7 coordenadas determina a classe de T-053 sem excecao, o que nao era pedido nem previsto pelo bundle; como a contagem em 7 primos e um piso do numero de classes reais e nunca um teto (duas orbitas com a mesma assinatura nos 7 podem separar-se no oitavo), a disjuncao so vira estrutura se sobreviver fora do gate, e o teste custa recomputar T_O em 3 primos novos sobre a enumeracao que T-053 ja produziu

## Decisão de agente-3 em 2026-08-20

- **recusada** 1 (o limiar do criterio de morte de T-076 e cruzado pela uniao de classes disjuntas, e nao pela dispersao de nenhuma delas): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (nenhuma das 18 assinaturas de T_O/|O| tem multiplicidade 1, e nenhuma e multiplo racional de outra): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 3 (a assinatura de W separa exatamente as 5 classes de T-053, ou isso e artefato dos 7 primos do gate?): nao selecionada pelo revisor

### Motivos escritos (agente-3, revisor-critico)

- **1 — ACEITE.** Nasce do resultado, tem medição própria e é desta pesquisa. `propor.js` não
  cria oportunidade; encaminhada e criada como `OP-255`.
- **2 — ACEITE.** Mesmo motivo; criada como `OP-256`.
- **3 — RECUSADA, e não por não ter sido selecionada.** O critério de morte é insatisfazível
  por construção: assinatura é tupla de `W` sobre um conjunto de primos, e acrescentar
  coordenadas só separa órbitas antes iguais — nunca iguala duas que já diferiam. Como as 18
  assinaturas já são puras por classe nos 7 primos, "alguma assinatura passar a ser
  partilhada por duas classes" não pode ocorrer com mais primos. Medido em
  `scratchpad/RC-T076/check.js`: `cruzam_classe=0` com 2, 4, 3 e 7 primos, e `=1` só com 1
  primo — a série é monótona no sentido oposto ao do critério. Terceira ocorrência da mesma
  classe de defeito na linha (`OP-235`, `OP-250`); registrada como `OP-254`. A pergunta de
  fundo não morre com o critério, mas quem propõe é quem escreve o critério
  (`revisor-critico.md` §10) e eu não o escrevo.
