---
id: RC-T-231
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-231
ator: critico-T231-s1
severidade: menor
estado: resolvida
origem: T-231 (em_revisao, critico-T231-s1)
criado_em: 2026-10-11T17:13:12-03:00
atualizado_em: 2026-10-11T18:15:32-03:00
---

# RC-T-231 — T-231 se sustenta: sidecar com digest e portao fontes-tNNN reproduzem; argumento de bytes nao discrimina o lugar e o candidato confere codigo mais fraco que em research/

## Contrato e execução

**Prometido** (`tarefa.md`): os 50 arquivos de `fontes-t225/` com cabeçalho (front matter, sidecar `.meta.md` ou `research-meta`) e `.log.md` para cada `.md`, no lugar que `FONTES-E-ESCRITA.md` e o precedente PREC-C093 indicarem, sem quebrar a pergunta 10 de RC-T-225 nem os caminhos do bundle de T-225. Morte: contagem > 0, ou controle plantado sem cabeçalho que não reprova o preflight.

**Entregue** (`outbox/resultado.md`): manter `fontes-t225/` na raiz sem mudar nenhum byte; 109 arquivos novos (50 sidecars com `alvo_sha256`, 59 históricos); `validar.js` candidato varre todo diretório de topo `/^fontes-t\d+$/`.

**Reproduzido por mim** em cópia independente (`scratchpad/critico-sim`, montada com `git ls-files -z --cached --others --exclude-standard` menos `research/tarefas/T-231/`, 20933 arquivos na lista, 163203 na árvore com `node_modules`; scripts `scratchpad/critico-sim1.sh` e `critico-sim2.sh`, saídas em `scratchpad/critico-med/`):

| passo | resultado medido |
|---|---|
| contagem antes (`contar-criterio-t231.js --raiz .`) | 50 arquivos, 50 sem cabeçalho, 9 sem histórico, exit 1 |
| plantio com `validar.js` VIVO (`--plantar`) | portão `status 0`, `PASSOU: 7714 documentos, 7714 IDs`, 0 de 3 acusados: o defeito de OP-881 reproduz |
| `gerar-cabecalhos-t231.js plano` na cópia | 109 arquivos, sha256 `40827d6a…a558`, `cmp` idêntico ao plano da outbox |
| `aplicar` | `{"escritos":109,"divergentes":[],"alvos_mudaram":[]}`, exit 0 |
| contagem depois | 159 / 0 / 0 / 0, exit 0 |
| sha256 dos 50 (`find … \| xargs sha256sum \| diff`) | iguais |
| candidato + teste + `run.js` instalados (sha256 `0f9fb6f8…`, `fff10cc6…`, `6739f1cd…` conferem com `resultado.md` §1) | `npm run research:preflight`: `PASSOU: 7714 documentos, 7823 IDs, 118 em fontes-tNNN/` |
| plantio com CANDIDATO | `status 1`, `FALHOU (4 erro(s))`, 3 de 3 acusados; removidos; portão volta a PASSOU; `criterio_de_morte_disparou: false` |
| byte alterado em `fontes-t225/git/brain-README.md` | `FALHOU (1 erro(s))`, `copia de fonte externa mudou de bytes — sha256 03b61df3…`; restaurado a `1d12a42a…b139` |
| teste novo, `node --test` | vivo: 2 pass, 3 fail; candidato: 5 pass, 0 fail |
| `npm test` | vivo: 390 testes, 380 pass, 2 fail, 8 skipped; candidato: 395, 385, 2, 8; as duas falhas são as mesmas (`T-174 E3.7`, `E3.8`, que exigem Git; diff dos `✖` difere só no tempo em ms) |
| consumidores, raiz = cópia | `T-225/verifica-trechos.js` exit 0, `cmp` igual; `T-228/verifica-trechos.js` exit 2 antes e depois, igual; `T-228/conferir-oam.js` exit 2 antes e depois (pede o diretório de downloads); `T-227/verifica-t227.js` difere em uma linha, l.736: `arquivos varridos: 163203` → `163312`, `ilegiveis 44124` e `linhas: 614` iguais |

O critério de morte de `tarefa.md` não dispara na reprodução. A lacuna entre prometido e entregue é o **lugar**: o objetivo pedia o lugar que a norma e o precedente indicassem, e o entregue é um lugar que nenhum dos dois indica — declarado pelo executor (§4), e julgado nos achados 1 e 4.

## Achados

**1. `menor` — o argumento de bytes não discrimina a opção (c) da (b); só os caminhos discriminam, e são menos do que o §0 diz.** A tabela do §0 rejeita (b) `research/tarefas/T-225/fontes-externas/` porque "9 `.md` e 3 `.js` teriam de mudar de bytes". Isso vale só para o `validar.js` vivo; a própria T-231 muda o validador para aceitar sidecar com digest em `fontes-tNNN/`, e a mesma isenção serviria sob `research/` — o validador já isenta `harness` exatamente por ser "cópia congelada de fonte externa" (`research/ferramentas/validar.js` l.461-465, lido). A comparação é assimétrica: em (c) o validador muda, em (b) supõe-se que não. O que de fato distingue (c) são os consumidores com caminho fixo em outbox concluída, conferidos com `grep -n "fontes-t225"`: `research/tarefas/T-228/outbox/codigo/conferir-oam.js:25` (`path.join(RAIZ, "fontes-t225", …)`), os comandos de `research/tarefas/T-225/outbox/como-regenerar.md` l.19-33 e l.95, e o modo raiz-viva dos `verifica-trechos.js` de T-225 (l.17) e T-228 (l.21). `medir-t230.js`, que o §3 lista como leitor da árvore viva, só nomeia `fontes-t225` em comentário (l.15) e recebe as raízes por argumento — não é consumidor por caminho. A decisão (c) sobrevive por esses três consumidores e pela pergunta 10 de RC-T-225 (`integral/` fora de bundle); o argumento de bytes não a sustenta. **Menor conserto:** no `resultado.md`, uma nota ao §0 dizendo que o critério que separa (b) de (c) é o caminho, não o byte, e tirar `medir-t230.js` da lista de consumidores.

**2. `menor` — o comentário que entra no `validar.js` canônico repete o fato que a errata do §3 derrubou.** O candidato (l.495 do `outbox/codigo/validar.js`) diz "sete scripts de outbox de tarefa concluida leem o caminho". A errata do próprio executor (§3) mediu que os `verifica-*.js` de T-225..T-229 leem o bundle por padrão e que o de T-229 lê sempre o bundle. Instalar o comentário grava num arquivo de ferramenta, sem data nem errata ao lado, uma afirmação sobre o repositório que já foi medida como falsa (AGENTS.md §2.10). **Menor conserto:** trocar a frase por "`conferir-oam.js` de T-228, o modo raiz-viva dos `verifica-trechos.js` de T-225 e T-228 e `como-regenerar.md` de T-225 leem o caminho" antes de instalar, recalculando o sha256 publicado no §1 passo 4.

**3. `menor` — o portão de `fontes-tNNN/` confere código mais fraco do que confere em `research/`.** `hasResearchMeta` só procura a linha-marcador `research-meta` nas 12 primeiras linhas; `validateCodeHeaders` (vivo, l.468-486) exige os seis campos e valida `tipo_documento` e `estado_documental`. Medido na cópia com o candidato: `fontes-t225/zz-so-marcador.js` com só `// research-meta` → `npm run research:preflight` exit 0, zero linhas acusam; em fixture (`scratchpad/critico-fx/ctl.js`, raiz mínima do próprio teste de T-231), `.js` com bloco completo e `tipo_documento: inventado` → nenhuma issue. Hoje não afeta os 50 arquivos (os 3 `.js` usam sidecar, que é validado inteiro), mas o portão aceita um cabeçalho que em `research/` reprova. Para `.md` a regra é a mesma do vivo (front matter incompleto reprovou com 6 linhas). **Menor conserto:** em `validateExternalSourceRoots`, reusar o laço de campos de `validateCodeHeaders` em vez do teste de marcador.

**4. `menor` — o portão generaliza um nome, não fecha a porta.** O candidato reconhece `/^fontes-t\d+$/` no primeiro nível, sensível a caixa. Medido na cópia com o candidato: `fontes-T232/solto.txt` e `fontes-externas-t232/solto.txt` sem cabeçalho → preflight exit 0, nada acusado; `fontes-t232/sub/solto.txt` → acusado. A OP-881 chamou de defeito a porta "nascido no repositório" aceitar qualquer caminho; o candidato torna visível uma grafia e, ao mesmo tempo, passa a aceitar como conforme todo `fontes-tNNN/` futuro que traga sidecar — o validador codifica uma classe de superfície que `FONTES-E-ESCRITA.md` §2 não tem. Isto é a pergunta (1) do ataque: é institucionalização parcial, mas o executor a declarou (§4, "Escopo do portão" e "Classe de superfície") e a alternativa de mover não fecha a porta também. Não bloqueia: o estado depois é estritamente mais vigiado que o de antes (0 de 3 acusados → 3 de 3). **Menor conserto:** nenhum nesta entrega além de manter a declaração; a norma vai a OP-898 e a porta a Z-098.

**5. `menor` — o critério adicional do pré-registro disparou na letra, e era insatisfazível por construção.** "Qualquer stdout de consumidor mudar" disparou em `verifica-t227.js` (reproduzido acima: só a linha do denominador). Não reinterpreto o critério: ele disparou. Mas ele não mede o que nomeia — a seção E de T-227 conta `todos.length` sobre a árvore inteira (`verifica-t227.js` l.179-180, lido), e AGENTS.md §2.8 obriga ao menos 9 `.log.md` novos para os 9 `.md` copiados em qualquer destino; logo nenhuma solução conforme mantinha aquele stdout. O que o critério queria proteger não mudou: os 110 arquivos novos (109 do plano + o teste) dão 0 linhas na regex da seção E e 0 `U+FFFD` (`scratchpad/critico-e227.js`, controle positivo `K_crit ≈ 0.43 π(B)^2` casa), e `ilegiveis`/`linhas` ficaram iguais. O pré-registro dizia "falhou, devolvo com o defeito" e a entrega não devolveu — declarou. Isso é rito (integrador); no mérito, o critério de morte **da tarefa** não disparou e o adicional era mal formado. **Menor conserto:** o `resultado.md` §5 já diz isso; acrescentar que o critério era insatisfazível por construção, com o argumento de §2.8.

**Licença (pergunta 5 do ataque) — registrada, não bloqueia.** Os 10 integrais (2477564 B, `cat fontes-t225/openai-math/integral/*.txt | wc -c`) já estavam rastreados antes de T-231 (`git ls-files fontes-t225 | wc -l` = 50); T-231 não os cria, só lhes dá sidecar com `licenca: nao_verificada` em 38 dos 50 sidecars (contagem de `^licenca:` sobre o plano). `git remote -v` está vazio em 2026-10-11: não há redistribuição consumada, há risco no primeiro push. Decisão do dono: OP-897.

## Explicação rival

**Rival 1 — o portão passa por isenção, não por cabeçalho:** o candidato poderia estar dizendo PASSOU porque deixou de olhar `fontes-t225/`. Excluída: com o candidato, 3 de 3 plantados reprovam, byte alterado reprova, sidecar órfão e sem `alvo_sha256` reprovam (teste novo 5/5), e o vivo dá 0 de 3 nas mesmas condições.

**Rival 2 — os 50 sha iguais porque o gerador não escreveu nada:** excluída pela contagem 159 (50 → 159 = +109) e pelo `IDs` 7714 → 7823.

**Rival 3 — mover para `research/tarefas/T-225/fontes-externas/` com sidecar e a mesma isenção daria o mesmo resultado com lugar já usado por T-079/T-080/T-226/T-229.** Não excluída pelo argumento de bytes (achado 1); excluída pelos caminhos fixos em outbox concluída (`conferir-oam.js:25`, `como-regenerar.md`, modo raiz-viva de dois `verifica-trechos.js`), que quebrariam. É uma troca de custo, não uma refutação: o rival fica de pé como opção de norma em OP-898, não como defeito da entrega.

## O que não caiu

- Criterio de morte de `tarefa.md`: não dispara, reproduzido em cópia independente (contagem 0/0; plantado reprova o preflight com o candidato).
- Nenhum byte dos 50 muda; o digest no sidecar torna a cópia citável e detecta alteração (controle de byte reproduzido).
- O plano é determinístico: regenerado na minha cópia, `cmp` idêntico ao da outbox.
- `npm test` sem falha nova; o teste novo discrimina vivo (3 fail) de candidato (0 fail).
- O consumidor que muda (T-227) muda só no denominador, e os 110 arquivos novos não contribuem hit nem ilegível.
- Perguntas 9 e 10: a única afirmação de ausência (README de openai/math sem licença) é declarada como sobre o README, com comando, motor e controle positivo; as exclusões do bundle (`integral/`, `excertos/`, `portao/*.json`, `tabela.js`) não mudam a conclusão, porque a entrega não lê conteúdo e não muda bytes.
- Desvio de `cabecalho.schema.md` §2 (pergunta 2 do ataque): aceitável sem decisão de norma nova. O objetivo de `tarefa.md`, ordenado pelo dono, já admite "sidecar .meta.md" como alternativa sem restringir por classe, e o schema declara a própria fronteira em `research/` (§5, que também proíbe reescrever cabeçalho de artefato histórico). O desvio está declarado e motivado.

## Oportunidades

As três propostas do executor foram confirmadas (`propor.js confirmar --aceitar 1,2,3`) e registradas: **OP-897** (licença dos integrais, decisão do dono), **OP-898** (classe de superfície para cópia de fonte externa em `FONTES-E-ESCRITA.md` §2, e o regex do portão), **Z-098** (porta `nascidoNoRepositorio` de `montar-contexto.js:377`, roteada à zeladoria pela ferramenta). Os achados 2 e 3 são consertos de poucas linhas no candidato; se o integrador aplicar sem eles, vale registrar à parte. Nota de ambiente: o scratchpad desta sessão é compartilhado com o executor; minha primeira extração (`tar`) caiu por engano sobre `scratchpad/sim` dele e sobrescreveu ali `validar.js` e `run.js` com as versões vivas — as medições dele já estavam publicadas; as minhas são de `scratchpad/critico-sim`, montada do zero.
