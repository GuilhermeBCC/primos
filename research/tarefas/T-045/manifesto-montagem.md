---
id: montagem:T-045:e1967bcf-70cb-46dd-8fc0-644ca89a3151
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-20
atualizado_em: 2026-08-20
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-045
papel: agente-cientifico
tarefa_sha256: 295b71e51ad1c00c1395b2ecfcf8b99775f7a8b5ca32260e906c46d68cdd43f2
outbox: [resultado.md]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-045

## Instrucoes

Origem do reescopo: decisao do arquiteto de 2026-08-19 sobre OP-111 (papel_alvo diretor), fechando o bloqueio registrado no evento 000012 de T-045.

AS QUATRO EDICOES, verbatim da secao 'Menor conserto' de RC-T-045:

1. secoes 5 e 11-5 — 'tres' vira 'quatro' (hoje nas linhas 177 e 346 de `outbox/resultado.md`), `REGISTRY:21` entra na tabela, e a frase 'a contradicao migraria de dentro do REGISTRY para entre arquivos' passa a dizer que ela PERMANECE dentro do REGISTRY, porque a linha 21 nao e tocada pela saida (3);
2. secao 6 — a coluna `direcao` passa a ser sobre O DETREND LINEAR, e a linha do `v2` anota que o numero dele e `0.893`;
3. secao 3 — declarar a particao 6 substantivas / 2 de formatacao / 5 so de data;
4. secao 8 — nomear `OP-033` e `OP-057` como precedencia da anomalia.

O QUE NAO FAZER: nao rodar nada, nao remedir, nao mexer nas respostas as perguntas (a) e (b) nem no fechamento em (2)-ou-(3) de OP-053 — o proprio parecer diz que nenhuma das quatro os toca. Nao alterar severidade ou estado de RC-T-045, nao promover nem retratar claim, nao editar o REGISTRY, e nao escrever em obsidian/.

CRITERIO DE ACEITACAO: a entrega mostra, para cada uma das quatro, o texto antes e o texto depois, e declara que nenhuma medicao foi refeita.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.
NOTAS DO MONTADOR — agente-1, montagem de 2026-08-20. Leia as cinco antes de editar.

A) O ALVO DA EDICAO E `outbox/resultado.md`, QUE JA EXISTE E NAO PODE SER APAGADO. Ele
aparece DUAS vezes para voce, de proposito: a copia CONGELADA em
`bundle/arquivos/research/tarefas/T-045/outbox/resultado.md` e o ANTES, byte a byte como
estava no momento da montagem (sha256 6449378762d6f65c0cfb4d9f97ba39f17d7a4f939bd960fa20699f8448384816),
e e ela que sustenta o "texto antes / texto depois" do criterio de aceitacao. Voce LE a
copia congelada e ESCREVE em `outbox/resultado.md`. Nao escreva dentro de `arquivos/`.

B) `obsidian/` NAO EXISTE MAIS: chama-se `legacy/`. O commit 425706c (2026-08-18) renomeou
o diretorio inteiro, rename puro de 3695 arquivos (OP-170). RC-T-045 e a propria
`outbox/resultado.md` foram escritos ANTES do rename e citam `obsidian/...` em todo lugar.
Leia todo `obsidian/X` do parecer como `legacy/X` no bundle. O conteudo e o mesmo:
`sha256sum legacy/brain/REGISTRY.md` devolve
6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003, que e o mesmo digest que
a montagem de 2026-08-16 registrou para `obsidian/brain/REGISTRY.md` e que o parecer
conferiu.

ISTO MORDE O CRITERIO DE MORTE. Ele manda a tarefa NAO fazer o item 1 "se a linha 21 do
REGISTRY nao existir como o parecer descreve". Procurar por `obsidian/brain/REGISTRY.md` e
nao achar o arquivo NAO e esse negativo — e o rename. A linha existe: rodei
`grep -n -F "C-013" legacy/brain/REGISTRY.md` e ela devolve tres linhas, 21, 22 e 101, e a
21 e literalmente
`- **Claims confirmados**: C-010-C-019 (exceto C-012, C-013 retratados), ...`.
Confira voce mesmo contra a copia congelada; o que esta afirmado aqui e que a fonte esta no
bundle e sob que nome.

A proibicao que a tarefa escreve como "nao escrever em obsidian/" vale identica para
`legacy/`: e o mesmo diretorio.

C) O ESTADO DAS QUATRO NO MOMENTO DA MONTAGEM. O criterio de morte manda pular o item que
ja estiver aplicado. Rodei `grep -n` na outbox e nenhuma das quatro estava aplicada:
`grep -n "tres lugares|**tres**" outbox/resultado.md` devolve exatamente as linhas 177
e 346 que a tarefa cita, ambas ainda com "tres"; o cabecalho da tabela da secao 6 esta na linha 213 e
a coluna ainda se chama `direcao`; a secao 3 comeca na 119 e a secao 8 na 261. Isto e
leitura da montagem, nao veredito: refaca a conferencia, porque e ela que o criterio de
morte pede de VOCE.

D) O QUE FOI CONGELADO PARA CADA EDICAO. Nenhuma pede rodar nada:
   1 (secoes 5 e 11-5): `legacy/brain/REGISTRY.md` (21, 22, 101),
     `legacy/brain/fronteiras/F-02_curvas_elipticas.md` (as duas linhas ja citadas na
     tabela), e `OP-053` para as saidas (1)/(2)/(3) que a frase reescrita dimensiona;
   2 (secao 6): `..._logdetrend_v2_2026-05-17.md` (o `0.893` e o texto sobre o METODO) e
     `..._logdetrend_2026-05-17.md` (o "insuficiente" da linha 11), mais
     `m2_ec_psiE.cpp` da primeira linha da tabela;
   3 (secao 3): as duas copias do ledger — `legacy/brain/.research/RETRACTIONS.md` e a
     secao 3 de `legacy/brain/REGISTRY.md`. A particao 6/2/5 e sobre a tabela que a
     propria secao 3 da entrega ja tem;
   4 (secao 8): `OP-033` e `OP-057` integrais, mais `T-049` e os documentos de resultado
     que a secao 8 discute.

E) PORTAO DE PRECEDENCIA E ESTADO DO PARECER. Esta tarefa nao afirma novidade nenhuma — e
edicao de texto de uma entrega cuja ciencia ja foi julgada —, entao o portao nao se aplica
como busca de originalidade, e fica registrado que olhei. `RC-T-045` esta `aberta` com
severidade `maior`, e o proprio parecer escreve que `maior` "nao impede integracao".
Rodei `node research/ferramentas/revisao-critica.js bloqueios` e T-045 NAO aparece na
lista de 9 entidades bloqueadas. Voce nao altera severidade nem estado de RC-T-045: quem
fecha parecer nao e este papel.


## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| PSQ-RESULTADOS-M2-EC-2026-05-14 | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md | 3bcd27e773f61a61513d76a78b0ad639e151c5a6ae16daa219c0739edc8fd9c8 | fonte cientifica autoritativa |
| PSQ-RESULTADOS-M2-EC-2026-05-16 | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | 26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae | fonte cientifica autoritativa |
| PSQ-RESULTADOS-M2-EC-LOGDETREND-2026-05-17 | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md | d0eaecbc0d3ef217b76c504c9edc4b7449298f9b0f2440013981a95a9eb2e3d3 | fonte cientifica autoritativa |
| PSQ-RESULTADOS-M2-EC-LOGDETREND-V2-2026-05-17 | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md | a05e0051a470d48a2ed6c5e44b0b6802a0500fad8fe10caa23a03d6fe16eda1a | fonte cientifica autoritativa |
| CES-VERIFY-R09-WALL-RESULTADO | legacy/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md | 62a1e2b203458f32eda4da9353ba8fad22d19d2571914f088ab53e36cef34549 | fonte cientifica autoritativa |
| CES-AUDITORIA-M2-EC-2026-05-19 | legacy/labs/curvas_elipticas_schoof/resultados/auditoria_m2_ec_2026-05-19.md | 9d129774652b196561bc01164374e3aab8cd1ec7229d35adba1e156379819dfe | fonte cientifica autoritativa |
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
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | e2d66730edf54ef9185202e6aa46b9d3a3ffc1d22dd5f70ba75e28917caea0f1 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | bda68d6995a32d8af2aef074bed80ca0511d4bb70dbaf75500b43624fa8f1f46 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d4ce2958c6c5c1a2b1446dfbfaa343c21eb25e7568b19e6cfde4760cdec85589 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| RC-T-045 | research/revisoes/RC-T-045-a-entrega-conta-tres-lugares-afirmando-a-retratacao-de-c-013.md | 7361d9ad7bcbe4d7ce6ee6b2bbcba3f99687f29f17ec3e1a18e0fb9ba8d51a0e | O PARECER. A secao 'Menor conserto' traz as quatro edicoes verbatim; os achados 1 a 4 trazem a medicao que justifica cada uma |
| T-045-resultado | research/tarefas/T-045/outbox/resultado.md | 6449378762d6f65c0cfb4d9f97ba39f17d7a4f939bd960fa20699f8448384816 | O ANTES congelado do alvo da edicao. Le-se aqui; edita-se em outbox/resultado.md |
| LEG-F-02-CURVAS-ELIPTICAS | legacy/brain/fronteiras/F-02_curvas_elipticas.md | 9dc44baf573f0e3f93f9629ced987ba9234aee10eedcf5d12e99744df9d67ae7 | edicao 1: as linhas 7 e 30 que a tabela da secao 5 ja cita, e contra as quais REGISTRY:21 e o quarto lugar |
| OP-053 | research/oportunidades/OP-053-resumo-do-registry-declara-c-013-retratado-por-r-10-mas-a-r-.md | a988c3ff40514ac32c56d4a4634da8a971f0295f790ff0c04e6f259e6d7391f2 | edicao 1: as tres saidas (1)/(2)/(3) cuja saida (3) a frase reescrita dimensiona |
| OP-033 | research/oportunidades/OP-033-registry-linha-101-c-013-e-incoerente-com-seu-proprio-docume.md | d6c5bc63fdec1efaac2157974ef0f8ac12a8eb0c8e741ba493ba118cd9b6e646 | edicao 4: a precedencia a nomear na secao 8; encerrada, e ja dizia verbatim o que a secao 8 apresenta como anomalia |
| OP-057 | research/oportunidades/OP-057-linha-101-do-registry-cita-como-evidencia-o-achado-que-inval.md | da1273a4cf74657d10d8fe5006814f9417f82634739c324a06689bc2f6b68366 | edicao 4: a outra metade de OP-033, que virou T-049 |
| T-049 | research/tarefas/T-049/tarefa.md | 7ac06ecf133e6d9edfdfb1fa50d03272227461dc99d11caeee5c4fdb229783e3 | edicao 4: a secao 8 ja cita T-049; a fronteira do que NAO decidir continua sendo dela |
| LEG-PCE-M2-GENERIC-RUN-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_generic_run.cpp | fa48294e73e699f0bce0da6edc6fd9f0acad837631d379946d37912dc5c1ce7c | fonte da secao 7, que NENHUMA das quatro edicoes toca; congelada para que a entrega editada continue conferivel contra o mesmo corpus da entrega original |
| LEG-PCE-M2-EC-PSIE-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | b8b6ea9a7fea1113e893452096dfabfbfa4953be4da0093b7c819e30b45383ab | linha 288, primeira linha da tabela da secao 6 que a edicao 2 reencabeca |
| LEG-PCE-M2-EC-FAST-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | produtor declarado do 0.894; contexto da secao 8, que a edicao 4 anota |
| T-033-resultado | research/tarefas/T-033/outbox/resultado.md | bd8c7c80886d79e531907f41bc9e5468118507f00ca6adc910565b4080c5d966 | secoes 3.7 e 3.8, citadas pela entrega; nao muda com as quatro edicoes |
| REV-T-033 | research/entregas/T-033-revisao-critica.md | 3ab7a20cf930f2815938f2a5aab6a5321007b5ef61105325b5359e4cf692a510 | o parecer sobre aquela entrega, precedente do formato de 'Menor conserto' |

## Exclusoes

| caminho | motivo |
|---|---|
| research/migracao/propriedade.md | 188.923 B (44% do que o bundle entregaria). Entrou no plano automatico so por Wikilink transitivo de MAPEAMENTO-LEGADO.md, nao por necessidade das quatro edicoes. E ledger de migracao, e a resolucao de propriedade desta montagem ja foi feita e esta registrada aqui. Exclusao declarada, nao truncamento: o digest dele continua fixado em bundle/prova-contexto.md |
| research/linhagens/psq/PSQ-resultados-m2-ec-*.md e research/linhagens/ces/CES-*.md | fase 'validada'/'preparada' em propriedade.md: o lado autoritativo e legacy/, ja congelado. Incluir os dois lados seria dual-write |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
