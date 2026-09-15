---
id: montagem:T-160:93f906ec-8e67-4409-81d3-702732875ca0
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-15
atualizado_em: 2026-09-15
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-160
papel: agente-cientifico
tarefa_sha256: 5480476aa76b4568fd7dcde661dd180854cd7e31debd677b5405255ce9715837
tarefa_contrato_sha256: 3be03a68b5f2d488aeed9a24b32c3a07a9f18f585006078fb3aeec3ba17ef3d2
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-160

## Instrucoes

Proposta pelo executor de T-127, confirmada por agente-3. Motivo declarado: T-127 mediu que as duas celulas do REGISTRY declaram titulo e nada mais — C-044 nao cita caminho nenhum ("Framework completo"), C-083 cita um .md ausente do disco — e por isso `rigor` e `modo_sustentacao` nao sao derivaveis sem inventar. Os dois sao o resto da diferenca entre os 80 claims do REGISTRY e os dossies de `research/evidencias/brain/`. CRITERIO DE MORTE: se a busca por caminho e por termo exato nao achar nenhum dos dois artefatos em `fontes-legadas/` nem no restante do repositorio, a tarefa nao produz classificacao — entrega o negativo com as consultas registradas e devolve os dois claims para decisao do dono. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Busca ja executada na etapa 0 (montagem) — nao repita

As buscas abaixo ja foram rodadas por quem montou este bundle, cobrindo `fontes-legadas/`, `research/`, `docs/`, `lib/` e `codigo/` do repositorio inteiro (a autorizacao de ler o repo completo termina no congelamento; o executor da etapa 1 NAO tem essa autorizacao e usa os resultados abaixo em vez de refazer a varredura).

**Celulas do REGISTRY (`fontes-legadas/brain/REGISTRY.md`), transcritas integrais:**
- linha 132: `| C-083 | Conjectura de Repulsão de Cliques: C_V(M_1)² ≤ C·ω(P_p), limitando o excesso | ✅ | `docs/CONJECTURA_REPULSAO_FORMAL.md` | 30/mai |`
- linha 167: `| C-044 | 4 Leis Termodinâmicas Primorial | ✅ | Framework completo; **4ª lei corrigida H·T~(ln ln X)²** (era ³) — retratação parcial R-12 | mai |`
- linha 232 (retratacoes): `| R-12 | "4ª lei de C-044: H·T ~ (ln ln X)³" (parcial) | 16/jul | Duplicação do fator assintótico na substituição 115→119 (`horizonte_eventos_primos.md`): log₂(1/p)~ln ln X contado 2×. Expoente correto = 2 (3 vias: leis 1ª+2ª; eq. de estado linha 115; código). Leis 1ª–3ª e fenomenologia intactas. | P-015; §29 |`

**Busca 1 — existencia em disco (nome de arquivo), comando `find`, raiz = todo o repositorio exceto `node_modules/` e `.claude/worktrees/` (esta ultima e um worktree git paralelo de outra tarefa, fora do escopo de propriedade desta montagem):**
```
find . -iname "*CONJECTURA_REPULSAO_FORMAL*" -not -path "*/node_modules/*" -not -path "*/.claude/worktrees/*"
find . -iname "*entropia_salto_quadratico*" -not -path "*/node_modules/*" -not -path "*/.claude/worktrees/*"
find . -iname "*horizonte_eventos_primos*" -not -path "*/node_modules/*" -not -path "*/.claude/worktrees/*"
find . -iname "*obj_5_fisica_termodinamica*" -not -path "*/node_modules/*" -not -path "*/.claude/worktrees/*"
find . -iname "*verifica_gamma.cpp*" -not -path "*/node_modules/*" -not -path "*/.claude/worktrees/*"
```
Resultado: **zero ocorrencias** para os cinco padroes. Nenhum arquivo com esses nomes existe no disco, nem em `fontes-legadas/` nem no restante do repositorio.

**Busca 2 — citacao em conteudo (termo exato), via `research/ferramentas/busca-literal.js` (motor `rg-harness`, ripgrep 14.1.1), 15.005 arquivos varridos sob `fontes-legadas`, `research`, `docs`, `lib`, `codigo`:**
```
node research/ferramentas/busca-literal.js buscar \
  --termo "CONJECTURA_REPULSAO_FORMAL" --termo "entropia_salto_quadratico" \
  --termo "horizonte_eventos_primos" --termo "obj_5_fisica_termodinamica" \
  --em fontes-legadas --em research --em docs --em lib --em codigo
```
Resultado: **609 ocorrencias**, e **todas** sao citacoes do nome dentro de texto em prosa — nunca o proprio arquivo existindo com esse caminho. As fontes primarias das citacoes sao `fontes-legadas/brain/REGISTRY.md` (linhas 132 e 232), `fontes-legadas/brain/propostas_arquivadas/P-015_correcao_C044_gamma_nicolas/PROPOSTA.md` (linhas 14, 35, 39, 43, 61, 100, 115) e copias congeladas dessas duas fontes dentro de bundles de outras tarefas (`research/tarefas/T-1xx/bundle/...`), que herdam a citacao por serem fotografias do REGISTRY, nao por conterem o artefato. Nao houve necessidade de controle positivo separado (`controle_positivo` so e computado pela ferramenta quando `total_hits == 0`; aqui os proprios 609 hits ja provam que o mecanismo de busca esta lendo o corpus).

**Leitura:** os dois artefatos citados pelas celulas — `docs/CONJECTURA_REPULSAO_FORMAL.md` (C-083) e a trinca que sustenta "Framework completo" de C-044 (`entropia_salto_quadratico.js`, `horizonte_eventos_primos.md`, `objetivos/obj_5_fisica_termodinamica/README.md`, todos nomeados pela propria proposta P-015 arquivada, fonte congelada acima) — **nao existem em nenhum lugar do repositorio hoje**. O criterio de morte da tarefa disparou: a busca por caminho e por termo exato nao achou nenhum dos artefatos.

**O que o bundle NAO resolve, e fica para a etapa 1 decidir dentro do que ja foi congelado:** a proposta P-015 (arquivada, nao enactada — ver seu proprio cabecalho "Decisao: Revisada por Guilherme, findings aceitos. Enacao pendente") documenta que o "³" de C-044 nasceria de um slip algebrico em `horizonte_eventos_primos.md:119`, hoje tambem ausente do disco. Isso e leitura documental sobre um artefato que nao existe mais — nao e o artefato. Se essa leitura basta para derivar `tipo`/`rigor`/`modo_sustentacao` de C-044, ou se a ausencia do proprio artefato mantem os tres nao-derivaveis (como T-127 ja concluiu para C-044), e julgamento da etapa 1, nao desta montagem.

**Pista ja registrada por T-127 (outbox/resultado.md §3, congelada abaixo) para nao refazer trabalho:** para C-083, T-127 ja notou que `tipo` **seria** derivavel como `conjectura_matematica` pela palavra "Conjectura" no proprio enunciado e pela desigualdade formal que ele traz — mas `rigor` e `modo_sustentacao` T-127 marcou como nao-derivaveis por falta do artefato, o mesmo estado medido de novo por esta montagem. Para C-044, T-127 marcou os tres (`tipo_enunciado`, `rigor`, `modo_sustentacao`) como nao-derivaveis, porque a celula empacota "4 Leis" sob um so ID sem tipo proprio para nenhuma delas e a evidencia declarada e so a frase "Framework completo".

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| PRP-PROPOSTAS-ARQUIVADAS-P-015-CORRECAO-C044-GAMMA-NICOLAS-PROPOSTA | fontes-legadas/brain/propostas_arquivadas/P-015_correcao_C044_gamma_nicolas/PROPOSTA.md | a57a5a6174ac6d0c7a4885b37fc6c55cad8812c0b69e146c2db2a3919c8a0392 | fonte cientifica autoritativa |  |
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
| T-127 | research/tarefas/T-127/tarefa.md | c533c1f871a175d067fac11dd1ccc87adda35ea2b084c1350c61981f774d196e | a tarefa que propos T-160: objetivo, criterio de morte e estado (bloqueada) de quem primeiro mediu as duas pendencias |  |
| T-127.outbox.resultado | research/tarefas/T-127/outbox/resultado.md | 792cbc8ea950336a3e293f243eeb34a763e6cbc06610745e977020a6390f7750 | a entrega de T-127: secao 3 deriva, celula a celula, por que C-044 (tres campos) e C-083 (dois campos) nao sao classificaveis sem o artefato ausente, e ja aponta o tipo derivavel de C-083 | bloqueada |
| T-127.outbox.propostas | research/tarefas/T-127/outbox/propostas.md | 792e11de56d0335a21848ac45f9022f3acfb797f37807edc55842504dde971d4 | a proposta que originou esta tarefa (T-160), no texto do proprio executor de T-127 | bloqueada |

## Exclusoes

| caminho | motivo |
|---|---|

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
