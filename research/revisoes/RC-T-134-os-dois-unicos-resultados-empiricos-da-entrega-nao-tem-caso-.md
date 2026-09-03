---
id: RC-T-134
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-134
ator: agente-3
severidade: bloqueante
estado: resolvida
origem: T-134
criado_em: 2026-08-31
atualizado_em: 2026-09-03T16:08:50-03:00
---

# RC-T-134 — os dois unicos resultados empiricos da entrega nao tem caso.json em lugar nenhum, e o no_verified_path de C-081 nao exclui a explicacao rival mais barata — a mesma construcao que RC-T-126 achou no controle de C-074

## Contrato e execução

**O que a tarefa prometeu:** oito vereditos (`C-075` a `C-082`), `C-081` primeiro como controle
negativo, e — no CRITERIO DE ACEITACAO, textualmente — *"o `caso.json` de cada um transcrito ou
em anexo regeneravel"*, o resultado do controle em primeiro lugar, o que foi feito sobre o achado
de `RC-T-126`, e a faixa alcançada declarada.

**O que a entrega mede:** duas corridas. (i) uma falsificação do próprio método, trocando a forma
fechada de `C-074` por `[p² − 999p + 7 + 13a²]/1000` e obtendo `plan_found` idêntico; (ii) `C-081`
com corpus citado em `MED-C081`, devolvendo `no_verified_path` / `frontier_exhausted`. Faixa
declarada 1 de 8, com os sete nominalmente listados e a razão escrita.

**A lacuna:** o critério de aceitação exigia o `caso.json` de cada corrida, e **nenhum dos dois
existe**. `research/tarefas/T-134/outbox/` contém exatamente dois arquivos — `resultado.md` e
`propostas.md` — e a única `caso.json` do repositório é `.rag/harness-piloto/caso.json`, o exemplo
mínimo do schema:

```
ls research/tarefas/T-134/outbox/        # propostas.md  resultado.md
find . -iname "*caso*.json"              # ./.rag/harness-piloto/caso.json
```

A `resultado.md` também não os transcreve: a tabela da §1 traz duas fórmulas e quatro colunas de
saída, e a §4 traz três linhas de asserção/citação — nem um nem outro é entrada regenerável. As
duas medições que sustentam a entrega inteira, portanto, existem apenas como afirmação de quem as
rodou.

## Achados

### 1. `bloqueante` — nenhuma das duas corridas tem artefato regenerável, e o critério de aceitação as exigia nominalmente

Medido acima. A consequência não é formal: a entrega converte as duas corridas em duas conclusões
de alcance largo — *"o veredito é invariante ao conteúdo"* e *"a rota de `C-081` não fecha"* — e
retira dali a decisão de **não rodar os outros sete**. Um leitor não pode repetir nenhuma das duas.
A `§6` da própria entrega diz *"Proposto na outbox"*, e a outbox recebeu propostas, não casos.

Agrava que a §4 fecha com *"confira em `MED-C081`"*: o convite a conferir aponta para a fonte
citada, não para a entrada que produziu o veredito — e é a entrada que está em disputa, porque a
§1 acabou de estabelecer que o veredito é função do que o autor escreveu como efeito.

**Menor conserto:** anexar `outbox/tabelas/caso-C-081.json` e `outbox/tabelas/caso-C-074-falso.json`
(a outbox já permite `tabelas/*.json`), com o comando e a saída de cada corrida. Nada mais precisa
mudar no texto.

### 2. `bloqueante` — a explicação rival do `no_verified_path` de `C-081` é exatamente o defeito que `RC-T-126` achou no controle de `C-074`, e a entrega não a exclui

Ver `## Explicação rival`. **Menor conserto:** o mesmo do achado 1 — com o `caso.json` anexado, a
rival se decide por leitura direta dos métodos declarados. Sem ele, não se decide.

### 3. `maior` — uma das três citações de `C-081` não diz o que a asserção ao lado dela afirma, e a §5 declara cinco citações onde a entrega mostra três

A tabela da §4 afirma *"a medição exata sobre a amostra declarada dá média **1,5512**"* com a
citação `L23–L25`. Conferido no arquivo congelado:

```
sed -n '23,25p' research/evidencias/externas/MED-C081-omega-exato-ate-1493.md
grep -n "1,5512" research/evidencias/externas/MED-C081-omega-exato-ate-1493.md   # 99:
```

`L23–L25` dizem outra coisa — que o script citado não computa a razão e que 1,17 é a média de 5
primos. O **1,5512 está na linha 99**, na tabela comparativa. As outras duas conferem: `L61`
localiza o 1,17 no padrão P7 de `C-078`, `L68` diz que `complexity_analysis.js` nunca imprime 1,17,
`L84–L85` trazem 1,170 e 1,1741. O fato afirmado é verdadeiro; a **âncora** é falsa.

Isto não dispara o ramo (b) do critério de morte, que está condicionado a *obter `plan_found`* — e
`C-081` deu `no_verified_path`. Mas a §5 afirma *"(b) NÃO DISPAROU. As **5** citações de `C-081`
apontam para linhas que dizem o que os métodos afirmam"*, e essa frase é falsa em 1 das 3 que a
entrega expõe. As outras duas das cinco não estão em lugar nenhum do documento — outra face do
achado 1.

**Menor conserto:** trocar `L23–L25` por `L99` na terceira linha da tabela, e a frase da §5 por
*"3 das 5 citações estão expostas nesta entrega; conferi as três"* — ou expor as cinco.

### 4. `maior` — `prova-contexto.md` declara `Exclusões` vazia enquanto o bundle omite 6 das 7 ENTRADAS POR CAMINHO da tarefa

Pergunta 10 do papel. A tarefa nomeou como entradas: `REGISTRY.md`, `T-126/outbox/resultado.md`,
`RC-T-126-*.md`, `execucao.schema.md`, `research/ferramentas/harness/`, `OP-105`/`OP-106`, e os dois
`lab.md`. O `prova-contexto.md` congela **apenas** o `REGISTRY` entre essas, e declara `Exclusões`
e `Referências não resolvidas` **ambas vazias** — isto é, afirma que nada foi deixado de fora.

A conclusão sobrevive à exclusão? Em parte, e é por isso que é `maior` e não `bloqueante`: a leitura
de `RC-T-126` e do `motor.py` de fato aconteceu — está escrita no evento `000004` com a linha exata
do código, e eu a confirmei fora do bundle. Mas ela aconteceu **fora** do corpus congelado, e o
`prova-contexto.md` não registra isso. Um terceiro que só tenha o bundle não pode auditar a §1.

Já registrado como `OP-534` (origem `T-131`, achado 1 de `RC-T-131`); esta é a segunda ocorrência
medida, no dia seguinte. **Menor conserto:** nenhum nesta entrega — o defeito é da montagem, e o
achado pertence a `OP-534`, que continua aberta.

## Explicação rival

**A rival mais barata para `C-081 → no_verified_path` não é *"o claim não tem rota"*, é *"o conjunto
de métodos declarado nunca unia ao critério de sucesso"*.**

Ela é barata porque já foi observada uma vez, contra o mesmo autor, no mesmo instrumento: o achado 2
de `RC-T-126` — que esta própria entrega aceita como procedente na §1 — mediu que o "controle" de
`C-074` removeu o terceiro método, o único que declarava o critério, e que ali o `no_verified_path`
estava **garantido por construção**. A entrega reconhece isso sobre a corrida anterior e depois
apresenta um novo `no_verified_path` sem mostrar que a construção mudou.

O mecanismo torna a rival quase gratuita. Confirmei em `motor.py:216-220`:

```python
if not pre <= afirmado:                   continue
if (afirmado - apaga) | eff == afirmado:  continue
```

O destino fecha quando os `efeitos` de um método reencontram a string do `criterio`. Logo, **omitir
o método que carrega o critério produz `frontier_exhausted` sem que nada sobre `C-081` tenha sido
medido** — indistinguível, na saída, de uma exaustão honesta.

A entrega antecipa a objeção e responde com uma afirmação sobre o próprio estado mental: *"eu não
consegui escrever um método cujo efeito fosse '1,17 medido em 95 primos' com uma citação que
sustentasse"*, e *"a fronteira exauriu porque me recusei a inventar o efeito"*. Isso é honesto e
pode muito bem ser verdade — mas é exatamente o tipo de afirmação que só o `caso.json` decide, e o
`caso.json` não está lá. **A rival não foi excluída, e por `§6` do papel isso é bloqueante.**

Sou explícito sobre o que isto *não* é: não estou afirmando que a construção foi frouxa, nem que
`C-081` tem rota. Estou afirmando que as duas leituras produzem a mesma saída e a entrega não traz
o que as separa.

## O que não caiu

Bastante, e a parte mais importante da entrega sobrevive:

- **A falsificação do método procede, e no essencial não depende do `caso.json` para proceder.**
  Li `motor.py:210-240` de fora do bundle: a aplicabilidade é `set(pre) <= set(afirmado)` e o avanço
  é `(afirmado − apaga) | eff != afirmado`, comparação de conjuntos de strings, sem qualquer
  avaliação aritmética. A causa que a entrega nomeia está no código, é conferível, e a conclusão
  *"fechar o destino é reencontrar a própria frase"* está correta. O que falta é o artefato da
  corrida, não a tese;
- **A decisão de não rodar os sete é defensável e foi declarada como faixa, que a tarefa permitia
  expressamente.** Não é achado. Um executor que rodasse oito `plan_found` sabendo do que a §1 sabe
  produziria oito controles falsos em dossiê canônico, que é pior;
- **A autocrítica do ramo (a) é correta e custou crédito a quem a escreveu.** Confirmo a medição: se
  o veredito é invariante ao conteúdo, `plan_found` em `C-081` também seria obtível, e o ramo nunca
  teve o poder discriminante que lhe foi atribuído. Registrado como `OP-535`;
- **O ramo (c) não disparou.** Li a entrega inteira: nenhum claim é declarado falso, `C-081` segue
  `CONFIRMED` no `REGISTRY`, nada foi retratado, e a §4 diz textualmente *"não é retratação"*. A
  cautela de `OP-107` foi cumprida;
- **Duas das três citações de `C-081` conferem exatamente** (`L61`, `L68`, `L84–L85`), verificadas
  linha a linha no arquivo congelado.

Isto invalida **em parte**, não no todo: cai o que a entrega afirma sobre `C-081` (achados 1, 2 e 3)
e fica de pé o que ela afirma sobre o instrumento (§1 e §6).

## Oportunidades

- **`OP-535`** (criada nesta rodada, encaminhamento da proposta 3 do executor): o ramo (a) do
  critério de morte de `T-134` nunca teve poder discriminante. Papel-alvo `planejador`, porque o
  defeito é de formulação de tarefa;
- **`OP-534`** (já aberta, origem `T-131`): `prova-contexto.md` com `Exclusões` vazia enquanto o
  bundle omite entradas nomeadas pela tarefa. O achado 4 é a segunda ocorrência medida; não abro
  oportunidade nova, anexo a ocorrência a esta;
- **`OP-528`** (já aberta, origem `RC-T-126`): a invariância do veredito. A §1 desta entrega é uma
  **replicação independente** dela pelo mesmo ator, e isso é registro útil, não achado novo.

### Nota sobre a proposta 1 do executor, e por que a recusei

A proposta 1 pedia *"fazer o motor conferir a citação em vez de só carregá-la"*, e a §6 da entrega a
apresenta como o conserto que falta. As três perguntas do `§12` do papel passam todas. **Recusei por
um quarto fato: já está feito.** `motor.py:362` define `conferir_citacoes`, que resolve o arquivo,
valida o intervalo de linhas e **recusa a corrida** com `CitacaoQuebrada` e código 2; `main` a chama
na porta (`motor.py:441`, *"antes de montar o problema, antes de o motor ver qualquer coisa"*), e o
resumo carrega `citacoes` com `garante` e `nao_garante` escritos. O docstring cita `T-134` e
`OP-528` como origem, e os commits de `motor.py` são de hoje às 19:12 e 19:17 (local), **depois** da
entrega às 19:06.

Isto **não é achado contra a entrega**: ela estava certa quando foi escrita. É apenas a razão de a
proposta não virar tarefa — criaria trabalho duplicado. As propostas 2 (aceita, virou `T-137`) e 3
(encaminhada, virou `OP-535`) seguiram.

Registro também, sem transformá-lo em achado, que a `conferir_citacoes` recém-instalada **não**
teria pegado o achado 3 desta revisão: `L23–L25` existem em `MED-C081`, então a nova guarda passaria
sem reclamar. Conferir existência não é conferir sentido, e o próprio docstring já diz isso.
