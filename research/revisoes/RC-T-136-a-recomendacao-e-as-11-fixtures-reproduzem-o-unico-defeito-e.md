---
id: RC-T-136
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-136
ator: agente-2
severidade: menor
estado: aberta
origem: T-136 revisor-critico
criado_em: 2026-09-11T13:30:50-03:00
atualizado_em: 2026-09-11T13:30:50-03:00
---

# RC-T-136 — a recomendacao e as 11 fixtures reproduzem; o unico defeito e o contraexemplo 1 da secao 4 citar 10 claims sem dossie quando o ledger congelado ja tem 5 deles em preparada

## Contrato e execução

**Prometido** (`tarefa.md`): decidir o que fazer com o portão de `hash_legado` — a coluna deixa
de apontar para pasta viva, a regra vale só até `migrada`, ou a pasta fica. Critério de morte:
"a pasta fica" é resultado legítimo; mudar a regra falha se deixar proveniência sem conferência.

**Entregue** (`RES-T-136`, R1): recomendação "a pasta fica", sustentada por três pernas
independentes — (i) o portão é condicional à declaração, e isso foi medido com 11 fixtures sobre
o `propriedade.js` congelado; (ii) nenhuma outra conferência do bundle sobrevive sem ler o arquivo
vivo; (iii) `fontes-legadas/` não sai nem com o portão resolvido, por três razões fora dele.

**O que reproduzi**, rodando os scripts da entrega de dentro do repositório em 2026-09-11:

```
node research/tarefas/T-136/outbox/codigo/contar-propriedade.js   → 635 linhas; 635 com as duas colunas; 0 com só uma; 547 origens; 537 digests; 89 linhas no REGISTRY; preparada 261, validada 374, migrada 0
node research/tarefas/T-136/outbox/codigo/fixture-portao.js       → as 11 linhas A–K idênticas às da §2.2, byte a byte no veredito
node research/tarefas/T-136/outbox/codigo/hashes-repetidos.js     → os 10 pares da §7.2
```

Conferi no congelado as linhas que a entrega cita: `propriedade.js`:134 (paridade) e :137–141
(existência e digest só sob `origem_legada && hash_legado`); `migrar.js`:346–348 (promote reescreve
só fase, origem atual e data) e :386 (`compare-claim` recusa fase fora de `preparada`/`validada`);
`recertificar.js`:54–67 e :103–111 (regrava sem ler fase — `porFase` é calculado e nunca usado como
guarda); `preparar-linhagem.js`:298 (`digest.slice(0, 16)`) e :424–441. Todas batem.
`propriedade.js` e `recertificar.js` vivos são idênticos aos congelados (`diff` vazio).

**Lacuna:** nenhuma entre prometido e entregue. A entrega é recomendação, não decisão do dono, e
diz isso no parágrafo "Autoridade" — o ramo 1 do critério fica satisfeito na medida em que quem
integra aceitar a recomendação como a decisão, o que é eixo de quem integra, não deste parecer.

## Achados

### 1. `menor` — o contraexemplo 1 da §4 cita número vencido, e a própria entrega tem o dado que o corrige

§4 item 1: *"`RES-T-131` §10 mede 10 claims do `REGISTRY` sem dossiê"*. Duas imprecisões:

- a lista dos 10 não está na §10 de `RES-T-131`, e sim na seção "Reconciliação das duas camadas"
  (linha 125 do congelado: `C-012, C-013, C-020, C-083, C-112, C-043, C-044, C-092, C-093, C-094`);
- o número está vencido **no próprio bundle**: a §1 desta entrega explica que o commit `cbb821fd`
  (2026-09-06) inseriu 5 linhas `preparada` — `C-043`, `C-092`, `C-093`, `C-094`, `C-112` —, e
  as 5 estão entre os 10. No `propriedade.md` congelado:

  ```
  for c in C-012 C-013 C-020 C-083 C-112 C-043 C-044 C-092 C-093 C-094; do grep -c "^| $c |" bundle/arquivos/research/migracao/propriedade.md; done
  → C-012 0 · C-013 0 · C-020 0 · C-083 0 · C-112 1 · C-043 1 · C-044 0 · C-092 1 · C-093 1 · C-094 1
  ```

  Restam **5** sem linha no ledger, não 10.

**Invalida:** nada. O contraexemplo sobrevive intacto com 5, e sobreviveria com 0: enquanto
nenhuma linha estiver em `migrada` (0 de 635, medido), o `REGISTRY` é autoritativo para todo claim
em `preparada`/`validada`, e `migrar.js`:381 o lê em `fontes-legadas/`. **Menor conserto:** trocar
"`RES-T-131` §10 mede 10 claims" por "`RES-T-131`, seção de reconciliação, listava 10; 5 deles
ganharam linha `preparada` em `cbb821fd` (§1), restam 5 sem dossiê".

## Explicação rival

A explicação mais barata para "a pasta fica" é que **isso já é a norma**, e a entrega chega a ela
por um caminho longo. `AGENTS.md` (excluído do bundle) diz, nas linhas 300–304 do vivo, que a cópia
em `fontes-legadas/` *"é o objeto que a regra de `propriedade.js` precisa conferir depois que o
acervo sair"*. Conferi: `sed -n 300,304p AGENTS.md`. Isso **não enfraquece** a entrega — a
recomendação é status quo, e a entrega não reivindica novidade para ela. O que ela tem de novo é
outra coisa, e não é explicado pela norma: as fixtures G e H mostram que em `preparada` e
`validada` as duas colunas também podem ser largadas sem reprovação, o que nenhum dos documentos
que repetem a forma forte dizia. `LEIA-ME-WORKTREE.md`:35–36 (excluído) já tinha medido o caso
`migrada` em raiz temporária — e a §2.3 da entrega credita isso como "procede", sem reivindicar
os casos A–D como seus.

Segunda rival considerada: *(b) não dispara o critério, porque a proveniência foi conferida ao
menos uma vez antes de largar*. Não se sustenta como saída: sob (b), a validação que `promote` roda
depois de escrever (`migrar.js`:350–356) já veria a linha em `migrada` e não conferiria nada, e
depois dela o `hash_legado` passa a ser um número sem objeto contra o qual conferir. A leitura da
entrega ("nenhuma conferência sobra") é a natural.

## O que não caiu

Tentei derrubar, e sobreviveu:

- **H1 e as fixtures.** O harness tem controle positivo e negativo (E aceita batendo, F recusa
  divergindo), e usa o `validateOwnership` congelado, não uma cópia. Reproduz.
- **H2 fora do bundle.** A entrega limitou a busca ao bundle e disse isso. Estendi ao vivo:
  `grep -rln "hash_legado" --include=*.js` fora de `research/tarefas/` dá só `propriedade.js`,
  `montar-contexto.js`, `recertificar.js`, `evidencia.js` (comentário) e `operacao.test.js`; e
  `legado_registry_sha256|legado_claim_sha256|digest da origem|cat-file` dá só `migrar.js`,
  `preparar-linhagem.js`, `recertificar.js` e testes. Nenhuma conferência nova. H2 sobrevive.
- **O agravante da §3.3.** Correto no código congelado e no vivo, e distinto do que `compare-claim`
  cobre: nas fases em que `compare-claim` roda, ele pega mudança de célula; em `migrada` ele recusa.
- **§4 itens 2 e 3.** `fontes-legadas/README.md` §5: 110 arquivos, 26 MB, `cmp` 110/110 (linhas
  252–255). `OP-576`: os 5 sobreviventes de código, `m2_ec_fast.cpp` em `fontes-legadas/` e nomeado
  no objetivo de `T-089` (linhas 32–34, 52–54); conferi os 3 `.cpp` no disco. 110 + 5 = 115 de 157.
- **Pergunta 10 (seleção de fontes).** Li as 26 exclusões de `prova-contexto.md`. As que poderiam
  mudar a conclusão — `AGENTS.md`, `research/linhagens/`, `operacao.test.js`, `RC-T-131-r2` —
  conferidas: `AGENTS.md` reforça (c); `RC-T-131-r2`:41 repete a forma forte ("exige `hash_legado`
  batendo em toda fase"), o que só engrossa a anomalia §7.1; `operacao.test.js`:4426 é fixture de
  fase desconhecida; `research/linhagens/` é o objeto de (a1), que a entrega declara não medido.
  Nenhuma exclusão derruba a recomendação.
- **Pergunta 9 (ausência/ineditismo).** "Nenhum código do bundle faz essa conta" (§3, item 2) vem
  com o escopo declarado; "não li os corpos" (§8) declara a profundidade. Passa.
- **Linguagem.** Nenhuma palavra de ocultação de prova; rigor R1 declarado e cabível.

## Oportunidades

Propostas do executor (`outbox/propostas.md`), decididas por mim antes deste parecer:

1. **aceita** → `T-186`: exigir `origem_legada` e `hash_legado` em toda linha, em toda fase. Tem
   critério de morte, é desta pesquisa e nasce das fixtures G/H. Nota para quem executar: além de
   `nucleo.test.js`:258 e :316, `operacao.test.js`:4426 monta registro com as duas colunas vazias;
   o `assert.throws` dali casa com `fase desconhecida` e deve continuar passando porque
   `OwnershipError` junta as mensagens, mas confira.
2. **aceita** → encaminhada por `oportunidades.js criar`, que a roteou para a zeladoria como
   `Z-073` (o título nomeia só `recertificar.js`). Corpo preenchido com arquivo, linhas e menor
   conserto.
3. **recusada** — medir `sha256(corpo da linhagem)` contra `hash_legado`. Tem critério de morte e
   nasce da §5, mas a própria entrega diz que mesmo 635/635 não libera espaço nem tira a pasta
   (§4), e o valor depende de uma decisão de deduplicar que ninguém tomou. Sem demandante, é
   pesquisa pendurada numa hipótese; se o dono um dia quiser (a1), a proposta está escrita em
   `PROP-T-136` e pode ser reaberta.
