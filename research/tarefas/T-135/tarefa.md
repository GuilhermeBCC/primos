---
id: T-135
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-135
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 0
criterio_de_morte: (a) JULGAR SENTIDO: se a conferencia tentar decidir se a LINHA CITADA SUSTENTA o efeito, a tarefa FALHA. Conferir existencia e deterministico e cabe no driver; julgar sentido exige leitor e hoje isso quer dizer modelo de linguagem, com custo e com o corpus exposto. As duas coisas se parecem e sao diferentes, e confundi-las daria ao veredito um lastro que ele nao tem. (b) MOTOR CONGELADO TOCADO: se a mudanca alterar qualquer arquivo sob `research/ferramentas/harness/versoes/`, a tarefa FALHA — aquilo e copia congelada do motor externo e existe para que a entrada de ontem rode no motor de ontem. O conserto e no driver, `motor.py`, que e codigo deste repositorio. (c) SILENCIO: se uma citacao quebrada passar sem erro, ou se a corrida continuar e apenas avisar, falha — o ponto e recusar na porta. Prova exigida: um `caso.json` com citacao para arquivo inexistente e outro com intervalo de linhas fora do arquivo, e os dois recusados.
criado_em: 2026-08-31T22:11:26.602Z
atualizado_em: 2026-08-31T22:17:07.781Z
---

# T-135 — o driver do harness passa a conferir existencia e intervalo de cada citation antes de rodar, e recusa na porta quando quebra

## Objetivo

Fazer o driver do harness CONFERIR cada `citation:` antes de entregar o problema ao motor, em vez de so carrega-la pelo caminho. Hoje um `caso.json` com citacao para linha inexistente, ou para arquivo que nao existe, devolve `plan_found` igual — medido por `T-134` e registrado em `OP-528`. Conferir move o veredito de "cadeia bem formada" para "cadeia bem formada E ancorada".

## Instrucoes

ORIGEM: ordem direta do dono em 2026-08-31, sobre a proposta que `T-134` deixou na outbox.

O QUE JA ESTA MEDIDO, e nao precisa ser remedido:
- `motor.py` compara conjuntos de STRINGS (linhas 216-236: `pre <= afirmado`), o `criterio` da
  entrada vira `success_criteria` e o ultimo metodo tem esse mesmo texto como efeito. Fechar o
  destino e reencontrar a propria frase;
- trocar a forma fechada de `C-074` por uma inventada devolve `plan_found` identico em 3 passos
  — reproduzido duas vezes, por `agente-2` em `RC-T-126` e por mim em `T-134`;
- `motor.py` e codigo DESTE repositorio (o driver). O motor externo congelado vive em
  `research/ferramentas/harness/versoes/<id>/` e NAO se toca. O proprio cabecalho do `motor.py`
  declara essa separacao.

O QUE FAZER:

1. CONFERIR NA PORTA, antes de montar o problema: para cada `evidencia` de cada metodo no
formato `citation:<caminho>#L<a>-L<b>`, verificar que o arquivo existe a partir da raiz do
projeto, que `a >= 1`, que `a <= b`, e que `b` nao passa do numero de linhas do arquivo.
Citacao sem `#L..` confere so a existencia do arquivo. Referencia que nao comece com
`citation:` nao e citacao e passa (ex.: `claim:0`, que o proprio motor gera).

2. RECUSAR, e nao avisar. Citacao quebrada aborta a corrida com a lista do que quebrou e por
que — arquivo ausente, intervalo invertido, linha alem do fim. Avisar e continuar produziria o
`plan_found` que a tarefa existe para impedir.

3. REGISTRAR NA SAIDA quantas citacoes foram conferidas, para que o veredito CARREGUE o fato.
Um `plan_found` que nao diz que as citacoes foram conferidas nao vale mais que o de ontem.

4. DECLARAR O LIMITE, em comentario no codigo e na saida: **conferir existencia nao e conferir
que a linha sustenta o efeito.** O veredito continua invariante a verdade do que se declara, e
quem ler tem de saber disso. Esconder esse limite seria trocar um lastro falso por outro.

5. TESTE, em `research/testes/`: um caso feliz e os dois de recusa exigidos pelo ramo (c).

ENTRADAS POR CAMINHO: `research/ferramentas/harness/motor.py`;
`research/ferramentas/harness/PROVENIENCIA.md`; `research/schemas/execucao.schema.md`;
`research/tarefas/T-134/outbox/resultado.md`; `research/revisoes/RC-T-126-*.md`;
`.rag/harness-piloto/caso.json` como exemplo minimo de entrada.

O QUE NAO FAZER: nao tocar em `versoes/`; nao julgar sentido; nao mudar a semantica do veredito
do motor; nao reescrever o dossie de `C-074`, que e conserto de outra tarefa e de outro ator.

CRITERIO DE ACEITACAO: a entrega mostra o codigo, os dois casos de recusa rodados com a saida
real, o caso feliz declarando quantas citacoes conferiu, `npm test` e `validar.js`, e a
declaracao explicita do que a conferencia NAO garante.
