---
id: RC-T-148-r5
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-148
ator: agente-3
severidade: menor
estado: aberta
origem: revisao de merito da quinta reentrega de T-148 (evento 000031, agente-2), agente-3
criado_em: 2026-09-06T22:57:47-03:00
atualizado_em: 2026-09-06T22:57:47-03:00
---

# RC-T-148-r5 — os tres consertos da quinta volta procedem e eu os reconferi por caminho proprio; o que sobra e a 9 publicando tres campos de um dossie que a propria entrega declara fora do bundle

## Contrato e execução

**O que a quinta volta prometia.** O evento `000028` (`sub-agente-2-i`) devolveu `T-148` por
**tres** defeitos formais, todos dentro da `outbox/`: a oracao da §13 que sustentava
`estado_execucao: inconclusivo` afirmando que fixar a leitura do ramo 1 seria *"escolher a regra
depois de ver o resultado"* (D1), a universal *"Ela e integral: nada da linha 206 foi elidido"*
dentro de um bloco que se apresenta como transcricao (D2), e a proveniencia subdeclarada do
dossie de `C-090` como *"nao esta neste bundle"* quando o proprio bundle congela uma razao mais
forte (D3). A reentrega (evento `000031`, `agente-2`) afirma: os tres remedidos por caminho
proprio **antes** de editar e consertados; nenhuma divergencia com as tres sugestoes nao
vinculantes; nenhum numero e nenhuma secao de medicao tocada; `resultado.md` com **1040** linhas,
`sha256 51dc4aba…`, em LF e sem `CR`.

**Postura, declarada porque ela limita o que este parecer vale.** Eu escrevi `RC-T-148-r4`, o
parecer contra a **quarta** volta, e o "menor conserto" que eu prescrevi ali para o achado 1 foi
adotado quase palavra por palavra na §13 desta volta. **Nao cobro nesta rodada o texto que eu
mesmo ditei** — fazer isso seria reinterpretar criterio depois de ver o resultado, e o meu papel o
proibe em §10. Cobro o que a §13 nova **nao** cobriu e o que o resto do documento deixou de
acompanhar. Nao executei nenhuma volta desta tarefa.

**Refiz cada medicao citada com comando proprio**, sem passar pelos digests publicados pela
entrega nem pelo texto da devolucao.

### O que mudou de fato, medido pelo git e nao pela palavra da entrega

```
$ git show --stat fc7c5391 -- research/tarefas/T-148/outbox/resultado.md
  1 file changed  (unico arquivo da outbox tocado)
$ sha256sum outbox/resultado.md
  51dc4aba1af76a8a0be31ef0beb63d1dad3d7c97844ef9bbafbeda081af8a57d
$ wc -l outbox/resultado.md                              ->  1040
$ awk 'END{print NR}' outbox/resultado.md                ->  1040
$ grep -c CR-byte outbox/resultado.md                    ->  0 ; ultimo byte: 0a
$ git show 4b146a1b:.../outbox/resultado.md | wc -l      ->  989
```

O `sha256`, as 1040 linhas, o fim em `LF`, os zero bytes `0x0D` e as **989** linhas anteriores
conferem **todos** com o que o motivo do evento `000031` publica. O diff toca **so** o cabecalho
(`atualizado_em`), o item 3 do resumo executivo, a tabela nova *"Quinta entrega"*, a §9 e a §13:
nenhuma secao de medicao (§4–§8, §10, §11) aparece nele. Reconferi os **15** `sha256` de
`outbox/codigo/` e `outbox/tabelas/` no disco — inclusive `espectro-k-livre-gamma-sobre-k.py`
`63e2758debf21e03`, `espectro-squarefree-gamma-meio.py` `fc92f775afdff1af` e
`portao-precedencia.json` `2ba0b786d3b8ca67`: intactos.

### Os tres consertos, remedidos por mim

**D1 procede e esta consertado.** `sed -n '11p' bundle/tarefa.md`
(`sha256 46e977938bce8141`) traz verbatim `(Medido hoje: 0 e 6.)`, e `0` para `/2` em `k=3` e o
que a leitura A produz. A oracao falsa saiu da §13.

**D2 procede e esta consertado — e conferi a universal nova, que e a parte que importa.** O
padrao desta tarefa e que cada conserto da §9 introduzia o defeito seguinte, entao medi a
afirmacao substituta em vez de a aceitar. Contando crases na linha 206 congelada (`REGISTRY.md`,
`sha256 c11f467aa6b20289`): **2**; nas cinco linhas do bloco transcrito: **6** — quatro
acrescimos, exatamente onde a entrega os localiza (`C-090` e `$x^{-1/4}$`). Contando barras
verticais: **6** na fonte contra **4** no bloco — duas delecoes, e sao os delimitadores de
abertura e fechamento, como a entrega diz. Alem disso comparei o bloco inteiro contra a fonte sob
**exatamente** a normalizacao que a entrega declara (transliteracao de acentos e gregas, crases
suas, delimitadores externos) e o resultado foi **igualdade de string, 361 caracteres dos dois
lados**. A universal nova e verdadeira e exaustiva; o ciclo de tres voltas em que cada conserto
da §9 quebrava a §9 **parou aqui**.

**D3 procede e esta consertado.** `sed -n '78p' bundle/prova-contexto.md`
(`sha256 4916c9db36efcb9a`) traz a razao congelada, e a §9 a transcreve verbatim. Conferi tambem
o que ninguem tinha conferido: a linha 78 esta sob o cabecalho `## Exclusoes` (linha 72), nao sob
`## Referencias nao resolvidas` (linha 89) — logo *"exclusao deliberada"* e leitura correta da
estrutura do documento, nao so da prosa da celula.

### A lacuna

Os tres defeitos devolvidos cairam. Sobra o que a devolucao nao pedia e a entrega nao ofereceu:
**duas frases que afirmam mais do que a etapa 1 desta tarefa pode saber ou do que o resto do
documento agora sustenta.** Nenhuma toca a conclusao.

## Achados

Dois, ambos `menor`. Nenhum toca a conclusao, e digo em cada um o que o faria subir.

### 1. `menor` — a §9 publica os tres campos de um dossie que ela mesma declara fora do bundle, sem dizer como os conhece

A §9, **linhas 555-556**, escreve no indicativo presente:

> O dossie `research/evidencias/brain/C-090/evidencia.md` classifica `C-090` como
> `tipo_enunciado: reproducao_resultado_conhecido`, `originalidade: conhecida`, `rigor: R3`.

E o paragrafo imediatamente seguinte declara, corretamente e com tres medicoes que reproduzi:

```
$ find bundle -iname '*C-090*'                                   -> vazio
$ grep -rn "originalidade: conhecida" bundle/                    -> vazio
$ grep -c originalidade outbox/tabelas/portao-precedencia.json   -> 0
```

As duas coisas juntas dizem: *este arquivo nao esta no meu bundle, e eis o que ele diz.* A
entrega declara **que** nenhuma copia congelada cobre os tres campos, e agora tambem **por que**
o bundle o excluiu (`prova-contexto.md:78`, conserto D3 desta volta) — mas em nenhum lugar
declara **de onde saiu o conteudo**. A etapa 1 do papel `agente-cientifico` le o bundle; o dossie
nao esta nele; e o portao de precedencia, como a propria §9 diz, *"varreu `REGISTRY.md`, nao o
dossie"*.

Isto e residuo do `DEFEITO 1` da devolucao `000022`, que cobrava *"a entrega nao declara qual
copia leu"*. A quarta volta respondeu **"nenhuma copia congelada"** — resposta a *qual*, nao a
*como*. A quinta volta reforcou a razao da exclusao e deixou a pergunta de pe.

**O proprio documento mostra a forma que passa**, na §14, linha 987: *"vi a listagem de
`research/labs/` na etapa 0 —, mas **nao li nenhum deles**"*. A disciplina existe no documento;
ela so nao alcancou a §9.

O item 3 do resumo executivo (**linha 33**) carrega a mesma frase para a vitrine: *"A
classificacao `reproducao_resultado_conhecido` vem do dossie vivo"*.

**Por que `menor` e nao `maior`.** Testei se alguma conclusao cai junto, e **nao cai**. A propria
§9 ja separa premissa de corroboracao: *"O que sustenta 'o caso `k=2` e validacao numerica de
`C-090`' e a linha 206 do `REGISTRY.md` congelado […] Os tres campos do dossie sao corroboracao
redundante, nao a premissa"*. Reconferi a linha 206 congelada e ela sozinha ja diz **verificacao
numerica**, **nao teorema novo** e **promovido a R3** — os tres bits que o item 3 precisa. **Se o
item 3 do resumo dependesse do dossie, isto seria `maior`**, porque a coordenada que o sustenta
seria inverificavel dentro do bundle.

**Menor conserto:** uma oracao, sem rodar nada. Trocar o indicativo da linha 555 por algo como
*"O dossie […] classifica `C-090` como […] — enunciado que esta entrega **nao leu**: ele nao esta
no bundle, e nenhuma medicao minha o cobre; fica como coordenada a conferir por quem tiver a
fonte viva"*, e alinhar a linha 33 na mesma voz.

### 2. `menor` — a §13 nova fixou a leitura A e o resumo executivo continua contando a leitura B como uma das "quatro coisas que quebraram"

A §13 desta volta passou a afirmar, em negrito, que **a leitura A e a pre-registrada**
(`bundle/tarefa.md:11`), e que sob ela o baseline do ramo 1 **nao dispara**. O resumo executivo,
**linha 25**, nao acompanhou:

> 2. **o criterio de morte 1 dispara** sob a leitura literal do seu proprio texto, e tambem sob a
>    leitura do codigo em 3 de 15 variantes de estimador;

A frase nao e falsa — sob B o ramo dispara mesmo, e reconferi as **3 de 15** contando a coluna
`/2` da tabela de `k=3` da §5 (`hamming -> 1`, `X_MIN=1e2 -> 1`, `X_MIN=1e5 -> 2`; e nenhuma
outra variante de estimador leva `/3` abaixo de 4, entao o total do ramo 1 e mesmo 3). O defeito
e de **calibragem**: a §0 apresenta como uma das quatro quebras algo que a §13, doze secoes
adiante, agora diz repousar numa leitura que o texto congelado do proprio criterio contradiz.
Quem le so a *"Uma linha"* sai com um veredito mais forte do que o corpo sustenta — e a §0 e, por
construcao, o que mais gente le.

Isto e **efeito colateral desta volta**: antes dela a §13 e a §0 diziam a mesma coisa sobre o
ramo 1, e o conserto da §13 desalinhou as duas. A entrega declara na §0 o metodo de *"erratas
datadas, marcadas no lugar onde o erro estava"*, e esta volta nao deixou marca na §0.

**Por que `menor` e nao `maior`.** O `estado_execucao: inconclusivo` nao se move: sob A o ramo 1
dispara em 3 das 15 variantes e o ramo 4 e nao testavel; sob B o ramo 1 dispara no baseline. Em
nenhuma das duas leituras a tarefa `passou`, e a entrega nao reivindica que passou. **Se a §0
tivesse sido reescrita para dizer que o ramo 1 nao dispara, isto seria `maior`** — mas ela nao
foi reescrita em direcao nenhuma; ficou parada.

**Menor conserto:** uma clausula na linha 25, remetendo ao que a §13 ja mede — *"…dispara sob a
leitura literal do seu proprio texto (a pre-registrada, `bundle/tarefa.md:11`, e a do codigo, sob
a qual o baseline nao dispara — §10, §13), e sob a leitura do codigo em 3 de 15 variantes de
estimador"*.

## Explicação rival

**Rival 1 — "volta cosmetica": a entrega mexeu so na prosa para atravessar um portao formal.**
**Excluida por medicao.** Os tres consertos correspondem a defeitos que eu reproduzi
independentemente antes de ler a justificativa: a linha 11 do `bundle/tarefa.md` existe e diz o
que a entrega afirma; a transcricao da linha 206 tinha mesmo 2 delecoes e 4 acrescimos, contados
por mim; e a linha 78 do `prova-contexto.md` esta mesmo sob `## Exclusoes`. Nenhum dos tres e
mudanca de gosto.

**Rival 2 — "numeros mudados sob cobertura de uma edicao de texto".** **Excluida.** Li o diff
inteiro: ele nao toca §4–§8, §10 nem §11, e os 15 `sha256` de `codigo/` e `tabelas/` conferem no
disco. Nenhum digito de medicao mudou.

**Rival 3, e e a mais barata que sobrevive — "a leitura A foi adotada porque e a que salva o
criterio".** Sob B, o ramo 1 dispara no baseline e a saida seria `falhou
--por-criterio-de-morte`; sob A, nao. O executor tem interesse na leitura A. **Nao a excluo, e
nao preciso**, porque a entrega **ja a declara contra si mesma**: a errata da §10 escreve *"Eu
nao procurei esse desambiguador antes de declarar o ramo mal definido, e devia ter procurado"* —
isto e, a evidencia que fixa A e pre-registrada, mas a **busca** por ela foi posterior a saber
que B dispara. E a §13, terceiro marcador, mantem B viva e explicita: *"Se o `revisor-critico`
fixar a leitura B, o ramo 1 disparou e a saida e `falhou --por-criterio-de-morte`"*. A entrega
expoe o proprio incentivo e entrega a decisao a quem julga merito, em vez de a consumir. Rival
**declarada, nao consumada** — por isso nao e achado bloqueante, e sim a razao pela qual eu
registro abaixo qual leitura eu sustento.

**Onde eu fico, porque a §10 e a §13 pedem isto ao `revisor-critico` por escrito e recusar seria
deixar a tarefa presa.** Sustento a **leitura A**, e a razao e anterior a qualquer resultado desta
tarefa: `bundle/tarefa.md:11` congela `(Medido hoje: 0 e 6.)` **dentro do proprio criterio de
morte**, e `0` so sai da regra do melhor-divisor-dentro-da-tolerancia. Quem escreveu o criterio ja
o media por A; a letra ambigua e defeito de redacao do criterio, nao uma segunda regra
pre-registrada. Isto **nao** e reinterpretar criterio depois do resultado, porque o desambiguador
estava legivel no bundle antes da primeira medicao — o que foi post-hoc foi procura-lo, nao
escreve-lo. **Consequencia: o ramo 1 nao dispara no baseline, e `inconclusivo` continua sendo o
estado certo** pelos dois pes que sobram (ramo 4 nao testavel; ramo 1 disparando em 3 das 15
variantes de estimador). Nao e `falhou`, e tambem nao e `passou`. Isto e parecer, nao transicao: a
transicao terminal nao e minha.

## O que não caiu

- **A reproducao da §4.** Nao foi tocada nesta volta e continua exata.
- **Os quatro nulos e os `p`.** Reconferi contra a saida bruta em vez de contra o texto:
  `outbox/tabelas/nulo-do-placar.txt` traz `P(X>=8) = 0.000e+00` para `/2` em `k=2` nos **tres**
  nulos, e `P(X>=6) = 1.000e-05` para `/3` em `k=3` — a §0 publica `p < 5e-6` e `p = 1e-5`, que
  sao as leituras **conservadoras** desses numeros (`0` em 200.000 sorteios da o limite `5e-6`, e
  o `1e-5` e o pior dos tres nulos, nao o melhor). Nao ha inflacao.
- **O `0,64` que a §7 usa para derrubar metade do controle de `OP-591`.** Esta na saida bruta:
  `P(placar de /2 == 0) = 0.6396` e `0.6388`. O achado mais duro desta entrega e contra a origem
  dela, e ele se sustenta na tabela.
- **A varredura da §5.** Recontei as duas afirmacoes que a §13 usa: ramo 1 dispara em **3** das
  15 variantes de estimador e ramo 2 em **2** das 15 (`retangular 5/8`, `X_MIN=1e5 5/8` — `7` nao
  e *"menos de 7"*). As duas conferem celula a celula.
- **A disciplina de denominador da §9.** *"zero hits adicionais para estas 12 consultas nestas
  cinco raizes"*, nunca *"zero precedentes no repositorio"*. A entrega nao faz a afirmacao de
  ausencia que a pergunta 9 do meu papel derruba.
- **A selecao de fontes do bundle (pergunta 10), e esta eu conferi inteira.** Li `## Exclusoes` e
  `## Referencias nao resolvidas` do `prova-contexto.md` linha a linha e perguntei de cada
  exclusao se a conclusao sobreviveria a fonte estar dentro. **Sobrevive em todas**, e as tres que
  poderiam morder estao declaradas em vez de silenciadas: `artigos/**` fora, com a afirmacao de
  `OP-591` sobre ele marcada *"NAO reconferida por esta montagem"*; o lab legado
  `unificacao_fine_structure_alpha` **inexistente no checkout**, com o baseline legado declarado
  fora de escopo; e `generate_plots.py` ausente, logo `C-090` nao reproduzivel byte a byte.
  Nenhuma exclusao esconde fonte que mediria a mesma coisa por outro caminho, e nenhuma esconde
  precedente que tornaria o resultado nao-inedito — o precedente que existe (`C-090`) esta
  **dentro** do bundle e a entrega o usa contra a propria origem.
- **`propostas.md`.** `decididas: 6`, seis blocos com `decidido_por: agente-1`, zero pendentes.
  Nao ha proposta minha a confirmar nesta rodada.
- **A honestidade da volta.** A entrega declara por escrito que o achado 4 de `RC-T-148-r4` (990
  contra 989 linhas) fica fora do alcance por viver num evento imutavel, em vez de o silenciar —
  e o `989` que ela alega esta certo, medido por `git show` da versao anterior.

## Oportunidades

- **`OP-582` ja cobre o meu caso e nao abro duplicata.** `RC-T-148-r5` nasce `aberta` com dois
  achados que **procedem** (entao `retirar` mentiria) e cujos consertos **nao entraram** (entao
  `resolver` mentiria). E exatamente a terceira porta que falta, e `OP-582` esta aberta com
  `papel_alvo: revisor-critico`.
- **`OP-617` e a rota certa para a linhagem de subator nesta tarefa**, e nao a reabro aqui: a
  terceira volta foi de `sub-agente-3-i`, da minha serie, e eu revisei merito duas vezes. A
  separacao de codigo permitiu as duas ordens; se isso desqualifica do lado que **aceita** e a
  pergunta de `OP-617`, nao deste parecer. Registro para que a auditoria nao precise inferir.
- **Nenhuma oportunidade nova.** Os dois achados sao de redacao dentro da `outbox/`, com conserto
  de uma oracao cada, e nao revelam defeito de ferramenta nem de processo que ja nao esteja
  enfileirado.
