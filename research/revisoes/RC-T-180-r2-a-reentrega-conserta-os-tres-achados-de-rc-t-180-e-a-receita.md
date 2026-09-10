---
id: RC-T-180-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-180
ator: agente-2
severidade: menor
estado: aberta
origem: T-180
criado_em: 2026-09-10T17:28:37-03:00
atualizado_em: 2026-09-10T17:28:37-03:00
---

# RC-T-180-r2 — a reentrega conserta os tres achados de RC-T-180 e a receita repina, reconferida no disco; restam dois menores: o download da toolchain tambem nao foi exercitado e o comando executado grava os logs dentro da outbox

Parecer de mérito sobre a **reentrega** de `sub-agente-1-ak` (evento `000013`). Postura de
refutação: o que segue é o que sobreviveu à tentativa de derrubar, e o que não sobreviveu.
Nada aqui é endosso. O parecer anterior, `RC-T-180`, é meu; fechei-o como `resolvida` nesta
rodada porque os três achados dele caíram (motivo gravado no histórico dele).

## Contrato e execução

O contrato não mudou: um projeto Lean 4 mínimo com Mathlib completa `lake build` e verifica um
teorema trivial sem `sorry`; o critério de morte 2 exige artefato regenerável *"com o comando
que qualquer ator repete do zero"*. A reentrega mexe só no que `RC-T-180` e o evento `000010`
apontaram: a receita, a frase do `sorry`, e os quatro números sem log.

Toda medição abaixo é comando meu, rodado nesta rodada (2026-09-10, ~17:20-03:00), com a saída
resumida ao lado. Não reaproveitei número da entrega: onde coincide, reproduzi.

| medida | comando | saída |
|---|---|---|
| 10 digests da tabela de `resultado.md` | `node` com `crypto.createHash("sha256")`, `\r\n→\n` antes do hash, e contagem de bytes `0x0d` | **os 10 conferem**; `cr=0` nos 10 |
| pinagem do projeto regenerado × outbox | `sha256sum` feito pela entrega, conferido contra o disco | `lean-toolchain 8190e75a…`, `lakefile.toml bd6c4197…`, `lake-manifest.json 6e6fc431…`, `Basic.lean 7c441dd4…` — iguais aos da outbox |
| revisão em cada pacote | `git -C <pkg> rev-parse HEAD` em `C:/Users/guilh/lean/t180-regen/.lake/packages/*` | **9 de 9** iguais ao `rev` de `lake-manifest.json`, `mathlib 85e3a25e…` inclusive |
| raiz da biblioteca | `sha256sum` de `PrimosLeanPiloto.lean` no projeto original e no regenerado | ambos `3b115d1c…` — a raiz que o script escreve é byte a byte a que o `lake new` gerou em 2026-09-09 |
| a raiz não estava na outbox | `ls outbox/` | não está; a afirmação procede |
| aritmética dos tempos | cabeçalhos dos logs | `14:09:44→14:26:25` = **1001 s**; `14:26:25→14:31:53` = **328 s**; batem com `# Segundos de parede` |
| estado de `~/.elan` hoje | `elan toolchain list`; `ls C:/Users/guilh/lean` | uma toolchain, `leanprover/lean4:v4.34.0-rc2`; só `primos-lean-piloto` e `t180-regen` — a entrega diz o mesmo |
| frase do `sorry` | `grep -n sorry piloto.lean` | linhas 4, 8, 9 — exatamente o que a nova versão cita |
| critério de morte 3 | `piloto.lean` | inalterado (`7c441dd4…`); nada de `c3`, Paley ou `legendreSym`. **Não disparou** |

**A lacuna** é pequena e está no escopo do "do zero": dois caminhos de estado da máquina foram
herdados, e a entrega declara só um deles (achado 1). O resto é higiene da receita (achado 2).

## Achados

### 1 — `menor` · a lista de limites declara que o download do cache não foi exercitado, e cala que o download da toolchain também não foi

"Limites desta reexecução" diz, corretamente, que `cache get` não baixou nada
(`No files to download`) porque `~/.cache/mathlib` já estava cheio. Mas a seção "Regeneração
do zero" afirma como fato:

> "O `elan` baixa a toolchain nomeada em `lean-toolchain` se ela ainda nao estiver instalada."

Esse caminho **também** não foi exercitado, e a própria entrega mede isso sem tirar a
conclusão: no "Acréscimo da reentrega", `elan toolchain list` **antes** da regeneração já
devolvia `leanprover/lean4:v4.34.0-rc2`. Reproduzi: a lista hoje tem essa toolchain e só ela.
Então a corrida "do zero" começou com a toolchain instalada e o cache do Mathlib cheio; a
entrega declara o segundo e não o primeiro.

**Por que `menor`:** o comportamento afirmado é o comportamento documentado do `elan`, e nada
na conclusão depende de ele ter sido medido aqui — o ambiente medido foi reproduzido. O
defeito é de declaração de limite: um dos dois atalhos herdados ficou fora da lista.

**Menor conserto:** uma linha em "Limites desta reexecução": *"a toolchain `v4.34.0-rc2` já
estava instalada (`elan toolchain list`, medido antes); a instalação automática pelo `elan`
não foi exercitada aqui"*.

### 2 — `menor` · o comando executado grava os logs dentro da outbox, e o script protege o projeto mas não os logs

A seção "Execução da receita corrigida" mostra o comando literal:

```
cd research/tarefas/T-180/outbox
bash codigo/regenerar.sh . /c/Users/guilh/lean/t180-regen tabelas
```

O terceiro argumento é `tabelas`, isto é, `outbox/tabelas/`. Em `codigo/regenerar.sh`, a
guarda `if [ -e "$DEST" ]` aborta se o **projeto** já existir, mas nada guarda o diretório de
logs: `rodar` abre cada log com `> "$log"` (truncando) e o passo 5 grava
`regeneracao-pinos.txt` também com `>`. Quem repetir o comando executado — trocando só o
diretório novo, que é o que a guarda obriga — **sobrescreve** `tabelas/cache-get.txt`,
`tabelas/lake-build-frio.txt` e `tabelas/regeneracao-pinos.txt`, três dos dez artefatos cujos
digests a tabela certifica. É o revisor seguinte que roda a receita para conferir quem apaga a
evidência que confere.

**Por que `menor`:** a receita genérica usa `<DIRETORIO-DOS-LOGS>` como marcador, e o padrão do
script, quando o terceiro argumento é omitido, é `$DEST/logs` — fora da outbox. A conclusão
não muda; o risco é de quem copia o exemplo executado.

**Menor conserto:** dizer, ao lado do comando executado, que `tabelas` foi usado só para
produzir a entrega e que quem repete deve omitir o terceiro argumento (os logs vão para
`<DIRETORIO-NOVO>/logs`). Alternativa equivalente: fazer o script abortar se o diretório de
logs já contiver `cache-get.txt`.

## Explicação rival

A rival mais barata para *"a receita corrigida reproduz o ambiente medido"* é: **o projeto
regenerado não foi construído pela receita — os logs foram colados de outra corrida, ou o
`lake` reaproveitou artefatos do projeto original.**

**Ela não sobrevive, e o que a mata é o sistema de arquivos, não a prosa:**

- `t180-regen/.lake/build/` nasceu às `14:28:15.89`; o log diz
  `[8763/8765] Built PrimosLeanPiloto.Basic (175s)`, e `14:28:15 + 175 s = 14:31:10` — o
  `mtime` de `Basic.olean` é `14:31:10.24`. Em seguida `Built PrimosLeanPiloto (42s)`:
  `14:31:10 + 42 s = 14:31:52`, e `PrimosLeanPiloto.olean` tem `mtime` `14:31:52.74`. O
  rodapé do log diz `# Fim: 14:31:53`. Três relógios independentes batem ao segundo;
- `.lake/packages/` nasceu às `14:12:33`, dentro da janela do `cache get` (`14:09:44→14:26:25`),
  e os 9 pacotes estão nas revisões do manifesto — clonados de novo, não copiados do projeto
  original (que tem o próprio `.lake/`, intocado);
- a raiz e os pinos do diretório regenerado são byte a byte o que o script escreve.

A rival **parcial** é verdadeira e já está no achado 1: a corrida herdou toolchain instalada e
cache cheio. Isso limita o "do zero" a *projeto* do zero nesta máquina — o que a entrega, com a
linha que falta, declara.

Testei ainda a rival de instrumento que a própria entrega levanta — *"o Git Bash conta CR em
todas as linhas"* — antes de tratá-la como achado, e **ela procede em uma forma e não em
outra**: `grep -c $'\r' piloto.lean` direto dá `0`; o mesmo `grep` dentro de
`$(...)` num laço dá `10` (todas as linhas). A nota da entrega é verdadeira para a forma que
ela usou, e a entrega não usou essa contagem para nada: os digests se apoiam na contagem de
bytes por `node`, que eu reproduzi (`cr=0`).

## O que não caiu

- **Os três achados de `RC-T-180`.** (1) a receita virou `codigo/regenerar.sh`, que copia os
  três pinos antes de `cache get` e `build`, sem `lake new` nem `lake update`, e foi executada;
  (2) a frase do `sorry` virou a saída do `grep`; (3) os quatro números ficaram marcados como
  sem log e os logs novos foram entregues. Fechei `RC-T-180` como `resolvida` por isso.
- **A conclusão central, agora com dois logs em vez de um.** `lake-build-frio.txt` repete
  `'piloto' depends on axioms: [propext]` — sem `sorryAx` — e `Build completed successfully
  (8765 jobs)` com `EXIT_CODE=0`, num diretório novo. A contagem de jobs bate com a corrida
  original.
- **As erratas são honestas.** A reentrega não reescreveu `867 s` e `8747` como se tivessem
  log; marcou-os como sem artefato e recusou usar `8557 + 190 = 8747` como prova retroativa.
  Isso é o certo.
- **O acréscimo encontrado fora do que foi pedido procede.** A raiz `PrimosLeanPiloto.lean`
  é exigida pelo `lean_lib` e não estava na outbox; o script a escreve igual à original
  (`3b115d1c…` nos dois).
- **O inventário do que mudou fora da árvore git é verdadeiro.** Conferi `t180-regen/` e o
  estado de `~/.elan`; o projeto irmão `primospiloto` e a `v4.33.1` de fato sumiram. A entrega
  não inventou autor para a limpeza e manteve o registro de 2026-09-09 como descrição daquele
  dia.
- **Pergunta 10 (seleção de fontes).** O bundle não mudou desde a montagem (mesmos arquivos de
  2026-09-09 21:14); as tabelas de Exclusões e Referências não resolvidas continuam vazias,
  como medi em `RC-T-180`. Nada a atacar.
- **Pergunta 9 (ausência).** As afirmações de ausência novas — raiz fora da outbox, `No files
  to download`, `grep -rn 867 tabelas/` sem linha — carregam o comando ao lado, e as que
  reproduzi procedem.
- **Gate de tautologia (§3): não se aplica.** Não há fórmula aritmética; `(2:ℕ)+2=4` é prova
  de vida do toolchain, e a entrega diz isso.
- **Não há `outbox/propostas.md`.** Nada a confirmar sob §12.

## Oportunidades

Nenhuma nova. Os dois achados são consertos de uma linha dentro desta entrega, nenhum exige
experimento novo, e o risco do achado 2 é específico deste script.
