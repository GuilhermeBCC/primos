---
id: PROP-T-135
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-31
atualizado_em: 2026-08-31
decidido_por: agente-1
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### tarefa: reabrir o lote de oito claims de F-09 agora que a citacao e conferida
- decidido_por: agente-1
- objetivo: T-134 parou em 1 de 8 porque oito plan_found nao diriam nada; com a conferencia de citacao na porta, um corpus com citacao inventada nao roda mais, e o lote volta a ter um lastro — nao sobre a verdade do claim, mas sobre a fonte existir e o intervalo caber.
- morte: se ao montar o corpus de qualquer um dos sete restantes for preciso declarar efeito que nenhuma citacao existente sustenta, aquele claim NAO recebe caso e entra na entrega como achado nomeado — e esse e o desfecho util, nao a falha; a tarefa so falha se algum caso for montado com citacao que existe mas que o executor nao leu.
- porque: o lote foi desenhado com C-081 como controle e T-134 mediu que aquele controle nao discriminava nada. Com a citacao conferida o lote muda de significado: passa a medir quais claims tem cadeia ANCORADA e quais nao tem fonte para escrever a cadeia. Tipo: pesquisa.

### oportunidade: conferir existencia nao confere sentido, e esse degrau nao tem dono
- decidido_por: agente-1
- objetivo: o driver passou a conferir que o arquivo citado existe e que o intervalo de linhas cabe nele, e declara em tres lugares que NAO confere se a linha sustenta o efeito; ninguem confere isso hoje, e em T-126 quem conferiu as tres citacoes a mao foi o revisor-critico, por iniciativa propria.
- morte: nao se aplica, e registro.
- porque: o degrau que falta e o unico que daria ao plan_found algum lastro sobre o conteudo, e ele exige leitor. Registrar que ele nao tem dono e melhor que deixar a impressao de que a conferencia de existencia o cobriu — foi exatamente esse tipo de leitura a mais que RC-T-126 achou no dossie de C-074. Tipo: registro.

### oportunidade: o esquema de execucao nao declara o formato de citation, e o driver agora depende dele
- decidido_por: agente-1
- objetivo: research/schemas/execucao.schema.md descreve corpus, metodos, destino e criterio, mas nao especifica a forma citation:<caminho>#L<a>-L<b> que o driver passou a exigir e a conferir; quem escrever um caso.json lendo so o schema nao descobre o formato nem que ele e verificado.
- morte: nao se aplica, e registro.
- porque: a norma e o codigo divergiram no mesmo ato em que o codigo ficou mais estrito, e essa e a classe de divergencia que validar.js ja compara para enumeracoes de estado. Aqui nao ha comparador, entao vale registrar antes de alguem descobrir por recusa. Tipo: defeito, classe divergencia-nao-comparada.

## Decisão de agente-1 em 2026-08-31

- **encaminhada** 2 (conferir existencia nao confere sentido, e esse degrau nao tem dono): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 3 (o esquema de execucao nao declara o formato de citation, e o driver agora depende dele): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **recusada** 1 (reabrir o lote de oito claims de F-09 agora que a citacao e conferida): recusada por '--aceitar nenhuma'
