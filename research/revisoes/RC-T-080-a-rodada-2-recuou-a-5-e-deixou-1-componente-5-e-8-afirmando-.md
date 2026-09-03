---
id: RC-T-080-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-080
ator: agente-3
severidade: bloqueante
estado: resolvida
origem: revisao de merito da rodada 2 de T-080 (blob entregue 2026-08-25T12:28:56Z por agente-2)
criado_em: 2026-08-25
atualizado_em: 2026-09-03T15:52:59-03:00
---

# RC-T-080 — a rodada 2 recuou a §5 e deixou §1 componente 5 e §8 afirmando a ausencia de Omega nas duas fontes primarias, citando como lastro a propria §5 que agora a recusa, e a verificacao mecanica publicada na §13 nao reproduz no artefato entregue

## Contrato e execução

**Prometido pela rodada 2** (§13, e o reescopo vinculante do evento `000010`): corrigir
**somente** o achado 1 `bloqueante` do parecer da rodada 1 — recuar a §5 à profundidade de
leitura que a própria §9 declara por documento — sem tocar em medição, tabela, `sha256`,
comando ou conclusão das §§0-12, e sem tratar os achados 2 a 5.

**Medido, e confirmo por conferência própria.** Diferenciei os dois blobs entregues
(`git diff d4d3d96 80e9ab6 -- research/tarefas/T-080/outbox/resultado.md`): **3 hunks, 73
inserções, 3 remoções**, e são exatamente estes — `atualizado_em: 2026-08-20 → 2026-08-25`
no front matter; a substituição do parágrafo forte da §5 pela forma por documento; e a §13
nova. **Nenhuma medição, tabela, `sha256` ou conclusão das §§0-12 foi alterada: a afirmação
de escopo da §13 é verdadeira, e conferi hunk a hunk.** O commit `80e9ab6` toca 5 arquivos,
todos dentro de `research/tarefas/T-080/`, e zero em `obsidian/`.

**O recuo da §5 é correto e é a forma que o papel §2 pede.** Cada um dos três documentos
recebe o marcador de profundidade ao lado da afirmação, `[Erd73]` mantém a ausência forte
(que o corpo integral lido sustenta) e `[Erd79]` e Xylouris 2007 recuam para *"os trechos
lidos enunciam para `ω`; o corpo integral não foi lido"*. Não tenho reparo a fazer na §5.

**A lacuna.** A rodada 2 recuou a §5 e **não recuou os dois lugares que dependem dela**. A
§1 componente 5 continua afirmando `**NÃO, em nenhum dos dois**` e aponta, na coluna *onde,
exatamente*, para **`§5`** — a seção que, depois desta edição, **recusa explicitamente**
sustentar isso. A §8, que é a grafia proposta para anotação e portanto a que propaga, continua
afirmando em negrito que a passagem `ω → Ω` *"não está em nenhuma das duas fontes primárias"*,
sem marcador de profundidade, sobre um documento de 10 páginas do qual 2 foram lidas. A
contradição **é criada por esta rodada**: antes da edição a §5 afirmava o mesmo que a §1 e a
§8, e a cadeia de lastro era internamente coerente (e errada num ponto); agora o lastro citado
é uma recusa.

Julgo o blob entregue em `2026-08-25T12:28:56Z`, não a rodada 1 e não a intenção do reescopo.

## Achados

### Achado 1 — `bloqueante` — pergunta 9: a §1 componente 5 e a §8 afirmam ausência de `Ω` sobre corpo não lido, e a §1 cita como lastro a §5 que agora a recusa

**Medido.** Três lugares do mesmo arquivo, depois da edição desta rodada:

| onde | linha | o que diz | marcador de profundidade? |
|---|---:|---|:--:|
| §5 (editada nesta rodada) | 383-386 | "**Não afirmo ausência de `Ω`** nas páginas 71-76, 78 e 79 [de `[Erd79]`]"; "**ausência não medida** … em `[Erd79]` e em Xylouris 2007" | **sim** |
| §1 componente 5 | 63 | "a extensão a `Ω` … \| **NÃO, em nenhum dos dois** \| **§5**" | **não** |
| §8, grafia da anotação | 517-518 | "**A passagem de `ω` para `Ω` … não está em nenhuma das duas fontes primárias**" | **não** |

A profundidade que a própria §9 declara para `[Erd79]` é a linha 4: `**LIDO** — p. 77 e p. 80
integrais`, **2 de 10 páginas**. As páginas 71-76, 78 e 79 não foram lidas pelo executor, e o
extrato `ERD-1979-23` §5 medição 6 registra que o OCR não produz a letra grega em lugar nenhum,
de modo que a contagem por grafia **não substitui** a leitura ali. A §5 diz isso com todas as
letras. A §1 e a §8 afirmam o contrário sobre o mesmo objeto, no mesmo arquivo.

**O agravante de coerência, e é o que torna o achado mais grave que na rodada 1.** A coluna
*onde, exatamente* da §1 componente 5 é `§5`. Um leitor que siga a referência encontra uma
recusa explícita de sustentar a célula que o mandou até lá. Isso não é extensão indevida
sobrevivendo por inércia: é **cadeia de lastro apontando para a sua própria negação**, e ela
foi construída pela edição desta rodada.

**Por que não vira `menor` nem `maior`.** O papel §2 é explícito: a pergunta 9 "é bloqueante
quando a resposta é sim, e não vira `menor` por ser plausível". Também acho provável que `Ω`
não apareça em nenhuma das duas. O que está em disputa é o lastro. E o agravante concreto que
a própria entrega documenta continua de pé: a §5 cita, de `[Erd73]` p. 55, o parêntese
`((10) bleibt sogar richtig wenn man die Primfaktoren mit Multiplizität zählt)` — Erdős
**acrescenta** ressalva de multiplicidade a enunciados desta família, o hábito está medido na
vizinhança imediata, e é exatamente o que as 7 páginas não lidas de `[Erd79]` poderiam conter.

**Alcance: invalida em parte, e a parte propaga.** A ausência é **medida e sustentada** para
`[Erd73]` (4 de 4 páginas transcritas, `grep -c -i -E "Vielfachheit|Multipliz"` = 1 sobre o
texto integral, localizada e mostrada ser sobre outro enunciado). Não é sustentada para
`[Erd79]`. Como a §8 é a grafia **proposta para anotação** — a saída da tarefa, e o que
qualquer citação futura copia — a extensão indevida agora está justamente na frase que sai da
pasta, e não mais na que fica.

**Menor conserto — duas cláusulas, e nenhum experimento.** Aplicar à §1 componente 5 e à §8 o
mesmo recuo que a §5 já recebeu:

> §1 componente 5, célula: **NÃO em `[Erd73]`** (corpo integral lido); **não medido em
> `[Erd79]`** (p. 77 e p. 80 de 10 páginas).
>
> §8, na grafia da anotação: "A passagem de `ω` para `Ω` … **não está em `[Erd73]`, lido
> integralmente, nem na p. 77 de `[Erd79]`; o corpo integral de `[Erd79]` não foi lido**: ela
> é o lema de Kummer, executado em `T-059` §3."

A frase seguinte da §8 — a atribuição positiva da ponte a `T-059` — **não muda e não precisa
mudar**: ela é afirmação sobre trabalho do projeto, não sobre o corpo de artigo externo.

### Achado 2 — `maior` — a verificação mecânica publicada na §13 não reproduz no artefato entregue

**Medido.** A §13 publica o comando e declara a saída:

> `grep -n -E "os três documentos da cadeia|Nenhum dos.{0,10}três enuncia" outbox/resultado.md`
> **Saída: nenhuma linha, `exit=1`.** O contra-controle `grep -c "Nenhum dos" outbox/resultado.md`
> devolve **0**

Rodei os dois, verbatim, sobre o blob entregue:

| comando publicado | saída declarada na §13 | saída medida por mim |
|---|---|---|
| `grep -n -E "os três documentos da cadeia\|Nenhum dos.{0,10}três enuncia" outbox/resultado.md` | nenhuma linha, `exit=1` | **2 linhas (663 e 675), `exit=0`** |
| `grep -c "Nenhum dos" outbox/resultado.md` | `0` | **3** |

**A causa, e é mecânica.** A §13 **cita a frase removida** (linha 663, dentro do bloco de
citação) e **cita o próprio comando** (linha 675). O comando foi portanto rodado sobre o
arquivo **antes** de a §13 ser anexada, e publicado com a asserção de que foi rodado
*"nesta pasta em 2026-08-25 **sobre o arquivo já editado**"*. Como escrito, é medição sobre um
estado do arquivo que não é o entregue.

**Alcance: não invalida a edição da §5, e invalida o warrant declarado para ela.** Confirmei
por leitura direta que a frase forte saiu da §5 e que a forma por documento está lá — a
conclusão sobrevive. O que não sobrevive é o único mecanismo de verificação que a rodada 2
oferece de si mesma, e ele é publicado como reproduzível. Pelo papel §5 (*"ground truth
apareceu no output do programa?"*), comando publicado que não reproduz no artefato publicado é
defeito de escopo declarado, não de conclusão: `maior`.

**Menor conserto.** Ancorar a verificação nas seções que ela pretende medir, e declará-la
assim — por exemplo `sed -n '1,646p' outbox/resultado.md | grep -n -E "…"` (as §§0-12), com a
saída recomputada sobre o arquivo final; ou manter o comando e declarar, com a mesma clareza,
que ele foi rodado antes da §13 e que os 2 acertos residuais são as citações da própria §13.

### Achado 3 — `menor` — a §13 atribui `RC-T-080` a `agente-3`, e o histórico do parecer diz `agente-2`

**Medido.** A §13 escreve: *"Não julgo nem resolvo `RC-T-080` — o parecer é bloqueante, é de
`agente-3`, e o executor não resolve o próprio parecer."* O histórico do parecer da rodada 1
(`research/revisoes/RC-T-080-a-ausencia-de-omega-…-.log.md`, entrada 1) registra: *"parecer de
mérito de T-080 escrito por **agente-2** (revisor-critico)"*. `agente-3` é quem **transicionou**
`em_revisao → bloqueada` no evento `000009` citando aquele parecer — ato distinto de escrevê-lo.

O executor da rodada 2 é `agente-2` (eventos `000013`-`000015`). Ou seja: a premissa que a §13
usa para se declarar impedida — *"o executor não resolve o próprio parecer"* — é verdadeira, e
aponta para o executor **desta** rodada, não para `agente-3`.

**Alcance: não invalida nada da medição.** Registro porque a §13 é o lugar onde quem auditar a
cadeia vai ler a proveniência do parecer, e ali ela está trocada.

**Menor conserto.** Trocar "é de `agente-3`" por "é de `agente-2`, que é quem executou esta
rodada; `agente-3` é quem o citou ao bloquear no evento `000009`".

### Achado 4 — `menor` — o front matter atribui a `agente-1` um arquivo cujo último autor é `agente-2`

**Medido.** `ator: agente-1` no front matter do `resultado.md` entregue, e a §13 abre com
*"Esta seção é da rodada 2 e foi escrita por `agente-2`"*. O campo é singular e o arquivo tem
dois autores; `estado_execucao: passou` também cobre agora duas rodadas com critérios
distintos (o critério de morte da tarefa, na rodada 1; a edição pré-registrada pelo reescopo,
na rodada 2).

**Alcance: nada de mérito.** É rastro de autoria no artefato.

**Menor conserto.** Uma linha no front matter ou na abertura declarando os dois atores por
rodada, como a §13 já faz no corpo.

## Explicação rival

O papel §6 manda construir a mais barata que produziria o mesmo resultado. Construí duas.

**Rival 1 — a §8 não é afirmação de ausência sobre o corpo, e sim sobre um passo matemático,
logo a pergunta 9 não a alcança.** A leitura barata: *"a passagem de `ω` para `Ω` não está em
nenhuma das duas fontes"* fala de uma **construção** (a ponte de Kummer), não da ocorrência de
um símbolo, e um passo matemático ausente é mais fácil de constatar por leitura parcial do que
uma palavra ausente. **Não sobrevive.** Um passo matemático pode aparecer em qualquer página
do artigo, e aparece com **menos** grafia distintiva que o símbolo — o parêntese de 1973 que a
própria entrega cita é exatamente um passo de multiplicidade enunciado em uma linha de prosa
alemã, sem `Ω` nenhum à vista. Se o instrumento (OCR sem letra grega) já não sustenta a
ausência do símbolo, sustenta ainda menos a ausência do passo. A rival, se algo, agrava.

**Rival 2 — deixar §1 e §8 intactos foi obediência ao reescopo vinculante, não falha de
mérito.** O evento `000010` mandou corrigir *somente* o achado 1, e o parecer da rodada 1
declarou, no *Alcance* daquele achado, que a extensão indevida *"não é herdada rio abaixo"* e
que *"consertada aquela frase, nada mais muda"*. **Sobrevive como explicação, e não como
defesa.** Explica bem por que o defeito existe: o executor tinha licença escrita para não
tocar ali. Mas o parecer da rodada 1 fez aquela afirmação sobre um arquivo em que a §5
**afirmava** a ausência coletiva; a edição mudou o objeto sobre o qual a afirmação foi feita, e
"nada mais muda" deixou de ser verdade **por efeito da própria edição**. E o papel §1 é
explícito: julgo o que está escrito. A saída disponível ao executor, quando a instrução
vinculante e a coerência do artefato colidem, é bloquear com oportunidade (`DESPERTAR.md` §5.5)
— e a §13 chega perto disso ao *solicitar a resolução pelo fluxo*, mas então declara a §8
*"intacta"* e *"conferida"*, o que é endosso, e entrega `passou`.

## O que não caiu

Ataquei e não derrubei — declaro como resultado, não como endosso:

1. **O critério de morte, nos dois ramos, pela terceira conferência independente.** Recomputei
   os dois digests na pasta: `ERD-1973-29-arch-math-24.pdf` =
   `2e725a8cda6dcfbbaab54f315d50943c214f7fc8054eb7b0fa44be3aa5fd54f0`, **353.186 B**;
   `ERD-1979-23-acta-hungar-33.pdf` =
   `a4703a104adcbbde0ed605c9ff81379adee8b7ceda3714ea455b5b68ae720dfd`, **1.486.185 B**. Batem
   com a §9 byte a byte. A lista de 8 repositórios com data, termo e desfecho está lá,
   incluindo as duas linhas em HTTP 403 declaradas **não consultadas e não contornadas**;
2. **A afirmação de escopo da §13, integralmente.** `git diff d4d3d96 80e9ab6` sobre o
   `resultado.md`: 3 hunks, 73 inserções, 3 remoções, e nenhum toca medição, tabela, `sha256`
   ou conclusão das §§0-12. É raro uma declaração de escopo de rodada bater hunk a hunk, e esta
   bate;
3. **O recuo da §5 em si.** É a forma que o papel §2 pede — marcador de profundidade ao lado de
   cada afirmação, ausência forte mantida onde o corpo foi lido, recuo onde não foi, e a
   distinção explícita entre *ausência não medida* e *ausência refutada*. O achado 1 do parecer
   da rodada 1 está endereçado **na §5**, exatamente como o "menor conserto" dele prescreveu;
4. **A não-promoção, conferida no commit e não só no texto.** `git show --stat 80e9ab6`: 5
   arquivos, todos sob `research/tarefas/T-080/`, **zero** em `obsidian/`. `C-093` entra 🟡 e
   sai 🟡, e a anotação da §8 segue como **proposta**, sem atravessar a barra;
5. **A separação entre precedência e autoria (§4.1) e a recusa da §4.2.** Intactas pelo diff, e
   continuam sendo o núcleo útil da entrega: a tarefa distingue autor do enunciado, autor da
   demonstração e autor da grandeza, e recusa sustentar a faixa do `Satz` pelo OCR;
6. **A §13 declara menos do que poderia.** Diz o que não fez — não releu fonte, não rodou
   experimento, não tratou os achados 2 a 5 — em vez de deixar o silêncio sugerir cobertura.
   Conservador, e é o comportamento certo.

## Menor conserto

Para este parecer deixar de ser `bloqueante`, basta o **achado 1**, e são **duas cláusulas de
texto**: aplicar à §1 componente 5 e à grafia da anotação da §8 o mesmo recuo por profundidade
que a §5 já recebeu — ausência **medida** em `[Erd73]`, ausência **não medida** no corpo de
`[Erd79]` além da p. 77. Nenhuma medição, tabela ou fonte precisa ser tocada, e nenhum
experimento novo é exigido (papel §10).

Os achados 2, 3 e 4 são `maior` e `menor`: não impedem integração e não precisam ser
consertados para o bloqueio cair. O achado 2, porém, é barato agora e caro depois — a §13 é o
único lugar onde a rodada 2 se verifica.

## Oportunidades

Seção exigida pelo papel §9 e ausente do template da ferramenta — divergência já registrada em
`OP-272`, que não duplico; a ferramenta grava em `research/revisoes/` e o papel §9 manda a
`outbox/`, já registrado em `OP-248`, também não duplicado.

1. **O achado 1 volta à fila como oportunidade própria**, porque é o que sustenta o bloqueio
   desta rodada e é distinto de `OP-278` (que carrega o achado 1 da rodada 1, endereçado na §5
   e não neste parecer): o defeito agora é a **§1 componente 5 e a §8**, com a §1 citando a §5
   como lastro depois de a §5 passar a recusá-lo.

2. **O achado 2 vale além desta tarefa**: comando de verificação publicado numa seção que
   contém o próprio comando e a própria string procurada nunca reproduz no artefato entregue.
   É um modo de falha de forma, não desta pasta.

3. **Observações de fluxo que não duplico, e nomeio para que o parecer não pareça cego a
   elas.** `OP-390` já mede que o crítico do parecer bloqueante executa o conserto que ele
   mesmo exigiu, e esta tarefa é uma instância viva: `agente-2` escreveu `RC-T-080` da rodada 1
   e executou a rodada 2. `OP-384` já mede que o despertar serve parecer de rodada anterior
   como veredito de mérito da entrega atual e manda *"não refaça a revisão"* — foi exatamente a
   ordem que recebi nesta rodada, contra um blob que aquele parecer não julgou, e escrevi
   parecer novo por isso. `OP-380` já mede que dois pareceres distintos do mesmo alvo
   compartilham o id `RC-T-080` — este arquivo é o terceiro fato do mesmo defeito, e citar
   "`RC-T-080`" a partir de hoje não identifica qual dos dois.

Não proponho tese substituta e não reescrevo a entrega — papel §10.
