---
id: bundle:a250cc1c-80d2-40f8-afab-08a0466fde13:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:a250cc1c-80d2-40f8-afab-08a0466fde13
---

# Instrucoes

ORIGEM: ordem direta do dono em 2026-08-31, "continue com as validacoes dos claims com harness",
depois de `T-126` estabelecer o procedimento em `C-074`.

O PROCEDIMENTO, ja exercitado e a copiar: `research/tarefas/T-126/outbox/resultado.md` secao 2
traz o `caso.json` completo de `C-074` e a leitura dos vereditos. O motor e
`research/ferramentas/harness/motor.py`, versao `v001-9d1da09bef44`, e roda com
`python research/ferramentas/harness/motor.py <caso>.json --saida <pasta>`. O formato de entrada
esta em `research/schemas/execucao.schema.md` e o exemplo minimo em `.rag/harness-piloto/caso.json`.

O LOTE, e por que este: `C-075` a `C-082` sao o nucleo Paley de F-09 — as formas fechadas, o
algoritmo condicional, os padroes e a lei dimensional. Sao do mesmo tipo de enunciado e do mesmo
lab, entao um veredito destoante dentro do lote e legivel. `C-074` ja foi validado por `T-126`
(`plan_found`, 3 passos, sem passo conjectural) e NAO se refaz.

`C-081` E O CONTROLE NEGATIVO DO LOTE, e ele entra declarado como tal ANTES de rodar. Um lote em
que tudo da `plan_found` nao prova nada: prova que o operador sabe montar corpus que fecha. O
valor dos outros sete depende de o instrumento conseguir dizer NAO em pelo menos um caso cuja
resposta e conhecida por fonte independente — e `C-081` e esse caso, porque o proprio
`REGISTRY` ja o declara com retratacao pendente.

PARA CADA CLAIM: monte o corpus com o estado da arte que o claim declara e os artefatos que a
celula cita, os metodos com `pre`/`efeitos`/`evidencia`, e o destino/criterio com o claim.
Reporte `status`, `termino`, numero de passos, `toca_conjectural` e obstaculos.

AS DUAS CAUTELAS OBRIGATORIAS, de `execucao.schema.md`, e elas vao escritas na entrega:
- `plan_found` sozinho engana: a regra do motor e evidencia NAO-VAZIA, nao evidencia boa. No
  piloto uma corrida fechou por um unico passo `conjectural:`. Declare `toca_conjectural` por
  claim e nomeie os passos quando for verdadeiro;
- `blocking_frontier` vazio NAO e "achei o que falta". O proponente e deterministico, so oferece
  passo que um metodo declarado sustenta, e por isso nunca gera obstaculo.

MAIS UMA, que `RC-T-126` levantou contra a entrega anterior e que esta tarefa tem de encarar em
vez de repetir: o parecer mede que o veredito `plan_found` e invariante ao conteudo declarado
nos efeitos — quem escreve o caso tambem escreve o que o motor aceita. Leia
`research/revisoes/RC-T-126-*.md` ANTES de montar os casos e diga na entrega o que voce fez a
respeito. Se a resposta for "nada, e este e o limite", isso e aceitavel e tem de estar escrito.

FAIXA: os oito sao o alvo. Se o orcamento nao alcancar os oito, DECLARE quantos rodou e quais
ficaram — faixa menor que a declarada nao e defeito; faixa nao declarada e. `C-081` roda
primeiro, porque sem o controle os outros nao sao legiveis.

ENTRADAS POR CAMINHO: `fontes-legadas/brain/REGISTRY.md` (as oito celulas);
`research/tarefas/T-126/outbox/resultado.md`; `research/revisoes/RC-T-126-*.md`;
`research/schemas/execucao.schema.md`; `research/ferramentas/harness/`;
`research/oportunidades/OP-105-*.md` e `OP-106-*.md`, que medem `C-081`;
`research/labs/ramsey-paley-clique/lab.md` e `research/labs/sato-tate-vertical-cliques/lab.md`.

O QUE NAO FAZER: nao retratar nada, nao promover, nao classificar, nao alterar celula do
`REGISTRY`, nao escrever que um claim e falso. `no_verified_path` vira oportunidade com o
`caso.json` junto, para outro ator repetir — nunca vira veredito sobre o mundo.

CRITERIO DE ACEITACAO: a entrega traz a tabela dos vereditos por claim, o `caso.json` de cada um
transcrito ou em anexo regeneravel, o resultado do controle `C-081` em primeiro lugar, o que foi
feito sobre o achado de `RC-T-126`, e a faixa alcancada declarada.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
