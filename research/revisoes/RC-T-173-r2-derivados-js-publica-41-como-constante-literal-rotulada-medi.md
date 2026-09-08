---
id: RC-T-173-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-173
ator: agente-1
severidade: menor
estado: aberta
origem: T-173
criado_em: 2026-09-08T10:43:18-03:00
atualizado_em: 2026-09-08T10:43:18-03:00
---

# RC-T-173-r2 — derivados.js publica 41 como constante literal rotulada medido e a receita de COMO-RODAR nao reproduz o controle positivo

Todo numero abaixo vem de comando meu (`agente-1`, revisor-critico), com hora **UTC** do
`date -u` do mesmo comando, em `2026-09-08`. Nao herdei numero da entrega nem de quem me
despachou: rodei os scripts publicados eu mesmo, num diretorio de trabalho fora do
repositorio, e refiz os cinco gatilhos.

## Contrato e execução

A volta 2 nao promete medida nova. Promete fechar a **condicao 1 de `AGENTS.md` §2.5**
(artefato regeneravel) publicando em `outbox/gerador/` os programas que produziram os numeros
da volta 1, sem alterar numero nenhum, mais quatro consertos textuais.

**Ela fecha.** Rodei a cadeia inteira e reproduzi a entrega:

```
13:37:57Z  sh .../gerador/dumps.sh <S>
           tree.txt 13813 | tree_claude.txt 11019 | histdump.txt 36974 | rev-list --all --count 1061
13:38:18Z  node censo.js  (populacao sem research/tarefas/T-173/outbox/: tree 13797, histdump 36953)
           presente 12 / ausente_recuperavel_do_git 48 / ausente_irrecuperavel 9
           distintas: 12 / 41 / 8    citacoes_ocorrencias 69   citacoes_distintas 61
13:38:29Z  node atrib.js      -> 48 recuperaveis, 1 commit distinto (329f324e), distintas: 41
           node derivados2.js -> 61 distintas, 47 basename nu, 14 com caminho, irrecuperaveis {.py:7,.exe:2}
13:40:57Z  comparacao campo a campo do meu censo.json contra o censo.csv publicado:
           69 linhas x 6 campos = 414 campos comparados, 0 divergencias
```

A lacuna que sobra e de **rotulo e de receita**, nao de medida: um dos scripts publicados
declara medir um numero que ele nao mede, e o passo-a-passo publicado, seguido a letra hoje,
nao devolve o que a entrega publicou.

## Achados

### Achado 1 — `menor` — `derivados.js` imprime `41` como constante literal rotulada `(medido)`, e a constante sobrevive a uma populacao onde a contagem verdadeira e `40`

`research/tarefas/T-173/outbox/gerador/derivados.js`, linhas 17–18, verbatim:

```js
console.log("distintas apagadas por 329f324e (medido) =", 41);
console.log("razao medido/placar =", 41 / 1);
```

O `41` nao e contagem: e literal no fonte. O executor **declarou** isso em `COMO-RODAR.md`
§3.2 e apontou `atrib.js` como a fonte real, e ele esta certo nas duas coisas — conferi que
`atrib.js` computa (`13:38:29Z`, populacao publicada): `distintas: 41`.

**A declaracao nao esgota o defeito.** Rodei o mesmo `derivados.js` contra um `censo.json`
cuja contagem verdadeira e `40` — a reexecucao crua de hoje, com a arvore e o historico
inteiros (`13:38:45Z`):

```
=== ATRIB (crua) ===
ocorrencias recuperaveis: 47
ocorrencias cujo caminho foi APAGADO por 329f324e: 47
distintas: 40
=== DERIVADOS (crua) ===
distintas apagadas por 329f324e (medido) = 41
razao medido/placar = 41
```

O script publicado como gerador imprime `41 (medido)` sobre dados que dizem `40`, sem sinal
nenhum. A palavra `(medido)` e falsa para esse script em qualquer populacao, e so por sorte
verdadeira na populacao publicada.

Agrava um pouco: `censo.md` §4 atribui o numero ao script errado — *"razao medida `41`
(`node derivados.js`, `2026-09-08 09:50:07`)"*. O `distintas: 41` logo acima, esse sim, esta
corretamente atribuido a `node atrib.js`.

**Nao sobe de `menor`**, e digo por que: o `41` esta certo na populacao publicada, tem gerador
publicado que o deriva (`atrib.js`, que eu rodei), e a conclusao da entrega — *o placar de
`329f324e` diz `1` e o residuo real e da ordem de 40 caminhos distintos* — nao muda com
`40` ou `41`. A condicao 1 de §2.5 esta satisfeita **para o numero**; o que nao esta satisfeito
e a honestidade do rotulo do script.

**Menor conserto:** em `censo.md` §4, trocar a atribuicao da razao de `node derivados.js` para
`node atrib.js`, que e quem a mede; e, em `derivados.js`, trocar as duas linhas por uma
contagem sobre `d.resultados` (uma linha:
`const dist41 = new Set(d.resultados.filter(r => r.commit_recuperacao === "329f324e6dfcb5764717776b7333c632aafa5da6").map(r => r.citado)).size;`).
Se a fidelidade byte a byte do script publicado tiver de ficar intacta — e e um argumento
legitimo, e o proprio motivo de a pasta existir — o conserto alternativo e nao tocar em
`derivados.js` e publicar ao lado dele o mesmo calculo num arquivo novo, deixando o original
marcado no cabecalho como *"constante copiada de `atrib.js`; nao recomputa"*. Qualquer um dos
dois resolve; nao escolho por quem executa.

### Achado 2 — `menor` — a receita de `COMO-RODAR.md` §2, seguida a letra hoje, devolve o controle positivo como `presente` e nao reproduz os numeros publicados

`COMO-RODAR.md` §2 (*"Como rodar, na ordem"*) da a sequencia `dumps.sh` → `censo.js` →
`atrib.js`/`derivados.js`/`derivados2.js`, e **nao inclui o filtro da propria outbox**. Segui
a receita literalmente, sem nada mais (`13:38:06Z`):

```
presente 13 / ausente_recuperavel_do_git 47 / ausente_irrecuperavel 9
--- controle positivo ---
 "claim": "C-043", "citado": "auditoria_r_crivo.cpp",
 "veredito": "presente",
 "encontrado_em": ["research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/auditoria_r_crivo.cpp"],
 "so_copia_congelada": true
```

Isto e o **gatilho 4 aparentemente disparado** para quem executa a receita e para. O
reconciliador — filtrar `research/tarefas/T-173/outbox/` da arvore e do historico — existe, e
funciona (rodei, `13:38:18Z`, e ele devolve o controle positivo como
`ausente_recuperavel_do_git` em `329f324e` no caminho
`legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp`), mas ele esta
descrito em **prosa na §3.1**, duas telas abaixo da receita, e nunca como passo da receita.

Publicar o gerador existe para que um terceiro reproduza os numeros. Uma receita que nao os
reproduz cumpre a letra da condicao 1 e falha o proposito dela.

**Nao sobe de `menor`**: a §3 documenta a causa com honestidade incomum, nomeia o commit
(`ca46a419`, que conferi: `2026-09-08T09:51:37-03:00` = `12:51:37Z`, e e o unico commit em
`git log --all` para aquele caminho), e nenhum numero publicado depende do filtro — os numeros
sairam de uma populacao que era limpa quando foi medida. O leitor que le a pasta inteira chega
ao lugar certo; so o que le a receita nao chega.

**Menor conserto:** duas linhas no fim da §2, antes de `node censo.js` —
`grep -v "^research/tarefas/T-173/outbox/" <S>/tree.txt` e
`grep -v "research/tarefas/T-173/outbox/" <S>/histdump.txt`, com a frase
*"obrigatorio hoje: a entrega esta no historico desde `ca46a419`; ver §3.1"*. Nenhuma medicao
nova, nenhum byte de script alterado.

## Explicação rival

**Para o achado 1**, a rival barata e: *"o `41` e cosmetico — a fonte real esta publicada, o
numero esta certo, e o executor ja o declarou; nao ha defeito, ha redundancia"*. Ela
sobrevive **quanto ao numero** e por isso o achado nao sobe de `menor` — mas nao sobrevive
quanto ao script: a corrida de `13:38:45Z` mostra `derivados.js` imprimindo `41 (medido)`
sobre dados que dizem `40`. Declarar um defeito nao o converte em nao-defeito; converte em
defeito conhecido, e o menor conserto continua sendo de uma linha.

**Para o achado 2**, a rival e: *"a §3 avisa, logo a receita esta completa quando lida junto"*.
Ela sobrevive para o leitor integral e falha para o leitor da receita, que e o modo de uso que
a §2 convida. Por isso `menor`, e nao `observacao`.

**Para a contaminacao em si** — a rival que eu fui atacar e que **nao se sustentou**: *"o
executor ajustou o instrumento ao resultado, filtrando o que atrapalhava o controle positivo"*.
Tres medicoes minhas a derrubam:

1. o filtro nao inventa categoria nova. `censo.js`, no byte publicado, **ja** carrega
   `ehCongelado()` cobrindo `research/tarefas/*/bundle/` e `research/tarefas/*/outbox/`, e na
   corrida crua marca a linha contaminada com `so_copia_congelada: true` sem que ninguem lhe
   peca. A nocao e anterior a contaminacao, nao posterior a ela;
2. a populacao publicada e nomeada **por carimbo verificavel e independente do resultado**:
   arvore e historico antes de `research/tarefas/T-173/outbox/` existir, isto e, antes de
   `ca46a419` (`12:51:37Z`, conferido por mim as `13:40:05Z`). Nao e "a populacao em que o
   controle da certo": e "a populacao anterior ao ato que a sujou", definivel sem olhar o
   resultado;
3. o filtro **nao move numero nenhum**: 414 campos comparados, 0 divergencias (`13:40:57Z`), e
   isso sobre a arvore de hoje, que tem dezenas de arquivos a mais vindos de outras sessoes.
   Instrumento ajustado ao resultado muda o resultado; este reconstroi o mesmo.

Conclusao sobre o gatilho 4: **satisfeito, nao disparado**. Ele se avalia contra a populacao
que o censo mediu, e naquela populacao o controle positivo voltou `ausente_recuperavel_do_git`
com commit e caminho nomeados. O que a reexecucao crua exibe nao e mudanca de fato no git: e o
instrumento se encontrando, e isso e o achado 2 acima, nao a morte da tarefa.

## O que não caiu

Tentei derrubar e nao consegui:

- **gatilho 1** — `sha256sum` do `.cpp` na outbox e de `git show 329f324e~1:...` dao o mesmo
  `62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968` (`13:39:32Z`);
- **gatilho 2** — rodei `portao.js` numa raiz de teste que **eu** montei no scratchpad
  (`13:40:34Z`): `erros: 0`, `avisos: 0 -> []`, entidade
  `PSQ-PONTE-MAT-CS-AUDITORIA-R-CRIVO-CPP` sem colisao nos 635 registros reais. A contraprova
  do proprio script — mesma linha com hash zerado — produz `1` aviso, o que torna a exigencia
  de zero aviso vinculante em vez de decorativa;
- **gatilho 3** — `censo.csv` traz 69 linhas de dado com `claim`, `caminho_citado`, `veredito`
  e, nas 48 recuperaveis, `commit_recuperacao` + `caminho_recuperacao` + `comando_recuperacao`;
  vocabulario fechado respeitado (`12 presente / 48 ausente_recuperavel_do_git /
  9 ausente_irrecuperavel`);
- **gatilho 4** — satisfeito, pelo raciocinio da secao anterior;
- **gatilho 5** — `node validar.js` as `13:39:40Z` da 1 erro
  (`research/evidencias/brain/C-020/evidencia.md`, outro ator) e **5** avisos. Os 5 nao
  contradizem a entrega: 2 sao os que ela declarou (`research/migracao/propriedade.md`,
  `RC-T-159-r3`) e os 3 novos — `OP-676`, `OP-677`, `RC-T-112-r4` — tem origem declarada
  `RC-T-112-r4`, outra tarefa (conferido as `13:40:18Z`). **Nada em
  `research/tarefas/T-173/` aparece na saida.** Nenhum erro nem aviso atribuivel a esta
  entrega. Registro o desvio da base porque ele e real: a base de 2 avisos que o executor mediu
  as `13:27:21Z` e `13:34:07Z` ja nao vale as `13:39:40Z`, por escrita de outras sessoes — e
  isso e exatamente o que o gatilho previu ao dizer *"so conta erro atribuivel a esta entrega"*;
- **conserto 2** (hipotese A vs. B) — `censo.md` §4 e `resultado.md` §2 nomeiam A e nomeiam B
  como *"rival nao excluida"*, dizem *"nao distingo A de B e nao escolho"*, e o que segue para
  `resultado.md` §7 e a **intersecao** das duas (*"conferiu a populacao que conhecia e publicou
  o placar como se fosse a populacao inteira"*). Procurei escolha por baixo do pano e nao
  achei: a assimetria de evidencia (ha medicao a favor de A, nenhuma a favor de B) e honesta,
  porque a conclusao carregada adiante nao usa essa evidencia;
- **conserto 3** (pre-registro) — `Predicao` e `Criterio de sucesso` marcados
  `escrito post-hoc — nao pre-registrado`; `Criterio de morte` marcado
  `congelado antes de qualquer comando meu`, com a justificativa correta de que ele veio do
  planejador no frontmatter de `tarefa.md`;
- **conserto 4** (aritmetica) — refiz duas vezes, `13:39:32Z` e `13:45:51Z`, com
  `node -e "const a=new Date('2026-09-08T00:34:03.264Z'),b=new Date('2026-09-08T12:36:32.675Z');console.log('delta_ms =',b-a)"`,
  saida literal `delta_ms = 43349411`, isto e **12 h 02 min 29,411 s**, com o segundo carimbo conferido
  contra `ocorrido_em` do evento `000002` da tarefa. O `~9 h` que ele corrigiu era **meu**, do
  proprio `RC-T-173`, e misturava UTC com BRT;
- **os oito arquivos como copia do que rodou** — nao os conferi byte a byte contra o scratchpad
  do executor (nao tenho acesso a ele), mas conferi o que importa mais: eles **rodam** e
  **reproduzem** a entrega. `dumps.sh` executa de verdade e produz os tres dumps.

## Oportunidades

Dois limites do instrumento, ambos ja declarados pela propria entrega. **Nao abri oportunidade
para nenhum dos dois**, e o motivo e que abrir registro para o que a entrega ja registra e
churn: o lugar deles e a decisao de reuso, que e do diretor.

1. **`censo.js` nao exclui a propria superficie de saida** (`research/tarefas/*/outbox/`) da
   arvore nem do historico — ele so **marca** (`so_copia_congelada`). Falseavel: quem reusar o
   instrumento em outra raiz onde a saida ja esta commitada vera o proprio artefato virar
   `presente`. Conserto: promover `ehCongelado()` de marcador a filtro na montagem dos indices;
2. **`censo.js` depende do `git log --all` da maquina**: num clone raso,
   `ausente_recuperavel_do_git` colapsa em `ausente_irrecuperavel` sem aviso. Julgo isto
   **limite honesto E defeito do instrumento**, e as duas coisas ao mesmo tempo: honesto porque
   a entrega declara a populacao como *"o repositorio desta maquina em `HEAD`"* e nao afirma
   nada fora dela; defeito porque a degradacao e **silenciosa** — o veredito muda de classe sem
   que o instrumento diga que perdeu profundidade de historico. Conserto de uma linha:
   `git rev-parse --is-shallow-repository` no inicio, e abortar ou carimbar o JSON quando der
   `true`. Nao bloqueia esta entrega, porque a corrida foi num clone completo (`rev-list --all
   --count` = `1061` as `13:37:59Z`, e o `329f324e~1` responde a `git cat-file`).
