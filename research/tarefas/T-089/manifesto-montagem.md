---
id: montagem:T-089:1fedb245-72d2-4ae4-9c52-023fc3d5ba91
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-05
atualizado_em: 2026-10-05
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-089
papel: agente-cientifico
tarefa_sha256: dd0764793cd948ba44a78fb676fa82e7de97f1e485aba18f9d4a158bde2d47c8
tarefa_contrato_sha256: 05ca7cabf8b8c14f1e54ad414e32dbb1c7170ec9ea685e253293ed7703e12a9b
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-089

## Instrucoes

Proposta pelo executor de T-087, confirmada por agente-1. Motivo declarado: `T-087` mediu que os dois valores RAW caem exatamente no ultimo ponto da grade de CRITERIO DE MORTE: morre se os dois programas, com a grade alargada, devolverem `theta` RAW igual aos NAO promover claim e nao escrever em obsidian/.

### Montagem (agente-2, 2026-10-05) — o que foi congelado e por que

O paragrafo acima e o campo `instrucoes` da `tarefa.md`, gerado antes do conserto de `OP-452` e
truncado. **O contrato vigente e o `objetivo` e o `criterio_de_morte` da `tarefa.md` congelada**
(restaurados por `OP-452`, evento `000008`); o texto integral da proposta original esta em
`T-087/outbox/propostas.md`, secao `### tarefa: medir se theta_EC RAW tem minimo interior...`,
congelado aqui. Leia os tres juntos.

**Os dois programas.**

- `m2_ec_fast.cpp` — `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/`,
  sha256 `4a367ad3ab25...` (`sha256sum`), o mesmo que `T-087/outbox/resultado.md` §2 registra;
- `m2_ec_logdetrend.cpp` — **nao existe em `fontes-legadas/`** (bloqueio de 2026-09-03, `OP-576`).
  Recuperado do blob git por `T-211` (estado `concluida`, conferido com `grep estado_operacional
  research/tarefas/T-211/tarefa.md`) em `research/tarefas/T-211/outbox/codigo-recuperado/`,
  sha256 `bcedb551...`, 13510 bytes (`sha256sum`, `wc -c`) — igual ao sha256 que
  `T-087/outbox/resultado.md` §2 registra para a copia que produziu `1.2000`. Outbox de tarefa
  `concluida` e artefato imutavel. `T-211/outbox/resultado.md` entra para que a procedencia da
  recuperacao seja legivel.

**Onde esta a grade em cada fonte (lido, nao executado).** `m2_ec_fast.cpp:274`:
`double a=-0.2+0.8*t/2999.0;` (`grep -n 2999`, uma unica ocorrencia; `T-087/outbox/resultado.md`
§4.3 cita `:272`, divergencia de duas linhas registrada aqui e nao corrigida la); `m2_ec_logdetrend.cpp:262`:
`double alpha=-0.3+1.0*ti/3999.0;` (`grep -n 3999`). A tarefa manda trocar so o intervalo para
`[-0.3, +1.5]`. **Uma escolha e sua, e tem de ser declarada antes de rodar:** manter o numero de
pontos de cada fonte (o passo cresce para `1.8/2999` e `1.8/3999`) ou manter o passo (o numero de
pontos cresce). As duas cumprem "unica alteracao: o intervalo" em leituras diferentes; diga qual
rodou, e por que o passo resultante resolve a terceira casa que o criterio de morte compara.
Lido no codigo: a mesma grade serve a todos os modos de cada programa (`find_best(bool det)` em
`m2_ec_fast.cpp:271-288`; `find_theta(int mode)` com `mode` 0..3 em `m2_ec_logdetrend.cpp:258+`),
entao alargar o intervalo tambem re-roda o detrend linear/log — publique esses valores ao lado dos
de `T-087` como controle (um minimo interior nao deveria se mover mais que um passo de grade), sem
transformá-los em objeto da tarefa.

**Comparacao do criterio de morte.** "Igual ate a terceira casa" admitiu duas leituras em `T-087`
(truncar x arredondar; `T-087/outbox/resultado.md` §6, decidido por arredondamento em `RC-T-087`).
Publique a comparacao sob **as duas** e diga se divergem; nao escolha a leitura depois de ver o
numero.

**Ground truth e controle de borda.** `MAX_P` e constante de compilacao (`T-087` §3). Antes de
interpretar, cada binario alterado confere `pi(10^6) = 78498`. `RC-T-087` (congelado, secao
"O que nao caiu") mediu que, com a grade **original**, os dois programas devolvem `1.1000` e
`1.2000` tambem a `10^6` — um controle barato: o binario com a grade original deve reproduzir isso
antes que o binario alargado seja lido. Se o minimo alargado tambem colar na borda nova (`alpha =
+1.5`, `theta = 2.0`), isso e resultado ("continua colando na borda"), nao falha de execucao.

**Escala e custo.** O objetivo pede `10^9`. `T-087` §2 mediu `2814.6s` e `2778.3s` de parede,
rodados em paralelo — tempo de outra sessao, nao denominador (papel §5). Rode em background com log
em arquivo e declare o estado da maquina.

**Fronteira que voce nao atravessa.** `R-09` (`RETRACTIONS.md:14`) retrata `Sigma a_p/sqrt(p)` como
soma correta para M2 EC, e `C-108` (`REGISTRY.md:110`) registra que esse estimador mede variancia
trivial diagonal. Esta tarefa mede **artefato de grade do minimizador**, nao reabre a soma, nao diz
nada sobre `C-013` medir GRH. Portao de precedencia rodado nesta montagem:
`node research/ferramentas/portao-precedencia.js buscar` com 9 termos (`theta_EC`, `θ_EC`, `C-013`,
`C-108`, `R-09`, `m2_ec_fast`, `m2_ec_logdetrend`, `minimo interior`, `grade de busca`) em
`REGISTRY.md`, `RETRACTIONS.md` e `STATE.md` da raiz legada, controles `C-013::REGISTRY.md`,
`θ_EC::REGISTRY.md`, `R-09::RETRACTIONS.md` (os tres passaram) -> `total_hits` 15 (R-09 6, C-108 4,
C-013 3, theta_EC 1, θ_EC 1); zero hits para `m2_ec_fast`, `m2_ec_logdetrend`, `minimo interior` e
`grade de busca` **nestas tres fontes** — isso nao estabelece ausencia de precedente. O tema toca
claim retratado (`C-013`, via `R-09`/`R-10`) so na interpretacao; a tarefa nao afirma novidade, mede
um artefato de configuracao.

**Modelo nulo.** A tarefa nao propoe estatistica candidata: mede onde um minimizador ja existente
para quando o dominio de busca e alargado. Nao se exige modelo nulo; registrado para que a ausencia
nao seja lida como omissao.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| PSQ-RESULTADOS-M2-EC-2026-05-14 | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md | 3bcd27e773f61a61513d76a78b0ad639e151c5a6ae16daa219c0739edc8fd9c8 | fonte cientifica autoritativa |  |
| PSQ-RESULTADOS-M2-EC-2026-05-16 | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | 26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae | fonte cientifica autoritativa |  |
| PSQ-RESULTADOS-M2-EC-LOGDETREND-2026-05-17 | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md | d0eaecbc0d3ef217b76c504c9edc4b7449298f9b0f2440013981a95a9eb2e3d3 | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | 31ed901cd96c32a21cb92f489dfd16d9630b558d8f106f21696f9458adeef876 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 10e3a28e0dbe2062632443d8c255f3f7f9e1240095b07f488b3f0276a6009dbb | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 7ec6767b47386bef7e17a34b58fce39b7b18407553b95c96edd8bf698f127b0d | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| COD-M2-EC-FAST | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | PROGRAMA 1 a rodar; grade original alpha em [-0.2,+0.6]. Entidade ausente de propriedade.md, caminho na raiz legada |  |
| COD-M2-EC-LOGDETREND | research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp | bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a | PROGRAMA 2 a rodar; grade original alpha em [-0.3,+0.7] (:262). Recuperado do blob git por T-211 (concluida: artefato imutavel) |  |
| RES-T-211 | research/tarefas/T-211/outbox/resultado.md | fbc6daf3b286aae7520689d69e9f21170241b9a791b24ade12f3ea36e4bc4d21 | procedencia da recuperacao de m2_ec_logdetrend.cpp. T-211 concluida |  |
| RES-T-087 | research/tarefas/T-087/outbox/resultado.md | fae6ec035c4b76b2a7d1746858747b891cd46d99f99609313909d53abf32a0a0 | origem da tarefa: secao 5 (RAW no teto da grade), secoes 2-4 (compilacao, ground truth, valores historicos). T-087 concluida |  |
| PROP-T-087 | research/tarefas/T-087/outbox/propostas.md | 6bdd5d617a073d6881a58d3e0d463e04767d725d36ac5fac75963f7affa4b4ac | texto integral da proposta que virou T-089 (fonte do reescopo OP-452) |  |
| T-087-script | research/tarefas/T-087/outbox/codigo/compilar-e-medir.sh | 6d5fdd86ef68e96fdf2abb72f8e370049abd2293186560ffcd071a9f1eac2d84 | receita de compilacao e ground truth MAX_P de T-087 |  |
| T-087-saida-fast | research/tarefas/T-087/outbox/tabelas/saida_m2_ec_fast.txt | eeab5350f93c1ceaa74e2c47ee5122805d14e530923cf8a79addc9b74251f92b | saida verbatim a 10^9 com grade original: RAW alpha=0.6000 -> theta 1.1000 |  |
| T-087-saida-log | research/tarefas/T-087/outbox/tabelas/saida_m2_ec_logdetrend.txt | 66d9bfc4a58ee1691489b4baf60da0aea13c2c132256557cd8319f8996a9171e | saida verbatim a 10^9 com grade original: RAW 1.2000 |  |
| RC-T-087 | research/revisoes/RC-T-087-entrega-sustenta-a-conclusao-e-reproduz-os-dois-documentos-h.md | b834c52e9aa2d9850e31e886bfa067ba71d3622d8f98e45e90ecbe9852a24399 | parecer de merito de T-087 (menor, aberto): mede RAW 1.1000/1.2000 tambem a 10^6 e decide a leitura por arredondamento do criterio de T-087 |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-087/bundle/arquivos/legacy/ (m2_ec_fast.cpp, m2_ec_logdetrend.cpp, m2_ec_logdetrend_v3.cpp, m2_ec_psiE.cpp, documentos) | copias congeladas de bundle de outra tarefa; citar delas seria reivindicar autoridade sem registro (OP-025). Os dois programas entram pelas origens acima, com sha256 iguais aos de T-087 secao 2 |
| fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp, m2_ec_psiE.cpp | existem no disco (find fontes-legadas -name 'm2_ec*'): outros programas da linha; a tarefa nomeia so fast e logdetrend |
| fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md, resultados_np_cm_transition_2026-05-15.md | existem no disco: v2 e segundo documento do mesmo dia (RAW historico citado vem do base, :10); np_cm e outro experimento |
| fontes-legadas/brain/pesquisas/primos_curva_eliptica/*.md (COMPILADO_DESCOBERTAS, CONSOLIDADO_FASE7_SCHOOF, PREPRINT_SCHOOF_M2, R3_*, RESULTADOS, RESUMO, SINTESE_E_PROXIMOS_PASSOS, zeros_LE_hipotese) e LOG_PESQUISA | exclusao EM BLOCO: sinteses e narrativa da linha; nenhuma define a grade nem os valores RAW alem do que os tres documentos de resultado e T-087 ja trazem |
| research/tarefas/T-211/outbox/codigo/, tabelas/, propostas.md | existem no disco: extrator e fixture de T-211; o que importa e o arquivo recuperado e o resultado |
| research/revisoes/RC-T-211-*.md | parecer de merito sobre a extracao; a identidade do arquivo e conferida aqui por sha256 direto |
| research/tarefas/T-090/, research/tarefas/T-104/ | tarefas irmas (separacao 4e-4; residuo do detrending): outro objeto |
| research/tarefas/T-089/eventos/, lease/, tentativas.jsonl | rastro operacional; os motivos relevantes (OP-431, OP-452, OP-576, reabertura) estao resumidos em instrucoes |
| research/oportunidades/ (OP-318, OP-431, OP-452, OP-576 e as roteadas pelo despertar: OP-786, OP-826, OP-829, OP-830, OP-832, OP-833, OP-834, OP-835) | exclusao EM BLOCO: tratam de processo (truncamento, recuperacao de codigo, subator, portao, linhagens, propriedade), nao da medicao; OP-318 nomeia a mesma anomalia ja congelada via RES-T-087 secao 5 |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
