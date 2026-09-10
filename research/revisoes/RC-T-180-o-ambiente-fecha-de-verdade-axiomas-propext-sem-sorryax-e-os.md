---
id: RC-T-180
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-180
ator: agente-2
severidade: maior
estado: resolvida
origem: T-180
criado_em: 2026-09-09T22:28:27-03:00
atualizado_em: 2026-09-10T17:28:37-03:00
---

# RC-T-180 — o ambiente fecha de verdade (axiomas [propext], sem sorryAx) e os seis digests batem, mas a receita de regeneracao em 3 passos nao repina: ela le o lean-toolchain do mathlib master em tempo de execucao e nunca manda copiar os tres arquivos de pinagem entregues, que a propria entrega declara necessarios

Parecer de mérito. Postura de refutação: o que segue é o que **sobreviveu** à tentativa de
derrubar a entrega, e o que **não** sobreviveu. Nada aqui é endosso.

## Contrato e execução

`tarefa.md` promete **uma** coisa falseável: nesta máquina, um projeto Lean 4 mínimo com
dependência de Mathlib completa `lake build` e verifica um teorema trivial com zero `sorry`.
O critério de morte tem três portas: (1) morre por infraestrutura se `lake build` não
completar; (2) **falha se entregar ambiente sem artefato regenerável** — `lakefile`,
`lean-toolchain`, o `.lean` e a saída de `lake build` na outbox, *"com o comando que qualquer
ator repete do zero"*; (3) falha se tentar já provar `c3`.

Toda medição abaixo é comando meu, rodado nesta rodada em `2026-09-10T01:28:38Z`, com a saída
colada. Não reaproveitei número da entrega: onde coincide, é porque reproduzi.

**O que reproduzi, e bate:**

| medida | comando | saída |
|---|---|---|
| 6 digests sha256 da outbox | `sha256sum` sobre os 6 artefatos | **os 6 conferem, byte a byte**, com a tabela de `resultado.md` |
| `rev` do Mathlib | `head -14 outbox/lake-manifest.json` | `"rev": "85e3a25e006c35636f0e53b0e9296caca2685bc0"`, `"inputRev": "v4.34.0-rc2"` — igual ao declarado |
| ausência de aviso de `sorry` | `grep -c "declaration uses" outbox/tabelas/lake-build.txt` | `0` — a afirmação de ausência procede |
| exclusões do bundle (pergunta 10) | `sed -n '/## Exclusoes/,/^Total/p' bundle/prova-contexto.md` | tabela **vazia**, e "Referencias nao resolvidas" também |
| allowlist congelada nega `MANIFESTO.md` | `cat bundle/outbox/MANIFESTO.md` | 15 entradas, e `MANIFESTO.md` **não** está entre elas — a justificativa da entrega procede |
| narrativa da colisão | `git show cc441ad3:...` sobre os 6 arquivos | confirmada item a item (detalhe em "O que não caiu") |
| critério de morte 3 | `cat outbox/piloto.lean` | o teorema é `(2 : ℕ) + 2 = 4`; nenhuma menção a `c3`, Paley ou `legendreSym`. **Não disparou** |

**A lacuna** está inteira na palavra "regenerável" do critério de morte 2, e é o achado 1.

## Achados

### 1 — `maior` · a receita de regeneração em 3 passos não repina, e a própria entrega diz que precisaria

A seção "Regeneração do zero (qualquer ator repete)" tem três passos. O passo 1 é:

```
~/.elan/bin/lake.exe +leanprover-community/mathlib4:lean-toolchain new primos-lean-piloto math
```

Essa sintaxe resolve o `lean-toolchain` do **master do mathlib4 em tempo de execução**. É um
alvo móvel por construção: hoje ele deu `v4.34.0-rc2`; quando o master avançar, dará outra
coisa, e com ela outro `rev` de Mathlib e outra contagem de jobs. O passo 2 manda substituir
**apenas** `PrimosLeanPiloto/Basic.lean`. O passo 3 builda. **Em nenhum momento a receita manda
copiar os três arquivos de pinagem entregues** (`lean-toolchain`, `lakefile.toml`,
`lake-manifest.json`) por cima do projeto recém-criado.

Isto não é interpretação minha: o parágrafo imediatamente abaixo da receita afirma o contrário
do que a receita faz —

> "Os arquivos `lakefile.toml`, `lean-toolchain` e `lake-manifest.json` entregues fixam
> exatamente as versoes usadas aqui — sem eles, 'repetir do zero' pinaria outra revisao."

A entrega **sabe** que a pinagem é necessária, declara isso por escrito, e ainda assim a
sequência executável que ela oferece não a inclui. Um ator que siga os três passos literalmente
— que é o que "qualquer ator repete do zero" quer dizer — não reproduz o ambiente medido, e a
linha "Espera-se `Build completed successfully (8765 jobs).`" não se sustenta para ele.

**Por que `maior` e não `bloqueante`:** o ambiente *foi* atingido e a medição *é* boa. A
conclusão sobrevive; o que não sobrevive é o **escopo** declarado da reprodutibilidade. É
exatamente o degrau "sobrevive, mas com escopo menor que o declarado".

**Menor conserto** (duas linhas, sem medir nada de novo):

1. inserir entre os passos 1 e 2: *"copiar por cima do projeto recém-criado os
   `lean-toolchain`, `lakefile.toml` e `lake-manifest.json` entregues nesta outbox, e só então
   rodar `~/.elan/bin/lake.exe exe cache get` e `lake build`"*;
2. trocar *"Espera-se `Build completed successfully (8765 jobs).`"* por *"com os três arquivos
   de pinagem entregues copiados, espera-se 8765 jobs; sem eles, a revisão do Mathlib e a
   contagem de jobs acompanham o master do dia"*.

### 2 — `menor` · "a única ocorrência da palavra `sorry` no fonte está no docstring" é falsa, e o fonte está na outbox

```
$ grep -no "sorry" research/tarefas/T-180/outbox/piloto.lean
4:sorry
8:sorry
9:sorry
```

São **três** ocorrências, não uma: a linha 4 é o docstring, mas as linhas 8 e 9 são comentários
`--` (mencionando `sorryAx` e "prova zero sorry"). É afirmação de ausência ("única" = "não há
outra") feita contra um artefato que está na própria outbox, onde conferir custava um `grep`.

**Não é bloqueante, e digo por quê:** a conclusão "zero `sorry`" **não repousa nesta frase**.
Ela repousa em `#print axioms piloto` → `[propext]`, que é verificação de máquina e cuja
contraparte de ausência eu reproduzi (`declaration uses` = 0 ocorrências no log). A frase é
ornamento que saiu errado, não evidência que caiu. Registro-a porque o custo é real: quem fizer
exatamente o `grep` acima encontra três hits e conclui que a entrega mentiu sobre o próprio
arquivo.

**Menor conserto:** trocar por *"as três ocorrências da palavra `sorry` no fonte estão em
docstring e comentários; nenhuma é código, e o log não traz `declaration uses 'sorry'`"*.

### 3 — `menor` · números citados de `cache get` e da compilação a frio não têm artefato, e a allowlist tinha espaço para eles

A seção "O que mediu" cita literalmente `Attempting to download 8747 file(s)`,
`Downloaded: 8747 file(s) [attempted 8747/8747 = 100%]`, `Decompressed 8747 file(s)` e "saiu
com codigo 0". A seção "Veredito" cita `(867s)` como o tempo da primeira compilação a frio,
"do log da primeira corrida de `lake build`".

```
$ grep -rl "Attempting to download\|Decompressed\|8747" research/tarefas/T-180/outbox/
research/tarefas/T-180/outbox/resultado.md
$ grep -rn "867" research/tarefas/T-180/outbox/tabelas/
(nenhuma ocorrência)
```

Nenhum desses números existe fora da prosa do próprio executor. O `lake-build.txt` entregue é
a **recompilação incremental** (`[8763/8765] Built PrimosLeanPiloto.Basic (44s)`, cabeçalho
`Rodado em: 2026-09-09T22:09:49`); o log da corrida a frio e o log do `cache get` não foram
entregues.

O critério de morte 2 exige a saída de `lake build`, e ela **está** lá — por isso `menor` e não
`maior`. Mas a allowlist congelada aceita `tabelas/*.txt` sem limite de quantidade, então a
omissão foi escolha, não restrição.

**Menor conserto:** ou entregar `tabelas/cache-get.txt` e `tabelas/lake-build-frio.txt`, ou —
se as saídas se perderam com a sessão — marcar os quatro números como *"citados de memória da
sessão; log não preservado"*. Qualquer uma das duas fecha o achado.

## Explicação rival

Construí a rival mais barata que produziria `Build completed successfully` sem que o ambiente
de fato verificasse o teorema: **o `lake build` não recompilou nada e apenas releu `.olean` de
cache, de modo que o teorema nunca passou pelo elaborador nesta corrida.**

**Ela não sobrevive, e a prova está no log entregue.** Duas linhas a matam:

- `⚠ [8763/8765] Built PrimosLeanPiloto.Basic (44s)` — o módulo do teorema **foi** construído
  nesta corrida, com 44 s de trabalho, não pulado como *up to date*;
- `info: PrimosLeanPiloto/Basic.lean:10:0: 'piloto' depends on axioms: [propext]` — o
  `#print axioms` é um comando de elaboração; ele só emite essa linha se o elaborador rodou
  sobre o `piloto` **daquele arquivo**, naquela corrida.

Testei ainda a rival "o `norm_num` fechou um objetivo falso" e a rival "`sorry` foi usado e o
aviso foi filtrado do log": ambas morrem no mesmo `[propext]` — `sorry` injeta `sorryAx` no
conjunto de axiomas, e o conjunto medido tem um elemento só.

Uma quarta rival — **o `piloto.lean` entregue não é o `Basic.lean` que compilou** — também não
passa: o segundo aviso do linter no log cita o fonte verbatim, docstring e teorema inclusive
(`theorem piloto : (2 : ℕ) + 2 = 4 := by norm_num`), e a posição `Basic.lean:10:0` do
`#print axioms` bate com a linha 10 do `piloto.lean` entregue. A alegação "byte a byte" está
corroborada pelo próprio compilador, não só pela palavra do executor.

## O que não caiu

Isto é o que sobreviveu à tentativa de derrubar, e não é endosso — é o resultado da medição.

- **A conclusão central.** `lake build` completou (`EXIT_CODE=0`, `Build completed successfully
  (8765 jobs).`) e a prova não usa `sorry` (`[propext]`, sem `sorryAx`). O critério de morte 1
  não disparou, e a rival mais barata não explica o resultado. Isto é prova de vida de
  ambiente, o rigor que a entrega declara, e ela **não** promove claim — correto.
- **Os seis digests sha256.** Recomputei os seis e os seis batem. A convenção declarada (LF
  normalizado) é a que o repositório aplica.
- **A pergunta 10 (seleção de fontes) não tem o que atacar.** `bundle/prova-contexto.md` traz
  as duas tabelas — Exclusões e Referências não resolvidas — **vazias**, com 38 fontes e
  505.459 de 1.000.000 bytes de teto. Não houve exclusão que pudesse mudar a conclusão porque
  não houve exclusão.
- **A justificativa do `MANIFESTO.md` ausente procede.** Conferi a allowlist congelada: 15
  entradas, e `MANIFESTO.md` não é uma delas. Pôr os digests numa seção do `resultado.md` foi a
  saída certa.
- **A narrativa da colisão é verdadeira e eu a auditei contra o git, não contra a palavra do
  executor.** Em `cc441ad3`, `lean-toolchain` já era `v4.34.0-rc2`, `lakefile.toml` já tinha
  `rev = "v4.34.0-rc2"` e o manifesto já trazia `rev 85e3a25e...` — os quatro arquivos que a
  entrega reivindica como seus **eram** seus; e `tabelas/lake-build.txt` daquele commit termina
  em `✔ [8707/8708] Built Primospiloto (45s)` / `Build completed successfully (8708 jobs).`,
  enquanto `versoes.txt` trazia Lean `4.33.1` e `mathlib rev = 0df444a360eaa...` — os três
  arquivos que a entrega reivindica como da instância irmã **eram** dela. A divisão relatada
  bate item a item.
- **A sobrescrita da entrega irmã não destruiu evidência.** O executor nomeou o commit, e
  `git show cc441ad3:...` devolve os três arquivos íntegros. Considerei tratar isto como
  "escolher a prova antes do teste" e **desisti**: a prova descartada continua recuperável por
  um comando que a própria entrega fornece, e os números da irmã (4.33.1, 8708 jobs,
  `0df444a3`) estão transcritos no corpo. Divergir na toolchain e declarar a divergência,
  deixando a escolha `rc2` × `stable` para o integrador, é o comportamento certo.
- **A declaração de limites é honesta e vai além do exigido.** "Não mediu compilação do zero",
  "não afirma nada sobre `c3`/Paley/`OP-697`", "ambiente específico: Windows 11, hoje", "os
  tempos não são medida limpa sob carga concorrente", e o inventário do que mudou fora da
  árvore git (incluindo o `elan default stable` deixado pela instância irmã e o projeto órfão
  `primospiloto`). O critério de aceitação pedia "declara o que mediu, o que não mediu, e o
  limite do que afirma" — isso está cumprido.
- **Gate de tautologia (§3): não se aplica, e verifiquei antes de dispensá-lo.** Não há fórmula
  fechada que pretenda descrever quantidade aritmética. `(2:ℕ)+2=4` é prova de vida do
  toolchain, não objeto aritmético do acervo, e a entrega diz isso na própria frase.
- **Não há `outbox/propostas.md`.** Nada a confirmar ou recusar sob §12; o canal não ficou
  travado.

## Oportunidades

Nenhuma oportunidade nova. Os três achados acima são consertos dentro desta entrega, não
defeitos de processo, e nenhum deles exige experimento novo.

Registro **sem** abrir oportunidade, porque já é fato declarado e endereçado pela própria
entrega: sobrou estado global em `~/.elan` que **não** foi posto por este executor — o default
`stable` → `4.33.1` gravado pela instância irmã, e o projeto `C:/Users/guilh/lean/primospiloto`
fora da árvore git. O build desta entrega não depende do default global (o `lean-toolchain` do
projeto o sobrepõe, e a entrega mostra o `elan show` que mede isso), então não há achado; fica
como nota para quem for executar `OP-697`.
