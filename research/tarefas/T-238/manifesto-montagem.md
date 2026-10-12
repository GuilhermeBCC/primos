---
id: montagem:T-238:3429f9c3-5ac6-4c80-a910-858871906f50
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-11
atualizado_em: 2026-10-11
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-238
papel: agente-cientifico
tarefa_sha256: 896c409067260a1b12b8ad15beab6876f8a7831fa3147cf294eb95622e1138b2
tarefa_contrato_sha256: aeb3b9000b2b81acdf01723c5e196a1cef1743d4cdf65714dbd5dd246530ccdf
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-238

## Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-11: 'pode seguir com as OPs abertas'; autoriza excecao a DEC-012 para esta tarefa de plataforma. Origem: OP-890 (ler inteira). Casos reais: T-228 A3/A5 e T-227, que precisaram de edicao manual em research/linhagens/psq/. Codigo e teste na outbox; quem instala e o integrador com conferencia de sha256 antes de cada escrita (modelo: T-230 e T-231 outbox/resultado.md secao 1). Nao alterar a ferramenta viva.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Montagem por cientifico-T238-s1 (etapa 0, 2026-10-11)

OBJETIVO UNICO: ferramenta NOVA e vizinha (nome proposto: sobrepor-nota.js), na outbox, que acrescenta
overlay datado a documento existente em fase preparada/validada, sem alterar 1 byte do corpo verbatim,
gravando entrada no .log.md, com teste automatizado. NAO alterar preparar-linhagem.js nem nenhum arquivo vivo:
o executor escreve so em research/tarefas/T-238/outbox/ (codigo/sobrepor-nota.js, codigo/sobrepor-nota.test.js,
tabelas/*.txt, resultado.md com instrucao de aplicacao: sha256 LF antes de cada escrita, modelo T-230 secao 1,
incluindo a linha nova em test/run.js ARQUIVOS). Quem instala e o revisor-integrador.
CRITERIO DE MORTE (da tarefa): falha se a rota alterar qualquer byte do corpo verbatim, ou nao gravar entrada
no .log.md, ou se algum teste existente passar a falhar (npm test inteiro antes e depois em copia).
MEDIR, nao concordar: (i) ida-e-volta nos CASOS REAIS congelados (PSQ artigo, PSQ RH, PSQ NP, C-020): remover do
arquivo atual o bloco inserido a mao, reaplicar com a ferramenta e exigir igualdade byte a byte com o atual;
(ii) fixtures sinteticos; (iii) tentativa de refutar: texto com CRLF, ancora ausente/duplicada, destino em fase
migrada, log ausente, digest do corpo mudado. Declarar o que a ida-e-volta NAO prova (a pre-imagem nao foi lida do git).
INTERACAO: T-237 altera a norma de superficies; esta tarefa nao a toca. Declarar a dependencia de norma
(FONTES-E-ESCRITA.md 2: legado = apenas overlay/relacao) como leitura.

### Reentrada (2026-10-12): RC-T-238 maior + OP-906
Corrigir o candidato na outbox: (1) fail-closed por allowlist explicita (research/linhagens/**/ em fase preparada ou validada com linha em propriedade.md; research/evidencias/brain/*/evidencia.md); recusar PAPEIS.md e outra norma, com teste; (2) guarda de fontes-legadas/ sem distincao de caixa; (3) recusar alvo que nao decodifica UTF-8 limpo. Mutacoes novas para os guardas; npm test em copia exclusiva; republicar sha256 no resultado.md secao 1. Nao alterar ferramenta viva.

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
| research.ferramentas.preparar-linhagem | research/ferramentas/preparar-linhagem.js | acad415ee8819cca06c790afff040e50973768bc1a66d57c2bc8002dae4adf82 | ferramenta viva (NAO alterar): aplicar recusa destino existente (l.415); invariante do corpo verbatim; padrao de funcao exportada |  |
| research.ferramentas.historico | research/ferramentas/historico.js | c0d8247080b40c056f1da45aa438c18425ff14e16d4d72a02fd137cd93d94742 | appendHistory/readEntries/shortDigest: formato do .log.md e CHANGE_TYPES |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | dataLocal, usado por historico.js e preparar-linhagem.js (dependencia de require) |  |
| T-238.run | test/run.js | 6739f1cdac0ed70bdd7ba033ac5f83b931a1c008ed35b720c0062eb323753df0 | lista ARQUIVOS onde o teste novo entra (sha256 pinado na instrucao de aplicacao) |  |
| OP-890 | research/oportunidades/OP-890-nao-ha-rota-de-ferramenta-para-overlay-datado-em-documento-p.md | 0d0d1e44aca29c5928cde932034818683b15319a3c44814d81b559148e90edfa | origem da tarefa |  |
| RES-T-230 | research/tarefas/T-230/outbox/resultado.md | b481b3dc9a7974654c3934c96a89d83786673084a8ee9d6fbb1976676fe1ebf3 | modelo da secao 1: instrucao de aplicacao com sha256 antes de cada escrita |  |
| RES-T-228 | research/tarefas/T-228/outbox/resultado.md | ac7aedbfbdf040597116ae37c180dd5a32171b5b25674db6c6717e462a21d251 | caso real A3/A5 (4.3): rota (a), onde o overlay entra em PSQ-* |  |
| T-227.nota-datada | research/tarefas/T-227/outbox/nota-datada.md | 6c2ad3580b75000318766644930d86dc004ee930899b319ace8e4fa228e4f3b6 | caso real T-227: tres aplicacoes e lugar |  |
| PSQ-artigo-final-primorial-dilation | research/linhagens/psq/PSQ-artigo-final-primorial-dilation.md | babfff8e2981ab42e5700445f474a9d897f4c59aad13bb257e89f156a7426096 | caso real A3, ja editado a mao: overlay no cabecalho (alvo da prova de ida-e-volta) |  |
| research.historico.linhagens-psq-psq-artigo-final-primorial-dilation | research/linhagens/psq/PSQ-artigo-final-primorial-dilation.log.md | 645911f7b89bfaeac7c831f845ee78fce0f608dec7167f02662b82f0d21c8863 | entrada 3 manual, formato de referencia |  |
| PSQ-teoria-rh-resumo | research/linhagens/psq/PSQ-teoria-rh-resumo.md | 11ce2d592fb812a137643104cba24f2c4e480d21dabd7027bfe428fdf3e522d9 | caso real A5, ja editado a mao |  |
| research.historico.linhagens-psq-psq-teoria-rh-resumo | research/linhagens/psq/PSQ-teoria-rh-resumo.log.md | 7d7fcceb0f9642a31dee44f1e468b782e7e0858d203c3aec2c918ac9862e9a66 | historico do caso A5 |  |
| PSQ-complexidade-np-bacias-crt-resumo | research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md | 657f120af6583c085ab2feb7113c3d77e0c981b8e48c534dd58ac8bf14c78a13 | caso real T-227 (psq), ja editado a mao |  |
| research.historico.linhagens-psq-psq-complexidade-np-bacias-crt-resumo | research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.log.md | 580e2faf10b9636e72e2cef7ef6cef4379f20a091a007c83dd6f967438fe6ba4 | historico do caso T-227 psq |  |
| EVD-A-BRAIN-C-020 | research/evidencias/brain/C-020/evidencia.md | 4e2b9fa8ba339f26318035092fce8feb661195efedf85bf94f8b9d3252f2e341 | caso real T-227 (dossie): secao inserida antes de Limitacoes, ja editada a mao |  |
| research.historico.evidencias-brain-c-020-evidencia | research/evidencias/brain/C-020/evidencia.log.md | f12b2943b53bef1b83599c177beb95a3d5c17aba4f0355ed897a0d4d5c82055e | historico do caso C-020 (entrada 5 manual) |  |
| RC-T-238 | research/revisoes/RC-T-238-sobrepor-nota-js-recusa-por-fase-so-migrada-legado-sem-linha.md | 1842aab9f592c4297c3122cf5f5d3db6c08552cdb6cd43712f3cff71bfb3f3f3 | parecer MAIOR: achados 1, 2, 4 a corrigir |  |
| OP-906 | research/oportunidades/OP-906-sobrepor-nota-js-t-238-sem-linha-deve-ser-fail-closed-com-al.md | 01abf8bdd998f1fc6d4d39d9c6a49c2f6a5e3790200fc45be424e79c12b1e115 | oportunidade que bloqueia T-238 |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-232 a T-237 | rodam em paralelo; T-237 mexe na norma de superficies (FONTES-E-ESCRITA.md): esta tarefa NAO a toca nem a propoe alterar, apenas a le |
| research/testes/busca-literal.test.js | referencia de padrao de suite; puxa dependencias proprias (T-150) fora do objeto; o padrao e node:test simples, descrito nas instrucoes |
| research/testes/operacao.test.js | suite grande que ja importa preparar-linhagem.js; a ferramenta viva nao muda, entao nao e fonte; o npm test inteiro antes/depois a cobre |
| demais arquivos de research/linhagens/psq/ e research/evidencias/ | so os cinco casos reais citados pela tarefa e pela OP-890 entram |
| research/ferramentas/ (demais) e fontes-legadas/ | irrelevantes ao objetivo; nada de legado e escrito |
| git history (pre-imagem dos casos reais) | fora do bundle: a prova usa ida-e-volta (remover o bloco inserido do arquivo atual e reaplica-lo), que so precisa de arquivos congelados |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
