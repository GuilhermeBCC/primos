---
id: montagem:T-230:d898ef01-9ad9-4e1e-b4da-0d117c53e82e
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-09
atualizado_em: 2026-10-09
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-230
papel: agente-cientifico
tarefa_sha256: b8ca9b6a2ea1b6dd280b9aaf3fb88a9bdc9bbb52cba6e40278d980e07b50f0ae
tarefa_contrato_sha256: f3e69b692b39c1371322c3941a692bc1e17361fd88d4da554f61f8ea1d0cb5ff
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-230

## Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-09 ('pode seguir' sobre a lista de pendencias da T-225); urgente. Autoriza excecao a DEC-012 para esta tarefa de plataforma. Origem: OP-880 (ler inteira); vizinhas OP-804, OP-824, OP-826. Evidencia do defeito: fontes-t225/portao/t225-portao2.json. Mudanca de ferramenta passa por critico e integrador como qualquer entrega; o codigo vai na outbox (outbox/codigo/) e quem aplica e o integrador, pelo rito do papel dele. Nao quebrar consultas existentes: rodar os testes da ferramenta antes e depois.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Montagem de 2026-10-09 (cientifico-T230-s1): escopo que esta montagem adota

1. **A ferramenta viva nao e editada.** `research/ferramentas/portao-precedencia.js` (sha256 `ad1fba36...6dc9`, ultimo commit `2eb42c40`, `git log -1 -- research/ferramentas/portao-precedencia.js`) e congelada abaixo. `T-229` a usa em paralelo nesta data. A entrega e **candidato**: `outbox/codigo/portao-precedencia.js` (arquivo inteiro, mesma interface `module.exports = { buscar, codePoints, normalizar }` e mesmo CLI) mais `outbox/codigo/portao-precedencia-comparadores.test.js` (`node:test`), com instrucao exata de aplicacao para o `revisor-integrador`.
2. **Defeito, lido do congelado:** `normalizar` (l.19-29) termina em `.replace(/[^\p{L}\p{N}]+/gu, " ")` (l.28), que apaga `>`, `<`, `=`; `buscar` publica `efetiva: normalizar(original)` (l.61). Na saida congelada `t225-portao2.json` as consultas `σ > 1/2` e `\sigma > 1/2` tem `efetiva: "sigma 1 2"` e devolvem 32 hits cada (64 no total), entre eles `fontes-legadas/brain/pesquisas/teoria_rh/rh_termometro_espectral.md:36` (`$\sigma = 1/2$`) (lido por `node -e` sobre o JSON, 2026-10-09).
3. **Desenho permitido:** preservar comparadores como tokens na consulta efetiva E na linha (ambas passam por `normalizar`), com grafias equivalentes canonizadas (`>=`/`≥`/`\geq`/`\ge` -> um token; idem `<=`; `\neq`/`≠`/`!=` -> um token distinto de `=`; `\gt`/`\lt`), OU recusar/avisar quando descartar. A escolha e da etapa 1, pre-registrada antes de medir. Atencao lida do congelado: `≠` (U+2260) decompoe em NFKD para `=` + U+0338, e l.25 remove marcas — tratar antes de l.25. Setas (`->`, `=>`, `<=>`) nao sao comparadores e nao devem virar `>`/`≥`.
4. **Nao regredir a familia (OP-804, OP-824, OP-826):** fronteira de token (l.69, l.74) continua; LaTeX colado continua separado (l.24); `GREGAS` (l.23) fica como esta — OP-826 e aberta e NAO e escopo desta tarefa.
5. **Testes existentes, transcritos.** `research/testes/operacao.test.js` (sha256 `e1fb7624609a30a82cf97200aa1bac0edb061e87b99218e59b4ec3971ce76808`, 418158 bytes por `wc -c`, fora do bundle por teto) e o UNICO consumidor da ferramenta em `research/testes`, `test` e `package.json` (`grep -rln "portao-precedencia" research/testes test package.json` -> so ele; `busca-literal.js` so a cita em comentario, l.105 e l.484). Importa `{ buscar: buscarPrecedencia, normalizar: normalizarPrecedencia }` (l.29). Tres testes (l.81-134, lidos por `sed -n 70,140p`): (a) "OP-253: portao normaliza grafias, prova controles e limita a triagem" — corpus `registry.md` = `7 ~ 2·ln2·π(n)` / `$O_{256}$ e $c_5(\Gamma)$`, `outro.md`; termos `2 ln 2`, `O₂₅₆`, `c₅(Γ)`; espera `arquivos_varridos 2`, `total_hits 3`; `normalizar("teórico de $1.5$") === normalizar("teorico de 1,5")`; `maxHits 0` lanca `/excedem o teto/`. (b) "OP-804/T-214: portao casa termo por fronteira de token" — linhas `| C-111 | sup max|psi| sobre a faixa |`, `MAX_P no inicio da linha`, `no meio, MAX_P, com virgula`, ``no fim vem `MAX_P` ``, ``retratado: `C-013`, ver nota``; MAX_P em [2,3,4], C-013 em [5]; `so-prefixo.md` da 0 hits e controle la lanca `/controle positivo nao reapareceu/`. (c) "OP-824/T-216: normalizar separa comando LaTeX do vizinho" — linhas `a hipotese $\hat V(k,x)\le(k\ln k)^2/\varphi(q)$`, `o termo $b\zeta_3$ do kernel`, `custo $\Omega\left(n\right)$`; termos `ln`,`zeta`,`omega` -> `["ln@1","zeta@2","omega@3"]`; `max-psi.md` = `em particular $\max\|\psi\|\le k\ln k$`: `MAX_P` 0 hits, `ln` 1 hit. A linha (c)1 contem `\le` — o candidato muda a efetiva dela; o teste tem de continuar passando.
6. **Como testar sem tocar o vivo:** rodar `research/testes/operacao.test.js` inteiro duas vezes, na arvore viva, por `node --require <gancho> research/testes/operacao.test.js`, onde o gancho (em `outbox/codigo/`) redireciona so a resolucao de `research/ferramentas/portao-precedencia.js` para (i) a copia congelada e (ii) o candidato. Publicar contagens pass/fail/exit e o diff dos conjuntos de falhas. Rodar tambem o teste novo contra o congelado (controle: tem de reprovar) e contra o candidato.
7. **Medicao de regressao (consultas existentes):** (i) refazer a consulta 2 de T-225 (comando em `COMANDOS.md`, raizes em `raizes-consultas-2-e-3.txt`) com congelado e candidato no mesmo instante, sobre o corpus vivo, sem escrita; publicar total por termo e todo hit que some ou aparece. (ii) varredura ampla de `fontes-legadas/` (.md/.txt/.tex UTF-8 estrito) com os 46 termos de `termos-varredura.txt` de T-216 (`wc -l`), congelado x candidato; todo hit perdido ou ganho listado e classificado. Criterio de morte adicional pre-registrado aqui: falha se algum hit de termo SEM comparador sumir sem que a linha crua tenha comparador entre os tokens do termo (perda nao explicada pelo desenho).
8. **Saidas:** `resultado.md` com pre-registro (hipotese, predicao, sucesso, morte) escrito ANTES de medir; codigo em `outbox/codigo/*.js` com `module.exports` e guarda `require.main === module` onde for script; tabelas em `outbox/tabelas/`; sha256 (LF) dos artefatos.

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
| research.ferramentas.portao-precedencia | research/ferramentas/portao-precedencia.js | ad1fba36b2cd49288b45b2764438c67e48adcff4e86a213c110bb3fd4e176dc9 | ferramenta a corrigir (copia congelada = versao antes) |  |
| research.historico.oportunidades-op-880-portao-precedencia-js-normaliza-sigma-1-2-para-sigma-1-2-e-c | research/oportunidades/OP-880-portao-precedencia-js-normaliza-sigma-1-2-para-sigma-1-2-e-c.log.md | aa7668d0b6a6d1f47e0dbb83c7f4ece249a9aa2a785796d841852333f64a1cba | historico de OP-880 |  |
| OP-880 | research/oportunidades/OP-880-portao-precedencia-js-normaliza-sigma-1-2-para-sigma-1-2-e-c.md | 9435e4adecdcb64ab8ac7c7a004d7dbd77be14722dd5534553d3ebc9dc78d58b | origem da tarefa |  |
| research.historico.oportunidades-op-804-portao-precedencia-js-casa-o-termo-por-includes-sobre-o-text | research/oportunidades/OP-804-portao-precedencia-js-casa-o-termo-por-includes-sobre-o-text.log.md | 117c138f4e6b95314ec2b3c72118e931dab83e56213ff7cbdd2e30a2bb3a318d | historico de OP-804 |  |
| OP-804 | research/oportunidades/OP-804-portao-precedencia-js-casa-o-termo-por-includes-sobre-o-text.md | 70b5eca879c24cfa2c8bfc5894d3caab21804b5559b0ab6943cdafc836aeda06 | mesma familia de normalizacao, nao regredir |  |
| research.historico.oportunidades-op-824-portao-precedencia-js-pos-t-214-perde-hits-legitimos-em-late | research/oportunidades/OP-824-portao-precedencia-js-pos-t-214-perde-hits-legitimos-em-late.log.md | c8caba95679ef2c2256cf3af65835d78c7bc517417f378d280da416dbea0da6f | historico de OP-824 |  |
| OP-824 | research/oportunidades/OP-824-portao-precedencia-js-pos-t-214-perde-hits-legitimos-em-late.md | 63116615b01dfe867612e158f3c33f8723f10972b4386a7889a85b8794424ec5 | mesma familia de normalizacao, nao regredir |  |
| research.historico.oportunidades-op-826-portao-precedencia-js-normalizar-troca-letra-grega-pelo-nome | research/oportunidades/OP-826-portao-precedencia-js-normalizar-troca-letra-grega-pelo-nome.log.md | 1c2830d1149b7ef2383f7942b86e0e927814a2da5864dc09f3b18eab19072fe3 | historico de OP-826 |  |
| OP-826 | research/oportunidades/OP-826-portao-precedencia-js-normalizar-troca-letra-grega-pelo-nome.md | 7df43a7aed4bf102c6d353f8b51c01fa7217dad7cf0b9a023cd97451e234171d | mesma familia de normalizacao, nao regredir |  |
| EXT-T225-PORTAO-COMANDOS | fontes-t225/portao/COMANDOS.md | ec07a9d6d8a8155272ed57360226d5a5eb3c5377691b60d25103664e635c6bd4 | comandos exatos da consulta 2 de T-225 (refeita congelado x candidato) |  |
| EXT-T225-PORTAO-2 | fontes-t225/portao/t225-portao2.json | 1e3c722c5190967ef03e39aa90e39750c80d2556a72d73db8e274ee6a86a6876 | evidencia do defeito: efetiva 'sigma 1 2' e hits com sigma = 1/2 |  |
| EXT-T225-PORTAO-RAIZES | fontes-t225/portao/raizes-consultas-2-e-3.txt | 2909f406179ffb402291616a45be3f04c0d66595750b9eef42837ce5b3a18d68 | raizes da consulta 2 de T-225 |  |
| artefato:research/tarefas/T-216/outbox/tabelas/termos-varredura.txt | research/tarefas/T-216/outbox/tabelas/termos-varredura.txt | 1f3fa6a84b95554c6edcc3097171d10dfef7076e6e70d4e6215f72a189a871b6 | 46 termos da varredura ampla de T-216 (concluida), reusados na regressao |  |
| artefato:research/tarefas/T-216/outbox/codigo/varredura.js | research/tarefas/T-216/outbox/codigo/varredura.js | 2a027b6a4840cad9b1f6009904eeffa829be52e7fdd2ec3532dfa987793111a1 | universo da varredura ampla de T-216 (concluida): regra .md/.txt/.tex UTF-8 estrito |  |
| research.pacote.npm | package.json | 689dadb9e128413775f519447f11e9befe96159ef52540daaa6f3633a669a321 | define npm test (node test/run.js) |  |
| research.testes.run | test/run.js | 255aa2396cd1c7063a2e1b74fe51d4a19bccc5f592a10a0fd8d6cc0d675921f7 | lista ARQUIVOS de npm test; operacao.test.js e o unico arquivo que importa a ferramenta |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/testes/operacao.test.js | 418158 bytes (`wc -c`), nao cabe no teto de 1000000 com o perfil normativo; os tres testes da ferramenta (l.81-134) estao transcritos em `Instrucoes` item 5 com o sha256 do arquivo; o arquivo inteiro roda da arvore viva na etapa 1 (item 6), sem escrita |
| fontes-legadas/** (exceto REGISTRY, STATE, RETRACTIONS congelados acima) | corpus da varredura ampla (item 7.ii) e de parte das raizes da consulta 2; lido AO VIVO, sem escrita, no mesmo instante para congelado e candidato — congelar copia estouraria o teto e a medicao e comparativa (mesma entrada para as duas versoes) |
| raizes da consulta 2 de T-225 fora de fontes-legadas/ (artigos/, research/linhagens/, fontes-t225/git/ etc., listadas em raizes-consultas-2-e-3.txt) | mesmo motivo: corpus lido ao vivo, sem escrita, igual para as duas versoes |
| fontes-t225/portao/t225-portao1.json e t225-portao3.json | consultas 1 e 3 de T-225 nao tem termo com comparador (`COMANDOS.md`), exceto `σ > 1/2` da consulta 1, que repete o defeito ja documentado pela 2; t225-portao3.json tem 142150 bytes (`wc -c`) |
| research/tarefas/T-216/outbox/codigo/* exceto varredura.js, e outbox/tabelas/* exceto termos-varredura.txt | instrumentos e tabelas da medicao de T-216 (LaTeX colado); a regressao aqui usa so a lista de termos e a regra de universo |
| research/oportunidades/** (exceto OP-804, OP-824, OP-826, OP-880 congeladas) | busca de duplicata ja feita em OP-880 (secao Busca de duplicata); nenhuma outra OP e entrada da correcao |
| research/tarefas/T-214/**, T-216/** (demais), T-229/** | T-214 e T-216 concluidas, contrato delas resumido em OP-804/OP-824; T-229 e consumidora paralela e nao e entrada |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
