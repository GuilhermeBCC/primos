---
id: bundle:a352bf0c-ef06-4230-818c-5a367a919f40:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:a352bf0c-ef06-4230-818c-5a367a919f40
---

# Instrucoes

Oportunidade de origem: research/oportunidades/OP-054-gatilho-da-melhoria-continua-nao-pertence-a-escada-do-desper.md (OP-054). Por que vale: A retrospectiva e o pulso da pesquisa são o único laço de melhoria e a única medição de Custo estimado pela oportunidade: Pequeno: uma condição na escada do `despertar.js` — contar tarefas terminais desde o NAO promover claim, nao classificar e nao escrever em obsidian/: a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Com 10+ tarefas terminais acumuladas desde a última retrospectiva, rodar o `despertar.js`: se ele não despachar o papel que executa a retrospectiva, a tarefa derivada falhou. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

ESCOPO. Medir se o gatilho por acumulo do passo 1 de melhoria-continua.md tem, em algum
ponto do sistema, quem o verifique e quem despache o ato. Nao e para executar uma
retrospectiva, nao e para alterar norma, ferramenta ou papel, e nao e para propor conserto
como se fosse achado: proposta vai em propostas.md, medida vai em resultado.md.

ENTRADAS, todas congeladas em arquivos/ e conferidas por sha256 em prova-contexto.md:

- research/governanca/protocolos/melhoria-continua.md — o gatilho, passo 1;
- research/governanca/protocolos/pulso-da-pesquisa.md — o par de mesmo gatilho;
- research/governanca/FLUXO.md e research/governanca/DESPERTAR.md — a escada declarada;
- research/ferramentas/despertar.js — a escada implementada, alvo do criterio de morte;
- research/ferramentas/planejar.js — elo intermediario: ele importa regraDoVazio de
  retrospectiva.js, entao a condicao pode nao estar em despertar.js e ainda assim existir;
- research/ferramentas/retrospectiva.js — a ferramenta que emitiria o ato;
- research/ferramentas/tarefas.js — define os estados terminais que o gatilho conta;
- research/projecoes/retrospectiva-2026-08-12.md ate -2026-08-18.md — seis retrospectivas
  ja emitidas, tipo avaliacao.retrospectiva. Elas sao evidencia direta e ambigua: existir
  uma por dia em seis datas consecutivas e compativel com cadencia de calendario, que e
  exatamente o que o passo 1 proibe. Medir, nao presumir;
- research/oportunidades/OP-054-...md — a oportunidade de origem.

ORDEM DE MEDICAO SUGERIDA, e o primeiro passo nao e opcional:

1. Estabeleca o MARCO. O gatilho conta acumulo *desde a ultima retrospectiva*, e a mais
   recente congelada aqui e de 2026-08-18. Se o acumulo desde o marco for menor que 10, a
   premissa do criterio de morte nao esta satisfeita neste instante, e isso e resultado a
   declarar — nao motivo para forcar a medicao nem para inventar outro marco.
2. Leia a escada em despertar.js e diga, com numero de linha, se existe condicao que
   despache retrospectiva. Ausencia se demonstra com a varredura que voce rodou e a lista
   de termos que ela cobriu, nao com a impressao de nao ter visto.
3. Repita em planejar.js e em FLUXO.md. Uma condicao que exista em planejar.js e nao em
   despertar.js muda a resposta do objetivo e tem de aparecer na entrega.

PERMISSAO DE COMANDO — excecao estreita e deliberada. O criterio de morte manda RODAR o
despertar.js, e nenhum bundle pode conter o estado vivo da fila. Voce esta autorizado a
executar, do diretorio do projeto, apenas esta forma:

    node research/ferramentas/despertar.js --ator <seu ator>

SEM `--reservar`. Medido nesta montagem: os dois ramos que mudam estado em despertar.js
estao ambos condicionados a `options.reservar` (linhas 511 e 514), e o comentario da linha
506 declara a intencao — "um despertar de inspecao nao deve mexer no estado". A forma
acima le e imprime. Qualquer outro comando de escrita, transicao, promocao ou geracao de
projecao esta fora, e `--reservar` em particular pegaria uma ordem que nao e sua.
Voce pode ler e varrer livremente os arquivos DENTRO de bundle/arquivos/.

O QUE ESTE BUNDLE NAO PERMITE MEDIR. O objetivo de T-046 afirma tambem que "a tabela de
comandos de AGENTS.md secao 3 nao lista o comando". AGENTS.md nao pode ser congelado por
nenhuma das tres rotas do resolvedor — nao tem cabecalho e vive na raiz — e por isso consta
na tabela de Referencias nao resolvidas, nao omitida. OP-176 registra o defeito e segue
aberta. Declare essa metade como NAO MEDIDA. Nao a substitua por leitura de memoria nem
por inferencia a partir do que o bundle contem.

CRITERIO DE MORTE, pre-registrado e repetido aqui na forma em que sera cobrado: com 10+
tarefas terminais acumuladas desde a ultima retrospectiva, rodar o despertar.js; se ele
nao despachar o papel que executa a retrospectiva, a tarefa derivada falhou. Uma tentativa,
nao varias: o objeto e uma condicao de codigo, e reexecutar nao muda leitura de fonte
congelada.

CRITERIOS DE ACEITACAO:

1. a entrega declara o que mediu, o que nao mediu, e o limite do que afirma;
2. toda afirmacao sobre o repositorio nomeia o comando que a produziu;
3. o marco do passo 1 aparece com a data e a contagem que o sustentam;
4. a metade AGENTS.md aparece explicitamente como nao medida.

Fora isso: use somente o bundle, nao escreva fora da outbox, e se faltar contexto registre
a lacuna sem pesquisar por conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
