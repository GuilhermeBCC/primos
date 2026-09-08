---
id: RC-T-173
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-173
ator: agente-1
severidade: menor
estado: resolvida
origem: T-173
criado_em: 2026-09-08T10:05:31-03:00
atualizado_em: 2026-09-08T10:43:13-03:00
---

# RC-T-173 — o mecanismo atribuido ao placar de 329f324e e inferencia, nao medicao

Todo numero abaixo vem de comando meu (`agente-1`, revisor-critico), com hora UTC do `date -u`
do mesmo comando, em `2026-09-08`. Nao herdei nenhum numero da entrega nem de quem me
despachou: os cinco gatilhos foram remedidos do zero, inclusive a raiz de teste do portao,
que refiz em vez de reusar.

## Contrato e execução

`T-173` promete duas coisas e nao promete uma terceira. Promete (a) o dossie de restauracao de
`auditoria_r_crivo.cpp` com uma linha de manifesto que passe em `validateOwnership` com **zero
erro e zero aviso**, e (b) o censo das citacoes de arquivo nas linhas de claim sustentadas de
`fontes-legadas/brain/REGISTRY.md`, com veredito em vocabulario fechado. Nao promete aplicar
nada, e nao aplicou.

O que foi medido bate com o que foi prometido. Reproduzi os cinco gatilhos:

| gatilho | meu comando (UTC) | minha saida | veredito |
|---|---|---|---|
| 1 — sha256 | `12:59:09` | `62982adba0…5968` na raiz que montei **e** na copia entregue | nao disparou |
| 2 — portao | `12:59:30` | `erros: 0 / avisos: 0 -> []` | nao disparou |
| 3 — tres campos, vocabulario fechado | `13:05:09` | 69 linhas, `violacoes: NENHUMA`, 48 recuperaveis todas com commit+caminho | nao disparou |
| 4 — controle positivo | `13:01:33` | `C-043 auditoria_r_crivo.cpp -> 329f324e~1:legacy/…/auditoria_r_crivo.cpp (118 linhas)` | nao disparou |
| 5 — `validar.js` | `13:01:14` | 1 erro (`C-020/evidencia.md`) + 2 avisos, **identico** a base declarada | nao disparou |

A lacuna nao esta nos gatilhos. Esta em **uma frase de interpretacao** e na **ordem de
redacao** do pre-registro. Nenhuma das duas derruba o resultado, e por isso as duas sao
`menor`.

## Achados

### Achado 1 — `menor` — o mecanismo do furo e inferencia apresentada como fato

`censo.md` §4 e `resultado.md` §2 afirmam, sem hedge:

> O metodo conferiu as origens **declaradas no manifesto de propriedade** — e o `REGISTRY`
> cita evidencia por **basename**, fora do manifesto.

Isso e uma afirmacao sobre o **metodo de checagem de outro commit**, e nenhum artefato citado
pela entrega mostra esse metodo. Li a mensagem inteira de `329f324e` (`13:03:59` e `13:04:21`):
ela nomeia o corpus das outras cinco linhas do placar (`630/630` hashes do manifesto,
`631/631` `fontes-legadas/X == legacy/X`, `3.694/3.694` blobs) e **nao nomeia corpus nenhum
para a linha `citacoes que viram ponteiro vazio 1`**, nem nomeia o `.exe`.

O que **sustenta** a leitura do executor, e eu confirmei: nenhum dos 41 caminhos distintos
recuperaveis esta declarado no manifesto. Os 635 registros reais tem `origem_legada` `.md` em
100% dos casos (`12:59:43`), e so 3 dos 41 sao `.md`; para esses tres rodei
`busca-literal.js` contra `research/migracao/propriedade.md` (`13:02:37`) e os tres deram zero
ocorrencia. Alem disso, 35 dos 41 sao basename nu e os 6 restantes trazem caminho **relativo**
(`src/…`, `docs/…`, `brain/codigo/…`), nenhum ancorado na raiz do repositorio (`13:02:25`).

O que **nao foi excluido** e uma rival igualmente barata: a checagem de citacoes de
`329f324e` nunca leu `fontes-legadas/brain/REGISTRY.md`. Sob a rival, o placar `1` tambem sai
certo do ponto de vista do instrumento, e os 41 tambem escapam — mas o defeito nomeado e
outro, e o conserto nomeado e outro: "resolver basename fora do manifesto" contra "incluir o
`REGISTRY` no corpus varrido". A entrega escolhe o primeiro sem ter como distinguir.

O diagnostico **abstrato** de `resultado.md` §7 — *"conferiu a populacao que conhece e
publicou o placar como se fosse a populacao inteira"* — sobrevive as duas rivais, e por isso o
achado nao sobe de `menor`. O que nao sobrevive e o sub-mecanismo especifico dito como fato.

**Menor conserto:** em `censo.md` §4 e `resultado.md` §2, trocar a frase declarativa por
hipotese com a evidencia que a apoia e a rival que ficou aberta — algo como *"a leitura mais
provavel e que o metodo conferiu as origens declaradas no manifesto (nenhum dos 41 esta la);
a rival nao excluida e que o `REGISTRY` nao estava no corpus varrido, e a mensagem do commit
nao nomeia esse corpus"*. Uma frase, sem medicao nova.

### Achado 2 — `menor` — o pre-registro protege o criterio de morte, nao a predicao

A defesa do executor **procede na parte que ele defende**, e conferi: o `criterio_de_morte`
esta no frontmatter de `tarefa.md` com `criado_em: 2026-09-08T00:34:03.264Z`, foi escrito pelo
planejador e nao por ele, e antecede o primeiro comando dele (`09:36:32`) em ~9 h. Para os
cinco gatilhos, o rito esta protegido por construcao e a ordem de redacao do arquivo e
irrelevante.

A defesa **nao cobre o resto do pre-registro**. `agente-cientifico.md` §2 exige, antes do
codigo, cinco itens escritos: Hipotese, Predicao, Criterio de sucesso, Criterio de morte,
Rigor pretendido. Quatro deles foram redigidos por ele, depois da medicao. O que morde e o
**criterio de sucesso**:

> apoiada se P1 valer e se o numero de citacoes ausentes atribuiveis a `329f324e` for **≥ 2**

Um limiar de `≥ 2` escrito por quem ja sabia que a resposta era `48` e exatamente o que o
pre-registro existe para impedir. Nao muda numero nenhum — o censo e contagem direta, nao
teste de hipotese, e `48` seria `48` sob qualquer limiar — e por isso `menor` e nao `maior`.
Mas um leitor futuro le "criterio de sucesso satisfeito" como se fosse teste pre-registrado
aprovado, e nao foi.

**Menor conserto:** em `outbox/pre-registro.md`, marcar as secoes **Predicao** e **Criterio de
sucesso** com `escrito post-hoc — nao pre-registrado`, deixando **Criterio de morte** com o
status congelado que ele de fato tem. Duas linhas.

## Explicação rival

A rival mais barata para o **resultado**, e a que eu tentei fazer valer: *os 41 caminhos ja
estavam quebrados antes, e o censo esta recontando os "182 caminhos legados ja quebrados
antes" que o proprio `329f324e` declara.* **Excluida por comando.** Em `13:01:33` rodei
`git cat-file -e 329f324e~1:<caminho>` sobre uma amostra de 6 recuperaveis, incluindo o
controle positivo, e os 6 existiam em `329f324e~1`, cada um com a contagem de linhas impressa
na mesma saida — `C-011`, `C-079`, `C-086`, `C-112`, `C-043` e `C-070`. E as 48 linhas
recuperaveis do CSV trazem um e o mesmo commit de exclusao (`329f324e6dfcb5764717776b7333c632aafa5da6`, 48/48
no `uniq -c`). Caminho que existia em `~1` e sumiu em `329f324e` nao pode estar entre os "ja
quebrados antes": os conjuntos sao disjuntos por construcao.

A segunda rival — a checagem de citacoes nunca leu o `REGISTRY` — **nao foi excluida**, e e o
achado 1.

Testei tambem a rival do lado oposto: *os `ausente_irrecuperavel` sao falso-negativo e o git
os tem.* Em `13:01:44` varri o historico completo (`git log --all --name-only`) pelos 8
distintos — `proof_phase1_n8.py`, `proof_phase1_exhaustive.py`, `test_srg.py`,
`algebraic_hierarchy.py`, `find_cubic_threshold.py`, `verify_fast.py`, `test_simpson.exe`,
`moeda.exe` — e os 8 deram `0` ocorrencias. A separacao entre os dois vereditos de ausencia
se sustenta.

## O que não caiu

**A contraprova do portao, refeita do zero.** Montei minha propria raiz de teste no
scratchpad (`rc-raiz/`), extrai o `.cpp` de `329f324e~1` e chamei
`validateOwnership(parseOwnershipFile(manifesto), raizDeTeste, { warnings: [] })`.
Saida, `12:59:30`:

```
raiz existe? true
sha256File: 62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968

=== PORTAO — hash correto ===
validateOwnership: RETORNOU SEM LANCAR
erros: 0
avisos: 0 -> []

=== CONTRAPROVA — hash zerado ===
validateOwnership: RETORNOU SEM LANCAR
erros: 0
avisos: 1 -> ["…rc-manifesto-hash-errado.md:3: origem legada mudou depois do hash registrado (fase legado: esperado, snapshot desatualizado)"]
```

A contraprova reproduz **verbatim**: em fase `legado` o portao aprova com hash zerado e so
levanta aviso. A exigencia de zero aviso do gatilho 2 nao e decorativa — e a unica coisa que
torna o hash vinculante, e a entrega demonstrou isso em vez de citar.

**A colisao de entidade.** Contra o manifesto real (leitura, `12:59:43`): 635 registros,
`ownershipByEntity` com 635 chaves, `PSQ-PONTE-MAT-CS-AUDITORIA-R-CRIVO-CPP` ausente,
zero entidade contendo `AUDITORIA-R-CRIVO`, zero linha citando o caminho proposto, fases
`{preparada: 261, validada: 374}` e nenhuma `legado`. Os quatro numeros do `pedido.md` §4
batem.

**A amostra dos `presente` — 12 conferidos, 6 atacados, zero falso positivo.** Os 12 caminhos
de `encontrado_em` existem em disco (`12:58:51`). Dos 12, os 4 que dependem de igualdade de
basename (`prova_quarto_momento_2026-05-14.md`/`C-001`, `c5_frobenius_verify.js`/`C-074`,
`c5_final_verify.js`/`C-075`, `exp04_parseval_identity.js`/`C-109`) mais 2 de casamento por
sufixo (`verify_r09_wall_resultado.md`/`C-108`,
`resultados_np_cm_transition_2026-05-15.md`/`C-020`) foram testados por `find` global
(`12:58:14`) e por leitura do conteudo (`12:58:36`). Nenhum basename resolve para dois
arquivos de conteudo distinto, e os quatro cabecalhos lidos batem com o assunto do claim que
os cita (`c5_final_verify.js` abre com *"FINAL VERIFICATION: Formula for c₅ up to p=2000 (147
primes)"*, que e o numero que `C-075` publica). **Zero falso positivo na amostra.**

**A divergencia 8 vs 9 nao e erro.** Sao 9 ocorrencias e 8 caminhos distintos porque
`verify_fast.py` e citado por `C-098` e por `C-099`. `resultado.md` imprime as duas linhas
rotuladas (`tally_ocorrencias` e `tally_distintas`) e nao mistura as duas contagens.

**As tres linhas de parser, e o `71`.** Confirmei os dois numeros com parser proprio
(`13:00:55`): 80 linhas de claim; 72 sustentadas por busca de celula exata; **71** por indice
fixo da coluna Status com escape `\|` honrado; e a **unica** divergencia e `C-082` L131. As
tres linhas com `|` cru sao exatamente as que a entrega nomeia — `C-020` L116 (8 celulas),
`C-082` L131 (9), `C-046` L169 (9). O censo esta certo apesar do defeito de dado, e o defeito
e do `REGISTRY`, que ninguem pode escrever. **Uma imprecisao de redacao, abaixo de achado:**
`censo.md` §1.1 diz que as tres "devolvem lixo" na coluna Status; em `C-020` a coluna Status
le `✅` corretamente (o `|` cru esta em `q | N_p`, na coluna de evidencia, depois do status), e
`C-046` nao e sustentada, entao so `C-082` muda a contagem — que e exatamente o que a propria
secao conclui na frase seguinte.

**`presente` para copia congelada de bundle e o veredito certo, e a pergunta e do contrato.**
`C-074` e `C-075` so existem sob `research/tarefas/T-0xx/bundle/arquivos/legacy/…`. O
vocabulario do gatilho 3 e fechado e esta congelado no `criterio_de_morte`; reinterpreta-lo
depois de ver o resultado me e proibido (`revisor-critico.md` §10). Sob a regra declarada,
`presente` e correto, e o executor fez a unica coisa que restava: publicou a coluna
`so_copia_congelada` e nomeou os dois casos em `censo.md` §5. O vocabulario **e** apertado
demais para o proposito, mas isso e defeito do contrato, nao da entrega — vai como
oportunidade, nao como achado.

**Pergunta 10 (selecao de fontes) nao tem o que atacar.** `bundle/prova-contexto.md`
(`13:03:26`) traz a tabela `## Exclusoes` **vazia** e `## Referencias nao resolvidas`
**vazia**. E o `REGISTRY` congelado no bundle e byte a byte o `REGISTRY` vivo:
`c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26` nos dois (`13:03:43`). O
censo mediu a populacao que o bundle congelou.

**`OP-545` nao se sobrepoe, e conferi o que a entrega declarou nao ter conferido.** Abri
`OP-545` (`13:03:43`): o universo dela e `research/revisoes/` — pareceres fechados que citam
codigo, 10 de 21. O universo de `T-173` e `fontes-legadas/brain/REGISTRY.md`. Corpora
diferentes, com assuntos que se tocam (`RC-C-020`, `RC-C-043`, `RC-C-097`). A instrucao
condicional do contrato (*"se o seu censo mostrar que as duas medem o mesmo conjunto,
REGISTRE"*) **nao dispara**. A omissao declarada em `resultado.md` §6 e, de fato, inofensiva.

**Os limites nao foram atravessados.** Nada foi escrito em `fontes-legadas/`,
`research/migracao/`, `research/linhagens/` nem `obsidian/`; nenhum status de claim se moveu;
a restauracao nao foi aplicada. A entrega para no pedido, que e onde o contrato manda parar.

## Oportunidades

1. **Quarto veredito para citacao que so sobrevive como copia congelada de bundle.** O
   vocabulario fechado `{presente, ausente_recuperavel_do_git, ausente_irrecuperavel}` chama
   de `presente` um arquivo que so existe dentro de `research/tarefas/T-0xx/bundle/arquivos/`
   — quem for reexecutar `C-074` ou `C-075` reexecuta uma fotografia, nao o artefato vivo.
   O censo ja publica a coluna `so_copia_congelada`, entao o dado existe; falta o veredito.
2. **`C-074` cita um arquivo que parece medir outra quantidade.** O claim enuncia
   *"Formula fechada c₄(P_p) via Somas de Jacobi"* e cita `c5_frobenius_verify.js`, cujo
   cabecalho (lido em `12:58:36`) declara `c₅: VERIFY T₅ = Σ χ(x)·a_x² + (p-3)`. Isto e
   materia de claim, fora do meu alcance e fora do escopo de `T-173`, que declara em §6 nao
   ter conferido se os arquivos citados reproduzem os numeros dos claims. Fica nomeado para o
   diretor.

## O que eu não conferi

- **nao rodei o instrumento do executor.** `censo.js`, `atrib.js`, `derivados.js` e
  `derivados2.js` nao estao na `outbox` — a entrega publica as saidas, nao os scripts. Refiz
  as contagens por caminho independente (parser proprio, `git cat-file`, `find`,
  `busca-literal.js`) e cheguei aos mesmos numeros, mas nao auditei o codigo dele;
- **nao conferi as 48 recuperaveis uma a uma** — testei 6 no git, mais o controle positivo, e
  a coluna de commit das 48;
- **nao conferi** se os arquivos recuperaveis, restaurados, reproduzem os numeros dos claims
  que os citam. A propria entrega declara esse limite;
- **nao conferi** as linhas de claim nao sustentadas nem a tabela de retratacoes — ficaram
  fora do universo por contrato, e concordo que devem ficar;
- **nao conferi** o `.exe` que o placar de `329f324e` conta como o unico ponteiro vazio: a
  mensagem nao o nomeia e nao ha artefato para amarrar;
- **nao apliquei nada** e **nao reabri** `RC-C-043` achado 3, que segue aberto.
