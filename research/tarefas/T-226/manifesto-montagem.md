---
id: montagem:T-226:49cf0531-c35c-4f5c-8858-0bd92d8f16e0
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-09
atualizado_em: 2026-10-09
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-226
papel: agente-cientifico
tarefa_sha256: 3a8b0553928d4d2e4cfb8621691314b9806f1c4421378028ee7d0f309c063301
tarefa_contrato_sha256: 6b2f94f25590890d438ab35402f9ecc738e2766964b34cbe550917f9db845839
outbox: [resultado.md, como-regenerar.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-226

## Instrucoes

Proposta pelo executor de T-225, confirmada por critico-T225-s1. Motivo declarado: T-225 classificou O1-d como complementada so porque o excerto de 021a (l.107-123) cita os computos sem dar o valor para k = 25; a classe pode ser perde-precedencia, e isso nao se decide sem o corpo das tres fontes CRITERIO DE MORTE: a tarefa falha se nenhuma das tres fontes, lida no corpo, publicar j(P_25) ou h(25); se publicar e j(P_25) - 1 = 257, a hipotese aberta do lab perde precedencia; se j(P_25) - 1 != 257, o K_crit(97) >= 257 do CP-SAT fica em conflito com a literatura e vira defeito NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T226-s1`, 2026-10-09, etapa 0)

Tarefa de literatura, nao experimento: ler o corpo congelado das fontes sobre j(P_k) e decidir o ramo
do criterio de morte para k = 25 (B = 97, os 25 primos 2..97). Ordem direta do dono (urgente). O
mesmo ator monta e executa; nao julga a entrega. Edicao autorizada: somente
`research/tarefas/T-226/outbox/`. Obrigatorias: `resultado.md` e `como-regenerar.md`. Opcionais:
`codigo/*.js` (verificador de trechos), `tabelas/*.txt|csv`, `propostas.md` (via
`node research/ferramentas/propor.js`).

### 2. CRITERIO DE MORTE VIGENTE (ATENCAO: o paragrafo acima esta DESATUALIZADO)

O paragrafo acima e a secao `## Instrucoes` de `tarefa.md`, gerada antes do reescopo, e ainda diz
"se j(P_25) - 1 != 257 ... vira defeito". Esse ramo foi corrigido por `OP-882` (RC-T-225 A5) no
evento `eventos/000004-tarefa-reescopo.md` (`tarefa.reescopo`, conferido por `ls research/tarefas/T-226/eventos`). Vale o `criterio_de_morte` do front matter de `tarefa.md`, sem
reescrita:

- falha se nenhuma das tres fontes, lida no corpo, publicar j(P_25) ou h(25);
- se publicar e j(P_25) - 1 = 257: a hipotese aberta do lab ("K_crit(97) = 257, falta prova de UNSAT")
  perde precedencia;
- se j(P_25) - 1 < 257: o K_crit(97) >= 257 do CP-SAT fica em conflito com a literatura e vira defeito;
- se j(P_25) - 1 > 257: a cota do CP-SAT fica compativel e nao fechada (registrar o valor).

"As tres fontes" = Hajdu-Saradha [11 de 021a], Ziller [29 de 021a], Costello-Watts [2 de 021a].
Estado de execucao: `passou` se o criterio nao disparar (alguma das tres publica o valor, lido no
corpo); `falhou` se disparar.

### 3. PONTE ENTRE K_crit E j(P_k) — a etapa 1 tem de demonstrar, nao assumir

`K_crit(97)` e definido no artigo do lab (`Bacias Compostas Induzidas por CRT.md` §2 e §14): maior K
tal que existe uma fase phi_p por primo p <= 97 cobrindo {0..K-1}. O executor deve escrever, em poucas
linhas, a equivalencia entre esse K e j(P_25) - 1 (usar a definicao de j(n) das fontes; Ziller-Morack
da `j*(n) = j(n) - 1` explicitamente) e dizer se ela e exata ou so analogia (ex.: o lab exige cobertura
por UMA classe por primo, igual a definicao de j? os 25 primos sao exatamente p_1..p_25?).

### 4. AS FONTES EXTERNAS E A PROFUNDIDADE DE LEITURA QUE ELAS PERMITEM

As fontes vivem em `research/tarefas/T-226/fontes-externas/` (pasta da tarefa, precedente T-079/T-080;
NAO na raiz, que foi o defeito OP-881). Licenca: arXiv nonexclusive-distrib e pre-print institucional
nao concedem redistribuicao; por isso cada extrato congela BLOCOS de linhas verbatim do `pdftotext
-layout` (numero de linha a esquerda) e uma VARREDURA de presenca feita sobre o texto integral na
montagem (motor RegExp do Node, denominador = linhas do integral, controle positivo). Script:
`fontes-externas/extrato226.js`, congelado. PDFs e textos integrais ficam fora (Exclusoes), com sha256
no front matter de cada extrato.

- Ziller 2019 (arXiv:1903.11973v2) = ref. [29] de 021a: extrato `ZIL-1903-11973v2-extrato.md`.
- Hajdu-Saradha: o artigo publicado (Math. Comp. 81, 2012; ref. [11]) NAO foi lido — ams.org deu HTTP
  403 para PDF e pagina. Entra o PRE-PRINT do repositorio da Univ. de Debrecen
  (`HSA-2012-jacobsrev-preprint-extrato.md`). Diferenca preprint x publicado nao conferida.
- Costello-Watts: o publicado (Math. Comp. 84, 2015, "An upper bound on Jacobsthal's function"; ref.
  [2]) NAO foi lido (HTTP 403). Entra o arXiv:1208.5342v2 ("A computational upper bound on Jacobsthal's
  function", 2012), `COW-1208-5342v2-extrato.md`. Identidade preprint = publicado NAO conferida.
- Fora das tres, citada por Ziller como fonte de h(k): Ziller-Morack 2016/2017 (arXiv:1611.03310v2),
  `ZIM-1611-03310v2-extrato.md` — tabela h(n) ate n = 54. Nao conta como "uma das tres" para o
  criterio; pode corroborar.
- Vao de literatura: Hagedorn, "Computation of Jacobsthal's function h(n) for n < 50", Math. Comp. 78
  (2009) — a fonte primaria dos valores h(k), k < 50, citada pelas tres. Nao baixada (ams.org 403 para
  todo PDF de Math. Comp. tentado). O executor registra o vao e propoe (`propostas.md`), nao preenche.

Escrita (AGENTS.md 2.11): todo trecho citado leva `[LIDO — <extrato>, linha n]`; leitura se declara
como `[LIDO — extrato: blocos verbatim + varredura do integral]`, nunca "texto completo". Afirmacao de
AUSENCIA ("a fonte X nao publica h(25)") so pela secao 5 do extrato (motor, denominador, controle), e
se escreve como afirmacao sobre a varredura das N linhas do integral, nao sobre o artigo publicado
quando o lido foi o preprint.

### 5. O AJUSTE K_crit ~ 0.43 pi(B)^2

Segunda metade do objetivo. Usar SO numeros do bundle: tabelas de h(k) dos extratos (Ziller Tabela 2,
Ziller-Morack Tabela 1) e as fontes do projeto (`primos_gaps/RESUMO.md` item 8, `resultados_np_cm_
transition_2026-05-15.md` l.72, REGISTRY C-020). Calcular h(k)/k^2 (ou (h(k)-1)/k^2) por script na
outbox e dizer se a constante 0.43 se sustenta na faixa publicada; registrar o que as fontes dizem da
atribuicao "Iwaniec (1978)" (cotas citadas com log). Classificar: resolvido, contradito, compativel ou
fora de alcance — com o trecho que sustenta.

### 6. HIPOTESE, PREDICAO, CONTROLES (papel §2)

- Hipotese (da proposta 1 de T-225): se as fontes publicam j(P_25), a hipotese do lab ja esta decidida na
  literatura.
- Predicao: escrita pelo executor no inicio de `resultado.md`, antes de citar os blocos.
- Rigor pretendido: R1 (leitura de literatura com trechos verificaveis).
- Controle de leitura: todo trecho citado conferido verbatim contra o extrato congelado por script na
  outbox (sem `grep -i -F`); publicar comando e contagem; incluir controle negativo (trecho inventado
  que o verificador tem de reprovar).
- Portao de precedencia da montagem: `montagem/portao-precedencia.md` (191 arquivos, zero hits para
  Ziller/Hajdu/Saradha/Costello/Morack/h(25)/j(P_25), controles reencontrados).

### 7. PROIBICOES

Sem rede. Nao promover nem retratar claim; rebaixamento/anotacao so como proposta em
`outbox/propostas.md`. Nao escrever em `fontes-legadas/`, `research/evidencias/`, REGISTRY,
`fontes-t225/`, `fontes-externas/`. Nao usar `grep -i -F`. Autoria de toda hipotese do projeto: Guilherme
Farias Lima.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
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
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | db74adb4d2c49d1e33b4368289a86be2b00bdd476ccfaee339d46539a2435c63 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 4f75874a7d773190f0d6c3641680e9b3140155e41a6c381f731c975fb3e510bf | Wikilink normativo de research/governanca/PAPEIS.md |  |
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
| ZIL-1903-11973v2-extrato | research/tarefas/T-226/fontes-externas/ZIL-1903-11973v2-extrato.md | 5898a5a9cbcb0451caaeabdcad2aad70caa7134d10ce980ff40e52defece9b9d | Ziller 2019 (ref. [29] de 021a): definicoes e Tabela 2 h(k), H(k), 20<=k<=43; extrato verbatim + varredura do integral |  |
| HSA-2012-jacobsrev-preprint-extrato | research/tarefas/T-226/fontes-externas/HSA-2012-jacobsrev-preprint-extrato.md | 31977a3f61f9a15a5854e34fe2c595a9004e24c6623c09b35c4d1cb082ab4e16 | Hajdu-Saradha (pre-print; publicado ref. [11] nao lido, HTTP 403): Teorema 1.2 e Tabela 1, r<=24 |  |
| COW-1208-5342v2-extrato | research/tarefas/T-226/fontes-externas/COW-1208-5342v2-extrato.md | 81274d30c822b48a7526d60f3056478d80e712c0c5a0fb19871954c66ad62853 | Costello-Watts (arXiv 2012; publicado ref. [2] nao lido, HTTP 403): introducao, uso de Hagedorn, referencias |  |
| ZIM-1611-03310v2-extrato | research/tarefas/T-226/fontes-externas/ZIM-1611-03310v2-extrato.md | 57042a3468468bdffbd65310858351345773d679e133c293600b03f8f01891be | Ziller-Morack 2017 (citada por Ziller como fonte de h(k)): j*(n)=j(n)-1 e Tabela 1 h(n), n<=54 |  |
| T-226.fontes-externas.extrato226 | research/tarefas/T-226/fontes-externas/extrato226.js | 4869843eb50da08dc245c286713942cfd4c2be55958d4ab225e5c3f938192c94 | gerador dos quatro extratos (regra mecanica de blocos e varredura) |  |
| T-226.montagem.portao-precedencia | research/tarefas/T-226/montagem/portao-precedencia.md | 014f0ccf1411f55a979f3d77ae87790a5ac05e45327fd8571c48b7713b1954b3 | saida integral do portao de precedencia da montagem (191 arquivos) |  |
| EXT-OAM-021a | fontes-t225/openai-math/excertos/021a.excerto.txt | 291e9a1193047b5a11bd2db7298a2e4939e7eed8cda1fb9e03f99a3ac3c4e586 | openai/math 021a: l.107-123 (Hajdu-Saradha, Costello-Watts, Ziller) e bibliografia [2], [11], [29]; excerto mecanico de T-225 (so leitura; diretorio e o defeito OP-881) |  |
| PSQ-BACIAS-COMPOSTAS-INDUZIDAS-POR-CRT | fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md | 23e2fc7e02fe2197d5d0a0109b5dbdb03339aa484dee23129947206b666b2336 | Obj 1/frente C: definicao de cobertura (§2), CP-SAT K_crit(97) >= 257 e hipotese K_crit(97) = 257 (§14), relacao com Jacobsthal (§11); origem legada |  |
| PSQ-PRIMOS-GAPS-RESUMO | fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md | 587bb66fe93ba780fc6ebce3ac48f44487867f49763a99bd43c983136a1bf53e | K_crit(97) >= 257 e K_crit ~ 0.43 pi(B)^2 (Iwaniec 1978); pendencia 'comparar com Jacobsthal exatos'; origem legada |  |
| PSQ-COMPLEXIDADE-NP-BACIAS-CRT-RESUMO | fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md | fe498dd27f33be3caf4e1e4a2efd6d5576e0209423a290dfeef9bd894f20d789 | K_crit ~ 0.43 pi(B)^2 'validado analiticamente', transicao K=257/258, prova UNSAT pendente; origem legada |  |
| PSQ-RESULTADOS-NP-CM-TRANSITION-2026-05-15 | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md | 39a031f72f649c7a8d992218ab21f67f3b10d08b077c78e4b2bb58a78f553390 | saida de C-020 que cita K_crit ~ 0.43 pi(B)^2 (l.72); origem legada |  |
| T-225.resultado | research/tarefas/T-225/outbox/resultado.md | cbf74fbb5daead5cf08846328df63ed71df48f6dcf9c8171204053e15b63d724 | origem: celula 021 x O1-d (complementada, 'valores para k = 25 nao estao no excerto'); T-225 concluida |  |

## Exclusoes

| caminho | motivo |
|---|---|
| PDFs e textos integrais (pdftotext) de Ziller 1903.11973v2, Ziller-Morack 1611.03310v2, Hajdu-Saradha preprint, Costello-Watts 1208.5342v2 | licenca nao concede redistribuicao; sha256 de PDF e de texto integral no front matter de cada extrato; ficam no scratchpad da sessao, fora do repositorio |
| Hajdu-Saradha publicado (Math. Comp. 81 (2012) 2461-2471), Costello-Watts publicado (Math. Comp. 84 (2015) 1389-1399), Hagedorn (Math. Comp. 78 (2009) 1073-1087) | ams.org devolveu HTTP 403 (curl, 2026-10-09) para os PDFs; vao de literatura declarado nas Instrucoes §4, nao contornado |
| research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md, PSQ-primos-gaps-resumo.md, PSQ-complexidade-np-bacias-crt-resumo.md | copias research/ das mesmas entidades; ausentes do manifesto de propriedade (grep sem hit), logo a origem legada e a autoritativa; incluir as duas seria dual-write |
| research/linhagens/psq/ (demais) e fontes-legadas/brain/pesquisas/primos_gaps, complexidade_np_bacias_crt (demais arquivos) | classe em bloco: o portao (montagem/portao-precedencia.md) so achou K_crit(97) e Iwaniec nos tres arquivos incluidos e nas copias PSQ; os hits de 258 nos demais sao numeros de outras tabelas e os de Hagedorn sao fisica |
| research/revisoes/RC-T-225-*.md, research/oportunidades/OP-882-*.md | contexto do reescopo; o criterio corrigido esta no front matter de tarefa.md e transcrito nas Instrucoes §2 |
| research/tarefas/T-227..T-231 | tarefas vivas de outros atores (titulos lidos por grep do primeiro cabecalho). T-227 (OP-877: rebaixar K_crit ~ 0.43 pi(B)^2 a ajuste em faixa finita) toca a §5 desta tarefa, mas e trabalho em andamento sem entrega; esta tarefa mede a constante so contra as tabelas publicadas. T-231 (OP-881) pode mover fontes-t225/; o excerto 021a entra aqui congelado por sha256. T-228..T-230 tratam de Obj 6 e de ferramenta |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-845-indicespropriedade-de-t-155-outbox-indexar-corpus-js-e-medir.md | SRC-BRAIN-REGISTRY | titulo | OP-845 — indicesPropriedade de T-155 (outbox indexar-corpus.js e medir-dedup-t155.js) guar |
| research/revisoes/RC-T-155-r2-indicespropriedade-guarda-um-registro-por-origem-legada-e-89.md | SRC-BRAIN-REGISTRY | titulo | RC-T-155-r2 — indicesPropriedade guarda um registro por origem_legada e 89 entidades divid |
