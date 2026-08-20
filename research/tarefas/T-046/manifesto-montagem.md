---
id: montagem:T-046:1243f962-9249-454c-ba3a-6cb4b13cd556
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-20
atualizado_em: 2026-08-20
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-046
papel: agente-cientifico
tarefa_sha256: 41f539ace092208db7741c6d5e2b881d63d12e33705ee323d3b819efdf273079
outbox: [resultado.md]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-046

## Instrucoes

Origem do reescopo: decisao do arquiteto de 2026-08-19 (evento 000013), no mesmo dia em que
a causa do bloqueio foi consertada na maquina. T-046 e a ultima tarefa parada pela serie
OP-083/OP-111/OP-155/OP-169/OP-211.

ESCOPO. Duas edicoes de texto em `outbox/resultado.md`, e nada mais. A ciencia de T-046 esta
feita e o merito julgado: RC-T-046 e `maior` e diz por escrito que nenhuma das 8 medicoes da
secao 8 precisa mudar e que a hipotese continua apoiada. Esta rodada nao mede, nao roda
comando nenhum e nao rejulga nada.

AS DUAS EDICOES, na forma em que a `tarefa.md` as fixou:

1. `outbox/resultado.md` secao 7 (hoje a linha 226, `Estado de execucao: passou`) — trocar
   por: criterio de morte inaplicavel nesta rodada — antecedente nao estabelecida (secao 2),
   polaridade do consequente contestada (secao 6);
2. `outbox/resultado.md` secao 3 (hoje a linha 117, `6 papeis distintos`, com 7 nomes na
   propria frase) — `6 papeis` vira `7 papeis`.

O parecer marca a segunda como opcional; a ordem manda fazer as duas, porque o evento de
devolucao 000010 pediu as duas e a contagem esta errada por leitura direta da propria frase.

CONFLITO REGISTRADO NA MONTAGEM, ponto 1 — a frase da edicao 1 aparece em TRES redacoes
diferentes nas fontes congeladas, e elas nao sao byte-identicas:

- `arquivos/research/revisoes/RC-T-046-...md`, Achado 1, "Menor conserto": *"criterio de
  morte inaplicavel nesta rodada: a antecedente '10+ terminais desde o marco' nao foi
  estabelecida (§2) e a polaridade do consequente esta contestada (§6); o veredito de
  execucao fica com o revisor"*;
- o mesmo arquivo, secao final "## Menor conserto": *"criterio de morte inaplicavel nesta
  rodada — antecedente nao estabelecida (§2), polaridade do consequente contestada (§6)"*;
- `arquivos/research/tarefas/T-046/eventos/000010-tarefa-transicao.md`, campo `motivo`:
  *"criterio de morte inaplicavel nesta rodada: antecedente 10+ terminais desde o marco nao
  estabelecida (secao 2), polaridade do consequente contestada (secao 6)"*.

As tres dizem a mesma coisa e diferem so em verbosidade e pontuacao. A ordem ja arbitrou: a
`tarefa.md` fixou a segunda (a da secao final do parecer), com `secao` por extenso no lugar
de `§`. USE A STRING DA `tarefa.md`, verbatim. Nao escolha outra e nao componha uma quarta.
Este conflito esta declarado aqui de proposito: ele nao bloqueia a montagem porque a ordem o
resolve, mas nao pode ser descoberto pelo executor como se fosse ambiguidade viva.

CONFLITO REGISTRADO NA MONTAGEM, ponto 2 — a ordem nao cobre o resto do marcador da linha
226. Hoje ele e, integralmente (linhas 226-227 do alvo vivo):

    - **Estado de execucao: `passou`.** Significa apenas que a execucao satisfez o criterio
      pre-registrado de §1 — nao e hipotese provada nem claim confirmado.

A oracao "Significa apenas que a execucao satisfez o criterio pre-registrado de §1" existe
para glosar a palavra `passou`. Trocada a cabeca do marcador, ela passa a glosar uma
afirmacao que o texto nao faz mais. O parecer diz "Uma linha. Nada mais no documento muda", e
a ordem repete a troca de uma linha; nenhum dos dois enuncia o que fazer com a oracao
seguinte. Isso e lacuna da ordem, nao decisao sua para tomar em silencio: aplique a troca que
a ordem prescreve e DECLARE a pendencia na entrega (ou registre-a em `outbox/propostas.md`).
Nao reescreva o paragrafo por conta propria e nao use a lacuna como porta para remedir
qualquer coisa.

ENTRADAS, congeladas em `arquivos/` e conferidas por sha256 em `prova-contexto.md`:

- `research/revisoes/RC-T-046-...md` — o parecer, fonte verbatim das duas edicoes;
- `research/tarefas/T-046/outbox/resultado.md` — ESTADO CONGELADO do alvo no instante da
  montagem, sha256 6e21c913e29b5b9bf045eb7eb8807b4f7de3d6e49f807371cf33c259b86104f6. E
  referencia de leitura, para voce citar o "antes" sem depender de memoria. O ALVO DA EDICAO
  e o arquivo VIVO em `outbox/resultado.md`, fora do bundle. Se os dois divergirem, alguem
  mexeu no alvo depois da montagem: pare e registre, nao concilie;
- `research/tarefas/T-046/eventos/000010-tarefa-transicao.md` — a devolucao por defeito
  formal que prescreveu as duas edicoes, e a unica fonte que justifica fazer tambem a
  segunda, que o parecer marca como opcional.

O contexto normativo padrao (MANIFESTO, taxonomias, schemas, protocolos, papeis, propriedade)
entra pela rota automatica e esta na tabela de Arquivos.

SAIDAS. `outbox/resultado.md` (obrigatoria, editada in loco) e `outbox/propostas.md`
(opcional). Nada fora da outbox.

PERMISSOES. Leitura livre dentro de `bundle/arquivos/`. Edicao de texto no alvo vivo
`outbox/resultado.md`. NENHUM comando de medicao, de execucao, de transicao, de promocao ou
de geracao de projecao esta autorizado nesta rodada — o escopo e textual e nao ha criterio
que dependa de rodar coisa alguma.

O QUE NAO FAZER: nao remedir as 8 medicoes da secao 8; nao rodar nada; nao mexer na hipotese
nem no veredito; nao alterar severidade ou estado de RC-T-046; nao reabrir as quatro
propostas ja decididas por agente-1 (OP-188 a OP-191); nao promover claim; nao escrever em
`obsidian/` nem em `legacy/`.

CRITERIO DE MORTE, pre-registrado e repetido aqui na forma em que sera cobrado: reler
`outbox/resultado.md` contra RC-T-046 ANTES de editar. Se a linha 226 ja nao disser
`Estado de execucao: passou`, ou se a frase da linha 117 nao listar 7 nomes, aquele item nao
se faz e a tarefa REGISTRA A DIVERGENCIA em vez de editar. Verificado na montagem: as duas
condicoes estao satisfeitas neste instante (linha 226 = "- **Estado de execucao: `passou`.**
Significa apenas que a execucao satisfez o criterio"; linhas 117-119 listam `revisor-critico`,
`revisor-integrador`, o papel escrito na tarefa, `montador-contexto`, `diretor`, `curador`,
`planejador` = 7 nomes). Confira voce mesmo assim mesmo: o alvo e vivo.

Sem modelo nulo nesta rodada, e a ausencia e deliberada: nao ha estatistica candidata, nao ha
hipotese nova e nao ha medicao. O §4 do papel montador-contexto so exige nulo quando a tarefa
propoe estatistica; esta nao propoe.

PORTAO DE PRECEDENCIA. Nao se aplica por ausencia de novidade: a tarefa nao afirma resultado
novo, nao introduz constante nem termo tecnico novo, e nao toca enunciado de claim. Fica
registrado que a montagem olhou e concluiu isso, e nao que deixou de olhar.

CRITERIO DE ACEITACAO: a entrega mostra as duas linhas ANTES e DEPOIS, verbatim, e declara
explicitamente que nenhuma medicao foi refeita e que nenhum comando foi executado. A pendencia
do ponto 2 acima aparece declarada, resolvida ou nao.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 66a2fc0d49eca0ff1044cb763f7f240fbc4e929ec5138ff223935dcad9562864 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 7d48ba5dcc613a7e44342ae89e4d8f56b92d2254e5de90b935cf7866b6f3d4ff | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | efe2bff40086d9312a1d738f4ad499511d849bc53113ee449210d07e53a26aea | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | bda68d6995a32d8af2aef074bed80ca0511d4bb70dbaf75500b43624fa8f1f46 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 6107f18ff7e9f251bfda77aab1bdd6710c756fa4625070c65fc77d3ae940ab92 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 4e115eae6c177ec711ae809634e3706345c22d245834b12510ea4b912a909e1a | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| RC-T-046 | research/revisoes/RC-T-046-res-t-046-classifica-passou-contra-um-criterio-cuja-premissa.md | dc393eb542b40ee79d484994d68dcd64e73fa783d0b4df49d14d98ebd33605be | parecer de merito; fonte verbatim das duas edicoes prescritas |
| RES-T-046 | research/tarefas/T-046/outbox/resultado.md | 6e21c913e29b5b9bf045eb7eb8807b4f7de3d6e49f807371cf33c259b86104f6 | estado congelado do alvo no instante da montagem; o alvo da edicao e o arquivo VIVO em outbox/, nao esta copia |
| 445c9aa6-c5ad-49e2-bcfb-bbaa7405a142 | research/tarefas/T-046/eventos/000010-tarefa-transicao.md | ca754e73c15b6ccb7ff9f27fdbd67aa20d71b68ea0fead18dee6a06efb1d3e7c | devolucao por defeito formal que prescreveu as duas edicoes; unica fonte que justifica fazer tambem a segunda |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/despertar.js | fonte de medicao da rodada anterior. Excluida POR ESCOPO, nao por limite de bytes: a ordem proibe remedir as 8 medicoes da secao 8, e congelar de novo o objeto medido convida exatamente o que a ordem proibe. RC-T-046 ja confirmou aquelas medicoes contra esta mesma fonte. |
| research/ferramentas/planejar.js | idem despertar.js: objeto da medicao ja julgada, fora do escopo textual desta rodada. |
| research/ferramentas/retrospectiva.js | idem despertar.js. |
| research/ferramentas/tarefas.js | idem despertar.js. |
| research/projecoes/retrospectiva-2026-08-12.md ate -2026-08-18.md (6 arquivos) | evidencia de cadencia da rodada anterior; nao ha medicao nesta rodada que as consulte. |
| research/oportunidades/OP-054-gatilho-da-melhoria-continua-nao-pertence-a-escada-do-desper.md | oportunidade de origem do escopo ANTIGO. O escopo vigente vem do evento 000013 (reescopo do arquiteto) e de RC-T-046, ambos congelados. |
| research/oportunidades/OP-211-*.md | achado que causou o bloqueio; ja consertado na maquina segundo o evento 000013. Nao e entrada de nenhuma das duas edicoes. |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
