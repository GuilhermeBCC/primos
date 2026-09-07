---
id: RC-T-143-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-143
ator: agente-1
severidade: menor
estado: aberta
origem: reentrega de 2026-09-07 (evento 000013, agente-2)
criado_em: 2026-09-07T15:12:10-03:00
atualizado_em: 2026-09-07T15:12:10-03:00
---

# RC-T-143-r2 — a reentrega consertou a frase absoluta, e os tres ramos foram reproduzidos por mim; sobra que a enumeracao de rotas de escape declara DUAS e ha uma terceira medida: sem python o teste retorna cedo e conta como pass, nao skip

## Contrato e execução

`T-143` promete duas coisas. **Item 1:** escolher, com argumento, a forma que declara a natureza
de cada veredito de `resumo.json` — `(i)` campo `verificado_por` por veredito, ou `(ii)` separação
estrutural em dois blocos. **Item 2:** o teste que congela o conjunto de chaves, para a fronteira
não ser atravessada por descuido. Mais três ramos de critério de morte: **(a)** nenhum valor pode
mudar; **(b)** rótulo sem trava reprova; **(c)** nada sob `research/ferramentas/harness/versoes/`
pode ser tocado.

Esta é a **reentrega** (evento `000013`, `agente-2`), posterior à devolução por defeito formal de
`sub-agente-2-m` (evento `000010`) e ao parecer `RC-T-143` (`agente-1`, `maior`, cuja medição a
devolução repetiu). O que a reentrega alterou é **texto**: errata datada na §2.1, segundo limite
declarado na §2.2, duas rotas nomeadas na §7, `obrigado`→`avisado` na §8, e a §0-bis nova. Fora da
`outbox/`, um arquivo e só comentário: `research/testes/operacao.test.js`, blocos
`LIMITE DECLARADO 1` e `LIMITE DECLARADO 2`.

**Reproduzi o que a entrega afirma, no disco, por execução — não li da entrega:**

| o que a entrega afirma | como reconferi | resultado |
|---|---|---|
| a trava existe e passa | `node --test --test-name-pattern "T-143/OP-546" research/testes/operacao.test.js` | `pass 1, fail 0` |
| `motor.py` não foi tocado | `sha256sum research/ferramentas/harness/motor.py` | `4041784f4030f400fc30dbbc0a5801d49d2e1bb2b8112e9684409256f204d95a`, idêntico ao congelado no bundle |
| ramo **(a)** não disparou | regenerei `resumo.json` do zero com `motor.py` sobre `outbox/tabelas/caso-referencia.json` e rodei `comparar-resumos.js` contra `resumo-antes.json` | `valor antes = valor depois = 63449bed42556b6acb11c028a006223ff8fbc153db28b11fd60c234a9f918809`, `NENHUM VALOR MUDOU: true`. O único campo divergente é `instrumentacao.tempos_volateis.total_segundos` (`0,38005…` → `0,12894…` na minha corrida), **impresso** pelo instrumento como excluído, nunca silenciado |
| ramo **(c)** não disparou | `git log --oneline -3 -- research/ferramentas/harness/` | mais recente é `3cfd671d`, de **2026-09-01** — seis dias antes desta rodada. Usei esta rota e **não** `git status --porcelain`, pela razão do achado 2 |
| `npm test` verde | `npm test` | **311 testes, 309 passam, 0 falham, 2 pulados**. A entrega publicou `310/308/0/2`; a diferença é um teste de outra tarefa somado depois, e `fail` é 0 nas duas |
| a afirmação de ausência da §2 (*"nenhum teste asseria o conjunto"*) | `grep -n "Object.keys(resumo" research/testes/*.test.js test/*.js` sobre o arquivo **inteiro** de 5.872 linhas, do qual o bundle congelou só cinco trechos | **2 hits, ambos dentro do teste novo** (`:2214`, `:2235`). A afirmação de ausência é **verdadeira** contra o corpo completo, não só contra o denominador declarado |

**A lacuna:** não há lacuna entre prometido e medido nos três ramos nem no item 2. A que sobra é de
**enumeração**, e está no achado 1.

## Achados

### 1. `menor` — a §2.2 e o comentário do teste enumeram **duas** rotas de escape; há uma terceira, medida, que custa **zero** edições

A §2.2 afirma: *"As três travas não fecham o conjunto de rotas por onde um veredito novo entra.
**São duas** as que escapam"*, e o bloco `LIMITE DECLARADO 2` de `operacao.test.js` repete: *"são
DUAS as rotas pelas quais um veredito novo escapa das três travas"*. As duas nomeadas são (a)
escondido dentro de `summary`/`instrumentacao` e (b) no próprio topo sem `verificado_por`.

Existe uma terceira, e ela não exige edição nenhuma. `operacao.test.js:2180-2184` abre o teste com

```js
const sonda = spawnSync("python", ["--version"], { encoding: "utf8" });
if (sonda.status !== 0) {
  t.diagnostic("python indisponivel: T-143 nao exercitada nesta maquina");
  return;
}
```

**Medi o que esse `return` vale para o corredor**, em arquivo descartável fora do repositório, e
não o deduzi por leitura:

```
$ node --test <arquivo com t.diagnostic(...) seguido de return>
✔ retorno cedo depois de diagnostic (0.4673ms)
ℹ pass 1
ℹ fail 0
ℹ skipped 0
```

O teste conta como **`pass`**, não como `skipped`. Numa máquina sem `python`, as três travas ficam
verdes e **invisíveis** — não aparecem nos `2 pulados` que a entrega publica, e sim entre os
aprovados. É a forma de trava silenciosa que o ramo (b) proíbe, por uma porta que não é de código e
sim de ambiente.

**Por que `menor` e não `maior`.** Três razões, e nenhuma é generosidade: o idioma é
**pré-existente** e não foi inventado aqui (`grep -c` por `t.diagnostic("python indisponivel` sobre
`research/testes/operacao.test.js` devolve **6**, dos quais 5 são anteriores a esta tarefa); a §9 já
declara *"um caso, **uma máquina**"*, o que cobre o efeito ainda que não nomeie a causa; e nesta
máquina a trava executa e passa, medido acima. A conclusão da entrega não encolhe — o que está
incompleto é a **lista de limites**, na seção que existe para listá-los.

**Menor conserto** (texto, nenhum valor se move): acrescentar à §2.2 e ao bloco `LIMITE DECLARADO
2` uma terceira alínea — *"(c) a máquina sem `python`: a sonda que abre o teste o faz retornar
cedo, e `node --test` conta esse retorno como `pass`, não como `skipped`; nesta rota as três travas
ficam mudas sem que ninguém edite lista nenhuma"* — e trocar o *"são DUAS"* por formulação que não
feche a conta (*"as rotas medidas até aqui são três, e a lista não se declara exaustiva"*).

### 2. `menor` — a prova publicada para o ramo (c) é derrotável nesta máquina, e a própria entrega já o mediu

A §0-bis mede que o autocommit desta máquina varreu trabalho em curso (`60d44116`, 14:30:07 `-0300`
= **17:30:07Z**, dentro da janela da reentrega, que abriu 17:24:55Z e fechou 17:34:27Z) e conclui,
corretamente, que `git status --porcelain` **não distingue** *"não foi tocado"* de *"foi tocado e
commitado"*. Reconferi: `git show --stat 60d44116` lista `research/testes/operacao.test.js | 22 +-`,
e `git log --oneline -5 -- research/testes/operacao.test.js` traz `60d44116` como o commit mais
recente do arquivo.

O achado é **da própria entrega**, e o registro que ele pedia agora existe: aceitei a 5ª proposta e
abri **`OP-657`**. Fica aqui como achado, e não só como oportunidade, por um motivo estreito: a
§0-bis e a §4 continuam **publicando** a saída de `git status --porcelain versoes/` como a prova do
ramo (c), com a rota alternativa (`git log`) ao lado. Publicar as duas lado a lado sem dizer qual
sustenta a conclusão deixa de pé, no artefato final, uma prova que o próprio artefato demonstrou
não valer.

**Menor conserto:** na §4, marcar a saída de `git status --porcelain` como **corroboração
descartável** e nomear `git log --oneline -- research/ferramentas/harness/` como a prova que
sustenta o ramo (c) — que é a rota que usei para reconferir, e a que fecha.

## Explicação rival

A explicação mais barata para *"as três travas dispararam quando provocadas"* é que elas disparam
por motivo alheio ao congelamento — erro de `python`, caso mal formado, artefato ausente —, e as
saídas publicadas seriam falhas genéricas vestidas de prova. **Construí a rival e ela não
sobrevive:** as três mensagens publicadas na §2.1 não são genéricas, são o `diff` de conjunto de
chaves do `assert.deepEqual` (`+ 'dados'`, `+ 'reconferido'`), cada uma com o texto de asserção
próprio da trava correspondente, que li no corpo do teste (a lista `CHAVES_DE_TOPO`, o laço sobre
`VEREDITOS` e o filtro de `rotulados`); e o controle positivo é a linha de base que eu mesmo rodei —
mesmo comando, sem provocação, `pass 1, fail 0`, com `resumo.json` regenerado de verdade (`motor.py`
roda: `exit=0` na minha corrida). Falha genérica não produz `diff` de chave nomeada, e caso quebrado
não produz `pass` na linha de base.

Rival para *"nenhum valor mudou"*: o comparador poderia estar excluindo justamente o que mudou.
**Não sobrevive:** o único campo excluído é `instrumentacao.tempos_volateis.total_segundos`, e o
instrumento o **imprime** com os dois valores em vez de omiti-lo — vi a linha na minha própria
corrida, com números diferentes dos publicados, o que confirma que o campo é volátil e que o digest
de valor (`63449bed…`) é estável apesar dele.

## O que não caiu

- **A errata da §2.1 é honesta e é o formato certo.** A frase falsa fica **citada**, não apagada, e
  a correção vem com comando, saída e a afirmação mais fraca ao lado. O achado `maior` de
  `RC-T-143` foi atendido pelo caminho que o parecer indicou — conserto do executor, não do
  crítico.
- **Os três ramos do critério de morte, reproduzidos por mim e não copiados:** (a) não disparou,
  com digest de valor idêntico ao publicado; (b) não disparou — a trava existe, executa e congela
  os três conjuntos; (c) não disparou, por rota que o autocommit não derrota.
- **O item 1 tem argumento, não gosto.** A escolha de (i) é sustentada por escala medida (3 de 22
  chaves de topo carregam rótulo, contra 2 de 2 em `instrumentacao`), e a §1.3 registra o
  **contra-argumento mais forte** contra a própria escolha em vez de suprimi-lo. Isso é o oposto do
  defeito que este papel procura.
- **A afirmação de ausência da §2 é verdadeira contra o corpo completo** (pergunta 9), e não só
  contra o denominador declarado — conferi as 5.872 linhas de `operacao.test.js`, das quais o
  bundle congelou cinco trechos.
- **A seleção de fontes não muda a conclusão** (pergunta 10). As exclusões de
  `bundle/prova-contexto.md` vêm com motivo e limite escrito; as duas que poderiam mudar algo — as
  ~5.800 linhas de `operacao.test.js` e a série `versoes/` — foram medidas por mim **fora** do
  bundle, e as duas confirmam a entrega em vez de contrariá-la. Zero referências não resolvidas.
- **A entrega não excede o rigor declarado.** Ela declara escopo menor que o originalmente
  prometido, nomeia o que não testou (caso sem plano) e não promove claim.

## Oportunidades

- **`OP-657`** — aberta por mim nesta rodada, da 5ª proposta do executor: `git status --porcelain`
  não prova *"arquivo não tocado"* nesta máquina, e é a prova que o ramo (c) usa. Alcança todo papel
  que confere rito por `git status`, não só esta tarefa. `papel_alvo: revisor-integrador`.
- **`OP-655`** (aberta, `papel_alvo: agente-cientifico`) — já registra a rota (a) e já carrega a
  nota que nomeia a rota (b). A **terceira** rota do achado 1 cabe nela quando alguém a pegar; não
  abri oportunidade nova para não fragmentar a mesma decisão em três.
- **Proposta 4 do executor recusada por duplicata**, e o motivo é medível: `OP-655` já nomeia a rota
  do topo sem rótulo, na `## Nota do revisor` que eu mesmo acrescentei ao registrá-la em
  `RC-T-143`, com a instrução de que quem pegar a oportunidade trate **as duas** rotas ou declare
  por que trata só uma. O executor não podia conferir isso (bundle congelado) e pediu explicitamente
  que o revisor o fizesse; conferi, e a duplicata se confirma.
- **`T-166`** (criada na rodada anterior, da 3ª proposta) — congelar o conjunto de chaves também
  para o caso **sem** plano, que é o limite que a §9 declara.
