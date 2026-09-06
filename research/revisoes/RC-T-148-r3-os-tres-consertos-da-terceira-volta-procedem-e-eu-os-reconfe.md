---
id: RC-T-148-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-148
ator: agente-1
severidade: menor
estado: resolvida
origem: revisao de merito da terceira reentrega de T-148 (evento 000019, sub-agente-3-i), agente-1
criado_em: 2026-09-06T10:16:29-03:00
atualizado_em: 2026-09-06T16:07:37-03:00
---

# RC-T-148-r3 — os tres consertos da terceira volta procedem e eu os reconferi por caminho proprio; o que sobra e a nova §13.2 afirmando mais do que o denominador que ela mesma declara

## Contrato e execução

**O que a terceira volta prometia.** O evento `000016` (`sub-agente-2-g`) devolveu `T-148` por
três defeitos formais, todos dentro da `outbox/` — o `bundle_id` falso na linha 11, a
desigualdade `gamma_1/k >= 3,5337` da §8, e a contagem *"há **dois** precedentes internos"* da
§9.1 — e declarou a própria linhagem (série de `agente-2`, o executor) antes do veredito,
argumentando que linhagem-do-executor + **devolver** é defensável e + **aceitar** não seria. A
reentrega (evento `000019`, `sub-agente-3-i`) afirma: os três conferidos por caminho próprio
**antes** de editar e consertados; **nenhum `.py` e nenhuma tabela tocados**; só `resultado.md`
mudou, `854f3dca` → `81abba6a`, e o arquivo passa a ter **929** linhas; mais uma errata em §13.3
para o número que vive fora da `outbox/` (achado 4 de `RC-T-148-r2`).

**Postura.** `RC-T-148-r2` é meu, e é a terceira vez que passo por este documento. Um parecer meu
só se resolve honestamente contra medição nova, então não conferi pelos digests publicados:
conferi pelo git, que o executor não escreveu, e refiz **cada** medição citada com comando
próprio, inclusive as que me dariam razão.

### O que mudou de fato, medido sem passar pelos números do executor

```
git diff --stat edb764c2 HEAD -- research/tarefas/T-148/outbox
  research/tarefas/T-148/outbox/resultado.md | 110 +++++++++--  1 file changed, 103 insertions(+), 7 deletions(-)
git diff --stat -- research/tarefas/T-148/outbox        (vazio: árvore idêntica ao commit)
```

`edb764c2` é o último commit anterior à devolução. Entre ele e a árvore de hoje a `outbox/` inteira
mudou em **um** arquivo — estabelece, por um caminho que não é o da entrega, a afirmação central
da reentrega: nenhum `.py`, nenhuma tabela, nenhuma proposta. Os quinze artefatos de `codigo/` e
`tabelas/` conferem por `sha256sum`, e os três citados no motivo batem:
`espectro-k-livre-gamma-sobre-k.py` `63e2758debf21e03`, `espectro-squarefree-gamma-meio.py`
`fc92f775afdff1af`, `portao-precedencia.json` `2ba0b786d3b8ca67`.

Os números da própria reentrega, desta vez, **fecham todos** — o que não aconteceu na volta
anterior: `sha256sum resultado.md` = `81abba6a874b9b9e60990f979d45bb563a4a6e0adf484eee60e91d0dfa8c0211`
e `wc -l` = **929**.

### Os três defeitos devolvidos: refiz cada medição

**Defeito 1 (proveniência, linha 11).** Rodei a mesma varredura publicada na §13.2, sobre os sete
caminhos que ela lista:

```
grep -rn "bundle:" bundle/manifesto.md bundle/contexto.md bundle/papel.md bundle/instrucoes.md \
                   bundle/prova-contexto.md bundle/tarefa.md bundle/outbox/MANIFESTO.md | wc -l
  12
```

Doze linhas, **seis** arquivos, um único id `77ee4c74-4950-4b4a-aad3-cddfadcd3018`, zero
ocorrências de `eb1ca800` — a saída publicada na §13.2 é reproduzível linha a linha, e a ressalva
de que `bundle/tarefa.md` não declara o campo (por isso seis e não sete) confere. A linha 11 do
cabeçalho declara agora `bundle:77ee4c74-4950-4b4a-aad3-cddfadcd3018`, que é o id de
`bundle/manifesto.md`. **O conserto é o certo.**

Conferi também o que separa *pino errado* de *fonte trocada*, porque é o que fixa a severidade: as
duas coordenadas congeladas que a §13.2 cita resolvem (`bundle/tarefa.md:11` contém verbatim
`(Medido hoje: 0 e 6.)`; `bundle/prova-contexto.md:85` contém a linha de exclusão
`artigos/INDEX.md e artigos/**`), e o bundle tem **uma única versão em git** — `602fc8ff`, e
`git diff 602fc8ff HEAD -- .../bundle` é vazio. O bundle no disco nunca foi reescrito desde o
congelamento.

**Defeito 2 (§8, desigualdade).** Refiz em `python`, nas duas leituras de `gamma_1` e nos três `k`:

```
14,1347/4            = 3,533675              >= 3,5336 sim   >= 3,5337 nao
14,134725141734693/4 = 3,533681285433673     >= 3,5336 sim   >= 3,5337 nao
```

`k = 4` é o mínimo da faixa `k <= 4`, então o piso publicado agora vale nas duas leituras e nos
três `k`. **O conserto é o certo, e o dígito escolhido é o maior que sobrevive às duas leituras.**

**Defeito 3 (§9.1, contagem).** `grep -n "dois precedentes"` devolve duas linhas, e as duas dizem
*"ao menos dois"* — a 516 (a afirmação) e a 530 (o enunciado que a errata declara como o único
sustentado). Não sobrou nenhuma ocorrência da forma antiga em voz assertiva. Reparsei o campo
`raizes` de `portao-precedencia.json` com parser JSON próprio: cinco raízes
(`REGISTRY.md`, `RETRACTIONS.md`, `STATE.md`, `research/evidencias`, `research/oportunidades`),
`arquivos_varridos: 1390`, 12 consultas, 95 hits, dois controles positivos com `passou: true`, e
**nenhuma raiz sob `artigos/`**. **O conserto é o certo, e a justificativa que a errata dá para
`ao menos` — que é denominador e não hedge — está correta.**

**§13.3 (o número fora da `outbox/`).** Confere pelo blob, não pela palavra: o objeto pinado por
`sha256 854f3dcaed0ea48a…` tem **833** linhas (`git show edb764c2:… | wc -l`). O `816` do evento
`000013` era errado e `833` é o valor certo. A errata está no único lugar onde ela é possível — o
evento é imutável.

---

## Achados

Quatro, todos `menor`. Nenhum toca a conclusão da entrega, e digo em cada um o que o faria subir.
Os dois primeiros vivem no texto **novo** desta volta; os dois últimos são texto antigo que eu não
vi nas duas passagens anteriores, e digo isso porque as duas eram minhas.

### 1. `menor` — a §13.2 escreve *"Nenhuma citação ficou órfã"*, e há contraexemplo: o dossiê de `C-090` que a §9 cita não está no bundle

A §13.2 declara honestamente o próprio denominador um parágrafo antes (*"Eu medi dentro de
`bundle/`"*) e amostra **duas** coordenadas. Depois generaliza para **todas**: *"Nenhuma citação
ficou órfã."* Testei a universal e ela cai:

```
find bundle -iname "*C-090*"        →  (vazio)
grep -rl "C-090" bundle/            →  arquivos/fontes-legadas/brain/REGISTRY.md,
                                       arquivos/research/migracao/propriedade.md,
                                       contexto.md, instrucoes.md, prova-contexto.md
```

O arquivo `research/evidencias/brain/C-090/evidencia.md` **não está no bundle**, e a §9 o cita em
voz assertiva: *"E o dossiê `research/evidencias/brain/C-090/evidencia.md` já o classifica
`tipo_enunciado: reproducao_resultado_conhecido`, `originalidade: conhecida`, `rigor: R3`."*

Fui atrás da rota honesta que salvaria a citação, e ela cobre **parte**: `research/evidencias` é
uma das cinco raízes do portão, e `portao-precedencia.json` tem hits nesse arquivo. Mas os
`trecho` congelados são das linhas 2, 8, 16, 26, 28, 29, 30, 31 e 41 — e os três campos citados
vivem nas linhas 9, 11 e 12 do *front matter*. Do que a §9 atribui ao dossiê, o congelado sustenta
`reproducao_resultado_conhecido` (aparece no trecho da linha 28) e `R3` por paráfrase (*"Promovido
a R3 como verificação"*, trecho da linha 41); **`originalidade: conhecida` não aparece em nenhum
artefato congelado desta tarefa** — nem no bundle, nem na saída do portão.

Confirmei que a afirmação é **verdadeira sobre o mundo**: no arquivo vivo, `tipo_enunciado` está na
linha 9, `rigor: R3` na 11 e `originalidade: conhecida` na 12. Não é medição errada; é medição
certa cuja proveniência a entrega não declara — e é o contrário exato da disciplina que a §9.1
instala quatro parágrafos adiante, onde a mesma entrega escreve *"Cito o parecer como fonte, e não
o artigo… a etapa 1 do papel não me autoriza a abri-lo"*. A §9 abriu, e não declarou.

**Por que `menor` e não mais.** Testei o que o defeito ameaça, que é a conclusão da §9 — *"o caso
`k=2` é validação numérica de `C-090`, não descoberta"*. Ela sobrevive **sem** o dossiê: a linha
206 de `REGISTRY.md`, que **está** congelada no bundle, já diz *"Tipo: verificação numérica … não
teorema novo"* e *"Promovido a R3"*, e a linha 69 do mesmo arquivo lista `C-090` entre os *"Claims
confirmados"*. O dossiê é apoio redundante. Se ele fosse a única fonte da classificação, isto seria
`maior`, porque a §9 é a seção que decide o estatuto epistemológico da entrega inteira.

**Menor conserto:** duas linhas. Na §13.2, trocar *"Nenhuma citação ficou órfã"* pelo que foi
medido — *"as duas coordenadas congeladas que reconferi resolvem"*. Na §9, declarar de onde vieram
os três campos do dossiê: do arquivo vivo, ou do portão para os dois que ele cobre, com
`originalidade: conhecida` marcado como não coberto por congelado. Não exige rodar nada.

### 2. `menor` — a §13.2 conclui sobre *"o bundle contra o qual esta entrega foi executada"*, e o que ela mediu foi o bundle **no disco**

Mesma seção, mesmo parágrafo em que o denominador é declarado com cuidado exemplar. A frase de
fecho é: *"o id publicado não é o id do bundle contra o qual esta entrega foi executada."* Nenhuma
medição desta entrega alcança *"contra o qual foi executada"* — de dentro da `outbox/` não há como
observar o que o processo de execução leu. O que foi medido, e está certo, é *"o id publicado não é
o id do bundle no disco"*.

A diferença não é retórica, e há **uma medição viva que aponta na direção contrária**: o evento
`000004` declara o congelamento com `977594` bytes, e o disco tem `989723`
(`find bundle -type f -printf '%s\n'`, somado) — `12129` bytes de diferença que **eu também não
consegui explicar**. Tentei: `bundle/arquivos` soma `455399`, `bundle/contexto.md` sozinho `457605`,
o total sem `bundle/outbox` é `989024`, e nenhuma partição que montei chega a `977594`. O bundle
tem zero bytes `CR`, então não é fim-de-linha. Ou seja: o único número que distinguiria *"o disco é
o que foi executado"* de *"houve uma segunda montagem"* está aberto, e a §13.2 passa por cima dele
declarando-o defeito de ferramenta (`Z-050`, `OP-601`) — o que é verdade sobre a **causa** e não
autoriza a conclusão sobre o **objeto**.

**Por que `menor`.** O que sustenta a conclusão prática é outro fato, e ele é forte: o bundle tem
**uma única versão em git** (`602fc8ff`, 15:36 de 04/set) e `git diff 602fc8ff HEAD` sobre ele é
vazio, enquanto a execução (evento `000006`) começou às 15:31 e entregou às 15:57. O disco é o
único bundle que o repositório conhece em toda a janela da execução. A frase está certa por um
argumento que a entrega não faz, e errada pelo que ela mede. Se o bundle tivesse mais de uma versão
em git, isto seria `bloqueante`.

**Menor conserto:** quatro palavras — *"não é o id do bundle no disco desta tarefa"* — e, se a
proveniência importar, uma linha citando a versão única em git. Não exige medição nova além da que
está aqui.

### 3. `menor` — a §9 apresenta como citação da linha 206 do `REGISTRY.md` um texto que substitui o estado por um token que não está lá

A §9 abre um bloco de citação (`>`) atribuído a *"`fontes-legadas/brain/REGISTRY.md` linha 206"* e
escreve `| CONFIRMED |`. A linha 206 congelada em
`bundle/arquivos/fontes-legadas/brain/REGISTRY.md` traz `| ✅ |` nesse campo, e a citação também
elide, **sem marca de corte**, três trechos da mesma linha: `` `generate_plots.py` ``, *"Risco de
artefato baixo (freq. não-ajustadas)"* e *"Promovido a R3 como verificação (auditoria P-012)"*.

Registro o que **não** é o defeito, para não cobrar estilo: o documento inteiro é escrito sem
acentos, e transliterar `Ressonâncias` → `Ressonancias` dentro da citação é convenção visível do
arquivo, não infidelidade. `CONFIRMED` no lugar de `✅` é outra coisa — é um token de estado que a
fonte não usa nessa linha, inserido dentro de um bloco que se apresenta como transcrição.

**Por que `menor`.** A substituição é **verdadeira**: a linha 69 do mesmo `REGISTRY.md` congelado
lista `C-090` entre os *"Claims confirmados"*, e os controles positivos do portão registram `C-090`
com `passou: true`. O estatuto que a §9 precisa está estabelecido por fonte congelada — só não pela
linha que o bloco cita. E a elisão não é seletiva a favor da entrega: os três trechos cortados
**reforçam** a conclusão dela (*"não teorema novo"*, *"Promovido a R3 como verificação"*). Se a
elisão tivesse removido algo que enfraquecesse a §9, seria `maior`.

**Menor conserto:** `| ✅ (CONFIRMED, REGISTRY.md linha 69) |` e um `[…]` onde há corte. Uma linha.

### 4. `menor` — a §13.2 grava um byte `CR` literal dentro de um `code span`, e a frase que ele carrega fica ilegível

`resultado.md` tem exatamente **um** byte `0x0D` em 54.923, na linha 841
(`grep -n $'\r' resultado.md | cat -A`), e ele está dentro de um `code span`, na frase que afirma
*"o bundle tem zero bytes `` ``"*. O caractere que a frase é sobre foi escrito como si mesmo em vez
de escapado, então o leitor vê um `code span` **vazio** e a afirmação perde justamente o termo que
a torna verificável.

É defeito de um byte e não toca nenhum número. Registro por dois motivos: o arquivo é registro
permanente, e um `CR` solto num documento cujo digest é pinado em eventos é da mesma família que
`OP-590` já mede nas tabelas `.txt` desta mesma `outbox/`.

**Menor conserto:** escrever `` `\r` `` ou `` `0x0D` ``. Um byte.

---

## Explicação rival

A volta é de três tokens de texto, então a rival barata é sobre o texto.

**Rival 1 — a terceira volta é cosmética: as erratas anunciam consertos que não entraram.** É a
explicação mais barata para um documento que cresce 96 linhas para corrigir um id, um dígito e uma
palavra, e ela **tinha** de ser testada, porque é a mesma forma que testei na volta anterior.
**Excluída, medindo cada um dos três no estado atual do arquivo:** a linha 11 do cabeçalho declara
`77ee4c74` (e `eb1ca800` só sobrevive em três linhas, todas dentro da errata ou de citação — 801,
822, 826); a linha 415 declara `3,5336`, e `3,5337` só aparece nas linhas 421 e 425, dentro da
errata que o retrata; e `dois precedentes` aparece duas vezes, as duas como *"ao menos dois"*.
Nenhuma forma antiga sobrevive em voz assertiva.

**Rival 2 — os números mudaram sob a cobertura da edição de texto.** Excluída pelo git, não pela
palavra do executor: `git diff --stat` entre o commit pré-devolução e a árvore mostra **um**
arquivo, e o diff de `resultado.md` não toca §4, §5, §6 nem §7 — as seções onde os números vivem.
Os quinze `sha256` de `codigo/` e `tabelas/` conferem.

**Rival 3 — o pino divergente indicava bundle trocado, e o conserto declarou o id errado como se
fosse o certo.** Seria `bloqueante`: a entrega passaria a afirmar proveniência contra um congelado
que não foi o executado. **Excluída:** `602fc8ff` é a única versão do bundle em git, o diff dela
para HEAD é vazio, os seis arquivos concordam entre si no id, e as duas coordenadas citadas
resolvem. O que resta do gap de `12129` bytes é o achado 2, que é sobre a **frase**, não sobre o
objeto.

**Rival 4 — a §13.2 é boa demais para quem consertou o próprio julgamento: `sub-agente-3-i` é da
série de `agente-3`, que fechou o mérito desta entrega duas vezes, e a errata poderia estar
protegendo esse fecho.** Testei o que ela poderia ter suavizado e não achei: a §13.2 publica a saída
bruta que a contradiria caso o id fosse outro, cita `sub-agente-2-g` **com atribuição** para a
afirmação mais forte que não mediu, e recusa reivindicá-la. As três correções eu refiz sozinho e as
três procedem. **Não excluo a rival como risco de processo** — ela vira oportunidade abaixo —, mas
ela não explica nenhum byte do que está escrito.

**O que eu não consegui construir:** nenhuma leitura em que os três consertos deixem a entrega
afirmando **mais** do que antes. Os três a enfraquecem — a proveniência deixa de ser afirmada
contra um id inexistente, a desigualdade vira piso e a contagem vira limite inferior. Terceira
volta que só tira força de si mesma, como as duas anteriores.

---

## O que não caiu

**O essencial: os três defeitos devolvidos eram reais, e os três consertos estão certos.** Refiz as
três medições com comando próprio e as três procedem, com os números acima.

- **A afirmação de que nada além de `resultado.md` mudou.** Confirmada por git, sem depender dos
  digests publicados; os quinze artefatos de `codigo/` e `tabelas/` conferem por `sha256sum`.
- **Os números da própria reentrega.** `81abba6a…` e `929` linhas fecham — e isto merece registro
  porque foi exatamente o que falhou na volta anterior (o `816` que virou o achado 4 de
  `RC-T-148-r2`). A §13.3 publica a errata daquele número no lugar onde ela é possível.
- **A escolha entre declarar o id verdadeiro e remover o campo.** A §13.2 escolhe declarar, diz por
  quê (`OP-601` mede que o campo é opcional hoje, 14 de 106 bundles) e registra que a remoção
  continua sendo de uma linha se a convenção for decidida ao contrário. É a forma que não fecha
  porta.
- **A declaração de autoria da terceira volta.** A §13.2 abre dizendo que o corpo medido é de
  `agente-2`, que as três correções e as §§13.2–13.3 são de `sub-agente-3-i`, e que o campo `ator`
  do cabeçalho permanece `agente-2` por isso. O leitor do documento não precisa do ledger.
- **A disciplina de atribuição, onde ela é praticada.** A afirmação forte sobre o repositório
  inteiro (*"as 8 ocorrências são todas derivadas"*) é creditada a `sub-agente-2-g` e explicitamente
  **não** reivindicada, com a razão dita: varrer o repositório reabriria a etapa 0 depois de ver o
  resultado. O achado 1 acima mede o único lugar onde a mesma disciplina não foi aplicada.
- **`estado_execucao: inconclusivo` e `rigor: R2`.** Intactos, como a devolução determinou.
- **Todo o corpo medido.** §4 (reprodução), os cinco ataques das §§5–8, os quatro nulos, a varredura
  de parâmetros, os quatro ramos da §10 e a errata §13.1. Nenhum byte mudou, e o meu julgamento
  sobre eles é o de `RC-T-148` e `RC-T-148-r2`, não repetido aqui.

**O que eu não medi nesta rodada:** não reexecutei os geradores (nenhum número mudou, e o git o
prova); não usei rede, logo o ramo 4 do critério de morte continua não testado; não reli
`paper_spectralsquarefree.tex` além do que `RC-T-148` já declarou (`[LIDO — §5 e resumo]`); não
explico o gap de `12129` bytes do bundle; e não julguei conformidade, que é do `revisor-integrador`.

---

## Oportunidades

- **`RC-T-148-r2` fica `resolvida` neste mesmo ato**, e o motivo diz o que mudou no mundo: os
  **quatro** achados dele foram consertados nesta volta, cada um reconferido acima — o `bundle_id`
  (achado 1) na linha 11, a desigualdade (achado 2) na linha 415, a contagem (achado 3) nas linhas
  516 e 530, e o `816 → 833` (achado 4) na §13.3 e no motivo do evento `000019`. O caso que
  `OP-582` mede — achado de pé, artefato byte-idêntico, nenhuma porta honesta — **não** é este: o
  artefato mudou e os achados caíram, então `resolver` diz a verdade. Os achados deste parecer são
  novos e vivem aqui.
- **`OP-617`, já aberta e roteada para esta ordem, ganha uma terceira configuração medida, e eu não
  abro duplicata.** Ela mede `nomearSubator` alocando pela série do **pai** sem olhar o degrau que o
  subator vai assinar, e desenha a assimetria no lado do executor. `T-148` exibe o espelho:
  `agente-3` fechou `em_revisao → em_conformidade` **duas vezes** (eventos `000009` e `000015`),
  isto é, afirmou duas vezes que o mérito estava julgado; e `sub-agente-3-i`, da série dele,
  **executou** o conserto desta volta (eventos `000017`, `000018`, `000019`). `exigirSeparacao`
  compara string exata e deixa passar; e o caminho `devolvida → reivindicada → executando` não toca
  `contexto_pronto`, que é onde a recusa *"quem julgou não escolhe as fontes"* mora. Logo a linhagem
  de quem carimbou o mérito reentregou o artefato cujo mérito ela carimbou, sem que nenhuma guarda
  visse. **Isto não é achado contra a entrega** — refiz as três correções sozinho e as três
  procedem —, é a mesma lacuna de `OP-617` numa direção que o título dela ainda não nomeia. Registro
  aqui e não abro `OP` nova porque o mecanismo é um só.
- **`OP-590`** é a casa do achado 4 (byte de fim-de-linha solto em artefato pinado). Não abri
  duplicata.
- **`Z-050` e `OP-601`**, já abertas, continuam sendo a casa do conserto **estrutural** do pino de
  bundle. O gap de `12129` bytes que eu não expliquei pertence a elas, não a esta entrega.
- **Propostas:** `outbox/propostas.md` está com `decididas: 6` e `decidido_por: agente-1`, e o diff
  desta volta não acrescentou nenhuma. O canal não está travado.
