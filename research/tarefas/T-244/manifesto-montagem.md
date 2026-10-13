---
id: montagem:T-244:7ece07de-0d40-4e6e-bc58-2925e09955ff
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-13
atualizado_em: 2026-10-13
autoria: Guilherme Farias Lima
gerado_por: revisor-integrador
tarefa_id: T-244
papel: revisor-integrador
tarefa_sha256: aee6ce98f3b35538380cb19c7cad327c129f249ee557043277c03e588174def6
tarefa_contrato_sha256: c9c1a6aa866479ae2f7646f5f447876a3e038cabbc4907b21b39bf4fa0ce4ad6
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, nota-datada.md, como-regenerar.md, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-244

## Instrucoes

Ordem direta do dono (Guilherme): seguir com as OPs abertas ('pode seguir', 'CONTINUE', 2026-10-11/12). Origem: proposta de T-240 (resultado concluido, RC-T-240 resolvida) e OP-903. Objetivo e criterio de morte: os de tarefa.md, inalterados.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T244-s1`, 2026-10-13, etapa 0)

Tarefa de registro, sem experimento. O executor NAO aplica nada: escreve so em `research/tarefas/T-244/outbox/`. Quem aplica e o `revisor-integrador`, depois da barra §2.5 (FONTES-E-ESCRITA §7.1: o `agente-cientifico` propoe na outbox; nao escreve em `artigos/`). NOTA DE PAPEL: `tarefa.md` grava `papel: revisor-integrador` (herdado da proposta de T-240, que fala em aplicar), por isso o `papel.md` congelado e o do integrador; quem executa esta etapa 1 e o `agente-cientifico` por ordem direta do arquiteto, e escreve apenas na outbox. O defeito (papel da tarefa nao bate com o ator que produz o texto) e declarado em `prova-contexto.md` e no retorno. Modelos de forma: `T-241/outbox/nota-datada.md` e `T-232/outbox/nota-datada.md` (no bundle).

O que a saida diz, uma nota por alvo (conteudo de T-240 §1 a §3, sem acrescentar leitura nova):

| alvo | onde | forma |
|---|---|---|
| A. draft da Frente C, tres linhas | `artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex`: resumo (hoje l.23 'consistent with Iwaniec's theorem'), 'Quadratic Scaling' (l.76) e Related Work (l.190 'was proved by Iwaniec') | nota datada VISIVEL (FONTES-E-ESCRITA §7.2), delimitada por `% --- nota datada T-244 / OP-903 (data) ---` e `% --- fim da nota datada T-244 ---`; `.log.md` companheiro (§7.5) |
| B. RESUMO primos_gaps l.22 | overlay em `research/linhagens/psq/PSQ-primos-gaps-resumo.md` | `sobrepor-nota.js --local cabecalho` |
| C. RESUMO Frente C l.37 | overlay em `research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md` | idem |
| D. errata das notas de T-227 e T-232 | a mesma nota B e C traz um paragrafo de errata: 'corpo de Iwaniec 1978 nao lido' (T-227) e 'corpo de Iwaniec 1978 e 1971 NAO lido' (T-232) ficam obsoletos; no draft, o mesmo no bloco de T-232 | acrescimo, nunca reescrita |

Obrigatorias na outbox: `resultado.md`, `nota-datada.md` (texto pronto, ponto de insercao, comando e entrada de `.log.md` por alvo), `como-regenerar.md`. Opcionais: `codigo/verifica-t244.js` (le SO o bundle), `tabelas/verifica-t244.txt`, `propostas.md`.

### 2. SUPERFICIE DE ESCRITA (resolvida na montagem; a etapa 1 nao a re-resolve)

FONTES-E-ESCRITA §2, §7, §8 (congelado). Nenhuma copia da nota vai para `fontes-legadas/`. Os dois PSQ do lado `research/` NAO entram no bundle (entidades em fase `validada`, guarda de dual-write; mesma escolha de T-232 e T-241). Estrutura medida na montagem em 2026-10-13 (`grep -n -E '^---$|^> \*\*Nota datada|^>$'` e `wc -l`): PSQ-primos-gaps-resumo.md tem 154 linhas, nota de T-227 em l.31-51, nota de T-232 em l.53-77, l.78 em branco, l.79 `---`; PSQ-complexidade-np-bacias-crt-resumo.md tem 162 linhas, nota de T-227 em l.31-74, nota de T-232 em l.76-100, l.101 em branco, l.102 `---`. Cada um tem `.log.md` com 22 linhas hoje. O PSQ de Bacias nao contem a palavra Iwaniec (`grep -c` = 0) e nao recebe nota. A ferramenta calcula a posicao sozinha e escreve a entrada de historico.

### 3. ORDEM E COMPATIBILIDADE COM T-241 (em_conformidade na montagem, era em_revisao na abertura de T-244; fotografia no bundle)

T-241 propoe notas (OP-904/OP-905: TIMEOUT de K=258 e Hagedorn) nos MESMOS tres lugares. Regra a declarar na entrega: (i) ordem de aplicacao: T-241 primeiro, T-244 depois; (ii) nenhuma duplicacao: a nota de T-244 trata so de Iwaniec (cota, 1971/1978) e a de T-241 so de K=258 e Hagedorn; cada uma cita a outra por tarefa, nunca por linha; (iii) PSQ: `sobrepor-nota.js` acrescenta depois da ultima linha do cabecalho, entao as duas notas coexistem em qualquer ordem; (iv) draft: a nota de T-241 entra depois de `\end{table}` (acima das de T-232 e T-244), a de T-244 entra depois dos blocos de T-232 que ela corrige; ancorar por TEXTO, nunca por numero de linha, porque a nota de T-241 desloca todas as linhas abaixo da l.73; (v) `.log.md` do draft: quem entrar primeiro o cria com a entrada 1 (`criacao`, FONTES-E-ESCRITA §7.5); o segundo anexa. Se T-244 for aplicada antes de T-241, o integrador troca a ordem das entradas. (vi) a nota de T-241 para o draft e comentario `%` invisivel; a norma §7.2 pede nota VISIVEL; a etapa 1 declara a divergencia sem editar T-241.

### 4. CRITERIO DE MORTE, PRE-REGISTRADO ANTES DE MEDIR NA ETAPA 1

Os dois ramos de `tarefa.md`. Ramo 1: `verifica-t240.js` reencontra T1/T2, T6/T7, T13/T14 nos extratos. Na etapa 0 foi rodado (`node research/tarefas/T-240/outbox/codigo/verifica-t240.js`, Node v26.7.0, saida identica a `verifica-t240.txt` por `diff`, 24 trechos presentes, 6 controles negativos ausentes, 0 falhas); a etapa 1 NAO roda o script de T-240 (le o bundle de T-240, que nao esta aqui) mas refaz a busca dos mesmos trechos nos extratos copiados para este bundle, por `verifica-t244.js`. Ramo 2: medido na etapa 0 com `node research/ferramentas/busca-literal.js buscar --termo "T-240" --em artigos --em research/linhagens --controle "T-232::research/linhagens/psq/PSQ-primos-gaps-resumo.md" --permitir-ilegiveis`: motor rg-harness, 1170 arquivos varridos, 17 ilegiveis (PDF/PNG), 0 hits; controle positivo T-232 reencontrado (5 hits em PSQ-primos-gaps-resumo.md). Tambem 0 hits para `C_0(r)`, `RC-T-240` e `OP-903` na mesma raiz (controle `Demonstratio` reencontrado no draft). Zero sobre corpus parcialmente ilegivel nao e ausencia total; o limite fica declarado. A etapa 1 NAO repete a varredura do repositorio; cita-a como relato e tenta refuta-la dentro do bundle (as linhas do draft e dos RESUMO no bundle nao citam T-240).

### 5. OBRIGACOES

1. Todo numero nomeia o comando ou o script; todo trecho entre aspas e conferido verbatim por linha pelo `verifica-t244.js`, que le o bundle.
2. Profundidade de fonte externa (AGENTS.md §2.11) ao lado de cada afirmacao: Iwaniec 1971 `[LIDO — imagens, revista pp. 1-3 e 28-30; pp. 4-27 nao lidas]`; Iwaniec 1978 `[LIDO — texto completo, OCR; pp. 227-229 so por OCR]`. Afirmacao de ausencia ('nao ha cota r^2 sem log') leva a marca de profundidade junto (RC-T-240 achado 1).
3. A linha 29 do draft (`\cite{Erdos50,Iwaniec78}` como tema classico) NAO atribui cota e fica fora; sao tres linhas (23, 76, 190), nao quatro (RC-T-240 achado 2).
4. Mencionar OP-877 / openai-math 021a como apoio NAO verificado de `h(k) <= C k^2/(loglog 3k)^2`, para nao sugerir que `O(n^2)` ficou sem apoio algum (RC-T-240 achado 3); corrigir a atribuicao a Iwaniec nao decide se `j(P_n#) = O(n^2)` e verdade.
5. O draft e texto autoral (AGENTS.md §2.1): reescrever a l.190 e proposta ao autor, nao edicao. Nao retratar claim; nao promover; nao ler Vaughan nem Jurkat-Richert.
6. Hajdu-Saradha 2012 diverge do corpo (`log r` contra `log^2 r`): entra como divergencia registrada (T-240 §3, ultima linha), nao como erro afirmado.
7. Pergunta de transferencia (agente-cientifico §8) ao fim de `resultado.md`.

### 6. FORA DO OBJETO

Escrever em `artigos/`, `fontes-legadas/` ou nos PSQ; reler os PDFs de Iwaniec; K=258 e Hagedorn (T-241); decidir se `j(P_n#) = O(n^2)`; tarefas paralelas T-239 a T-243.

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
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 10e3a28e0dbe2062632443d8c255f3f7f9e1240095b07f488b3f0276a6009dbb | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | db74adb4d2c49d1e33b4368289a86be2b00bdd476ccfaee339d46539a2435c63 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 4f75874a7d773190f0d6c3641680e9b3140155e41a6c381f731c975fb3e510bf | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 7ec6767b47386bef7e17a34b58fce39b7b18407553b95c96edd8bf698f127b0d | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| T-244.t240.resultado | research/tarefas/T-240/outbox/resultado.md | c746688fb017ba51d17b15697185ab66e22866f1222ffac78f81453cd4df17cd | resultado de T-240: forma das cotas, confronto linha a linha (T-240 concluida) |  |
| T-244.t240.verifica | research/tarefas/T-240/outbox/codigo/verifica-t240.js | caecd84f3de4997450b7ea20005cb1f2f29cfc2d769bdaaf9880ba42d91f5138 | verificador de T-240 (referencia de forma; T-240 concluida) |  |
| T-244.t240.tabela | research/tarefas/T-240/outbox/tabelas/verifica-t240.txt | b165dede42f2c9d98178e2f22d527a933edbda69f3fdd56fccccecce1319fe9c | saida do verificador de T-240: T1-T24, N1-N6 (T-240 concluida) |  |
| T-244.t240.como-regenerar | research/tarefas/T-240/outbox/como-regenerar.md | 2a78ec20c03c81a584672b2cb78f67a7ce5f2199cf9c5365027285e8151b3e85 | comando de regeneracao de T-240 (T-240 concluida) |  |
| T-244.t240.propostas | research/tarefas/T-240/outbox/propostas.md | 8d25af822f9e43a5a993ac98bddc7684954c1167cd0ecab97f190de13441e6d0 | proposta que originou T-244 (T-240 concluida) |  |
| IWA-1971-actaarith-19-1-extrato | research/tarefas/T-240/fontes-externas/IWA-1971-actaarith-19-1-extrato.md | 737463027df3186acfa5953b0d12f4673b0dac5645b67bb38e52ab3e08a966a0 | extrato verbatim de Iwaniec 1971 (T1-T5) |  |
| IWA-1978-dema-11-225-extrato | research/tarefas/T-240/fontes-externas/IWA-1978-dema-11-225-extrato.md | 1bc4199005bbd415c0327a3580f6be2cf3295a8f85ec9140efe09066f4edf18a | extrato verbatim de Iwaniec 1978 (T6-T12) |  |
| IWA-terceiros-mcom-extrato | research/tarefas/T-240/fontes-externas/IWA-terceiros-mcom-extrato.md | ef34545faaf11fab8e2fb82306016102466667ab981aa44f587342049c824c52 | extrato de Hajdu-Saradha e Costello-Watts (T13-T16) |  |
| T-240.fontes-externas.tentativas | research/tarefas/T-240/fontes-externas/tentativas.md | 55ee0f986a33b0d979d65692520a6ec7b28a59d59ff46bce0125b618668db9de | como os dois artigos foram obtidos e sha256 dos PDFs (T17) |  |
| T-240.montagem.busca-atribuicoes | research/tarefas/T-240/montagem/busca-atribuicoes.md | 982492ee59e676450c91fe9f516ee2c96abb2d4df08f6a58764e2a0b209b5feb | varredura de presenca de Iwaniec feita na montagem de T-240 |  |
| RC-T-240 | research/revisoes/RC-T-240-t-240-sobrevive-tres-ajustes-de-escopo-e-profundidade-de-lei.md | 51e8e2e6914116f3ebb82768d5ce9d4f1b9735f1ada0eec0d208ee289556285e | parecer de merito de T-240 (tres ajustes de escopo e profundidade) |  |
| OP-903 | research/oportunidades/OP-903-vao-de-literatura-corpo-de-iwaniec-1978-e-1971-nunca-lido-at.md | 867071fcc227f35e130b54cac222621b247fab08979ae1febd379ed152f748d3 | oportunidade de origem |  |
| OP-877 | research/oportunidades/OP-877-rebaixar-k-crit-0-43-pi-b-2-validado-analiticamente-iwaniec-.md | cea6678ed386f689a9703a125f7d8f3d258eec40276e88798f43edf9199226b3 | origem do apoio 021a (h(k) <= C k^2/(loglog 3k)^2, nao verificado) |  |
| T-244.t227.nota-datada | research/tarefas/T-227/outbox/nota-datada.md | 6c2ad3580b75000318766644930d86dc004ee930899b319ace8e4fa228e4f3b6 | texto aplicado nos dois PSQ: 'corpo de Iwaniec 1978 nao lido' (T-227 concluida) |  |
| T-244.t232.nota-datada | research/tarefas/T-232/outbox/nota-datada.md | 0a8720d95e858cfc95eb78cc239dcd841bce35efb35fbb6de236f7f180b637ff | texto aplicado no draft e nos PSQ: 'corpo de Iwaniec 1978 e 1971 NAO lido' (T-232 concluida) |  |
| T-244.t241.nota-datada | research/tarefas/T-241/outbox/nota-datada.md | 11e8ae1da25454126cb0a27a480071cfead0165ffe268e7b03e578b908f7ded5 | notas propostas por T-241 para o mesmo draft e os mesmos PSQ: ordem e compatibilidade (T-241 em_conformidade na montagem; fotografia mutavel) | em_conformidade |
| RC-T-241 | research/revisoes/RC-T-241-t-241-sobrevive-dois-ajustes-de-escopo-formulacao-do-lab-vem.md | b506a6b4453cb216196e866e8a04872aa19232dd515562e8707becf833e3c8d6 | parecer de merito de T-241 (ajustes que mudam o texto das notas dele) |  |
| T-244.draft | artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex | babf8bb551a49ea8500a29b934a45017cbe58a50bb348f52e9faa9dfed0eea1a | alvo: l.23, l.76, l.190 e blocos de T-232 (estado de hoje) |  |
| T-244.resumo-gaps | fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md | 587bb66fe93ba780fc6ebce3ac48f44487867f49763a99bd43c983136a1bf53e | RESUMO l.22 'Analitico' (texto original que o overlay anota) |  |
| T-244.resumo-frente-c | fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md | fe498dd27f33be3caf4e1e4a2efd6d5576e0209423a290dfeef9bd894f20d789 | RESUMO l.37 'alinhado com Iwaniec' (texto original que o overlay anota) |  |
| research.governanca.fontes-escrita.v1 | research/governanca/FONTES-E-ESCRITA.md | d0dd0b50d6e30fc3b1161aa8cc8792cc710be04ef0096c035be3c12d117f975c | norma de escrita aplicada (secoes 2, 7, 8) |  |
| research.ferramentas.sobrepor-nota | research/ferramentas/sobrepor-nota.js | 0d7fb4755bc5f15a62f9ac61f568f31be1c26c2816029e51b83c0232700ebe24 | ferramenta de overlay (uso e invariantes) |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | dependencia estatica de sobrepor-nota.js |  |
| research.ferramentas.historico | research/ferramentas/historico.js | c0d8247080b40c056f1da45aa438c18425ff14e16d4d72a02fd137cd93d94742 | dependencia estatica de sobrepor-nota.js |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | busca literal com controle positivo (criterio de morte) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/linhagens/psq/PSQ-primos-gaps-resumo.md, PSQ-complexidade-np-bacias-crt-resumo.md, PSQ-bacias-compostas-induzidas-por-crt.md (e os .log.md) | lado research/ de entidade em fase validada: a origem legada e a autoritativa e ja esta no bundle (RESUMO). Estrutura medida na montagem (instrucoes §2). O de Bacias nao contem Iwaniec (`grep -c Iwaniec` = 0) e nao recebe nota |
| research/tarefas/T-240/bundle/, eventos/, fontes-externas/*.log.md, fontes-externas/extrato240.js, outbox/ (demais) | copia congelada das mesmas fontes que entram aqui pela origem; historicos e script de extracao nao mudam a conclusao; o resultado, o verificador e a saida bastam |
| research/tarefas/T-241/outbox/ (exceto nota-datada.md), fontes-externas/, bundle/ | so a ordem e a compatibilidade das notas importam; K=258 e Hagedorn sao de T-241 |
| research/tarefas/T-227/outbox/ e T-232/outbox/ (exceto nota-datada.md), T-227 e T-232 bundle/ | as notas aplicadas estao em nota-datada.md; os numeros delas nao sao reabertos |
| artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex | tem o bibitem Iwaniec1978 (l.403-406), que T-240 §3 mediu como nao citado por chave no texto (`grep -n -E` com a chave, GNU grep 3.0, so a l.403); nao atribui cota a Iwaniec; fora do objeto |
| 9 arquivos de artigos/ e fontes-legadas/ com a palavra Iwaniec fora do draft, dos dois RESUMO, do artigo da Frente G e dos PSQ | `node research/ferramentas/busca-literal.js buscar --termo Iwaniec --em artigos --em research/linhagens --em fontes-legadas --controle ...` (motor rg-harness, 1874 arquivos, 0 ilegiveis, 46 ocorrencias, controle positivo no draft). Abertos por `grep -n` nas linhas: paper_primorial_dilation.md (Fouvry-Iwaniec 1983, Iwaniec-Kowalski, Linnik-Iwaniec), PREPRINT_DRAFT.md e 05/en/main.tex (Iwaniec-Kowalski): outras obras, nenhuma atribui cota a Jacobsthal. NAO abertos: 05/pt/main.tex, 06/en/main.tex, 07/preprint_selberg_duplication.tex, spectral_thermometer.tex, prova_Ck_Ok.md e uniformidade_elliott_halberstam.md (1 ocorrencia cada); classe em bloco, limite declarado |
| fontes-legadas/ (demais arquivos) | nao declarados; ausencia de arquivo nao e inexistencia |
| research/tarefas/T-239, T-242, T-243 | tarefas paralelas, fora do objeto |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| pp. 4-27 de Iwaniec 1971 | nunca lidas (T-240 §4.3); a nota nao afirma nada sobre o Teorema 1 nem sobre o que elas dizem |
| conferencia dos PDFs de Iwaniec com a fonte direta (editora, ICM) | desafio de bot nao contornado (T-240 tentativas.md, T17); a leitura veio de copias do Internet Archive (1978) e da biblioteca digital do ICM (1971) |
| T-241: aprovacao e aplicacao das notas dele | T-241 estava em_conformidade na montagem (em_revisao na abertura de T-244); a ordem declarada nesta entrega e condicional a ele chegar a concluida |
| os 6 arquivos com 1 ocorrencia de Iwaniec nao abertos | ver exclusao em bloco; T-240 §4.7 ja declarou 13 arquivos nao classificados em outro recorte |
