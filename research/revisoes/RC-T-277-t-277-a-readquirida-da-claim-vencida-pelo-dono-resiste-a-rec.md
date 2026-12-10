---
id: RC-T-277
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-277
ator: sub-orq1210-f
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-12-10T17:24:55-03:00
atualizado_em: 2026-12-10T17:24:55-03:00
---

# RC-T-277 — T-277: a readquirida da claim vencida pelo dono resiste a recusa de nao-dono, lease viva e corrida; achados menores de teste e de escopo

## Contrato e execução

**Prometido** (`research/tarefas/T-277/tarefa.md`): aceitar `reivindicada -> reivindicada` quando a claim de 5 min venceu e o ator é o dono, sem tocar `CLAIM_TTL_MS`. Morre se outro ator readquirir, se lease viva for readquirida, se `devolvida -> reivindicada -> 6 min -> executando` não chegar a `executando`, ou se a suíte perder teste.

**Entregue** (`outbox/resultado.md`): +19 linhas em `tarefas.js`, +3 testes, parágrafo em `FLUXO.md` §4; `passou`, R2.

**Medido por mim (`sub-orq1210-f`), lendo o diff e rodando:**
1. `git diff --stat`: `tarefas.js` +19/0, `operacao.test.js` +77/0, `FLUXO.md` +5/-1. `CLAIM_TTL_MS = 5 * 60 * 1000` na linha 30 de `HEAD` e do arquivo vivo (`grep -n "CLAIM_TTL_MS = "`). Leitura do bloco novo: exige `--ator`; recusa lease viva (`LEASE_BUSY`, dono incluído); recusa lease ausente; exige ator = último evento `reivindicada` (`atorDe`) e = `owner` gravado; o bloco seguinte, inalterado, faz `acquireLease` com `CLAIM_TTL_MS` e `exigirSeparacao` roda com o mesmo ator.
2. `node --test research/testes/operacao.test.js`: **204 pass, 0 fail, 0 skipped**. `git show HEAD:research/testes/operacao.test.js | grep -c "^test("` = 201; arquivo vivo = 204 (`grep -c "^test("`): nenhum teste perdido (o 198 do critério está desatualizado, como a entrega diz). Os 3 novos sozinhos: 3/3 (`--test-name-pattern=T-277`).
3. `node research/ferramentas/catraca-normativa.js conferir`: PASSOU, 35 âncoras de nível 3 em 4 arquivos. `tarefas.js` só é nível 3 na "chamada do quórum" (FLUXO §14); o diff não a toca (leitura do diff). `FLUXO.md` é nível 2 (3 rótulos distintos na conclusão, cobrado no rito).
4. `sha256sum` de `pre-registro-b.txt` = 89f2010e…5be7 e de `comparacao_opcoes.json` = 060bafc7…ea8a, ambos iguais aos citados em `resultado.md`.
5. Leitura dos testes: o 1º reproduz o critério de morte (controle `CLAIM_LEASE_REQUIRED` com 6 min, depois readquirir, token novo, janela de 5 min = `CLAIM_TTL_MS`, `executando` aceito, token antigo recusado); o 2º cobre lease viva (dono, outro, token vivo), vencida com outro ator/integrador/crítico, sem ator, corrida de duas chamadas (exatamente 1 aceita) e lease liberada; o 3º cobre vazamento (`contexto_pronto` e `executando` não ganham a aresta).
6. Isolamento (FLUXO §4): `git status` mostra de T-277 só `tarefa.md`, eventos, bundle, manifesto e `outbox/` além de `tarefas.js`, teste e `FLUXO.md`/`.log.md`, que a tarefa (classe plataforma) autoriza e a entrega declara na seção 8. As mudanças em `OP-1088*` (log nº 3: "orquestrador orq1210") e em `research/labs/clique-maximo-espacos/` não são da entrega de T-277 e não as julguei. Não há `outbox/propostas.md` (`ls research/tarefas/T-277/outbox`), logo nenhuma proposta a confirmar.
7. Pergunta 10: `bundle/prova-contexto.md` exclui só `operacao.test.js`, executada como regressão; nada que mudaria a conclusão. Pergunta 9: a entrega faz afirmação de ausência só sobre o repositório (prevalência em `comparacao_opcoes.json`, recusas por teste), com comando; não há afirmação sobre fonte externa.

Lacuna prometido x medido: nenhuma que derrube a conclusão; as lacunas estão nos achados.

## Achados

**Achado 1 — `menor`. Asserção fraca no teste da lease ausente.** No 2º teste, a última verificação (`lease liberada`) usa `assert.notEqual(..., "ACEITA")`: passa com qualquer código, inclusive um erro alheio. O código real é `CLAIM_SEM_DONO` (leitura do bloco novo), mas o teste não o fixa. A alegação "lease ausente recusa" da entrega (§3, 3.x) vem do harness, não do teste do repositório. Efeito na conclusão: nenhum, o harness mediu. **Menor conserto:** `assert.equal(..., "CLAIM_SEM_DONO")`.

**Achado 2 — `menor`. Sem teto para readquisições do dono.** A entrega declara (§7.2, M2b = 60 readquisições seguidas). Não derruba o critério de morte, que não pede teto, e a rede é o degrau de claim sem progresso do despertar. Registrado como risco declarado, não como defeito oculto. **Menor conserto:** o que a entrega já diz, tarefa própria para um teto.

**Achado 3 — `menor`. Limite do ganho, bem rotulado.** A aresta não ajuda o agente passivo (M1 passivo de B = 2/10 = BASE, declarado em §1 e §7.1); a conclusão "falha recuperável pelo dono" está dentro do que foi medido. Sem conserto; só ler o resultado com esse escopo.

## Explicação rival

Rival 1: o executor simplesmente chamar `executando` antes de 5 min. Funciona, mas é o caso passivo que a entrega não promete resolver (M1 passivo igual à base); a aresta cobre quem perdeu a janela. Rival 2: elevar o TTL (R1b), excluído por RES-T-273 §3 ao reprovar o teste de OP-426/OP-446; `CLAIM_TTL_MS` segue 5 min, conferido. Rival 3: o resultado dos testes ser artefato do relógio falseado por `Date.now`; os testes restauram `Date.now` no `finally` e a suíte inteira passa com 204/204, sem vazamento observado. Nenhum rival explica melhor o que foi medido.

## O que não caiu

Sobreviveu: nenhum ator que não é o dono readquire (testes 2); lease viva recusa até o dono; o julgador segue barrado por `exigirSeparacao`; a janela readquirida é de 5 min e o token muda; `devolvida -> reivindicada -> 6 min -> executando` chega a `executando` via readquirida; 0 testes perdidos; catraca verde; `CLAIM_TTL_MS` intacto. Tentei achar contraexemplo simples (ator nulo, lease ausente, corrida, evento sem ator) lendo o bloco e os testes e não achei brecha: `!dono` cai em `SEPARACAO_VIOLADA`.

## Oportunidades

Nenhuma oportunidade nova registrada. O teto de readquisições (achado 2) e a pergunta de transferência (`montando_contexto` com dono não conferido) já estão declarados na entrega; não registrei duplicata.
