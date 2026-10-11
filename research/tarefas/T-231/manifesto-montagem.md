---
id: montagem:T-231:9ec91483-19db-4219-a4a1-af0944bd7a71
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-11
atualizado_em: 2026-10-11
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-231
papel: agente-cientifico
tarefa_sha256: 47aabef4d5b821dbbd21c180f5e260925b6512a31c295b042801b0c49e6247de
tarefa_contrato_sha256: 6017a5f96ffba00b3a83ef63412ae3915de338ed6403c1389788b5f01f792ee5
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-231

## Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-09 ('pode seguir' sobre a lista de pendencias da T-225); urgente. Autoriza excecao a DEC-012 para esta tarefa de plataforma. Origem: OP-881 (ler inteira). Nao apagar texto integral sem antes ter copia conforme com o mesmo sha256. Se a correcao exigir mudar validar.js para varrer a nova raiz, isso e parte desta tarefa e o codigo vai na outbox para o integrador aplicar. NAO escrever em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Montagem de 2026-10-11 (cientifico-T231-s1): escopo que esta montagem adota

1. **Nada fora da outbox e escrito pela etapa 1.** A entrega e plano + artefatos prontos (gerador de sidecars/historicos, script de contagem do criterio, candidato de `validar.js` com teste e controle plantado), mais instrucao exata de aplicacao para o `revisor-integrador`, com conferencia de sha256 antes de cada escrita (modelo: `research/tarefas/T-230/outbox/resultado.md` 1). Escritas em `outbox/` so pelos padroes de `outbox_opcional`: artefato que nao e `.js`/tabela vai serializado em `tabelas/*.json`.
2. **Inventario dos 50 arquivos de `fontes-t225/`** (`find fontes-t225 -type f | sort | xargs sha256sum` + `stat` de bytes, 2026-10-11; 50 linhas por `wc -l`). Os 38 de `openai-math/` conferem com `fontes-t225/SHA256SUMS-repo.txt` (`cd fontes-t225/openai-math && sha256sum -c ../SHA256SUMS-repo.txt` -> 38 OK, 0 falhas). `git ls-files fontes-t225 | wc -l` -> 50 (todos rastreados). Conteudo de `integral/` (10), `excertos/` (10) e `portao/*.json` (3) NAO entra no bundle (ver Exclusoes); o sha256 abaixo e o que a etapa 1 usa, e o gerador reconfere no disco antes de escrever.

```
a36aef0c249761a9cf790f696f06aaeb84293bbd64cfafcf5eca80040dd7d3d8  5046  fontes-t225/README.md
ee107ede605defa975913e0164ba248039a1dd9b1f7294ce024f21038a798024  3529  fontes-t225/SHA256SUMS-repo.txt
1d12a42a41eb014a5706b4af8bdc5860a7d9954def3cc4e75c6debfce079b139  19705  fontes-t225/git/brain-README.md
62143b575b1dff88cc165352d52929f614b42cb9cf16b1f57d8ace6733c4d8bd  7743  fontes-t225/openai-math/CONTENTS-familias.txt
5e8878ee04866f52ec942852552b9c28db278f65691c7ab49a87c9e93a9199fd  4190  fontes-t225/openai-math/README-openai-math.md
19744e09e72054f1905c9c995ab9ab8ded36815df413f3b61cf52e19c19b8b72  3134  fontes-t225/openai-math/SHA256SUMS-downloads.txt
8fb13ad977bca104591fcbc6ef01a58496e7385053c9b1445f95749afc0eff54  379  fontes-t225/openai-math/comparator/DirichletSevenEighths.lean
cb5e404fa65a502c0a9006b9ad45c28914feb79e4b7b1ffcf05e4af82ed0cfc2  10095  fontes-t225/openai-math/comparator/HeckeSevenEighths.lean
a2fe296ccf4e70242e6ce3db976d236525f7ca823e4a9a5c6fede1335ca0031e  630  fontes-t225/openai-math/comparator/Jacobsthal.lean
b1ca82177690ae1d9db59652ca64f126678f5fbe7c08b7a82243c07143f1e80a  653  fontes-t225/openai-math/comparator/JacobsthalImproved.lean
b45c341c7339e3cf13b6c62ffea0c815739b5b3a27043bfa0fca05f8b3909141  2093  fontes-t225/openai-math/comparator/JointDickman.lean
8ba147f1228f9d16c73f7dd28f1da1fc44f25e5fc6e25174133baf266102de8a  1538  fontes-t225/openai-math/comparator/OrdinaryElliott.lean
e09ff958b87d795ff14b125457531f960e91c888b12b94af672c74954f406869  2641  fontes-t225/openai-math/comparator/OrdinaryTwoPointCorrelations.lean
a8822683e840bc0f92cb3573b85a6b1d847314b869e7262c4a863b5c33858aa5  1201  fontes-t225/openai-math/comparator/PrimeGaps.lean
065f8c9a01d28db78c8b1bfc5083b535082a2d2aac2230d563f98b8caa812cc5  169  fontes-t225/openai-math/comparator/QuasiRiemannHypothesis.lean
bedaac0248a641910f79a380d9702d82c6bfbbfd3760a69d27c72c5d8fb136ce  904  fontes-t225/openai-math/comparator/SiegelZeros.lean
86acd6533b5d129e0549cd84ecde65e48f54d044966f6e81b9cd6938f255a6fa  38497  fontes-t225/openai-math/excertos/003a.excerto.txt
a6c32ea22ff0323457dd24e95dcab00e55606156b2d1c0ff22e841f045a88e8e  36658  fontes-t225/openai-math/excertos/003b.excerto.txt
0dd508b676d21a493608621b22469195ed4262326ec0b14ec3a00ee09ee932f2  23636  fontes-t225/openai-math/excertos/003c.integral-colapsado.txt
53b407ae4ef5465e1137770751e8d06558a7bdacfffe7fd2fb2c3737eb3b6111  30882  fontes-t225/openai-math/excertos/007a.excerto.txt
e1e13786e18f4341d11819ad440bf2780e4cb25f7b2769d25d3f71a7df6fffeb  31520  fontes-t225/openai-math/excertos/011a.excerto.txt
cf5be711405619a6d08831a72945c70ceef0b6145ce4e903d6a6f8fbd8a40be9  30476  fontes-t225/openai-math/excertos/011b.excerto.txt
c39d823de9899b64c34f510fae6f4eff0c54296c97aa17419e10c5a9d1da5cd3  13292  fontes-t225/openai-math/excertos/011c.excerto.txt
a492a0307a7bbb728ce4ea24d6297eafc60b0362dfcc2141ae2983aad69f0cd7  56332  fontes-t225/openai-math/excertos/012a.excerto.txt
291e9a1193047b5a11bd2db7298a2e4939e7eed8cda1fb9e03f99a3ac3c4e586  33967  fontes-t225/openai-math/excertos/021a.excerto.txt
5348becebd4f62a3ac895baa996dcd858a8f509d85d9f5909587934c9fe7c7f2  46693  fontes-t225/openai-math/excertos/026a.integral-colapsado.txt
43aa0fe2b366ff1242c96a5bf193100540da7dce4ec7dcb08ce9269c7b24ca0c  1199  fontes-t225/openai-math/formalization-extrato.yaml
50b57907e2cb82713e0903841a8d70128bd24fc90244531a02cf02b00066745c  738292  fontes-t225/openai-math/integral/003a.layout.txt
932d7186623d5e9caab652853ae3de57c3be8619431649aa5459efa3e0a6fd19  167680  fontes-t225/openai-math/integral/003b.layout.txt
f20fe26419e26b2ed6a10c6dbf2801ad83b07b08ee26e472d18225532453fe6a  31122  fontes-t225/openai-math/integral/003c.layout.txt
428073efa07b2c33681b203d44c01f741434a076924957078ee8a0a490fb60ae  283216  fontes-t225/openai-math/integral/007a.layout.txt
652ea7854a721706a6d2ef698b0cd9610734e642da42a6be5f1845828d3f89f9  229825  fontes-t225/openai-math/integral/011a.layout.txt
5282eb6e868787fab8f27c83028395ee0ce0183195cb6e5a2b5c3251d65efc9b  254807  fontes-t225/openai-math/integral/011b.layout.txt
de4eaa73779c2ac70b3360e39692d0a2217f535a8c860492f2e34857bfc80a71  147484  fontes-t225/openai-math/integral/011c.layout.txt
ffdf7ee0041a4a1f8fce48f85318be59eeb720e278c82e0a764bc7957635a326  282551  fontes-t225/openai-math/integral/012a.layout.txt
c441498080c88af78049d1962bb5835f3ed55c006b6681c57858cb02e375969e  282546  fontes-t225/openai-math/integral/021a.layout.txt
f0c9d3261b6847216f72626edce09b6e1baf93e3656a9424833a3f40ffe63dfe  60041  fontes-t225/openai-math/integral/026a.layout.txt
41e52ed718260e6feb1db218f8e97287e703cb63c6f16e6c36f5563e6e2395ce  1911  fontes-t225/openai-math/lean-docs/003.md
0ad2938aa412b0521890c05327e30567c815e781a9381b8c5ede9bf0553d3397  1331  fontes-t225/openai-math/lean-docs/007.md
8d35d76e45f9ce263f96f9b8f5560330ca73f3eba93a08d7c6060dfed1758bcb  933  fontes-t225/openai-math/lean-docs/012.md
506a0d11753aa56926eb456406fcf975c17c0e604c3248c2500485825860f7a6  1051  fontes-t225/openai-math/lean-docs/021.md
f75ae21800250eb70265e6e2e77a59f6d54513b9494b9ad7488de2d3574b3959  834  fontes-t225/openai-math/lean-docs/026.md
ec07a9d6d8a8155272ed57360226d5a5eb3c5377691b60d25103664e635c6bd4  2943  fontes-t225/portao/COMANDOS.md
2909f406179ffb402291616a45be3f04c0d66595750b9eef42837ce5b3a18d68  761  fontes-t225/portao/raizes-consultas-2-e-3.txt
b7429985384e059635dbcdd9793d5b8884e89576f472aeb4800e6794b97ec293  6454  fontes-t225/portao/t225-portao1.json
1e3c722c5190967ef03e39aa90e39750c80d2556a72d73db8e274ee6a86a6876  52276  fontes-t225/portao/t225-portao2.json
7ff841a800f42a97cfd50bf0e41e469335d00aab2e4e33e00334745098ec11db  142150  fontes-t225/portao/t225-portao3.json
9365e164906c52af5152ad54b5347e4de3fc1f535ee9206296df0f28f0891dd8  2360  fontes-t225/scripts/excerto.js
02d936c947ea6259a57af91704e26326a2076e2886158e03e79ac9566873d1e0  415  fontes-t225/scripts/familias.js
013818914a9f05bf361c125d2e4d38e5ae776665ce1ba21095cf0bb04eb1b81c  612  fontes-t225/scripts/formaliz.js
```

3. **Consumidores vivos do caminho `fontes-t225/`** (`grep -rln "fontes-t225" research --include=*.js | grep -v /bundle/`, 2026-10-11): `research/tarefas/T-225/outbox/codigo/{tabela.js,verifica-trechos.js}`, `T-226/outbox/codigo/verifica-trechos.js`, `T-227/outbox/codigo/verifica-t227.js`, `T-228/outbox/codigo/{conferir-oam.js,verifica-trechos.js}`, `T-229/outbox/codigo/verifica-trechos.js`, `T-230/outbox/codigo/{medir-t230.js,portao-precedencia-comparadores.test.js}`, e `research/testes/portao-precedencia-comparadores.test.js` (nao rastreado no instante, aplicacao de T-230 em curso; so cita em comentario, l.11). T-225..T-230 estao `concluida` (`grep estado_operacional research/tarefas/T-22[5-9]/tarefa.md research/tarefas/T-230/tarefa.md`): suas outboxes sao imutaveis. `.md` fora de bundle/eventos que citam `fontes-t225`: 28 (`grep -rln ... --include=*.md | grep -v /bundle/ | grep -v /eventos/ | wc -l`). Os sete `.js` consumidores entram congelados abaixo; T-229 le por NUMERO DE LINHA (`verifica-trechos.js` l.16-23, l.70), e RC-T-225 cita `integral l.116-119`, `l.130-185`.
4. **Estado do portao antes:** `npm run research:preflight` -> `[RESEARCH] PASSOU: 7719 documentos, 7719 IDs` (2026-10-11, com `fontes-t225/` presente e sem cabecalho). `validar.js` sha256 `84c3fa4f6f13fe299200ea553ee97b7c513b0466b3dbd5e312d0d5a460caf767`, ultimo commit `918bade1` (2026-09-23). `test/run.js` sha256 `5d346f9c73c1d9e1fd989458f016cd4372b563e06ace0f93427992cb04110771` (modificado e nao commitado no instante — aplicacao de T-230; `git diff --stat test/run.js`).
5. **A decisao do destino e da etapa 1**, pre-registrada antes de medir, entre ao menos: (a) `research/evidencias/externas/` (precedente PREC-C093); (b) `research/tarefas/T-225/fontes-externas/` (precedente T-079/T-080/T-226/T-229); (c) manter `fontes-t225/` e trazer o diretorio para o portao. Restricoes que a etapa 1 tem de pesar, lidas na montagem: bytes das copias sao evidencia (sha256 em `SHA256SUMS-repo.txt`, nos bundles de T-225..T-230 e em leitura por numero de linha); outbox de tarefa concluida nao se reescreve; bundle congelado nao se reescreve; `cabecalho.schema.md` 5 limita a norma a `research/` e nega cabecalho reescrito em artefato historico. Licenca: os PDFs de openai/math nao tem licenca declarada no material congelado conhecido da montagem; T-226 deixou integrais fora por isso. Nao apagar texto integral sem copia conforme de mesmo sha256 (tarefa.md).
6. **Criterio de morte (tarefa.md) operacionalizado:** script de contagem na outbox que conta (i) arquivos sob `fontes-t225/` ou no destino sem front matter, sem sidecar `<arquivo>.meta.md` valido e sem `research-meta`; (ii) `.md` sem `.log.md`; e (iii) planta controle(s) sem cabecalho sob o destino e exige que `validar.js` falhe acusando o plantado, removendo-o em seguida. A contagem roda numa copia da arvore no scratchpad (simulacao da aplicacao) e e repetida pelo integrador depois de aplicar. Se mudar `validar.js`: rodar `npm test` inteiro na copia, com o vivo e com o candidato, e publicar contagens.
7. **Permissao de instrumento:** a etapa 1 pode copiar a arvore viva (arquivos rastreados e nao ignorados) para o scratchpad e rodar ali gerador, contagem, `validar.js` e `npm test`; isso e medicao, nao leitura de fonte nova. Nenhuma escrita na arvore viva.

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

| OP-881 | research/oportunidades/OP-881-fontes-t225-na-raiz-50-arquivos-de-fonte-externa-sem-cabecal.md | 062cf90e6afaaae0b9bcabcc2e2893ef18eda2f5c2f45bd71ce432270e4e39bf | origem da tarefa |  |
| research.historico.oportunidades-op-881-fontes-t225-na-raiz-50-arquivos-de-fonte-externa-sem-cabecal | research/oportunidades/OP-881-fontes-t225-na-raiz-50-arquivos-de-fonte-externa-sem-cabecal.log.md | c30c399bbe5e454af2784b853b4a28a2d3253844e0b1ec26fcb06e5e66faf88f | historico de OP-881 |  |
| research.ferramentas.validar | research/ferramentas/validar.js | 84c3fa4f6f13fe299200ea553ee97b7c513b0466b3dbd5e312d0d5a460caf767 | ferramenta a estender (copia congelada = versao antes) |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | parser de front matter usado por validar.js |  |
| research.ferramentas.historico | research/ferramentas/historico.js | c0d8247080b40c056f1da45aa438c18425ff14e16d4d72a02fd137cd93d94742 | formato canonico de .log.md (createHistory) |  |
| research.testes.nucleo | research/testes/nucleo.test.js | 60906094eddfc67a577825c81eab75285186591433d7d56bf333bff1f181059f | padrao de teste de validateResearch sobre raiz temporaria |  |
| test.run | test/run.js | 5d346f9c73c1d9e1fd989458f016cd4372b563e06ace0f93427992cb04110771 | lista ARQUIVOS da suite (destino de uma linha nova) |  |
| package.json | package.json | 689dadb9e128413775f519447f11e9befe96159ef52540daaa6f3633a669a321 | comandos npm test e research:preflight |  |
| research.governanca.fontes-escrita.v1 | research/governanca/FONTES-E-ESCRITA.md | 0611ced4f3c51f9dc3aabff7c8eb7eb83a39183f6b6cd0a5dd54329dd2687473 | classes de superficie de escrita |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | d8f9ba950a9ea3b9015140de32eca9bf3863bde0b61170349e533bc752434c6a | fluxo e 3-ter |  |
| PREC-C093-item7-xylouris-2007 | research/evidencias/externas/PREC-C093-item7-xylouris-2007.md | dfa0abb753ddf595cd025e25b122c2ba4b1446e0700f9044b5f3992fbd25077d | precedente de fonte externa permanente |  |
| ZIL-1903-11973v2-extrato | research/tarefas/T-226/fontes-externas/ZIL-1903-11973v2-extrato.md | 5898a5a9cbcb0451caaeabdcad2aad70caa7134d10ce980ff40e52defece9b9d | precedente T-226 de fonte externa no workspace da tarefa |  |
| research.historico.tarefas-t-226-fontes-externas-zil-1903-11973v2-extrato | research/tarefas/T-226/fontes-externas/ZIL-1903-11973v2-extrato.log.md | c3cf7011f5105a86f1438067bc03476c8c9a566f04c08ed9654f30aefe8f831d | precedente T-226: historico de fonte externa |  |
| T-225-como-regenerar | research/tarefas/T-225/outbox/como-regenerar.md | 84ca3112102067cb31c3e43923ebbbb09ae3124d8648d60bfe2dd563249d981a | regeneracao de T-225 que cita fontes-t225/ (tarefa concluida) |  |
| RC-T-225 | research/revisoes/RC-T-225-t-225-passou-se-sustenta-so-pela-celula-o6-a-superada-na-fai.md | 714e18c75ebb200ca0159ae150e5529e12f2be8ab3a83635fcc2dacd2d91e0b1 | pergunta 10 usa integral/ por numero de linha |  |
| T-230-resultado | research/tarefas/T-230/outbox/resultado.md | b481b3dc9a7974654c3934c96a89d83786673084a8ee9d6fbb1976676fe1ebf3 | modelo de instrucao de aplicacao com sha256 (tarefa concluida) |  |
| T-225-verifica-trechos | research/tarefas/T-225/outbox/codigo/verifica-trechos.js | 1cf7d478bdccc7b116f71bb0dd8fcf97c766ac14c3738a074c8b290cab75a8e4 | consumidor de fontes-t225/ (le em tempo de execucao) |  |
| T-226-verifica-trechos | research/tarefas/T-226/outbox/codigo/verifica-trechos.js | d014346054d244aee47335b221bdc17cab18903d74aee239c88f910f526cad4f | consumidor de fontes-t225/ |  |
| T-227-verifica-t227 | research/tarefas/T-227/outbox/codigo/verifica-t227.js | 9902738f972f50d4288ae91043446e97d00f70bce900688588b6af1a16d108fa | consumidor de fontes-t225/ |  |
| T-228-verifica-trechos | research/tarefas/T-228/outbox/codigo/verifica-trechos.js | 08a5f1ff4b16af86104895a8211f176e2b9f44e007f3304ed4e7992265fd9d84 | consumidor de fontes-t225/ |  |
| T-228-conferir-oam | research/tarefas/T-228/outbox/codigo/conferir-oam.js | 512845787ad2ebe2b71618b288770e2c4ce7b10b217eaca3c0cf78af7ac6af47 | consumidor de fontes-t225/ |  |
| T-229-verifica-trechos | research/tarefas/T-229/outbox/codigo/verifica-trechos.js | 1d19d66682af0371bcfd86c11576d325fec556c4bf004be1455312b8a7fc78ba | consumidor de fontes-t225/ por numero de linha |  |
| T-230-medir | research/tarefas/T-230/outbox/codigo/medir-t230.js | 5cc28a49435772554949581c58918f9c1c8d354a55471ba1fd53ed27e6b4d602 | consumidor de fontes-t225/portao/ |  |
| EXT-T225-README-md | fontes-t225/README.md | a36aef0c249761a9cf790f696f06aaeb84293bbd64cfafcf5eca80040dd7d3d8 | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-SHA256SUMS-repo-txt | fontes-t225/SHA256SUMS-repo.txt | ee107ede605defa975913e0164ba248039a1dd9b1f7294ce024f21038a798024 | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-git-brain-README-md | fontes-t225/git/brain-README.md | 1d12a42a41eb014a5706b4af8bdc5860a7d9954def3cc4e75c6debfce079b139 | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-openai-math-README-openai-math-md | fontes-t225/openai-math/README-openai-math.md | 5e8878ee04866f52ec942852552b9c28db278f65691c7ab49a87c9e93a9199fd | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-openai-math-SHA256SUMS-downloads-txt | fontes-t225/openai-math/SHA256SUMS-downloads.txt | 19744e09e72054f1905c9c995ab9ab8ded36815df413f3b61cf52e19c19b8b72 | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-openai-math-CONTENTS-familias-txt | fontes-t225/openai-math/CONTENTS-familias.txt | 62143b575b1dff88cc165352d52929f614b42cb9cf16b1f57d8ace6733c4d8bd | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-openai-math-formalization-extrato-yaml | fontes-t225/openai-math/formalization-extrato.yaml | 43aa0fe2b366ff1242c96a5bf193100540da7dce4ec7dcb08ce9269c7b24ca0c | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-openai-math-lean-docs-003-md | fontes-t225/openai-math/lean-docs/003.md | 41e52ed718260e6feb1db218f8e97287e703cb63c6f16e6c36f5563e6e2395ce | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-openai-math-lean-docs-007-md | fontes-t225/openai-math/lean-docs/007.md | 0ad2938aa412b0521890c05327e30567c815e781a9381b8c5ede9bf0553d3397 | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-openai-math-lean-docs-012-md | fontes-t225/openai-math/lean-docs/012.md | 8d35d76e45f9ce263f96f9b8f5560330ca73f3eba93a08d7c6060dfed1758bcb | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-openai-math-lean-docs-021-md | fontes-t225/openai-math/lean-docs/021.md | 506a0d11753aa56926eb456406fcf975c17c0e604c3248c2500485825860f7a6 | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-openai-math-lean-docs-026-md | fontes-t225/openai-math/lean-docs/026.md | f75ae21800250eb70265e6e2e77a59f6d54513b9494b9ad7488de2d3574b3959 | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-openai-math-comparator-DirichletSevenEighths-lean | fontes-t225/openai-math/comparator/DirichletSevenEighths.lean | 8fb13ad977bca104591fcbc6ef01a58496e7385053c9b1445f95749afc0eff54 | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-openai-math-comparator-HeckeSevenEighths-lean | fontes-t225/openai-math/comparator/HeckeSevenEighths.lean | cb5e404fa65a502c0a9006b9ad45c28914feb79e4b7b1ffcf05e4af82ed0cfc2 | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-openai-math-comparator-Jacobsthal-lean | fontes-t225/openai-math/comparator/Jacobsthal.lean | a2fe296ccf4e70242e6ce3db976d236525f7ca823e4a9a5c6fede1335ca0031e | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-openai-math-comparator-JacobsthalImproved-lean | fontes-t225/openai-math/comparator/JacobsthalImproved.lean | b1ca82177690ae1d9db59652ca64f126678f5fbe7c08b7a82243c07143f1e80a | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-openai-math-comparator-JointDickman-lean | fontes-t225/openai-math/comparator/JointDickman.lean | b45c341c7339e3cf13b6c62ffea0c815739b5b3a27043bfa0fca05f8b3909141 | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-openai-math-comparator-OrdinaryElliott-lean | fontes-t225/openai-math/comparator/OrdinaryElliott.lean | 8ba147f1228f9d16c73f7dd28f1da1fc44f25e5fc6e25174133baf266102de8a | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-openai-math-comparator-OrdinaryTwoPointCorrelations-lean | fontes-t225/openai-math/comparator/OrdinaryTwoPointCorrelations.lean | e09ff958b87d795ff14b125457531f960e91c888b12b94af672c74954f406869 | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-openai-math-comparator-PrimeGaps-lean | fontes-t225/openai-math/comparator/PrimeGaps.lean | a8822683e840bc0f92cb3573b85a6b1d847314b869e7262c4a863b5c33858aa5 | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-openai-math-comparator-QuasiRiemannHypothesis-lean | fontes-t225/openai-math/comparator/QuasiRiemannHypothesis.lean | 065f8c9a01d28db78c8b1bfc5083b535082a2d2aac2230d563f98b8caa812cc5 | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-openai-math-comparator-SiegelZeros-lean | fontes-t225/openai-math/comparator/SiegelZeros.lean | bedaac0248a641910f79a380d9702d82c6bfbbfd3760a69d27c72c5d8fb136ce | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-portao-COMANDOS-md | fontes-t225/portao/COMANDOS.md | ec07a9d6d8a8155272ed57360226d5a5eb3c5377691b60d25103664e635c6bd4 | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-portao-raizes-consultas-2-e-3-txt | fontes-t225/portao/raizes-consultas-2-e-3.txt | 2909f406179ffb402291616a45be3f04c0d66595750b9eef42837ce5b3a18d68 | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-scripts-excerto-js | fontes-t225/scripts/excerto.js | 9365e164906c52af5152ad54b5347e4de3fc1f535ee9206296df0f28f0891dd8 | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-scripts-familias-js | fontes-t225/scripts/familias.js | 02d936c947ea6259a57af91704e26326a2076e2886158e03e79ac9566873d1e0 | arquivo-alvo da conformidade (bytes nao mudam) |  |
| EXT-T225-scripts-formaliz-js | fontes-t225/scripts/formaliz.js | 013818914a9f05bf361c125d2e4d38e5ae776665ce1ba21095cf0bb04eb1b81c | arquivo-alvo da conformidade (bytes nao mudam) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| fontes-t225/openai-math/integral/ | 10 textos integrais (pdftotext), 2477564 B somados no inventario (soma da coluna de bytes); acima da folga do teto e desnecessarios: a tarefa da cabecalho, nao le conteudo; sha256 e bytes transcritos em Instrucoes 2 |
| fontes-t225/openai-math/excertos/ | 10 excertos, conteudo desnecessario pelo mesmo motivo; sha256 transcrito em Instrucoes 2 |
| fontes-t225/portao/t225-portao1.json | saida do portao de T-225; conteudo desnecessario; sha256 em Instrucoes 2 |
| fontes-t225/portao/t225-portao2.json | idem |
| fontes-t225/portao/t225-portao3.json | idem |
| research/tarefas/T-225/outbox/codigo/tabela.js | consumidor por caminho; cita brain-README.md por numero de linha em string; nao executado pela tarefa |
| research/tarefas/T-230/outbox/codigo/portao-precedencia-comparadores.test.js | cita fontes-t225 so em comentario (l.11) |
| research/testes/portao-precedencia-comparadores.test.js | idem, copia instalada; nao rastreada no instante |
| research/tarefas/T-225/bundle/, T-226..T-230/bundle/ | bundles congelados citam fontes-t225/; nao se reescrevem e nao sao lidos em tempo de execucao |
| research/tarefas/T-229/fontes-externas/, T-079/, T-080/ | precedente ja representado por T-226/ZIL e PREC-C093 |
| demais .md que citam fontes-t225 (28 fora de bundle/eventos) | citacao textual, nao dependencia executavel; lista regeneravel pelo comando de Instrucoes 3 |
| research/testes/operacao.test.js | 418158 B; nao testa validar.js (validateResearch e testado em nucleo.test.js); roda inteiro na simulacao por npm test |
| research/ferramentas/propriedade.js | dependencia estatica de validar.js ou nucleo.test.js que esta tarefa nao altera; exercitada pela execucao na copia da arvore (Instrucoes 7), nao lida como fonte |
| research/ferramentas/artefatos-aposentados.js | dependencia estatica de validar.js ou nucleo.test.js que esta tarefa nao altera; exercitada pela execucao na copia da arvore (Instrucoes 7), nao lida como fonte |
| research/ferramentas/revisao-critica.js | dependencia estatica de validar.js ou nucleo.test.js que esta tarefa nao altera; exercitada pela execucao na copia da arvore (Instrucoes 7), nao lida como fonte |
| research/ferramentas/catraca-normativa.js | dependencia estatica de validar.js ou nucleo.test.js que esta tarefa nao altera; exercitada pela execucao na copia da arvore (Instrucoes 7), nao lida como fonte |
| research/ferramentas/oportunidades.js | dependencia estatica de validar.js ou nucleo.test.js que esta tarefa nao altera; exercitada pela execucao na copia da arvore (Instrucoes 7), nao lida como fonte |
| lib/legado.js | dependencia estatica de validar.js ou nucleo.test.js que esta tarefa nao altera; exercitada pela execucao na copia da arvore (Instrucoes 7), nao lida como fonte |
| lib/registry-parser.js | dependencia estatica de validar.js ou nucleo.test.js que esta tarefa nao altera; exercitada pela execucao na copia da arvore (Instrucoes 7), nao lida como fonte |
| research/ferramentas/projetar.js | dependencia estatica de validar.js ou nucleo.test.js que esta tarefa nao altera; exercitada pela execucao na copia da arvore (Instrucoes 7), nao lida como fonte |
| research/ferramentas/migrar.js | dependencia estatica de validar.js ou nucleo.test.js que esta tarefa nao altera; exercitada pela execucao na copia da arvore (Instrucoes 7), nao lida como fonte |
| research/ferramentas/projetar-espinha.js | dependencia estatica de validar.js ou nucleo.test.js que esta tarefa nao altera; exercitada pela execucao na copia da arvore (Instrucoes 7), nao lida como fonte |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
