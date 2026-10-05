---
id: T-127
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-127
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: migracao
prioridade: 1
criterio_de_morte: (a) se `node research/ferramentas/migrar.js prepare-claim` abortar para qualquer um dos 8 por motivo que nao seja classificacao ausente, a tarefa FALHA e registra o motivo — porque ai a ferramenta de preparacao tem defeito e preparar a mao seria fabricar artefato de migracao. (b) se, para qualquer um dos 8, a classificacao exigida (`--tipo-enunciado`, `--rigor`, `--originalidade`, `--modos`) nao puder ser derivada do que o `REGISTRY` e os artefatos citados declaram, aquele claim NAO e preparado e entra na entrega como pendencia nomeada, com o que faltou. Preparar 6 e declarar 2 pendentes e desfecho legitimo; preparar 8 inventando classificacao para 2 nao e.
criado_em: 2026-08-31T20:51:14.923Z
atualizado_em: 2026-10-05T16:26:34.332Z
---

# T-127 — preparar dossie para os 8 claims do REGISTRY que nao tem equivalente nenhum em research/evidencias/brain

## Objetivo

Criar dossie preparado para os 8 claims que existem no `REGISTRY` e nao tem NENHUM equivalente em `research/evidencias/brain/`: C-020, C-043, C-044, C-083, C-092, C-093, C-094 e C-112. Sao os que hoje nao aparecem em projecao nenhuma do lado `research/` — nem como transcricao.

## Instrucoes

ORIGEM: ordem do dono em 2026-08-31 ("completar os dossies"). Medido nesta data: o `REGISTRY`
tem 80 claims e `research/evidencias/brain/` tem 70 dossies de claim (mais 13 de retratacao).
A diferenca sao 10, e esta tarefa cobre 8 deles.

OS DOIS QUE FICAM DE FORA, e por que: `C-012` e `C-013` estao sob CONTRADICAO VIVA do proprio
`REGISTRY` — a prosa da fronteira F-02 diz "Claims retratados: C-012, C-013" e a tabela diz
`retracted` e `partial`. Esta registrado em `OP-020` desde 2026-08-12 e o criterio de morte de
la e explicito: escolher entre as duas afirmacoes e revisao cientifica do dono, nao conserto de
registro. Preparar dossie para eles agora transcreveria uma das duas versoes e daria a
aparencia de que a escolha foi feita. NAO os prepare.

FERRAMENTA, um ato so por claim:
`node research/ferramentas/migrar.js prepare-claim --claim C-0XX --tipo-enunciado <t> --rigor <R> --originalidade <o> --modos <m1,m2>`.
Ela le o `REGISTRY`, escreve o dossie em `research/evidencias/brain/C-0XX/evidencia.md`, grava
os tres digests legados e ACRESCENTA a linha em `research/migracao/propriedade.md`. Conferido
em 2026-08-31: a ferramenta funciona (`compare-claim --claim C-097` devolve `ok: true`).

COMO DERIVAR A CLASSIFICACAO, e o limite dela: o vocabulario esta em
`research/taxonomia/enunciados.md` e `research/taxonomia/estados.md`. Derive do que a celula do
`REGISTRY` declara e do artefato que ela cita — nao do que voce acha que o claim deveria ser.
Dois avisos medidos: (1) `C-112` nasceu em 2026-08-21 da divisao de `C-097` e e `no_go`
(barreira espectral para SRGs cospectrais de mesmos parametros), com `depende_de C-097` — o
escopo correto esta na celula, ja corrigido, e e mais estreito que o enunciado antigo;
(2) `C-020` teve a celula `Evidencia` reescrita em 2026-08-21 e o achado 3 de `RC-C-020`
continua de pe: o verbo "governa" afirma causalidade que evidencia de correlacao nao autoriza —
isso limita `estado_epistemico`, e esta escrito na propria celula.

HARNESS, e o limite dele NESTA tarefa: `research/ferramentas/harness/motor.py` confere claim
dando o estado da arte como `corpus` e o claim como `destino`, e `no_verified_path` e candidato
a retratacao. Isso vale, e NAO e desta tarefa: preparar e TRANSCREVER o legado verbatim, e um
veredito do harness nao pode mudar o que se transcreve — mudaria, e ai a fase `preparada`
deixaria de ser verbatim. Se voce rodar por conta propria e der `no_verified_path` em algum dos
8, registre como oportunidade e seja explicito que e relativo ao corpus declarado; a decisao de
retratar e de outro papel, na fase `migrada`.

ENTRADAS POR CAMINHO: `fontes-legadas/brain/REGISTRY.md` (as 8 linhas);
`research/schemas/evidencia.schema.md`; `research/taxonomia/enunciados.md`;
`research/taxonomia/estados.md`; os pareceres `research/revisoes/RC-C-020-*.md` e
`RC-C-043-*.md`, que estao `resolvida` e cujas notas de encerramento dizem o que ficou de pe.

O QUE NAO FAZER: nao preparar `C-012` nem `C-013`; nao mudar fase para `migrada`; nao completar
as 7 secoes (isto e preparacao, e a fase `preparada` e transcricao — completar e o objeto da
tarefa piloto de `C-074`); nao escrever em `fontes-legadas/`; nao promover nem retratar nada.

CRITERIO DE ACEITACAO: a entrega lista, claim a claim, a classificacao escolhida e de ONDE ela
foi derivada; traz a saida de `compare-claim` para cada um dos preparados; nomeia as pendencias
que sobraram; e fecha com `validar.js` passando.
