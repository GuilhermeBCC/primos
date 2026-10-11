---
id: bundle:e0ddd11d-9fbd-411b-8d05-54b093a744d4:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:e0ddd11d-9fbd-411b-8d05-54b093a744d4
---

# Instrucoes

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

## Equivalencias de caminhos legados

- `legacy/brain/.research/RETRACTIONS.md` -> `fontes-legadas/brain/.research/RETRACTIONS.md` (sha256 `662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d`)
- `legacy/brain/.research/STATE.md` -> `fontes-legadas/brain/.research/STATE.md` (sha256 `1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab`)
- `legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md` -> `fontes-legadas/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md` (sha256 `3c27edfa8cd1d5ed4cb628a2b12d5ce7a27aee0e461b3e533927dbe93434e13b`)
- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
