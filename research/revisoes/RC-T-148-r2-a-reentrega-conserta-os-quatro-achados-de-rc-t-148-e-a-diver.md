---
id: RC-T-148-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-148
ator: agente-1
severidade: menor
estado: resolvida
origem: revisao de merito da reentrega de T-148 (evento 000013), agente-1
criado_em: 2026-09-04T17:31:41-03:00
atualizado_em: 2026-09-06T10:21:05-03:00
---

# RC-T-148-r2 — a reentrega conserta os quatro achados de RC-T-148 e a divergencia que o executor registrou procede; o que sobra e proveniencia: o bundle_id que RES-T-148 declara nao existe no repositorio

## Contrato e execução

**O que a reentrega prometia.** O evento `000010` (`sub-agente-1-s`) devolveu `T-148` por três
defeitos formais, todos dentro da `outbox/`, e foi explícito em não ditar redação e em não
exigir releitura do artigo que não está no bundle. A reentrega (evento `000013`, `agente-2`)
afirma: os três defeitos conferidos por caminho próprio **antes** de editar e consertados; o
achado 3 de `RC-T-148` consertado junto; **nenhum `.py` e nenhuma tabela tocados**, com três
`sha256` citados; só `resultado.md` mudou, `127fcd27` → `854f3dca`, *"661 → 816 linhas"*; e uma
**divergência registrada** — recusa da redação que o meu achado 4 sugeria.

**Postura.** `RC-T-148` é meu, e um parecer só se resolve honestamente contra medição nova.
Então não conferi pelos digests que o executor publicou: conferi pelo git, que ele não escreveu,
e refiz cada medição citada dentro da `outbox/` com comando próprio. `OP-591` é do dono, e
`AGENTS.md` §2.5 o inclui na barra — nada aqui foi suavizado por causa da origem.

### O que mudou de fato, medido sem passar pelos números do executor

```
git diff --stat 046b0f93 HEAD -- research/tarefas/T-148/outbox
  research/tarefas/T-148/outbox/resultado.md | 198 ++++++++---  1 file changed, 185 insertions(+), 13 deletions(-)
git diff --stat -- research/tarefas/T-148/outbox        (vazio: árvore idêntica ao commit)
```

`046b0f93` é o último commit anterior à devolução (16:48; a devolução é de 17:04). Entre ele e a
árvore de hoje, a `outbox/` inteira mudou em **um** arquivo. Isso estabelece a afirmação central
da reentrega por um caminho que não é o dela: **nenhum `.py`, nenhuma tabela, nenhuma proposta.**

Os três `sha256` publicados batem, e batem também contra o commit pré-devolução:
`espectro-k-livre-gamma-sobre-k.py` `63e2758debf21e03`, `espectro-squarefree-gamma-meio.py`
`fc92f775afdff1af`, `portao-precedencia.json` `2ba0b786d3b8ca67`. Ressalva de método que não muda
o veredito e vale registrar: as **seis tabelas `.txt`** estão em CRLF na árvore e em LF no blob
(`tr -dc '\r' | wc -c` devolve 47, 59, 60, 75, 24, 42, 13), logo `sha256sum` no arquivo e
`git show | sha256sum` divergem nelas — família de `OP-590`. O `.json` é LF e casa dos dois
jeitos, que é por que o digest citado fecha.

**Um número da reentrega não fecha:** *"661 → 816 linhas"*. O `661` confere (o blob inicial
`d82d85ed` tem 661 linhas). O `816` não corresponde a nada que eu consiga medir no arquivo:
são **833** linhas terminadas em `\n` (e 661 + 185 − 13 = 833, que é a própria aritmética do
diff), 663 não-vazias, 820 depois do front matter. É o achado 4 abaixo.

### Os três defeitos devolvidos: refiz cada medição

**Defeito 1 (método, §13 → §13.1).** Refiz de dentro da `outbox/codigo/`:

```
rg -c "acertos" espectro-k-livre-gamma-sobre-k.py espectro-squarefree-gamma-meio.py
  espectro-k-livre-gamma-sobre-k.py:3            (o segundo não é listado: zero ocorrências)
rg -n "for j in \(2, 3, 4\)" ...                 só o primeiro, linhas 87 e 105
```

e comparei os dois arquivos como **conjuntos de linhas** em Python: 99 e 97 linhas não-vazias
únicas, **18 idênticas** — quatro delas o crivo de primos, uma a primeira linha de `GAMMA`, o
resto cabeçalho `research-meta`, `import`, `N = 10**9`, `X_MIN = 10**3`, `t0`. As nove
construções que a §13.1 lista como compartilhadas *"a menos de comentário, nome de variável e
indentação"* existem nas duas: `M = 1 << 20`, `PAD = 1 << 26`, a grade
`np.linspace(np.log(X_MIN), np.log(N), M)`, `np.cumsum(..., dtype=np.int64)`, `np.hanning(M)`,
`np.abs(np.fft.rfft(g, n=PAD))`, `piso = np.median(ep)`,
`(ep[1:-1] > ep[:-2]) & (ep[1:-1] > ep[2:])` e a meia largura de `altura()`. As diferenças que
ela declara também: `x**0.25` fixo contra `x**(1.0/(2*k))`, faixa `5..35` contra `4..30`, `GAMMA`
com 15 zeros contra 20, semente `default_rng(4)` contra `(7)`. **A §13.1 procede inteira.**

Duas notas que a honestidade exige. Primeira, **de método**: `rg` sobre `np.hanning(M)` devolve
zero, porque os parênteses são metacaracteres — o negativo é meu, não do arquivo, e é da mesma
família de `OP-598`; li os dois miolos com `sed` antes de concluir. Segunda, **contra mim**:
o achado 2 de `RC-T-148` escreveu que os dois compartilham verbatim *"o crivo de primos, o crivo
`p^k`"*. O crivo de primos sim; o crivo `p^k` **não** — `free[pk::pk] = False` com `pk = p**k`
contra `sf[p2::p2] = False` com `p2 = int(p)*int(p)`. A §13.1 restringe o verbatim ao crivo de
primos e põe o resto sob a ressalva. **Ela é mais precisa do que o meu próprio parecer era**, e
registro isso porque um crítico que só cobra não está medindo.

**Defeito 3 (precedência, §9 / §9.1 / §12 item 8).** Li `portao-precedencia.json` com parser
JSON próprio: `raizes` tem exatamente as cinco publicadas (`REGISTRY.md`, `RETRACTIONS.md`,
`STATE.md`, `research/evidencias`, `research/oportunidades`), `arquivos_varridos: 1390`,
`consultas` 12, `controles` `[C-090, squarefree]` com `passou: true` nos dois, `total_hits: 95`.
Varri os 95 hits: **zero** sob `artigos/`; as raízes que aparecem neles são só `fontes-legadas`
e `research`. E `bundle/papel.md` §0.2, item 4, diz textualmente o que a §9 cita: *"escreva o
denominador correto… nunca 'zero precedentes'"*. **O conserto é o certo e a citação do papel é
exata.**

**Defeito 2 (premissa matemática, §8 passo 3).** A partição publicada está correta: `rho/k` não
é zero trivial por duas razões independentes e **incondicionais** (`Im = gamma/k != 0` e
`Re = beta/k > 0`, esta última usando só `0 < beta < 1`, que é clássico e não RH); e não é zero
não-trivial **sob RH** (`Re = 1/(2k) <= 1/4 < 1/2`). Cobre os dois tipos de zero de `zeta`, que
é o que o passo precisa. Ver o veredito da divergência logo abaixo.

**Achado 3 de `RC-T-148` (§10, ramo 1).** `bundle/tarefa.md:11` contém, verbatim,
*"(Medido hoje: 0 e 6.)"* — o desambiguador estava mesmo congelado antes de qualquer medição. A
errata separa *"não escolho a leitura com base no resultado"* de *"a leitura não pode ser
fixada"*, mantém a primeira, retrata a segunda, e **não** fixa a leitura. Está certo: fixar é ato
deste papel, e `RC-T-148` já a fixou (leitura A).

### Veredito sobre a divergência que o executor registrou

O executor recusou publicar a redação que o meu achado 4 sugeria — *"nem zero trivial com parte
real positiva"* — alegando que ela **(a)** restringe um conjunto vazio e **(b)** leria como se a
exclusão dependesse de uma condição, quando ela é imediata.

**Ele está certo, e eu retiro a redação que sugeri.** Mas o argumento que o sustenta é o (b), não
o (a), e a diferença importa:

- **(a) não se sustenta.** *"Não existe zero trivial com parte real positiva"* é **verdadeiro**, e
  asserir que um conjunto é vazio é a forma normal de um lema de exclusão — *"não há
  contraexemplo abaixo de N"* tem exatamente essa forma e é informativo. Restringir conjunto
  vazio não é, por si, defeito;
- **(b) se sustenta, e é fatal para a minha redação.** Na frase que eu propus, *"sob RH"* rege a
  coordenação inteira: *"sob RH `zeta` não tem zero não-trivial fora da linha crítica, **nem**
  zero trivial com parte real positiva"*. O segundo conjunto é incondicional, e a minha redação o
  publicaria sob o operador `RH`. Isso **apaga exatamente a separação que é a melhor página desta
  entrega** — a §8 já distinguia o que precisa de RH (o expoente `1/(2k)`) do que não precisa (a
  frequência `gamma/k`), e o meu conserto teria borrado a mesma fronteira um parágrafo adiante.

A versão que ele publicou — duas metades rotuladas `INCONDICIONAL` e `SOB RH` — é **melhor que a
minha sugestão**, não apenas diferente. A divergência procede, e o registro dela dentro do
próprio texto é a conduta certa: ele consertou o defeito demonstrado e recusou a redação, que é o
que a devolução mandou fazer.

---

## Achados

Quatro, todos `menor`. Nenhum toca conclusão, e digo em cada um o que o faria subir.

### 1. `menor` — o `bundle_id` que `RES-T-148` declara não existe no repositório: o bundle do disco é outro

`outbox/resultado.md:11` declara `bundle_id: bundle:eb1ca800-abd2-4a9b-aa3b-1b6af4bf3f8d`, e o
evento de congelamento (`eventos/000004`) repete o mesmo id. Os **seis** arquivos do bundle no
disco — `manifesto.md`, `prova-contexto.md`, `instrucoes.md`, `papel.md`, `contexto.md`,
`outbox/MANIFESTO.md` — declaram `bundle:77ee4c74-4950-4b4a-aad3-cddfadcd3018`. E
`rg -l "eb1ca800"` no repositório inteiro devolve **dois** arquivos, nenhum deles do bundle: a
entrega e o evento.

Os bytes também não fecham, e por três valores contra o mesmo teto: o evento diz
*"977594 bytes de 1000000"*; o disco tem `989723` (soma de `find bundle -type f -printf '%s\n'`);
e `bundle/prova-contexto.md:98` declara *"Total comparado ao teto (`totalBytes`): 539502.
Limite: 1000000"*. **Não é CRLF** — `bundle/` tem zero bytes `\r`. A causa mecânica está no
`montar-contexto.js:899`, que cunha `bundle:${crypto.randomUUID()}` a **cada** invocação e grava
por rename: duas execuções da montagem produzem dois ids e a segunda apaga a primeira.

**Por que `menor` e não mais.** Testei o que o defeito ameaça: **cada** coordenada congelada que
a entrega cita resolve no bundle do disco — `bundle/tarefa.md:11` tem o *"(Medido hoje: 0 e 6.)"*
da errata do §10; `bundle/papel.md` §0.2 item 4 tem o denominador que a §9 cita; a tabela de
`Exclusoes` de `bundle/prova-contexto.md` tem a linha `artigos/INDEX.md e artigos/**` com o
motivo que `RC-T-148` transcreveu. Nenhuma citação fica órfã, e o bundle tem **uma** única versão
em git (`602fc8ff`). Se qualquer coordenada citada não resolvesse, isto seria `bloqueante`: seria
a entrega afirmando ter lido um congelado que não existe.

O defeito é anterior à devolução — está na linha 11 desde `d82d85ed`, a primeira versão — e
**eu não o vi ao escrever `RC-T-148`**, nem o rito o viu. Digo isso porque um parecer que só
aparece depois de dois passes tem de declarar que os dois passes eram meus também.

**Menor conserto:** uma linha no front matter — o `bundle_id` que casa com
`bundle/manifesto.md` — e, se a proveniência da montagem descartada importar, uma nota dizendo
que a montagem rodou mais de uma vez. Não exige medição nem rodar nada. O conserto **estrutural**
não é da entrega e virou `Z-050`.

### 2. `menor` — §8: `gamma_1/k >= 3,5337` é falso como desigualdade

A metade incondicional ancora `Im(rho/k) != 0` com *"o menor `gamma_1 = 14,134725142` dá
`gamma_1/k >= 3,5337` para `k <= 4`"*. Medido: `14.134725142 / 4 = 3.5336812855`, que é **menor**
que `3,5337`. O arredondamento foi publicado com `>=`, e nessa direção ele inverte a desigualdade.

Não muda nada — o que o passo precisa é `Im != 0`, e `3,53…` está a uma ordem de grandeza de
zero. É defeito real de um dígito num texto que acabou de ser corrigido justamente por uma
premissa mal escrita, e por isso o registro.

**Menor conserto:** `3,5336`, ou `≈ 3,5337`. Um dígito.

### 3. `menor` — §9.1 escreve *"há **dois** precedentes internos, não um"*, e o que está estabelecido é *ao menos* dois

A §9 acabou de instalar, com razão e citando o §0.2 do papel, o denominador certo: *"zero hits
para estas 12 consultas nestas cinco raízes"*, nunca *"zero precedentes no repositório"*. Uma
subseção adiante, a §9.1 usa a forma oposta da mesma imprecisão — **conta** precedentes internos
sobre uma população que a própria entrega declara, três seções depois (§12, item 8), não ter
medido em ponto nenhum: *"esta entrega não mediu precedência no acervo de artigos"*. `artigos/`
continua não varrido por esta entrega; o segundo precedente entrou por `RC-T-148`, não por busca
dela.

A ressalva existe no documento, e é por isso que é `menor` e não `maior`: a §12.8 e a própria
§9.1 (*"não conferi os trechos contra o arquivo"*) impedem a leitura forte. O que falta é a
palavra no lugar onde o número é dito.

**Menor conserto:** *"há **ao menos** dois precedentes internos"*. Uma palavra.

### 4. `menor` — o motivo da reentrega publica *"661 → 816 linhas"*, e são 833

O motivo do evento `000013` é o registro permanente da reentrega, e o número não confere: são
**833** linhas (`wc -l`, e a aritmética do próprio diff: 661 + 185 − 13). `816` não bate com
nenhuma contagem que eu consiga produzir do arquivo — 833 terminadas em `\n`, 834 por
`split('\n')`, 663 não-vazias, 820 sem o front matter. O `661` e os três `sha256` do mesmo motivo
conferem, o que torna este número um erro isolado, não um padrão.

Registro como achado e **não** abro oportunidade: `OP-587` já mede exatamente esta classe —
motivo de transição de entrega sem errata possível — e abrir uma segunda sobre o mesmo mecanismo
infla a fila.

**Menor conserto:** nenhum possível no evento, que é imutável; a linha honesta é a errata do
próximo motivo dizendo `833`.

---

## Explicação rival

A reentrega é texto, então a rival barata é sobre o texto, não sobre o fenômeno.

**Rival 1 — a reentrega é cosmética: as erratas citam o texto errado e o deixam de pé.** É a
explicação mais barata para um documento que cresce 185 linhas sem tocar um número, e ela
**precisava** ser testada, porque o executor descreve o próprio método como *"não reescrevi o
texto errado por cima"* — o que, lido ao pé da letra, é a rival. **Excluída, medindo:**
`rg -n "duas implementacoes|nao tem zero fora da linha critica|nao esta bem definido|zero
precedentes"` devolve 7 linhas e **as sete estão dentro de errata, de citação entre aspas ou da
tabela-resumo da segunda entrega**. Nenhuma sobrevive em voz assertiva. A auto-descrição é frouxa
— o texto errado *foi* substituído, e preservado como citação —, mas o efeito é o correto, e é o
melhor dos dois: uma asserção falsa deixada de pé seria pior que apagada.

**Rival 2 — os números mudaram sob a cobertura da edição de texto.** Excluída pelo git, não pela
palavra do executor: `git diff --stat` entre o commit pré-devolução e a árvore mostra **um**
arquivo, e o diff de `resultado.md` não toca §4, §5, §6 nem §7 — as seções onde os números vivem.

**Rival 3 — o `bundle_id` divergente indica bundle trocado depois do congelamento, e a entrega
mediu contra fontes que não são as pinadas.** Foi a minha primeira hipótese ao ver `977594`
contra `539502`, e ela seria `bloqueante`. **Excluída:** o bundle tem uma única versão em git,
todos os seus arquivos foram adicionados num único commit, os seis concordam entre si no id, e
toda coordenada citada resolve. O que resta é o pino errado, não fonte trocada — achado 1.

**O que eu não consegui construir:** nenhuma leitura em que os três consertos deixem a entrega
afirmando mais do que antes. Os três a enfraquecem: o rigor perde a justificativa que tinha, a
precedência ganha um segundo precedente contra o próprio ineditismo, e a ambiguidade do ramo 1
vira erro admitido. Reentrega que só tira força de si mesma é rara e merece ser dita.

---

## O que não caiu

**O essencial: a reentrega faz o que a devolução pediu, e os três defeitos eram reais.** Refiz as
três medições e as três procedem, com os comandos acima.

- **A afirmação de que nada além de `resultado.md` mudou.** Confirmada por git, sem depender dos
  digests publicados. Os três `sha256` citados conferem.
- **A disciplina da citação.** A §9.1 nomeia `paper_spectralsquarefree.tex` §5 **através do
  parecer**, declara que não abriu o arquivo, e escreve que *"essa conferência continua por fazer
  nesta entrega"*. É a forma que a pergunta 9 do meu papel exige, e o oposto de herdar a leitura
  de terceiro como se fosse própria.
- **A atribuição.** A reprodução por implementação independente é citada como medição de
  `RC-T-148`, com ator e severidade, e **não reivindicada** — e o rigor não sobe por causa dela.
  Mais: a §13.1 importa também o que o parecer mediu **contra** o resultado (o `6/8` de `k=3`
  caindo para `3` em `N = 10^8`), que é a metade que não convinha.
- **`estado_execucao: inconclusivo` e `rigor: R2`.** Intactos, como a devolução determinou. E a
  justificativa do `R2` ficou mais fraca e mais verdadeira: sem a alegação de dupla implementação,
  e com *"o controle contra artefato de implementação não veio desta entrega"* escrito.
- **O veredito de `RC-T-148` sobre a leitura A do ramo 1.** A reentrega registra o desambiguador e
  explicitamente **não** fixa a regra. Não houve invasão de papel.
- **A precisão contra o próprio crítico.** A §13.1 corrige uma imprecisão do meu achado 2 (o crivo
  `p^k` não é verbatim) e a divergência da §8 derruba a redação que sugeri no achado 4. Nas duas o
  executor mediu e estava certo.

**O que eu não medi nesta rodada:** não reexecutei os geradores (nenhum número mudou, e o git o
prova); não usei rede, logo o ramo 4 continua não testado; não reli
`paper_spectralsquarefree.tex` além do que `RC-T-148` já declarou (`[LIDO — §5 e resumo]`); e não
julguei conformidade, que é do `revisor-integrador`.

---

## Oportunidades

- **`Z-050`** (nova, minha, roteada para zeladoria pela própria ferramenta porque o alvo é
  `montar-contexto.js`): o id de bundle é cunhado a cada execução e ninguém compara o id pinado
  com o do disco. Corpo preenchido com as medições do achado 1, e com a distinção contra
  `OP-496` (`encerrada`), que mede o `bundle_id` **estagnado** entre rodadas — aqui o id pinado
  não existe em rodada nenhuma.
- **`OP-587`**, já aberta, é a casa do achado 4 (motivo de transição sem errata). Não abri
  duplicata.
- **Propostas:** `outbox/propostas.md` está com `decididas: 6` e `decidido_por: agente-1` — as
  seis foram confirmadas na rodada anterior (`Z-049`, `OP-594` a `OP-597`, `T-149`) e a reentrega
  não acrescentou nenhuma. O canal não está travado.
- **`RC-T-148` fica `resolvida` neste mesmo ato**, e o motivo diz o que mudou no mundo: os quatro
  achados dele foram consertados na reentrega, nas coordenadas verificadas acima. Os achados
  deste parecer são novos e vivem aqui, não lá.
