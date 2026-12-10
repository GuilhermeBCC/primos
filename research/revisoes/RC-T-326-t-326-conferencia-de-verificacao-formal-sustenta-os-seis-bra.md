---
id: RC-T-326
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-326
ator: sub-arq-c
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-12-09T20:58:37-03:00
atualizado_em: 2026-12-09T20:58:37-03:00
---

# RC-T-326 — T-326: conferencia de verificacao_formal sustenta os seis bracos; achados menores sobre instalacao e limite

Revisor: `sub-arq-c`, papel `revisor-critico`. Postura: refutar. Veredito: **nenhum achado bloqueante nem maior; severidade maxima `menor`.** Nao tenho a entrega como endossada: relato abaixo o que tentei derrubar e o que sobreviveu.

## Contrato e execução

Prometido (`tarefa.md`): campo `verificacao_formal` no dossie; `lean.js verificar` gravando o sha256 do `.lean` compilado; conferencia em `validar.js` que le so JSON e o `.lean`, sem processo filho; fixtures positiva e uma negativa por braco; seis bracos do criterio de morte sem disparo; limite declarado.

Medido por mim, em copia descartavel (`git archive HEAD` em `.../scratchpad/t326-critico`, patches de `outbox/tabelas/patch-*.diff.txt` aplicados la; na arvore real so `git apply --check`):

- `git apply --check` dos quatro patches contra a arvore real: rc=0 nos quatro. Os arquivos da copia patchada sao byte a byte `outbox/codigo/validar.js`, `outbox/codigo/lean.js` e `outbox/schema/evidencia.schema.md` (`cmp`). O diff de `validar.js` e de insercoes e delecoes so na funcao nova, na chamada, no cabecalho e na linha de `module.exports` [relato: saida de `git diff --no-index --numstat`, comando rodado nesta sessao] (data do cabecalho e a linha de `module.exports`), `git diff --no-index --numstat`.
- `node --test research/testes/verificacao-formal.test.js` com o patch: 27 testes, 27 `pass`, 0 `fail` (8,5 s). Com `validar.js` e `lean.js` de HEAD restaurados: 6 `pass`, 21 `fail`. Bate com o relato do executor; os 21 vermelhos incluem todos os testes de braco negativo (1a, 1b, 1c, 1d, 2, 2', 2'', 2''', 3a-3f, forma, (4)).
- Antes/depois na arvore real: `node outbox/codigo/antes-depois-validar.js <validar de HEAD> <validar patchado> <arvore real>` devolve original 0 issues / 18 avisos / 10021 arquivos / 10219 ids; patch igual; segunda corrida do original igual; `diferenca_nula: true`.
- Catraca na copia patchada: `[CATRACA] PASSOU: 35 ancoras de nivel 3 intactas em 4 arquivos`. As duas linhas ancoradas (`const { conferirCatraca } = require("./catraca-normativa");` na l.22 e `conferirCatraca(projectRoot, issues);` na l.1036) existem em `outbox/codigo/validar.js` (`grep -n -F`). Nenhum dos patches toca `AGENTS.md`, `catraca-normativa.js`, `tarefas.js` nem `package.json` (lista de arquivos nos quatro `diff --git`). Os nomes `T-326 ...` nao casam o filtro de `research:testes-quorum` (`T-196|DEC-014|T-313|T-314|T-317|o quorum conta`), logo o gate do preflight nao muda.
- PATH vazio: `env -i PATH="" node path-vazio.js <validar patchado> <arvore real>` devolve `{"ok":true,"issues":0,"avisos":18,"files":10021}`. O teste (4) roda o validador em node filho com `child_process` trocado por funcao que lanca e registra: 0 chamadas.
- Sondas proprias (`.../scratchpad/t326-probes.js`, `conferirVerificacaoFormal` direto): `ok:"true"` recusado; axiomas ausente recusado; duplicata com uma entrada com `sorryAx` recusada; registro duplicado ligando a outro claim recusado; `modulo` com `..\\..`, `/`, ponto final recusados (regex `NOME_LEAN` sem separador, sem path traversal); `__proto__` como teorema recusado; digesto em maiuscula recusado; `build_rc` ausente recusado; BOM adicionado e CR solitario recusados.

Lacuna: a conferencia e no-op na arvore real (nenhum dossie usa o campo) e so as fixtures provam que ela decide; o executor declara isso e eu confirmo com comando (ver "O que nao caiu").

## Achados

1. **menor — `lean/verificacao.json` da arvore real continua no formato anterior; a entrega nao o instala.** `diff lean/verificacao.json outbox/tabelas/verificacao-regenerado.json` mostra so `gerado_em`, `sha256_lean_convencao` e `arquivo_lean`/`sha256_lean` nas tres entradas (digestos iguais a `sha256sum` dos dois `.lean` da arvore real, conferido). Enquanto o integrador nao instalar o JSON regenerado (ou rodar `npm run lean:verificar`), qualquer dossie futuro com o campo reprova com "sem sha256_lean ... rode npm run lean:verificar" (testado em 2''). Tambem ficam desatualizados `lean/README.md` §1/§6 e o `.log.md` do schema, `lean.js` e `validar.js` (§2.8). Menor conserto: o integrador instala o JSON regenerado e registra os historicos no mesmo ato; nao e defeito do codigo.
2. **menor — o limite declarado (F1) e real, e um custo barato o reduziria.** `verificacao.json` forjado com `ok:true`, `axiomas:["propext"]` e digesto recalculado sobre um `.lean` que contem `sorry` passa (`tabelas/limite-forja.txt`, F1; reproduzi a mesma forma em `t326-probes.js`, caso "F1": ACEITA). `validar.js` poderia reaplicar a varredura textual de `sorry` ao `.lean` que ja le para o digesto. Nao reprova o criterio de morte (o criterio fala em `ok:false`/`sorryAx` gravados) e o executor declara o limite sem prometer mais. Registra-se; nao e condicao de parecer (papel §10: nao exigir experimento novo).
3. **menor — `ok` do topo de `verificacao.json` e `pinos_conferem` nao sao exigidos.** Escolha declarada (resultado §2.6): teorema alheio com `sorry` nao reprova o dossie de outro; sonda "top-level ok false mas entrada ok" aceita. `pinos_conferem:false` nao chega a ser gravado (`lean.js` sai com 2 antes). Sem consequencia hoje.
4. **menor — tres testes "de braco" verdes sem o patch.** (5) por `validateResearch`, a variante CRLF e (4'), alem de (6) e do controle sem campo, passam com `validar.js` de HEAD (6 `pass` na corrida sem patch). O executor declara isso; o par positivo/mutado (2) e a funcao (5) tornam o conjunto nao vazio. Nao ha braco negativo verde antes do conserto.
5. **menor — normalizacao so de `CRLF -> LF`.** Troca de fim de linha nao muda o digesto (sonda "so CRLF": ACEITA); CR solitario e BOM mudam (recusados). E a convencao de `AGENTS.md` §6 e `.gitattributes`, e a mudanca so de fim de linha nao altera o que o Lean le; sem consequencia, registrado porque a tarefa pediu atencao a mascaramento.

## Explicação rival

Rival 1: "a entrega passa por motivo diferente do declarado, a conferencia e no-op". Excluida: com o patch 27/27, sem o patch 21 vermelhos; as 17 mutacoes de `outbox/codigo/mutar-validar.js` (relato; `tabelas/mutacoes.txt`) deixam todas ao menos um teste vermelho, e a mutacao "sem chamar a conferencia" derruba 17. A conferencia e no-op na arvore real por construcao (campo ausente), e isso esta dito.

Rival 2: "o digesto prova o que o Lean compilou". Nao e excluida como afirmacao, e a entrega nao a faz: so prova coerencia do artefato gravado com o `.lean` em disco (limite F1, achado 2).

Rival 3: "dois `digestoLean` duplicados divergem". Excluida: teste `escritor e leitor` confere os dois em LF, CRLF e misto com oraculo independente; passa.

## O que não caiu

- Braco (1): `ok:false`, `sorryAx` na lista, axioma fora da lista e `motivos` nao vazio recusam com mensagens proprias; fixture 1a e a saida capturada do controle e o digesto confere com `CONTROLE_FONTE` (teste 1a').
- Braco (2): um byte a mais e troca de caractere de mesmo tamanho recusados; `.lean` inexistente ou `arquivo_lean` trocado recusados.
- Braco (3): ausente do registro, ausente de `verificacao.json`, modulo trocado, arquivos inexistentes/ilegiveis, claim divergente, `verificacao.json` desatualizado recusados.
- Braco (4): sem `child_process` (inspecao e teste dinamico), PATH vazio igual ao com PATH.
- Braco (5): positiva aceita. Braco (6): arvore real sem erro novo; catraca intacta.
- A exigencia de `demonstracao_formal`/`formal.prova` nao foi enfraquecida: o diff do schema acrescenta a linha de relacao e a secao nova e deixa a linha "`demonstracao_formal` exige relacao `demonstra`..." inalterada; `validar.js` nao acopla `modo_sustentacao` ao campo. Medi o argumento de que o campo complementa: `git grep -l -E "^  - demonstracao_formal" -- research/evidencias` devolve 6 dossies (git 2.47.1.windows.2; denominador `git ls-files research/evidencias` = 235; controle positivo: os 6 sao os do resultado.md), e `git grep -n -E verificacao_formal -- research/evidencias` devolve 0 linhas, controle positivo acima.
- Pergunta 9 (ausencia/ineditismo): as afirmacoes de ausencia da entrega ("nenhum dossie usa o campo") confirmadas por mim com motor, denominador e controle como acima; a entrega nao reivindica ineditismo externo (tarefa de plataforma). Pergunta 10 (selecao de fontes): `prova-contexto.md` exclui so dependencias estaticas de `validar.js` nao editadas, `tarefas.js`/gate (fora de escopo, contrato descreve), configuracao Lake e os demais testes; nenhuma mediria a mesma coisa por outro caminho nem e precedente; a conclusao sobrevive a elas dentro do bundle. A exclusao de `catraca-normativa.test.js` foi compensada pelo executor ao rodar os 46 testes de quorum na copia (relato; nao reexecutei).
- O diff de `validar.js` linha a linha: a conferencia nao aceita `ok` diferente de `true`, nao aceita `sorryAx`, nao confia em `verificacao.json` para a lista de axiomas permitidos (repete a lista no validador), usa o caminho do modulo (regex sem separador) e nao o `arquivo_lean` gravado para ler o `.lean`.

## Oportunidades

- Encaminhada pela proposta 1 (confirmada por mim): o digesto cobre so o `.lean` do modulo, nao `Primos.*` importados; hoje latente (`grep -n "^import" lean/Primos/Piloto.lean lean/Primos/Paley/C3.lean`: so `import Mathlib` nos dois, motor `grep` do Git Bash, 2 arquivos). Vira defeito via `oportunidades.js criar --tipo defeito`.
- Proposta 2 (tempo de `lake build` frio) recusada: o numero ja esta em `resultado.md` §5 e §8, nao muda decisao do fluxo.
- Observacao (nao e parecer): o achado 2 acima, varredura de `sorry` no `.lean` pelo validador.
