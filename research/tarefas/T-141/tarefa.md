---
id: T-141
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-141
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 0
criterio_de_morte: (a) RECUPERAR OUTRA COISA: se a decisao for recuperar e algum arquivo recuperado nao bater com o digest que o registro declarava para ele, a tarefa FALHA e nomeia quais — recuperar bytes diferentes dos citados seria pior que nao recuperar, porque a celula passaria a apontar para um arquivo que parece o certo. (b) DECISAO SEM NUMERO: se a entrega recomendar sem trazer as tres contagens — citados, existentes, recuperaveis —, falha. A decisao muda conforme sejam 5 ou 50 artefatos, e recomendar sem contar e opinar. (c) DEIXAR A CELULA MENTINDO: se a decisao for NAO recuperar, a tarefa tem de especificar o que passa a estar escrito nas celulas `Evidencia` afetadas — hoje varias afirmam evidencia regeneravel e isso deixou de ser verdade. Decidir nao recuperar e desfecho legitimo; decidir e deixar o registro afirmando o que nao vale, nao.
criado_em: 2026-09-01T00:28:54.082Z
atualizado_em: 2026-09-02T23:44:17.311Z
---

# T-141 — medir e decidir o destino dos artefatos de codigo que sairam com legacy e que dezenas de claims citam como evidencia

## Objetivo

Decidir o destino dos artefatos de codigo que sairam da arvore com a exclusao de `legacy/` em 2026-08-26 e que dezenas de claims citam como evidencia. Antes da decisao, MEDIR: quantos artefatos distintos o `REGISTRY` cita, quantos existem hoje, e quantos sao recuperaveis do git. E o passo 1 de `PROP-LINGUAGEM-ASERCAO` §9, e a propria proposta declara que **nada anda antes dele** — os quatro passos dependem deste, e nao so o 3 e o 4.

## Instrucoes

ORIGEM: ordem direta do dono em 2026-08-31, sobre o passo 1 de `PROP-LINGUAGEM-ASERCAO`.

O QUE JA ESTA MEDIDO, e nao precisa ser remedido:
- o commit `329f324e` (2026-08-26) removeu **3.697 arquivos** ao excluir `legacy/`;
- `fontes-legadas/` tem **1** arquivo de codigo. Ela preservou as **547 origens DECLARADAS** em
  `research/migracao/propriedade.md`, que sao documentos; codigo nunca esteve declarado, entao
  nao foi copiado — e o `README.md` dela diz exatamente para que serve, sem prometer mais;
- dos **80** claims do `REGISTRY`, **9** citam artefato que existe hoje em disco (`T-139`);
- pelo menos dois sao recuperaveis do git: `git cat-file -e 329f324e^:legacy/brain/codigo/...`
  resolve `auditoria_r_crivo.cpp` e `np_cm_transition.cpp`;
- `auditar-escala.js` **recusa rodar** hoje: "varredura incompleta: raiz resolvida =
  fontes-legadas". A ferramenta que procura artefato citado por claim esta parada pela mesma
  causa.

EMENDA DE 2026-08-31, POSTERIOR A CRIACAO: `OP-545` mediu o que esta tarefa nao sabia, e o numero
muda o peso da decisao. Varrendo `research/revisoes/` e cruzando cada arquivo de codigo citado
com `git ls-files`:

| | quantidade |
|---|--:|
| pareceres FECHADOS (`resolvida` ou `retirada`) | 25 |
| ...que citam arquivo de codigo | 21 |
| **...com pelo menos um arquivo FORA da arvore** | **10 (48%)** |

Nomeados na `OP-545`: `RC-C-020` (`np_cm_transition.cpp`), `RC-C-043`
(`auditoria_r_crivo.cpp`), `RC-C-097` (`algebraic_hierarchy.py`) e `RC-T-032` (os dois primeiros,
pelo caminho antigo).

POR QUE ISSO MUDA ESTA TAREFA, e nao e so contexto: como a tarefa foi escrita, a opcao (b) — nao
recuperar — custava "a linguagem de asercao avalia 5 claims". Com o numero medido, ela custa
tambem **10 pareceres fechados cujo lastro passa a existir so como blob de commit**, isto e,
conferivel por arqueologia e nao por terceiro. A conta da opcao (b) tem de incluir os dois lados,
e antes desta emenda incluia so um.

O QUE CONTINUA VALENDO: consertar esses 10 NAO e desta tarefa. `OP-545` e objeto proprio, com
criterio de morte proprio — ela morre se for medido que nos 10 casos o argumento do parecer se
sustenta SEM rodar o artefato, isto e, se a citacao era ilustrativa e nao load-bearing. Esta
tarefa decide o destino dos ARQUIVOS; aquela decide o que fazer com os PARECERES. Misturar faria
a decisao de arquitetura carregar um conserto de registro.

O QUE FAZER:

1. MEDIR, e as tres contagens sao o insumo da decisao: (i) quantos artefatos DISTINTOS as
celulas `Evidencia` dos 80 claims citam; (ii) quantos existem hoje na arvore; (iii) quantos sao
recuperaveis de `329f324e^`. Reporte a lista dos nao-recuperaveis, se houver — esses nao tem
decisao a tomar, tem perda a registrar.

2. APRESENTAR AS OPCOES, sem prejulgar, com custo e consequencia de cada uma:
   (a) **recuperar para pasta declarada** — e ai decidir QUAL pasta, e se entra no manifesto com
   `origem_legada`/`hash_legado` como as 547, o que a torna permanente pelo mesmo portao que
   `T-136` esta decidindo;
   (b) **nao recuperar** — e ai as celulas afetadas passam a dizer que o artefato vive so no
   historico do git, com o commit nomeado;
   (c) **recuperar so o que algum claim cita** — mais estreito que (a), e provavelmente o mais
   barato, mas exige a contagem do item 1 para saber se a diferenca importa.

3. RECOMENDAR, sustentado pelas contagens, e dizer o que a recomendacao deixa em aberto. A
recomendacao tem de pesar OS DOIS custos da opcao (b), pela emenda acima: quantos claims a
linguagem deixa de avaliar E quantos pareceres fechados ficam sem lastro conferivel. Recomendar
por um lado so foi o defeito que a emenda corrigiu na propria tarefa.

4. NAO EXECUTAR a recuperacao nesta tarefa. Recuperar do git para dentro da arvore e escrita em
superficie que o manifesto confere, e o `hash_legado` de `T-136` esta em decisao paralela —
recuperar antes dela seria criar 40 linhas novas sob uma regra que talvez mude.

ENTRADAS POR CAMINHO: `research/entregas/PROP-LINGUAGEM-ASERCAO.md` §7, §9 e §9.1;
`research/tarefas/T-139/outbox/resultado.md` §3; `fontes-legadas/README.md`;
`research/migracao/propriedade.md`; `research/ferramentas/auditar-escala.js`;
`fontes-legadas/brain/REGISTRY.md` (as celulas `Evidencia`). O commit da exclusao e `329f324e`.

O QUE NAO FAZER: nao consertar os pareceres fechados que se apoiam em artefato ausente — isso e
`PROP-LINGUAGEM-ASERCAO` §9.1 e e objeto proprio, mais estreito e mais urgente, e misturar os
dois faria a decisao de arquitetura carregar um conserto de registro; nao mexer em
`fontes-legadas/`; nao alterar celula do `REGISTRY` nesta tarefa, so especificar o que ela
passaria a dizer; nao decidir o portao de `hash_legado`, que e `T-136`.

CRITERIO DE ACEITACAO: a entrega traz as tres contagens com a lista dos IDs, as tres opcoes com
custo e consequencia, a recomendacao com o que a sustenta — pesando os dois custos da opcao (b)
—, e o texto exato que as celulas `Evidencia` passariam a ter caso a opcao (b) seja escolhida.
