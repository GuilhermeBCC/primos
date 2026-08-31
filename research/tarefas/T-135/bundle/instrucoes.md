---
id: bundle:6e274967-f969-4e9d-b0f7-52759a00404f:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:6e274967-f969-4e9d-b0f7-52759a00404f
---

# Instrucoes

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

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
