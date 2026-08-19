---
id: bundle:9e45353d-916d-4b53-bb63-959898b03c64:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:9e45353d-916d-4b53-bb63-959898b03c64
---

# Instrucoes

Oportunidade de origem: research/oportunidades/OP-055-recriacao-de-tarefa-zera-o-relogio-de-parada-e-o-gargalo-cri.md (OP-055), congelada em arquivos/.

ESCOPO. Medir se o alarme `fila-parada` de `retrospectiva.js` enxerga o gargalo que OP-055
nomeia — espera acumulada no estado `criada` —, e se alguma coisa no sistema compara a
TENDENCIA entre retrospectivas consecutivas. Nao e para consertar `retrospectiva.js`: o
papel `agente-cientifico` nao edita ferramenta do fluxo. Conserto proposto vai em
`propostas.md`; medida vai em `resultado.md`. Nao promova claim, nao classifique, nao
escreva em `obsidian/` nem em `legacy/`.

O DEFEITO, no enunciado que sera cobrado. `fila-parada` dispara sobre `vazao.paradas`
filtrado por `LIMIARES.horasParadaViva` (72h), que mede horas da tarefa VIVA parada no
estado atual, contadas a partir do ULTIMO evento dela. Cancelar e recriar — T-025..T-031
viraram T-036..T-041 por OP-041 — cria eventos novos e zera esse relogio. Ja a espera
acumulada por estado (`vazao.espera_por_estado`, `vazao.gargalo`) soma passagens e cresceu
193,5h (12/ago) -> 543,9h (13) -> 785h (14) sem disparar nada. Duas medidas do mesmo fato,
e nada compara uma com a outra.

ENTRADAS, todas congeladas em arquivos/ e conferidas por sha256 em prova-contexto.md:

- research/ferramentas/retrospectiva.js — o alarme. `LIMIARES` (linha 48), `medirVazao`
  (linha 82), o achado `fila-parada` (linhas 407-413) e `main` (linha 570);
- research/ferramentas/tarefas.js — a maquina de estados e o log de eventos de onde
  `medirVazao` deriva o relogio: sem ela nao da para afirmar o que a recriacao faz aos
  eventos;
- research/projecoes/retrospectiva-2026-08-12.md ate -2026-08-19.md — SETE projecoes ja
  emitidas. As tres primeiras sao as medicoes que OP-055 cita nominalmente; as quatro
  seguintes existem para que a serie seja lida ate hoje em vez de parar em 14/ago;
- research/oportunidades/OP-055-....md — a oportunidade de origem, com a evidencia nova de
  16/ago (tabela por estado) acrescentada na mesma linha;
- research/oportunidades/OP-188-....md — achado ja aberto sobre o MESMO `main()`: ele emite
  a projecao sem checar o gatilho de melhoria-continua.md e nomeia a saida por data local.
  Esta aqui para que voce nao registre de novo o que ja esta registrado;
- research/oportunidades/OP-191-....md — `regraDoVazio` depende de dois pulsos emitidos a
  mao. Mesmo motivo: fronteira do que ja foi medido por outro;
- research/governanca/protocolos/melhoria-continua.md e pulso-da-pesquisa.md — o laco em
  que este alarme vive (ja no bundle pela varredura normativa).

PERMISSAO DE COMANDO — excecao estreita e deliberada, do diretorio do projeto:

    node research/ferramentas/retrospectiva.js --json true

E SO ESSA FORMA. O criterio de morte manda regenerar a retrospectiva com o historico
ATUAL, e nenhum bundle pode conter o estado vivo da fila de tarefas. Medido nesta montagem,
nao suposto: em `main()` o ramo `if (o.json === "true")` escreve em stdout e da `return 0`
ANTES do `fs.writeFileSync(destino, ...)` da linha 581; rodado aqui as 2026-08-19T23:5xZ, o
sha256 de `research/projecoes/retrospectiva-2026-08-19.md` ficou identico antes e depois
(06dca6eb90b255d3f5002e24163c303d858178836fe33cf1a645a5f418f2597f). Ou seja: `--json true`
LE e nao escreve projecao.

PROIBIDO, e cada um por um motivo concreto: a forma SEM `--json` sobrescreve
`research/projecoes/retrospectiva-<data>.md`, que e escrever em projecao; `--emitir true`
cria oportunidades, que e escrever na fila; e o papel `montador-contexto` §6 proibe
escrever nos dois ao mesmo tempo — a proibicao vale igual para quem executa. Qualquer outra
transicao, promocao ou geracao de projecao esta fora. Dentro de `bundle/arquivos/` voce le
e varre a vontade.

ORDEM DE MEDICAO SUGERIDA:

1. Leia `fila-parada` em `retrospectiva.js` e diga, COM NUMERO DE LINHA, sobre qual campo
   ele filtra e com qual limiar. Ausencia de comparacao entre retrospectivas se demonstra
   com a varredura que voce rodou e a lista de termos que ela cobriu, nao com a impressao
   de nao ter visto.
2. Rode a forma autorizada e registre, do JSON: `vazao.gargalo`, os primeiros itens de
   `vazao.espera_por_estado`, quantas entradas de `vazao.paradas` tem `horas >= 72`, e a
   lista de `achados[].chave`.
3. Monte a serie do gargalo `criada` juntando as sete projecoes congeladas com a medicao do
   passo 2, e diga se ela cresce.
4. Responda ao criterio de morte na forma em que ele foi pre-registrado: com o historico
   atual, ALGUM achado nomeia o gargalo `criada` com a serie crescente? Se nenhum nomear, a
   tarefa NAO falhou — o defeito foi confirmado, e e isso que a entrega afirma. O criterio
   como escrito em OP-055 mede a tarefa DERIVADA (a do conserto), que ainda nao existe.
   Declare essa distincao em vez de a resolver por conta propria.

O QUE ESTE BUNDLE NAO PERMITE MEDIR, e tem de sair declarado como NAO MEDIDO:

- os diretorios `research/tarefas/T-036..T-041/eventos/` NAO estao congelados. A afirmacao
  de OP-055 de que "estao em `criada` com um unico evento cada" nao e verificavel pelo
  bundle. O comando autorizado devolve os agregados de `medirVazao`, nao o log por tarefa:
  use os agregados, e nao substitua o resto por memoria nem por inferencia;
- `AGENTS.md` nao entra em bundle nenhum (nao tem cabecalho e vive na raiz; nenhuma das
  tres rotas de `resolveSources` o alcanca — OP-176, aberta). Ele aparece na instrucao
  herdada apenas como o lembrete de nao promover claim, que voce cumpre nao promovendo.
  Nada em T-047 depende de ler o texto dele;
- `package.json` esta fora de `research/` e de `legacy/` e nao foi congelado. Se voce citar
  o script `npm run research:retrospectiva`, cite como nao conferido pelo bundle.

ESCRITA. Escreva em `research/tarefas/T-047/outbox/` — o diretorio de entrega da tarefa, e
NAO dentro de `bundle/outbox/`, que carrega so a allowlist. Caminho errado e indistinguivel
de outbox vazia (OP-179, aberta). Permitido: `resultado.md`; opcional: `propostas.md`.

CRITERIOS DE ACEITACAO:

1. a entrega declara o que mediu, o que nao mediu, e o limite do que afirma;
2. toda afirmacao sobre o codigo nomeia arquivo e linha; toda afirmacao sobre o estado da
   fila nomeia o comando que a produziu;
3. a serie do gargalo `criada` aparece com um valor por projecao e a fonte de cada valor;
4. as tres nao-medicoes acima aparecem explicitamente como nao medidas.

Fora isso: use somente o bundle, nao escreva fora da outbox, e se faltar contexto registre
a lacuna sem pesquisar por conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
