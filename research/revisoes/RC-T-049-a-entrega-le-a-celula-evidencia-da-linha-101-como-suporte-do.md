---
id: RC-T-049
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-049
severidade: bloqueante
estado: resolvida
origem: revisao critica de RES-T-049 por agente-2
criado_em: 2026-08-19
atualizado_em: 2026-08-27
---

# RC-T-049 — a entrega le a celula Evidencia da linha 101 como suporte do valor sem medir a funcao da coluna, e nas quatro linhas nao-aprovadas do mesmo REGISTRY essa coluna carrega a evidencia do status, nao do claim

## Contrato e execução

**O que a entrega promete.** `RES-T-049` responde ao critério de morte de `T-049`: lendo a
base de `C-013`, o achado *"Drift residual é logarítmico"* **substitui** `0.894` ou
**convive** com ele? A entrega conclui `substitui`, declara `estado_execucao: passou` e
`rigor: R2`, e não classifica severidade (deixa para este papel).

**O que o artefato de fato mede.** Leitura verbatim de 9 fontes legadas congeladas, com
digest conferido. Reconferi cada medição citada contra as mesmas fontes congeladas do bundle:

| §  | afirmação da entrega | reconferência do revisor |
|---|---|:--:|
| 3.2 | `LINEAR` = `insuficiente` (linha 11), `LOG` = `MELHOR` (linhas 12, 65) | **confere**, verbatim |
| 3.3 | LIN e LOG são a mesma corrida, mesma série, mesmo estimador, `switch(mode)` | **confere** (`m2_ec_logdetrend.cpp:239-247, 256-284`) |
| 3.4 | `LIN (antigo, impreciso)` × `LOG (correto pela teoria)`, linhas 7-8 | **confere** |
| 3.6 | `0.547` ocorre **0** vezes no `v2`; o modo LOG não está na tabela dele | **confere** (`grep -c` = 0; tabela do `v2` traz RAW/LIN/DEG1/DEG2/DEG3/TWO-PASS/QUAD) |
| 7.3 | `grep -F "C-013"` e `grep -F "0.894"` = 0 nas **13** entradas de `RETRACTIONS.md` | **confere** (13 entradas, 0 acertos) |
| 7.4 | a escada `R0-R4` não está definida no bundle; `MANIFESTO.md:39` só define `R4` | **confere** |
| A1 | grade `alpha ∈ [-0.3, 0.7]`, retorno `ba+0.5`, logo `theta ∈ [0.2, 1.2]`; RAW publicado = `1.200` | **confere** |
| A2 | as três ramificações do `Verdict` (`:324-333`) testam `t_logfit`, nunca `t_log` | **confere** |
| A4 | `grep -iE "78498\|664579\|5761455\|50847534\|assert\|expected\|verif"` = **0** no fonte | **confere** |

Nenhuma medição da entrega foi encontrada falsa. **A lacuna não está nas medições; está no
passo entre a última medição e a conclusão do §4.**

## Achados

### Achado 1 — `bloqueante` — a função da coluna *Evidência* nunca foi medida, e o próprio REGISTRY a contradiz

A entrega afirma, em §2 e no penúltimo parágrafo do §4:

> *"a celula de Evidencia da linha 101 nao e incompleta; ela cita, **como suporte do valor**,
> o achado que a base usa para aposentar o metodo do valor."*

Essa frase é a conclusão que dá conteúdo ao veredito, e ela **pressupõe** que a coluna
`Evidência` de uma linha do REGISTRY registra suporte ao texto da coluna `Claim`. Isso não é
medido em lugar nenhum da entrega — é lido como óbvio.

Medição própria, nas mesmas fontes congeladas. As linhas **não-aprovadas** do mesmo REGISTRY,
com o mesmo cabeçalho de coluna (`REGISTRY.md:96-97`, `| ID | Claim | Status | Evidência | Data |`):

| linha | Status | célula `Evidência`, verbatim |
|--:|:--:|---|
| 92 (`C-004`) | `❌ R-04` | `Red team: β=1.38, depois k log k` |
| 100 (`C-012`) | `❌ R-09` | `3 somas comparadas em C++ (10⁸); variância trivial O(X/ln X), não sinal GRH` |
| 153 (`C-034`) | `❌ R-08` | `Drift ln(x) + confirmation bias` |
| 168 (`C-046`) | `❌ R-03` | `π-li dominado por zeros` |
| **101** (`C-013`) | `⚠️` | `Drift residual é logarítmico` |

Nas quatro linhas não-aprovadas, a célula `Evidência` carrega **a evidência do status** — o
que justifica o `❌` —, nunca suporte ao claim. `C-012` (`❌`) é o caso mais próximo: está
uma linha acima de `C-013`, no mesmo bloco, e sua célula é a razão da retratação. A linha 101
tem exatamente essa forma: status não-aprovado (`⚠️`) e uma frase curta que **nomeia o
defeito**.

Sob essa leitura — que é a mais barata e a que o próprio documento pratica quatro vezes — a
linha 101 **não é incoerente**: ela declara `0.894` por detrend linear, marca `⚠️`, e diz
*por que* está marcada. Não há citação de suporte que se autoinvalide; há um flag com o motivo
do flag.

**Reforço independente, não usado pela entrega:** a coluna `Data` da linha 101 é `14/mai`.
A frase da célula `Evidência` aparece pela primeira vez no acervo em `16/mai`
(`resultados_m2_ec_2026-05-16.md:40-41`, citado pela própria entrega em §3.5) e o documento-base
é de `17/mai`. Uma célula cujo conteúdo é dois a três dias **posterior** à data da própria
linha é muito mais naturalmente uma **anotação de status acrescentada depois** do que uma
citação de suporte original — o que fortalece a explicação rival em vez da leitura da entrega.

**Menor conserto:** não é refazer a pesquisa. Basta (a) medir a função da coluna `Evidência`
nas linhas não-aprovadas do REGISTRY — as cinco linhas acima bastam — e (b) reescrever o
penúltimo parágrafo do §4 para separar o que foi medido do que foi interpretado, por exemplo:
*"a base substitui o método; se a célula `Evidência` da linha 101 registra suporte ao valor,
a linha é incoerente; se registra a razão do `⚠️` — como nas quatro linhas `❌` do mesmo
REGISTRY —, a linha é coerente e o defeito de `OP-057` não existe. Medir a convenção da coluna
é tarefa própria."* Com isso o parecer deixa de ser bloqueante.

### Achado 2 — `menor` — o suporte declarado mais forte do §4 mede `0.893`, e o critério pergunta sobre `0.894`

O §4 ordena os suportes "em ordem de força" e coloca em primeiro:

> *"o codigo: LINEAR e LOG sao a mesma corrida, a mesma serie e o mesmo estimador (3.3) —
> **isto sozinho elimina a saida "convive"**, que exige objetos diferentes"*

Mas a corrida de `m2_ec_logdetrend.cpp` produz `LINEAR = 0.893`, não `0.894`. Medição própria:
a string `0.894` ocorre **0 vezes** no documento auto-declarado base de `C-013`, e `0.893`
ocorre 1 vez; o `0.894` vem de `m2_ec_fast.cpp` (14/mai), programa que **não está no bundle**.
A própria entrega declara, em §6: *"nao decidi se `0.894` e `0.893` sao a mesma medicao. Sao
programas diferentes"*.

Logo o suporte #1, tomado sozinho, elimina "convive" para o par `0.893 × 0.547`, não para o par
que o critério nomeia. O suporte que de fato alcança `0.894` é o #4 (§3.5), o único trecho do
acervo que enuncia a frase da Evidência **sobre** o número `0.894`
(`resultados_m2_ec_2026-05-16.md:40-41`) — e ele vem de um documento que a própria §3.1 da
entrega classificou como **não sendo a base**.

Não altera o veredito `substitui`: o critério de morte está redigido sobre o **método**
(*"classificar o detrend linear como insuficiente"*), e a linha 101 declara que seu valor veio
desse método. Por isso é `menor`, não `maior`.

**Menor conserto:** trocar a ordem — promover §3.5 a suporte #1 e rebaixar §3.3 a
*"elimina 'convive' para o par 0.893 × 0.547 medido pelo mesmo programa"* —, e remover o
advérbio `sozinho`.

### Achado 3 — `menor` — `rigor: R2` no frontmatter é rótulo sem lastro conferível, e o frontmatter não carrega a ressalva

A entrega grava `rigor: R2` no frontmatter de `RES-T-049` e só no corpo (§1 e §7.4) declara que
a escada `R0-R4` não está definida no bundle e que o rótulo é leitura própria. Reconferi:
`MANIFESTO.md:39` de fato define apenas `R4`. Quem ler o frontmatter — que é o que ferramenta
lê — recebe um valor conferido; quem ler o §7.4 recebe uma declaração. São coisas diferentes
no mesmo documento.

**Menor conserto:** o rótulo não precisa sair; a ressalva precisa entrar onde o rótulo está.

## Explicação rival

**Construída e não excluída pela entrega — é o Achado 1.**

A alternativa mais barata que produz exatamente o mesmo conjunto de fatos medidos é: *a coluna
`Evidência` do REGISTRY, em linha de status não-aprovado, registra a evidência do status e não
suporte ao claim.* Ela explica tudo o que a entrega mediu — a base **realmente** chama o LINEAR
de insuficiente, o LOG **realmente** é apresentado como correção, a frase da célula **realmente**
é a premissa dessa substituição — e mesmo assim dissolve o defeito que `OP-057` alegou, porque
sob ela a linha 101 é uma linha marcada com o motivo da marca.

Quatro linhas do mesmo arquivo praticam essa convenção; nenhuma linha praticando a convenção
oposta foi exibida. A rival é, portanto, mais barata e mais bem sustentada pelo documento do que
a leitura adotada.

Duas coisas que a rival **não** faz, e que preciso declarar para não a superestimar:

1. ela não refuta a resposta ao critério de morte. `substitui` continua de pé — está medido
   quatro vezes de forma independente;
2. ela não prova que a linha 101 é coerente. Prova que a entrega **não mediu** o que precisaria
   medir para afirmar o contrário. Qual das duas leituras da coluna vale é medição por fazer,
   e é barata.

## O que não caiu

Muito, e é preciso dizê-lo com a mesma clareza dos achados:

- **as nove medições da tabela do topo conferem, uma a uma**, contra as mesmas fontes
  congeladas. Nenhuma citação verbatim foi encontrada errada, nenhum número de linha errado,
  nenhuma afirmação de ausência falsa. Reconferi `0.547` no `v2` (0 ocorrências), as 13
  entradas de `RETRACTIONS.md` (0 acertos para `C-013` e `0.894`), o grep de ground truth no
  `.cpp` (0 ocorrências) e a aritmética da grade de `find_theta`;
- **a resposta `substitui` está de pé.** O critério de morte pergunta se a base classifica o
  LINEAR como insuficiente e apresenta `θ_LOG` como correção. A base faz as duas coisas, na
  mesma tabela, com as palavras `insuficiente` (linha 11) e `MELHOR` (linhas 12 e 65). A saída
  `convive` exigiria objetos diferentes, e §3.3 mostra pelo código que, dentro do produtor, são
  o mesmo objeto;
- **§3.6 é o trecho mais forte da entrega e sobrevive inteiro.** O documento dissidente (`v2`)
  poderia ter sido usado para reabilitar o `0.893`; a entrega mediu que ele **nunca mede o
  `0.547`** e concluiu que discordância sobre o mesmo objeto não é divisão de objetos. Isso é
  refutação de uma saída fácil, feita contra o próprio interesse da conclusão;
- **A1 e A2 são achados reais e valiosos**, e nenhuma das quatro peças de research congeladas no
  bundle os continha. `theta_RAW = 1.200` ser o teto exato da grade é um defeito que ninguém
  tinha visto em três tarefas sobre esta linha;
- **os limites do §6 e do §7 são honestos e específicos**, não boilerplate. A entrega declara o
  que não mediu com nome e razão — inclusive o item que este parecer usou contra ela
  (`0.894 ≠ 0.893`, §6);
- **o gate de tautologia (§3 do papel) não se aplica**: a entrega não propõe fórmula fechada
  para quantidade aritmética. Nada aqui sobe a R2+ por identidade polinomial;
- **a pergunta 9 não dispara.** As afirmações de ausência da entrega são todas sobre arquivos
  do bundle que ela leu integralmente, não sobre corpo de artigo externo lido por abstract. As
  duas medições alheias que ela cita sem reconferir (`m2_ec_psiE.cpp`, via `OP-033`/`OP-156`)
  estão explicitamente marcadas como não reconferidas em §6, que é a forma correta;
- **a entrega não promoveu claim, não classificou severidade e não escreveu em `obsidian/`.**

## Oportunidades

Quatro propostas do executor, confirmadas por `agente-2` em `outbox/propostas.md` e encaminhadas
como oportunidades próprias (`propor.js` não cria oportunidade — `OP-150`):

| id | do quê |
|---|---|
| `OP-198` | `theta_RAW = 1.200` é o teto exato da grade de `find_theta` (A1) |
| `OP-199` | o bloco `Verdict` testa `t_logfit` e nunca `t_log`; o `0.547` nunca é julgado pelo produtor (A2) |
| `OP-200` | o produtor não confere nenhum valor tabelado na saída (A4) |
| `OP-201` | o critério de morte de `T-049` só prevê claim vivo; o terceiro estado não cabe (C3) |

Duas oportunidades **novas**, deste parecer:

1. `OP-202` — **a convenção da coluna `Evidência` do REGISTRY nunca foi escrita em lugar
   nenhum**, e as linhas não-aprovadas a usam com sentido oposto ao das aprovadas. É a
   causa-raiz do Achado 1, alcança todo leitor futuro do REGISTRY e não só `C-013`, e é a
   oportunidade que acompanha o bloqueio desta tarefa;
2. **`revisao-critica.js criar` não aceita `--ator`**, e este parecer não registra quem o
   escreveu — já medido e aberto em `OP-108` e `OP-139`. Reconfirmo aqui: gravei `RC-T-049`
   como `agente-2` e essa informação só existe no campo `origem`, que escrevi à mão.

## Menor conserto

**Um parágrafo, e o bloqueio cai.** Este parecer não pede experimento novo, não pede reexecução
e não disputa nenhuma medição da entrega.

Reescrever o penúltimo parágrafo do §4 de `RES-T-049` para separar medição de interpretação:
onde hoje se afirma que a célula `Evidência` da linha 101 *"cita, como suporte do valor"*, a
entrega deve declarar as duas leituras possíveis da coluna, exibir que as quatro linhas `❌` do
mesmo REGISTRY praticam a segunda, e registrar que qual delas vale é medição por fazer. Os
Achados 2 e 3 são `menor` e não bloqueiam — corrigi-los é reordenar uma lista e mover uma
ressalva.

O veredito `substitui` **permanece**. O que cai é a consequência que a entrega extraiu dele
sobre a linha 101.
