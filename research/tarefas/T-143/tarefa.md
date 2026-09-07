---
id: T-143
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-143
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: (a) MOVER NUMERO: se qualquer veredito ou contagem mudar de valor, a tarefa FALHA. Isto e `registro`, nao conserto — nada esta errado hoje; o que falta e dizer a natureza de cada campo. (b) ROTULO SEM TRAVA: se a fronteira ficar so como rotulo, sem um teste que CONGELE o conjunto de chaves do bloco auditado, a tarefa falha no proprio objetivo — rotulo que nada verifica e atravessado por descuido pelo proximo campo, e a `PROP-LINGUAGEM-ASERCAO` ja propoe um quarto veredito que tambem le disco. (c) MOTOR CONGELADO TOCADO: se qualquer arquivo sob `research/ferramentas/harness/versoes/` mudar, falha — aquilo e copia com proveniencia e o conserto e no driver.
criado_em: 2026-09-01T00:48:29.574Z
atualizado_em: 2026-09-07T15:05:50.901Z
---

# T-143 — separar no resumo.json o veredito re-derivado pelo auditor do auto-relato do driver, com teste que congela as chaves

## Objetivo

Tornar explicita, no `resumo.json` do harness, a fronteira entre o que o AUDITOR INDEPENDENTE re-derivou e o que o DRIVER auto-relata. Hoje `auditor`, `citacoes` e `numeros` saem lado a lado, com a mesma aparencia e duas naturezas, e nada no artefato diz qual e qual. `OP-546`.

## Instrucoes

ORIGEM: `OP-546`, criada por `RC-PROP-LINGUAGEM-ASERCAO`. Ordem direta do dono em 2026-08-31
para transformar em tarefa.

QUEM NAO DEVE EXECUTAR: eu, arquiteto. As duas conferencias do driver que criam a ambiguidade —
`conferir_citacoes` (`T-135`) e `conferir_numeros` (`T-138`) — foram escritas por mim, e fui eu
que as pendurei no mesmo objeto do veredito auditado. Julgar a fronteira que eu mesmo borrei e o
acumulo de papel que este fluxo existe para impedir.

O QUE ESTA MEDIDO, e `OP-546` traz o mapa das linhas:

| campo de `resumo.json` | quem produz | quem confere |
|---|---|---|
| `auditor` | o auditor independente | re-derivado de `spec.json` e `report.json`, em SUBPROCESSO |
| `citacoes` | o proprio driver | **ninguem** |
| `numeros` | o proprio driver | **ninguem** |

`audita()` recebe APENAS `spec` e `report`. As conferencias da porta leem o DISCO, que o auditor
nao ve — logo sao auto-relato no sentido estrito: verdadeiras, uteis, e nao verificadas por
ninguem que possa discordar. O comentario do proprio `audita()` diz por que e subprocesso e nao
import: *"o auditor tem de poder discordar do motor, e dividir processo com o codigo sob
auditoria e como isso deixa de ser verdade."*

O QUE FAZER:

1. ESCOLHER A FORMA, e justificar a escolha: (i) um campo por veredito declarando a natureza —
`verificado_por: "auditor" | "driver"` —, ou (ii) separacao estrutural em dois blocos no
`resumo.json`. A (ii) e mais dificil de atravessar por descuido; a (i) e menos invasiva para
quem ja le o artefato. Decida com argumento, nao por gosto.

2. O TESTE QUE CONGELA, e ele e a parte que nao pode faltar. O acervo irmao
(`descobrir-algo-novo`) chama isto de **fronteira honesta** e ja aplica a instrumentacao de
custo: tempo de relogio e contagem de operacoes ficam FORA do relatorio auditavel porque o
auditor nao tem como reconferi-los, e vao para artefato separado — com um teste que congela o
conjunto de chaves do relatorio, para a fronteira nao ser cruzada por descuido. Faca o mesmo:
um teste que falhe quando alguem acrescentar chave nova ao bloco auditado sem decidir de que
lado ela fica.

3. NAO MUDAR NENHUM VALOR. Nenhum veredito se move, nenhuma contagem muda. Se a mudanca fizer
algum numero mudar, o ramo (a) do criterio de morte disparou.

POR QUE AGORA, e a janela e estreita: `PROP-LINGUAGEM-ASERCAO` propoe um QUARTO veredito
(`verdadeiro`/`falso` sobre dados), que tambem le disco e tambem ficaria fora do alcance do
auditor. Nomear a distincao antes de acrescentar o terceiro campo do mesmo tipo custa uma linha;
depois custa uma migracao. `OP-546` diz isso e e a razao de ela ser `registro` e nao `defeito`.

ENTRADAS POR CAMINHO: `research/oportunidades/OP-546-*.md`;
`research/ferramentas/harness/motor.py` (`main()` por volta de :528-:552, e `audita()`);
`research/tarefas/T-135/outbox/resultado.md` e `research/tarefas/T-138/outbox/resultado.md`;
`research/entregas/PROP-LINGUAGEM-ASERCAO.md` §3.1 e §8;
`research/ferramentas/harness/PROVENIENCIA.md`.

O QUE NAO FAZER: nao tocar em `versoes/`; nao mexer na semantica de veredito nenhum; nao
acrescentar conferencia nova — esta tarefa ARRUMA a casa, nao aumenta a casa; nao mexer no
dossie de `C-074`, que e `T-137`.

CRITERIO DE ACEITACAO: a entrega mostra o `resumo.json` antes e depois, a forma escolhida com o
argumento, o teste que congela as chaves com a saida dele falhando ao acrescentar chave nova de
proposito, `npm test`, `validar.js`, e a declaracao de que nenhum valor mudou.
