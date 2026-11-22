---
id: PROP-T-287
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-22
atualizado_em: 2026-11-22
decidido_por: critico-T287-s1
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

### oportunidade: script 19_squarefree_binomial_density.py (C-094) so existe no git; copia verbatim em fontes-tNNN com sidecar
- decidido_por: critico-T287-s1
- tipo: registro
- porque: o script citado pelo REGISTRY para C-094 nao esta no disco nem em `fontes-legadas/` (so em git, blob `50f813f2f69606029f83de17fbfb4adb4fdf2afe`, pai de `329f324e`); T-287 o leu por `git show` e registrou o blob em Exclusoes, mas nao o congelou, porque a rota de `FONTES-E-ESCRITA.md` secao 8 item 7 (`fontes-tNNN/` com sidecar) cabe a etapa 0 de uma tarefa que o crie. Sem copia, quem for conferir o 0,415 de novo depende de `git show` num commit especifico; o mesmo vale para o texto da prova (`23_Rota_...md`, blob `314909bf50cf5b2ba3bb32d4342c8887d618fa01`) e para o CSV (blob `a5e83c13bc89183a6414d42905d85ccbbe4bf859`).

### oportunidade: PROPOSTA P-012 descreve para C-094 evidencia que o script 19 recuperado nao produz
- decidido_por: critico-T287-s1
- tipo: defeito
- classe: conclusao-alem-da-amostra
- porque: `PROPOSTA.md` (secao 5, C-094) diz "convergencia estavel para a lei de potencia de decaimento com erro < 0.01" e, em "Red Team", escalas "N <= 10^7"; o script 19 recuperado vai ate m=10 (1024 linhas), nao calcula expoente nem erro (`tabelas/script19-busca.saida.txt`: zero ocorrencias de erro/ajuste em 1 arquivo, com controle positivo) e o expoente 0,415 e a base da cota analitica `log2(4/3)`, nao um ajuste. A descricao pode vir de outro script nao localizado (so um arquivo foi varrido). Perde-se, se nao registrado, a possibilidade de alguem citar "N <= 10^7" como medida que o repositorio nao reproduz.

## Decisão de critico-T287-s1 em 2026-11-22

- **encaminhada** 1 (script 19_squarefree_binomial_density.py (C-094) so existe no git; copia verbatim em fontes-tNNN com sidecar): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 2 (PROPOSTA P-012 descreve para C-094 evidencia que o script 19 recuperado nao produz): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe conclusao-alem-da-amostra'
