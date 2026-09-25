---
id: montagem:T-202:66711ea9-9f4e-4361-b49b-2eefb4b5def3
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-24
atualizado_em: 2026-09-24
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-202
papel: agente-cientifico
tarefa_sha256: 0f333b2c6088422afd1480e9abe6b7cfc9d62a2dd5d2ddfc4069e51e891e7b0d
tarefa_contrato_sha256: f0d8a561cd3e42e053e5277ef39a73b37ad6b44ff44ca50a91a972150512326b
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-202

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-767-*.md. Causa medida pelo planejador por leitura (grep, 2026-09-24): `despertar.js:1574` testa `/^sub-agente-[a-z0-9-]+$/i`, e `nomearSubator` (`despertar.js:570-577`) devolve `sub-${pai}-${sufixo}` para qualquer pai; `sub-codex-ator-d-a` nao casa. Reproduza isso em fixture antes de consertar — a leitura do planejador nao e medicao. Entradas: research/ferramentas/despertar.js (despertar, nomearSubator, subatoresConhecidos), testes de esgotamento em research/testes/operacao.test.js. Saidas: copia corrigida e teste de fixture na outbox. Menor conserto: a guarda aceitar exatamente os nomes que nomearSubator produz (ou conferir o nome contra a ordem de esgotamento que o alocou), sem abrir --tarefa a ator comum. NAO fazer: nao relaxar a guarda para qualquer ator; nao mexer na lease de rodada nem na regra de uma rodada, uma ordem (Z-063). NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.

Notas da montagem (agente-3, 2026-09-25, etapa 0; fatos com o comando que os produziu, nenhuma conclusao sobre o conserto):
- linha deslocada: `grep -n "sub-agente" research/ferramentas/despertar.js` em 2026-09-25 acha a guarda em despertar.js:1593 (nao 1574 como diz a instrucao do planejador); `nomearSubator` esta em 570-577. Lendo o ledger, o deslocamento vem de T-201 (estado em_revisao por `grep estado_operacional research/tarefas/T-201/tarefa.md`), cujo conserto de registrarPiloto ja esta no arquivo vivo e commitado (`git status --short research/ferramentas/despertar.js` vazio; ultimo commit que toca o arquivo: 327403e3 por `git log -1`). A copia de despertar.js no bundle e portanto a base COM o conserto de T-201; declare isso na entrega, porque se T-201 for devolvida e o arquivo revertido, o seu diff precisa ser reaplicado sobre outra base.
- concorrencia: no passo 0 confira `sha256sum research/ferramentas/despertar.js research/testes/frente-cientifica.test.js` contra este manifesto; se mudaram, registre antes de aplicar.
- consumidores da forma do nome: `git grep -n "sub-agente-\[" -- research/ferramentas research/testes lib` acha so despertar.js:1593. `git grep -n 'startsWith("sub-")\|\^sub-' -- research/ferramentas lib` acha despertar.js:550, 558, 571 (subatoresConhecidos/nomearSubator, ja genericos em `sub-`) e catraca-normativa.js:250 (`replace(/^sub-/, "")`, colapsa linhagem; nao e guarda de --tarefa). despertar.js nao esta entre os arquivos ancorados de nivel 3: `sed -n 77,110p research/ferramentas/catraca-normativa.js | grep -o 'arquivo: "[^"]*"' | sort | uniq -c` lista so AGENTS.md, catraca-normativa.js, validar.js, DEC-009, escalada-ao-dono.md e catraca-normativa.test.js.
- testes existentes que a mudanca nao pode quebrar (research/testes/operacao.test.js, fora do bundle por tamanho; leitura por `sed -n` em 2026-09-25): linha 5978 exige que `despertar({ root, ator: "agente-comum", tarefa: "T-801" })` rejeite com /--tarefa e exclusivo do subator/; linhas 5968, 5972 e 5987 usam `sub-agente-3-a` e `sub-agente-3-b` com --tarefa SEM ordem de esgotamento previa (o nome nao foi alocado por ordem nenhuma naquela fixture); linha 1808 usa `sub-agente-1-a` com tarefa T-951; linhas 5941-5945 fixam nomearSubator(root,"sub-agente-2-a")===null, nomearSubator(root,"")===null e nomearSubator(root,"agente-9")==="sub-agente-9-a". Uma saida que confira o nome contra uma ordem de esgotamento gravada teria de conviver com essas fixtures; declare qual forma escolheu e por que. npm test roda o arquivo inteiro e e o arbitro.
- sufixos reais de varios caracteres existem: a propria ordem de despertar de agente-3 em 2026-09-25 recusou T-078 citando o bundle "montado e assinado por sub-agente-1-ad" (saida de `npm run research:despertar -- --ator agente-3 --reservar`).
- a fixture de esgotamento que o criterio de morte pede: o unico teste de escalada com subator reservando a tarefa que a montagem localizou (`grep -n "subator" research/testes/operacao.test.js`) e "OP-552" em operacao.test.js:4203-4242, que usa os helpers `escreverParecer` (106-118) e `entregar` (620-645) do mesmo arquivo. Transcritos abaixo byte a byte (`sed -n` das tres faixas; sha256 do arquivo inteiro 20f5788918e062150d0026a3312f25cb29d66685aeab3c2de3a2be1c0a2f30ba). Os helpers `sha256` e `temporaryRoot` citados neles sao locais daquele arquivo; frente-cientifica.test.js (no bundle) tem o proprio temporaryRoot na linha 25.
- onde pode morar o teste novo: frente-cientifica.test.js ja testa o modo --tarefa de subator (teste "T-174 E3.8", linha 283) e e rodado por test/run.js (no bundle, lista ARQUIVOS). Em T-201 a copia de arquivo de teste em outbox/codigo/ foi recusada por CODIGO_SEM_INTERFACE e o teste foi entregue como diff em outbox/tabelas/ (motivo do evento resultado_entregue de T-201, lido por `cat research/tarefas/T-201/eventos/*.md`).
- a correcao se aplica no arquivo vivo (tarefa de plataforma; o criterio pede npm test depois da mudanca); a outbox guarda a copia corrigida e o teste.

Transcricao (research/testes/operacao.test.js, linhas 106-118, 620-645 e 4203-4242):

```js
// Um parecer minimo, no formato que `revisao-critica.js` grava. As portas 4 e 5 de
// `transitionTask` leem `alvo_entidade`, `estado` e `severidade`; o resto e cerimonia.
// Escrito na pasta VARRIDA — a mae da raiz das tarefas —, que e onde a porta procura.
function escreverParecer(raizVarrida, alvo, { severidade = "menor", estado = "aberta", ator = null, vazio = false } = {}) {
  const destino = path.join(raizVarrida, "revisoes");
  fs.mkdirSync(destino, { recursive: true });
  const arquivo = path.join(destino, `RC-${alvo}-${severidade}.md`);
  fs.writeFileSync(arquivo, `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nautoria: Guilherme Farias Lima\nalvo_entidade: ${alvo}\nseveridade: ${severidade}\nestado: ${estado}\natualizado_em: ${new Date().toISOString()}\n${ator ? `ator: ${ator}\n` : ""}---\n\n# Parecer de teste\n`);
  fs.appendFileSync(arquivo, vazio
    ? "\n## Contrato e execução\n<!-- preencher o contrato -->\n## Achados\n<!-- preencher os achados -->\n## Explicação rival\n<!-- preencher -->\n## O que não caiu\n<!-- preencher -->\n## Oportunidades\n<!-- preencher -->\n"
    : "\n## Achados\nA verificacao do artefato desta fixture sustenta o julgamento no escopo do teste.\n");
  return arquivo;
}

// Leva uma tarefa ate `resultado_entregue` com bundle que passa nas portas do fluxo.
// Extraido porque dois testes precisam do mesmo caminho, e reproduzi-lo a mao foi o que
// fez a primeira versao deles falhar em BUNDLE_NOT_READY.
async function entregar(root, id, titulo, ator, options = {}) {
  await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id, title: titulo, role: "agente-cientifico", objective: "medir", instructions: "medir e entregar", ...(options.lab ? { lab: options.lab } : {}) });
  const dir = path.join(root, id), bundle = path.join(dir, "bundle");
  await transitionTask(root, id, "contexto_pendente");
  await transitionTask(root, id, "montando_contexto", { ator: options.montador || ator });
  const contexto = "---\nid: b:ctx\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), `---\nid: b:man\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: ${id}\n---\n`);
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: b:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256(fs.readFileSync(path.join(dir, "tarefa.md")))}\ncontexto_sha256: ${sha256(Buffer.from(contexto))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: b:out\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado");
  await transitionTask(root, id, "contexto_pronto", { ator: options.montador || ator });
  if (options.somenteContexto) return null;
  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator: options.reivindicador || ator });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
  await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator });
  return c.claimLease.token;
}

test("OP-460: quem monta e assina o contexto e quem reivindica a execucao", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");

test("OP-552: escalada por esgotamento num degrau de veredito nao cunha lease em nome do pai, e o subator consegue reservar", async (t) => {
  // Medido em T-120: `--reservar` do PAI cunhava `lease_veredito` em seu proprio nome porque a
  // condicao de 1104 so olhava `ESTADOS_DE_VEREDITO.has(estado_atual)`, nunca `tipo_ordem`. A
  // ordem de escalada tem `proximo_estado: null` pela MESMA razao que um degrau de veredito
  // normal tem — e ai a lease nascia, e era ela mesma que recusava o subator que a ordem
  // mandou cunhar para aquele degrau.
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-820", "tarefa em degrau de veredito esgotado", "executor-820");
  await transitionTask(root, "T-820", "em_revisao", { reason: "abre merito", ator: "critico-820" });
  escreverParecer(raiz, "T-820", { ator: "critico-820" });
  await transitionTask(root, "T-820", "em_conformidade", { reason: "fecha merito", ator: "critico-820" });

  // Dois atores distintos barrados no MESMO estado (separacao), na visita corrente —
  // sintetizado direto no ledger, no mesmo padrao que o teste de esgotamento acima usa.
  fs.writeFileSync(path.join(root, "T-820", "tentativas.jsonl"), [
    JSON.stringify({ ator: "agente-1", estado: "em_conformidade", recusa: true }),
    JSON.stringify({ ator: "agente-2", estado: "em_conformidade", recusa: true }),
    "",
  ].join("\n"));

  // O PAI, que esta ENTRE os barrados, reserva: a ordem tem de ser a escalada diretorial, e
  // ela NAO pode cunhar lease de veredito em nome dele — e o defeito que fazia o subator ser
  // recusado pela lease do proprio pai.
  const pai = await despertar({ root, ator: "agente-1", reservar: true });
  assert.equal(pai.ordem.tarefa, "T-820");
  assert.equal(pai.ordem.papel, "diretor");
  assert.equal(pai.ordem.proximo_estado, null);
  assert.equal(pai.ordem.tipo_ordem, "escalada_esgotamento");
  assert.equal(pai.ordem.lease_veredito_token, undefined, "a ordem de escalada nao pode cunhar lease de veredito em nome do pai");
  assert.ok(!fs.existsSync(path.join(root, "T-820", "lease", "veredito")), "nenhum lease.md de veredito pode nascer deste --reservar");

  // O SUBATOR que a ordem manda cunhar reserva a MESMA tarefa: antes do conserto, a lease do
  // pai (que nao deveria existir) recusava com "veredito em curso por agente-1".
  const subator = pai.ordem.subator;
  assert.ok(subator, "a ordem de escalada tem de nomear o subator a cunhar");
  const filho = await despertar({ root, ator: subator, tarefa: "T-820", reservar: true });
  assert.ok(filho.ordem, "o subator tem de conseguir reservar a tarefa que a propria ordem do pai mandou destravar");
  assert.equal(filho.ordem.tarefa, "T-820");
  assert.ok(!filho.recusadas.some((x) => x.id === "T-820" && /veredito em curso/.test(x.motivo)), "nao pode ser recusado pela lease que o proprio pai nao deveria ter cunhado");
```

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
| OP-767 | research/oportunidades/OP-767-t-188-subator-alocado-por-escalada-foi-recusado-pelo-despert.md | ab2ef793f6d05dc8fad5c424d31f072cc3e1f945a310ad8827ae29eaffd0b462 | oportunidade de origem: recusa medida em T-188 e criterio de morte |  |
| research.ferramentas.despertar | research/ferramentas/despertar.js | 115a8451e8213cc882d2b295930f4b4e3359f2b2a886f60ad4e8b4b66b8087e9 | fotografia antes da mudanca (ja com o conserto de T-201); objeto do conserto (guarda de --tarefa, nomearSubator, subatoresConhecidos) |  |
| research.testes.frente-cientifica | research/testes/frente-cientifica.test.js | c27eee7b4c4d4693ef969b10b59e8aa914879f27d90ead216e008742bd77ff5f | teste de fixture que ja exercita o modo --tarefa de subator (T-174 E3.8); candidato a receber o teste novo |  |
| research.governanca.despertar.v1 | research/governanca/DESPERTAR.md | 0b6b3cece5028caeb3893e9acec25a888e28956ccb7741b41d81342d2019da4a | contrato de 5.6: nome do subator vem da ordem, --tarefa e exclusivo de subator, profundidade 1 |  |
| test.run | test/run.js | 255aa2396cd1c7063a2e1b74fe51d4a19bccc5f592a10a0fd8d6cc0d675921f7 | runner de npm test; lista os arquivos de teste que rodam |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/testes/operacao.test.js | 405525 bytes (wc -c); somado as fontes estouraria o teto de 1000000; as fixtures relevantes (linhas 106-118, 620-645, 4203-4242) estao transcritas nas Instrucoes e as assercoes que a mudanca nao pode quebrar (1808, 5941-5945, 5968-5987) estao citadas; continua rodando inteiro em npm test |
| research/ferramentas/tarefas.js | dependencia estatica de despertar.js ou de frente-cientifica.test.js; chamada, nao alterada pelo conserto; nenhuma testa a forma do nome do subator (git grep nas notas) |
| research/ferramentas/revisao-critica.js | dependencia estatica de despertar.js ou de frente-cientifica.test.js; chamada, nao alterada pelo conserto; nenhuma testa a forma do nome do subator (git grep nas notas) |
| research/ferramentas/metadata.js | dependencia estatica de despertar.js ou de frente-cientifica.test.js; chamada, nao alterada pelo conserto; nenhuma testa a forma do nome do subator (git grep nas notas) |
| research/ferramentas/planejar.js | dependencia estatica de despertar.js ou de frente-cientifica.test.js; chamada, nao alterada pelo conserto; nenhuma testa a forma do nome do subator (git grep nas notas) |
| research/ferramentas/labs.js | dependencia estatica de despertar.js ou de frente-cientifica.test.js; chamada, nao alterada pelo conserto; nenhuma testa a forma do nome do subator (git grep nas notas) |
| research/ferramentas/zeladoria.js | dependencia estatica de despertar.js ou de frente-cientifica.test.js; chamada, nao alterada pelo conserto; nenhuma testa a forma do nome do subator (git grep nas notas) |
| research/ferramentas/papeis.js | dependencia estatica de despertar.js ou de frente-cientifica.test.js; chamada, nao alterada pelo conserto; nenhuma testa a forma do nome do subator (git grep nas notas) |
| research/ferramentas/lease.js | dependencia estatica de despertar.js ou de frente-cientifica.test.js; chamada, nao alterada pelo conserto; nenhuma testa a forma do nome do subator (git grep nas notas) |
| research/ferramentas/propor.js | dependencia estatica de despertar.js ou de frente-cientifica.test.js; chamada, nao alterada pelo conserto; nenhuma testa a forma do nome do subator (git grep nas notas) |
| research/ferramentas/montar-contexto.js | dependencia estatica de despertar.js ou de frente-cientifica.test.js; chamada, nao alterada pelo conserto; nenhuma testa a forma do nome do subator (git grep nas notas) |
| research/ferramentas/catraca-normativa.js | so colapsa linhagem com replace(/^sub-/) (linha 250); nao e guarda de --tarefa e nao e alterada |
| research/tarefas/T-188/, research/rodadas/codex-ator-a/ordem.json, research/rodadas/codex-ator-d/ordem.json | registro do incidente de origem; OP-767 (no bundle) ja transcreve o comando e a recusa; ordem.json de codex-ator-d esta modificado na arvore por outro ator (git status) e e estado de fila |
| research/tarefas/T-201/ | tarefa em_revisao que tambem editou despertar.js (registrarPiloto); seu efeito ja esta na copia de despertar.js do bundle; citada nas notas so pela base do diff |
| research/projecoes/fila-oportunidades.md | projecao gerada; so cita OP-767 |
| research/oportunidades/OP-778, OP-780, OP-692, OP-775, OP-777, OP-779 | chegaram na ordem de agente-3 por papel_alvo ou mencao de ferramenta; tratam de quorum de nivel 3, T-196, alvo do milenio, propor.js, lease de veredito e demo-quorum-cli.js; nenhuma trata a guarda de --tarefa nem nomearSubator |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
