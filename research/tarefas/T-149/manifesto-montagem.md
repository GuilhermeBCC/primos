---
id: montagem:T-149:97144e34-b8e4-47aa-8056-c396da4ee4a4
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-14
atualizado_em: 2026-09-14
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-149
papel: agente-cientifico
tarefa_sha256: 6363834e38dde6a13de6c8fb1615f50846afd085e57cc8c06f0cc6f3a7cd7e4b
tarefa_contrato_sha256: 175673eb0b757a12a8437b748d369b504398ef66ffedd539d2552e0bf813c784
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-149

## Instrucoes

Proposta pelo executor de T-148, confirmada por agente-1. Motivo declarado: a propria `OP-591` declara, em "O que NAO se sustenta", que *"a normalizacao `x^{1/(2k)}` foi assumida, nao medida"*. `T-148` confirmou a POSICAO dos picos e a derivacao que a explica, mas a derivacao preve duas coisas — posicao `gamma/k` e amplitude `x^{1/(2k)}` — e so a primeira foi testada. A amplitude e o unico dos dois lados que depende de RH: a frequencia `gamma/k` sai da parte imaginaria do zero e vale com ou sem RH, enquanto o expoente `1/(2k)` sai da parte real e so vale se `Re(rho) = 1/2`. Medir o expoente e, portanto, testar a metade da previsao que ainda esta aberta, com o crivo que a tarefa ja sabe rodar. CRITERIO DE MORTE: falha se o expoente ajustado para `k=2` cair fora de `[0,20; 0,30]` (previsto 0,25) com intervalo de confianca que exclua `0,25`, ou se o expoente de `k=3` nao for menor que o de `k=2` — isto e, se a ordenacao prevista `1/(2k)` decrescente em `k` nao aparecer. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel |  |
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
| OP-591 | research/oportunidades/OP-591-picos-de-fft-do-erro-k-livre-caem-em-gamma-k-nao-so-gamma-2-.md | 6968f318c344ad83e38bd7ea17308ad5be4d625d5c04fb1b55cd5fd0a80f1a54 | fonte cientifica: oportunidade de origem, criterio de morte e ressalva "x^{1/(2k)} foi assumida, nao medida" que esta tarefa fecha |  |
| LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA | research/labs/unificacao-fine-structure-alpha/lab.md | 220c412cd9ed05142643f75936741a34e4655e8f83e8f841771126e2cf5f792c | fonte cientifica: objeto e criterio de encerramento do lab que esta tarefa serve |  |
| artefato:research/tarefas/T-148/outbox/resultado.md | research/tarefas/T-148/outbox/resultado.md | 237dad73dd43ca077d1ddbf2b4a9b26544c9ab3ba215a39f3baa8c23a93ee4dc | fonte cientifica: reproducao anterior do crivo k-livre em N=10^9, ground truth de zeta(k), e cautela de ambiente nao quiescente (OP-440) reaproveitada aqui | concluida |
| artefato:research/tarefas/T-148/outbox/codigo/espectro-k-livre-gamma-sobre-k.py | research/tarefas/T-148/outbox/codigo/espectro-k-livre-gamma-sobre-k.py | 63e2758debf21e03896deaff58da946eb12878b623ff900518b4b106a8cbc1e1 | fonte cientifica: crivo k-livre ja auditado e com sha256 reconferido em T-148 (OP-594); base reaproveitada para o crivo desta medicao | concluida |

## Exclusoes

| caminho | motivo |
|---|---|
| research/labs/unificacao-fine-structure-alpha/codigo/expoente-amplitude-k-livre.py | lido durante a montagem (etapa 0 autoriza), mas o proprio cabecalho do arquivo declara proveniencia do dono, fora do rito de tres atores, com o pedido explicito "quem usar isto deve REPRODUZIR, nao confiar"; e alem disso o metodo do arquivo (bins fixos) diverge do que a tarefa pede ("regressao em janelas deslizantes de log x"). Nao congelado; a medicao desta tarefa e feita por script novo, escrito na etapa 1, informado pela ideia do metodo (mediana de \|E\| em bins de log x) mas nao pelos bytes deste arquivo |
| research/labs/unificacao-fine-structure-alpha/codigo/controle-expoente-bernoulli.py | lido durante a montagem pela mesma razao acima; mesma proveniencia declarada nao vetada. O achado que ele documenta — embaralhar um multiconjunto de tamanho fixo produz ponte browniana, nao passeio aleatorio livre, e por isso NAO serve de controle para o expoente — e uma lacuna metodologica real que a etapa 1 desta tarefa precisa evitar; a leitura entra como conhecimento, nao como fonte frozen |
| research/labs/unificacao-fine-structure-alpha/codigo/nulo-casamento-ao-acaso.py | lido durante a montagem; pertence ao objeto de T-148/OP-591 (casamento de picos com gamma_n/k), nao ao objeto desta tarefa (expoente de amplitude). Sem uso aqui |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
