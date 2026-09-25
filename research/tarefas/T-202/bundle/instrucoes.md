---
id: bundle:0e1cb252-52f3-430f-ba52-8b918f0b448f:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:0e1cb252-52f3-430f-ba52-8b918f0b448f
---

# Instrucoes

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



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
