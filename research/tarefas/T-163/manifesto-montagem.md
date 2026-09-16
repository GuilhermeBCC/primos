---
id: montagem:T-163:aada89ce-5524-4cf7-b4c8-255cb7ad300a
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-15
atualizado_em: 2026-09-15
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-163
papel: agente-cientifico
tarefa_sha256: 0bd16c7a73d972d3fdeb5eac85a23f271d226d7c1c9e241019f9cff60b63c2d3
tarefa_contrato_sha256: 98348921b09a59038f908320f1acc299e912f1c4c0761d8f71e146a00c838f25
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-163

## Instrucoes

Proposta pelo executor de T-105, confirmada por agente-3. Motivo declarado: medido em RES-T-105 secao 7.2, `medicao.txt` secao 5.5: sob media `criada` cruza em 12, 14 e 15/ago; sob mediana cruza em 14, 15 e **16**/ago. Sao tres pontos em cada forma com apenas dois em comum — 12/ago sai e 16/ago entra. Trocar a forma troca QUAIS instantes acendem, e nao so quantos, e isso e uma medicao nova sobre o eixo que `OP-373` ja mede no eixo `W`. PRECONDICAO DECLARADA: `OP-371` esta aberta e proibe recalibrar `W` ou a forma; esta tarefa NAO recalibra nada — ela MEDE a forma alternativa contra os mesmos oito pontos, que e o insumo que falta para quem for decidir `OP-371`. Se o revisor entender que medir a forma ja e escolher a forma, a proposta deve ser recusada e a razao registrada. O que se perde ao nao fazer: `OP-371` continua sendo decidida sem saber o que a forma alternativa faz com a varredura. CRITERIO DE MORTE: se sob mediana o conjunto que cruza for identico a `{top-1}` nos oito pontos, entao o resultado de T-105 e propriedade da FORMA e nao do fluxo, e a tarefa reporta isso como veredito. A tarefa falha se nao conseguir rodar os oito pontos sob mediana com a mesma cadeia congelada e o mesmo ground truth de `criada`. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

**Escopo, e nada alem.** Rodar a varredura completa (dez estados x oito pontos) que RES-T-105
ja rodou sob a forma MEDIA, trocando **so** o numerador da razao: `r = mediana_recente_horas /
media_horas` no lugar de `r = media_recente_horas / media_horas`, do MESMO estado. `W = 2d`,
`RAZAO_MIN = 1,5`, `N_MIN = 5` sao os de producao e **nao se recalibram** — `OP-371` esta aberta
e proibe. Publicar, por ponto, o conjunto de estados que cruza sob mediana e responder se ele e
identico a `{top-1}` nos oito, exatamente como o criterio de morte da tarefa pede.

**Instrumento e entrada — reuse, nao reimplemente.**
`bundle/arquivos/research/tarefas/T-105/outbox/codigo/varredura-estados.js` (`sha256`
`88994fcb81ad7f7d8a9ba25960aacd87f99917d25f61cedf2c9b79e1edc1cf84`) ja e a copia verbatim de
`vazaoAsOf`/`mediana`/`horas`/`GRADE_W` de `replay.js` (T-106, `sha256`
`dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a`), ja le a mesma cadeia
congelada de T-114 (`sha256` `af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`,
1.296 linhas, 114 tarefas) por `cadeiasDoCsv`, e `vazaoAsOf` ja devolve `mediana_recente_horas`
por janela e por estado (`replay.js` linha 142). **A unica mudanca de codigo autorizada** e nas
funcoes `razao`/`cruza` do arquivo: trocar `j.media_recente_horas` por
`j.mediana_recente_horas` no numerador. Nao toque em `vazaoAsOf`, `mediana`, `horas`,
`GRADE_W`, `cadeiasDoCsv`, `PONTOS` (exceto o `T` de 15/ago, abaixo), `W`, `RAZAO_MIN` nem
`N_MIN`. O programa deve continuar abortando se os dois `sha256` de entrada divergirem — nao
remova o portao de entrada da secao 0.

**Correcao obrigatoria do `T` de 15/ago, antes de contar qualquer coisa.** `RC-T-105`
(`bloqueante`, achado 1, `resolvida`) mediu que o `T` pre-registrado para 15/ago —
`2026-08-15T04:15:00Z` — esta **12 horas e 1 minuto adiantado**: rodando `vazaoAsOf` nesse
instante, so 9 das 30 celulas dos nove estados batem contra as sete projecoes primarias
congeladas neste bundle; no instante corrigido `2026-08-15T16:16:00Z` as 30 batem. Substitua
**so** o `T` desse ponto em `PONTOS` por `2026-08-15T16:16:00Z`; os outros sete pontos
permanecem os de `RES-T-105` §1/§2 (herdados de `RES-T-072` §2), sem alteracao. **Nao herde o
defeito**: `RC-T-105` e a `outbox/propostas.md` de T-105 avisam explicitamente que T-162 e
T-163 recontam a partir das tabelas por ponto e que "a de 15/ago esta no instante errado" —
corrigir antes de contar e o proprio objeto desta instrucao.

**Ground truth, no output, antes de qualquer numero novo (papel, secao 3).** Reproduza para os
NOVE estados (nao so `criada`) do ponto de 15/ago, no `T` corrigido, contra as tabelas *"Vazao"*
das sete `research/projecoes/retrospectiva-2026-08-{12,13,14,15,16,18,19}.md` congeladas neste
bundle — a mesma conferencia que `RC-T-105` fez e que esta transcrita nele. Se alguma celula
divergir, **pare e devolva**: o `T` ainda esta errado e nenhum numero da varredura sob mediana
vale enquanto isso não fechar. Alem disso, reproduza o ground truth de `criada` de `RES-T-105`
§3.1 (contra `RES-T-047` §4, transcrita em `RES-T-105`) e §3.2 (contra `RES-T-072` §6,
transcrita em `RES-T-105`) nos oito pontos **com o `T` corrigido de 15/ago** — os oito, nao os
sete inalterados; se qualquer celula de `criada` divergir da que `RES-T-105` publicou fora do
ponto de 15/ago, registre a divergencia e nao a interprete.

**A varredura sob mediana.** Para cada um dos oito `T` (sete originais + 15/ago corrigido) e
cada estado de `espera_por_estado`, publique `estado`, `horas`, `passagens`, `media_horas`,
`n(2d)`, `mediana_recente_horas(2d)`, `r = mediana_recente_horas/media_horas` e se cruza
(`n >= 5` e `r >= 1,5`), marcando o top-1. A tabela inteira vai para `outbox/tabelas/`; o
resultado transcreve ao menos os pontos em que o conjunto difere de `{top-1}` e os pontos em
que e identico.

**Criterio de morte, ja pre-registrado (nao reescreva).** Se o conjunto de estados que cruza
sob mediana for identico a `{top-1}` nos oito pontos, a tarefa **falhou**: o resultado de
`RES-T-105` e propriedade da FORMA e nao do fluxo. Responda tambem, sem que o criterio de morte
exija: quantos dos oito pontos tem conjunto identico ao de `RES-T-105` §5 sob media, e em quais
pontos a IDENTIDADE dos instantes que acendem muda (a pergunta que `RES-T-105` §7.2 deixou
aberta) — `RES-T-105` §7.2 ja mediu, so para `criada` e so nas 17 travessias que existem sob
media, que 12/ago sai e 16/ago entra; a varredura completa decide se isso se repete nos outros
nove estados.

**Controle obrigatorio (papel, secao 4).** Reproduza o controle shuffle de `RES-T-105` §6
(embaralhar qual `dt` pertence a cada instante de fechamento, dentro de cada estado, preservando
a marginal e o conjunto de instantes; **>= 20 seeds**) sobre a varredura sob mediana, com `k`
= quantos estados cruzam por ponto. Se o `k` real nao ficar acima da nuvem embaralhada em nenhum
ponto — como aconteceu sob media —, registre **artefato** e nao promova a multiplicidade;
declare o percentil resolvivel (`1 - 1/M`).

**Anomalia (papel, secao 7).** Confira se a razao explosiva por denominador pequeno de
`RES-T-105` §7.1 (`media_horas <= 1h`, `r` inteiro por construcao) se repete sob mediana nos
mesmos estados ou em outros; e se a troca de conjunto entre 12/ago e 16/ago (§7.2) e a unica
troca de identidade ou se ha mais alguma nos outros nove estados.

**Saidas autorizadas.** `outbox/resultado.md` (obrigatoria); opcionais `outbox/codigo/*.js`
(o `varredura-estados.js` modificado), `outbox/tabelas/*.txt|csv|json|tsv` e
`outbox/propostas.md`. Nada fora de `research/tarefas/T-163/outbox/`.

**Proibicoes.** Nao recalibrar `W`, `RAZAO_MIN`, `N_MIN` nem tocar em
`research/ferramentas/retrospectiva.js` (nao esta no bundle e nao deve ser lido nem executado —
`LIMIARES` ja esta congelado como constante dentro do instrumento reusado). Nao promover claim
(`AGENTS.md` §2.5; quem atravessa e o `revisor-integrador`). Nao escrever em `fontes-legadas/`
nem em `research/ferramentas/`. Nao criar tarefa nem oportunidade diretamente — propor em
`outbox/propostas.md`. Sem rede.

**Criterio de aceitacao.** A entrega declara: o `T` usado para cada um dos oito pontos (com a
correcao de 15/ago explicita e citada), o ground truth dos nove estados em 15/ago no `T`
corrigido, a tabela completa da varredura sob mediana, a resposta ao criterio de morte na forma
pre-registrada, o controle shuffle, e o que NAO foi medido — em particular que isto nao
recalibra `W` nem decide `OP-371`, apenas mede o insumo que falta para quem decidir.

SENTINELA-T-163-INSTRUCOES-COMPLETAS

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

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
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | 31ed901cd96c32a21cb92f489dfd16d9630b558d8f106f21696f9458adeef876 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | f19be1a434f4bf73d34425a8f345bb429136c6e26601085ebae932a6c5b0a6a2 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 5d9c215a03ffd5fb18944d9743c24905dcd76799ada11ccef698906bd5cf9da1 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| T-105.outbox.instrumento | research/tarefas/T-105/outbox/codigo/varredura-estados.js | 88994fcb81ad7f7d8a9ba25960aacd87f99917d25f61cedf2c9b79e1edc1cf84 | O instrumento reusado (Instrucoes, "Instrumento e entrada"): copia verbatim de `vazaoAsOf`/`mediana`/`horas`/`GRADE_W` de `replay.js` (T-106), le a cadeia congelada de T-114 por `cadeiasDoCsv`. A UNICA mudanca de codigo autorizada e em `razao`/`cruza`: trocar `media_recente_horas` por `mediana_recente_horas` no numerador. MUTAVEL | bloqueada |
| RES-T-105 | research/tarefas/T-105/outbox/resultado.md | 5d23ec909c1900c5c41ecf9bb9b43f092209c810d7efff91aa19627b13bae000 | a entrega-mae: secao 7.2 mede, so em `criada` e so nas 17 travessias sob media, que 12/ago sai e 16/ago entra sob mediana; secao 5 o conjunto `{top-1}` sob media, base de comparacao do criterio de morte; secao 3.1/3.2 o ground truth de `criada` contra `RES-T-047`/`RES-T-072` que as Instrucoes pedem reproduzir com o `T` corrigido. MUTAVEL | bloqueada |
| PROP-T-105 | research/tarefas/T-105/outbox/propostas.md | 10741369d371c7a7295a92424834956361fdfe0ba3249c99e107fd5a90536377 | a proposta que originou T-163 e a decisao de `agente-3`, citadas no cabecalho de `tarefa.md`. MUTAVEL | bloqueada |
| RC-T-105 | research/revisoes/RC-T-105-a-3-3-afirma-que-os-numeros-dos-outros-nove-estados-nunca-fo.md | 7ec8b1d7227b47b0cdc10534512f437f953f527c61a55b50daaf43a90045e461 | parecer contra a entrega-mae. Achado 1 (bloqueante, `resolvida`): o `T` de 15/ago esta 12h01 adiantado, `T` correto `2026-08-15T16:16:00Z` — a correcao que as Instrucoes exigem antes de contar; contem tambem a conferencia das 30 celulas dos nove estados contra as retrospectivas, a mesma que as Instrucoes pedem para reproduzir. Achado 2 (`maior`, carregado por `OP-650`): `media_horas_fechadas` nunca lido |  |
| OP-648 | research/oportunidades/OP-648-res-t-105-secao-3-3-declara-que-os-numeros-dos-outros-nove-e.md | 653481861c116de8c99d37feb82f08c4251c0b80433ec8934c5c64a90dca2689 | carrega o achado 1 de `RC-T-105` (o `T` de 15/ago) para a fila; entra porque `RC-T-105` esta no bundle e um achado sem carregador fica nao-roteavel (`OP-133`) |  |
| OP-650 | research/oportunidades/OP-650-res-t-105-secao-8-2-afirma-que-o-efeito-do-parecer-ancestral.md | c92497ab5a9325738d238a9e3ac6b539240f305b0279d3b60f47f861738446f7 | carrega o achado 2 de `RC-T-105` (`media_horas_fechadas` nunca lido) para a fila; fragilidade ortogonal, nao medida por esta tarefa |  |
| RES-T-047 | research/tarefas/T-047/outbox/resultado.md | 80399416c8c55347f70d5fd7ced6811af276c1385d3b370ec1f8e5b411921155 | fonte do ground truth de `criada` §3.1 (secao 4 do proprio documento), citada nas Instrucoes |  |
| RC-T-047 | research/revisoes/RC-T-047-a-medicao-de-res-t-047-reproduz-integralmente-e-a-leitura-de.md | a718d0f9984abed1bddd1f670ef6842a30d442533b885c47ab883cfbd12b6e5f | parecer `maior` ABERTO contra `RES-T-047`; entra porque a fonte esta no bundle e parecer sem alvo fica nao-avaliavel (`OP-133`) |  |
| RES-T-072 | research/tarefas/T-072/outbox/resultado.md | 3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f | fonte do ground truth de `criada` §3.2 (secao 6 do proprio documento) e do `T` calibrado por minuto dos oito pontos, inclusive o `T` de 15/ago que `RC-T-105` mede como errado. MUTAVEL | bloqueada |
| RC-T-072 | research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md | e856368c350869857027a8fe4a9444a7efc3a503627b3134ff50173a172d71ec | parecer bloqueante contra `RES-T-072`, hoje `resolvida`; achados de media x mediana e denominador que originam o que `OP-650` mede sobre T-105 |  |
| RES-T-114 | research/tarefas/T-114/outbox/resultado.md | 85e57edee21c448d0ba4608185f8462cacf06d7c31c8425c3e7c875c68f09bfc | fonte da cadeia congelada e da sua proveniencia (114 tarefas) |  |
| RC-T-114 | research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.md | fd56207dbf29cda20d685182a07d7f084dc3025d4dcd4e3dae4e61275c84599e | parecer `maior` ABERTO contra a fonte da cadeia; achado 1 corrige a caracterizacao do regime |  |
| T-114.outbox.cadeia-congelada | research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv | af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 | a cadeia congelada que o instrumento le por `cadeiasDoCsv`; 1.296 linhas, 57.505 B, 114 tarefas; o programa aborta se o `sha256` divergir |  |
| T-106.outbox.replay | research/tarefas/T-106/outbox/codigo/replay.js | dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a | o ancestral do instrumento: `vazaoAsOf`/`mediana`/`horas`/`GRADE_W` copiados verbatim para `varredura-estados.js`, conferido por extrator canonico. MUTAVEL | bloqueada |
| RC-T-106 | research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md | 04b8e27d70e99ad49a1027ebff9be8844093be728e0b38a5c793f39ad8e6ef00 | parecer bloqueante contra `replay.js`, hoje `resolvida`; entra porque a fonte esta no bundle e parecer sem alvo fica nao-avaliavel (`OP-133`) |  |
| SRC-RETRO-2026-08-12 | research/projecoes/retrospectiva-2026-08-12.md | b4e6bec0c6724711716bf525ddcc3a76656db6d9117fbe121bdf06f2e497a8be | uma das sete tabelas "Vazao" que as Instrucoes exigem para reproduzir o ground truth dos nove estados em 15/ago no `T` corrigido |  |
| SRC-RETRO-2026-08-13 | research/projecoes/retrospectiva-2026-08-13.md | 51efbaf3a9bcf8e38b0e29d411da6218f34ed2bec5ff44db4ee7bf2037d22ad4 | idem, ponto de 13/ago |  |
| SRC-RETRO-2026-08-14 | research/projecoes/retrospectiva-2026-08-14.md | df9ccbf5a0921e08d22adb6a0f764718bc1da14093a0c8624ee104835ae5c2b2 | idem, ponto de 14/ago |  |
| SRC-RETRO-2026-08-15 | research/projecoes/retrospectiva-2026-08-15.md | 9ac13587c28374e2e010ff2e743ff62650f1749e374155d1fb5c166a301f5060 | idem, ponto de 15/ago — a tabela contra a qual o `T` corrigido `2026-08-15T16:16:00Z` deve bater 9/9 |  |
| SRC-RETRO-2026-08-16 | research/projecoes/retrospectiva-2026-08-16.md | 3f31ee732028e9a9c4a2dfad386a8167d961c6e5547124e90b12fed4de1acec0 | idem, ponto de 16/ago |  |
| SRC-RETRO-2026-08-18 | research/projecoes/retrospectiva-2026-08-18.md | 2ccf173d33c256359894e81cfbdd54879fe91c338c140dadeb0b28e25a9a009f | idem, ponto de 18/ago |  |
| SRC-RETRO-2026-08-19 | research/projecoes/retrospectiva-2026-08-19.md | 06dca6eb90b255d3f5002e24163c303d858178836fe33cf1a645a5f418f2597f | idem, ponto de 19/ago |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/retrospectiva.js | codigo VIVO onde `horas()` nasce; a semantica ja esta congelada dentro do instrumento reusado (`varredura-estados.js`), que e o que esta tarefa varia. As proprias Instrucoes proibem toca-lo e declaram que ele nao esta neste bundle e nao deve ser lido nem executado |
| research/tarefas/T-105/outbox/tabelas/medicao.txt | saida bruta de T-105 sob a forma media; nao e insumo desta tarefa, que roda o instrumento modificado sobre a cadeia congelada e nao precisa reproduzir a saida original por digest |
| research/tarefas/T-105/bundle/, research/tarefas/T-047/bundle/, research/tarefas/T-072/bundle/, research/tarefas/T-114/bundle/, research/tarefas/T-106/bundle/ | bundles das cinco tarefas ancestrais contem copias dos mesmos artefatos ja congelados aqui; incluir os dois lados duplicaria orcamento sem fonte nova |
| research/tarefas/*/eventos/ e research/tarefas/*/lease/ | historico operacional das tarefas ancestrais; nao e insumo cientifico |
| research/projecoes/retrospectiva-*.md (todas as datas exceto 12,13,14,15,16,18,19 de agosto de 2026) | serie do mesmo padrao de nome presente no disco (ha tambem 08-20, 08-21, 08-25, 08-26, 08-27 e varias de setembro); as Instrucoes pedem exatamente as sete datas que `RES-T-105`/`RES-T-072` fixaram como pontos — as demais nao sao ponto desta varredura e ficam de fora em bloco |
| research/oportunidades/OP-*.md (exceto OP-648 e OP-650) | as demais oportunidades da ordem de despertar (OP-522, OP-578, OP-593, OP-597, OP-605, OP-606, OP-608, OP-609, OP-610, OP-611, OP-616, OP-622) sao roteamento de fila para o papel, nao insumo desta medicao; nao acrescentam contexto ao objetivo desta tarefa |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
