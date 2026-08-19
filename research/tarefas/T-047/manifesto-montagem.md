---
id: montagem:T-047:ba34cadd-a0ca-41de-a493-9115f3087147
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-19
atualizado_em: 2026-08-19
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-047
papel: agente-cientifico
tarefa_sha256: 932ec43bc6113283e513d567d37c2d237f029e9607646438e5101152061e09ea
outbox: [resultado.md]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-047

## Instrucoes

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
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 4e115eae6c177ec711ae809634e3706345c22d245834b12510ea4b912a909e1a | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | a0f8f83fa3dd06c4c8d58d85b7b6356dc80095df283698317649d85e511e588f | o alarme: LIMIARES l.48, medirVazao l.82, achado fila-parada l.407-413, main l.570 |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | 6b169d230933a5b1404296036def4dff87494a7422f60b13109380191fca928b | maquina de estados e log de eventos de onde medirVazao deriva o relogio de parada |
| OP-055 | research/oportunidades/OP-055-recriacao-de-tarefa-zera-o-relogio-de-parada-e-o-gargalo-cri.md | edc9b0904c4d746250a4c20cea7dbcff695d7048aa16d8b086db9ba45ba5fe2d | oportunidade de origem, com a evidencia nova de 2026-08-16 na mesma linha |
| OP-188 | research/oportunidades/OP-188-retrospectiva-js-main-emite-a-projecao-sem-checar-o-gatilho-.md | 2a749fa698b5d2c77b9ca89def0983542f753a71ff7502aa4b20dff5ba237367 | achado ja aberto sobre o mesmo main(): fronteira do que nao precisa ser reregistrado |
| OP-191 | research/oportunidades/OP-191-regradovazio-de-pulso-da-pesquisa-md-secao-3-depende-de-dois.md | 884e80d7c49351ee6df756e40f79f545e7acc60cf9781d9ccbdd719f0146782a | regraDoVazio depende de dois pulsos manuais: mesma fronteira |
| RETRO-2026-08-12 | research/projecoes/retrospectiva-2026-08-12.md | b4e6bec0c6724711716bf525ddcc3a76656db6d9117fbe121bdf06f2e497a8be | 1a das tres medicoes citadas por OP-055 (193,5h em criada) |
| RETRO-2026-08-13 | research/projecoes/retrospectiva-2026-08-13.md | 51efbaf3a9bcf8e38b0e29d411da6218f34ed2bec5ff44db4ee7bf2037d22ad4 | 2a das tres medicoes citadas por OP-055 (543,9h) |
| RETRO-2026-08-14 | research/projecoes/retrospectiva-2026-08-14.md | df9ccbf5a0921e08d22adb6a0f764718bc1da14093a0c8624ee104835ae5c2b2 | 3a das tres medicoes citadas por OP-055 (785h) |
| RETRO-2026-08-15 | research/projecoes/retrospectiva-2026-08-15.md | 9ac13587c28374e2e010ff2e743ff62650f1749e374155d1fb5c166a301f5060 | continuacao da serie depois do enunciado de OP-055 |
| RETRO-2026-08-16 | research/projecoes/retrospectiva-2026-08-16.md | 3f31ee732028e9a9c4a2dfad386a8167d961c6e5547124e90b12fed4de1acec0 | continuacao da serie; mesma data da evidencia nova de OP-055 |
| RETRO-2026-08-18 | research/projecoes/retrospectiva-2026-08-18.md | 2ccf173d33c256359894e81cfbdd54879fe91c338c140dadeb0b28e25a9a009f | continuacao da serie; note o salto de data (nao ha 17/ago) |
| RETRO-2026-08-19 | research/projecoes/retrospectiva-2026-08-19.md | 06dca6eb90b255d3f5002e24163c303d858178836fe33cf1a645a5f418f2597f | ultima projecao emitida; marco contra o qual a leitura ao vivo e comparada |

## Exclusoes

| caminho | motivo |
|---|---|
| package.json | fora de research/ e de legacy/ e sem cabecalho: nenhuma das tres rotas de resolveSources o alcanca. O script npm run research:retrospectiva existe, mas nao esta congelado e o executor nao pode confirma-lo pelo bundle. |
| research/tarefas/T-036..T-041/eventos/ | estado VIVO da fila: congelar o log de eventos contradiz o criterio de morte, que manda medir o historico ATUAL. Substituido pela permissao de comando read-only declarada nas Instrucoes. Excluido por natureza do objeto, nao por limite de bytes. |
| research/projecoes/fila-oportunidades.md | 34 KB; T-047 mede o alarme de vazao, nao a fila de oportunidades. Excluido por escopo; o total de bytes do build consta em prova-contexto.md e ficou abaixo do teto de 1.000.000 B. |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| AGENTS.md | citada na instrucao herdada da tarefa (secao 2.5, barra de promocao de claim) e impossivel de congelar: sem front matter --- e sem bloco // research-meta, e na raiz do projeto. As tres rotas de resolveSources exigem dono em propriedade.md, caminho sob research/ com id casado, ou caminho sob legacy/ ou obsidian/. OP-176 registra o defeito e segue aberta. CONSEQUENCIA: nada em T-047 depende de ler o texto dele; a instrucao herdada e cumprida nao promovendo claim. |
