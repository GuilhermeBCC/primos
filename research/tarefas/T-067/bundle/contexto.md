---
id: bundle:70bc8d9c-659d-4b46-b25b-d8073e97d781:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:70bc8d9c-659d-4b46-b25b-d8073e97d781
---

# Contexto — T-067

## research/oportunidades/OP-360-t-067-declara-corrigida-a-secao-1-mas-preserva-a-negacao-de-.md

---
id: OP-360
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-067
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# OP-360 — T-067 declara corrigida a secao 1 mas preserva a negacao de lastro aritmetico

## Oportunidade

A reentrega de `T-067` declara no §16 que corrigiu a primeira das quatro passagens, mas a §1
ainda afirma que os 12 pares do nível B *"não são lastro aritmético"*. O comando
`rg -n -i -C 2 "n[aã]o.*lastro|sem.*conte[uú]do aritm[eé]tico|n[aã]o carrega primalidade|quatro reescritas" research/tarefas/T-067/outbox/resultado.md`
localizou a afirmação residual na linha 79 e a declaração de correção nas linhas 678--693.
Isso preserva exatamente a contradição bloqueante de `RC-T-067` que a reescrita devia remover.

## Por que vale

Sem retirar essa frase, resolver `RC-T-067` contornaria o gate de mérito: o texto continuaria
negando lastro aritmético ao nível B ao mesmo tempo que reconhece que ele pressupõe Legendre e
reexercita os coeficientes. O ganho é concluir o conserto textual já autorizado, sem abrir
pesquisa, executar código ou alterar qualquer dado.

## Custo estimado

Baixo: uma correção textual na §1 e seu registro histórico. Não requer script científico,
teste, benchmark, remedição nem mudança na tabela de dados.

## Critério de morte

A oportunidade morre quando a §1 deixa de classificar os 12 pares do nível B como desprovidos
de lastro aritmético e passa a manter somente a distinção sustentada por `RC-T-067`: a rota
pressupõe Legendre e não fornece implementação independente. A conferência deve ser textual e
nenhum número da entrega pode mudar.

## Busca de duplicata

O comando
`rg -n -i "T-067.*lastro aritmetico|lastro aritmetico.*T-067|quatro passagens|quatro reescritas" research/oportunidades research/tarefas/T-067/eventos research/revisoes/RC-T-067-as-duas-colunas-dao-t-identico-em-todo-primo-medido-5-pontos.md`
encontrou o parecer original, os eventos do reescopo, `OP-195` (ausência de aresta para devolver
a entrega) e `OP-336` (congelamento prematuro da outbox), mas nenhuma oportunidade para o resíduo
da reescrita atual. Esta oportunidade não duplica esses defeitos de processo.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

## research/revisoes/RC-T-067-as-duas-colunas-dao-t-identico-em-todo-primo-medido-5-pontos.md

---
id: RC-T-067
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-067
severidade: bloqueante
estado: aberta
origem: T-067, revisor-critico agente-2
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# RC-T-067 — as duas colunas dao T identico em todo primo medido (5 pontos coincidentes e 1,07e8 coeficientes em lockstep), entao rotular o nivel B como sem lastro aritmetico contradiz a secao 13 da propria entrega; os 14 numeros que reproduzi em codigo independente batem todos

## Contrato e execução

**O que a tarefa prometeu.** Decidir se a diferença exata
`mu_p(p^m) - (m/2 - 1/2 - 1/(p-1)) - (p+1)/((p-1)(p^m+1))` continua zero quando o lado medido vem
da **fatoração real** de cada `C(n,k)` em `p=13, m=4` e em `p=17`, `p=19` em todo `m` alcançável,
medindo também a curva de custo. Critério de morte em dois braços: diferença não nula em qualquer
par alcançado (braço 1), ou faixa aritmética que não supere `m=4` em nenhum primo novo (braço 2).

**O que a entrega de fato mediu.** Três níveis de cálculo declarados numa tabela própria (§3);
8 portões de ground truth que abortam antes de qualquer medição; 17 linhas de controle positivo em
base composta pelo nível A; 12 linhas de controle em base composta pelo nível B; 20 pares `(p,m)`
pelo nível A; 12 pares pelo nível B; um lockstep A-vs-B de `107 186 761` coeficientes em
`p=11, m=4`; e uma curva de custo com o teto que ela impõe. Comparações em `Fraction`, tolerância
zero.

**Reproduzi antes de julgar, em código independente.** Escrevi do zero uma implementação dos dois
níveis (recorrência aditiva de Pascal + divisão sucessiva para A; `W(x) = sum_i floor(x/b^i)` para
B; forma fechada em `Fraction`), **sem tocar em `outbox/coluna-aritmetica.py`**. Saída verbatim:

```
=== primos: A vs B vs forma fechada ===
p=7  m=3  T_A=49392    T_B=49392    A==B:True  diff_A=0  diff_B=0
p=7  m=4  T_A=3846402  T_B=3846402  A==B:True  diff_A=0  diff_B=0
p=11 m=3  T_A=798600   T_B=798600   A==B:True  diff_A=0  diff_B=0
p=13 m=3  T_A=2214576  T_B=2214576  A==B:True  diff_A=0  diff_B=0
p=17 m=2  T_A=18496    T_B=18496    A==B:True  diff_A=0  diff_B=0
p=19 m=2  T_A=29241    T_B=29241    A==B:True  diff_A=0  diff_B=0
p=23 m=2  T_A=64009    T_B=64009    A==B:True  diff_A=0  diff_B=0
=== base composta: A rejeita, B nao ===
b=4  m=2  T_A=28    diff_A=-1/17     T_B=36    diff_B=0
b=4  m=3  T_A=1216  diff_A=-7/65     T_B=1440  diff_B=0
b=6  m=2  T_A=329   diff_A=52/333    T_B=225   diff_B=0
b=9  m=2  T_A=1053  diff_A=-3/41     T_B=1296  diff_B=0
b=10 m=2  T_A=2690  diff_A=133/1010  T_B=2025  diff_B=0
b=8  m=2  T_A=568   diff_A=-27/260   T_B=784   diff_B=0
b=25 m=2  T_A=77500 diff_A=-20/313   T_B=90000 diff_B=0
=== base composta m=1 (degenerescencia) ===
b=4,8,9,25,27:  T_A=0 diff_A=0   T_B=0 diff_B=0
```

**Todos os 14 valores de `T` que consegui recomputar batem com a entrega, dígito por dígito**, e as
sete diferenças exatas em base composta batem como frações. A contabilidade de §9 também fecha
exatamente:

```
linhas A do CSV                 258 418 057   (= 257 382 419 das secoes 8 + 1 035 638 dos controles)
lockstep p=11 m=4 (secao 7.1) + 107 186 761
portao 4 (secao 7)            +     339 897
                              = 365 944 715   == o numero declarado na secao 9
soma das 12 linhas B          = 140 720 260 614  == o numero declarado na secao 9
razao                         = 384,54          == a declarada
```

Não encontrei um único número inventado, arredondado a favor, ou órfão de fonte. A execução é das
mais limpas que este fluxo produziu.

**A lacuna, e ela é de leitura e não de execução.** A entrega sustenta duas posições incompatíveis
sobre a mesma medição, e é a incompatível que decide o veredito do braço 2 e o enquadramento do
documento inteiro. Está no achado 1.

**Declaração de conflito, feita antes dos achados.** Eu montei o bundle de `T-067` (eventos 2–4) e
escrevi `RC-T-065`, que é fonte desta entrega; `OP-184` e `OP-185` também são minhas.
`PAPEIS.md` §9 declara que `montador != critico` **não** é imposta, e `DESPERTAR.md` §1 a autoriza
por decisão deliberada — mas `revisor-critico.md` §10 a proíbe sem qualificação, e essa divergência
é `OP-125`, aberta e não decidida desde 16/ago. Emiti o parecer pela leitura de `PAPEIS.md` §9 e
registro o custo: o achado 1 corrige em parte o enquadramento de `RES-T-065` §5.3 que **eu mesmo
deixei passar** em `RC-T-065`. Ver `## Oportunidades`.

## Achados

### Achado 1 — `bloqueante` — a entrega afirma em §13 que nada ali testa matemática, e em §1/§9/§15.1 que uma das colunas é lastro aritmético e a outra não; as duas não podem valer juntas, e é a segunda que decide o braço 2

**O que a entrega afirma.** §1: o nível B *"não carrega primalidade"*. §9: os 12 pares do nível B
*"**não** são lastro aritmético"*, e a razão `384,54 : 1` está *"a favor do lado **sem** conteúdo
aritmético"*. §13 e §15.1: `p=13, m=4` medido só pelo nível B é *"o buraco central desta entrega"*,
e *"a faixa nova está na coluna errada"*. §12.3 conclui daí que o braço 2 dispara.

**O que a mesma entrega mede.** §7 portão 4: `339 897` coeficientes conferidos um a um entre A e B,
zero divergências. §7.1: mais `107 186 761` em lockstep em `p=11, m=4`, zero divergências, e
`T_A == T_B == 150 070 250`. §7.1 ponto 1, verbatim: *"Para `p` primo as duas rotas concordam
sempre"*. E os cinco pares medidos pelas **duas** colunas dão `T` idêntico:

| `(p,m)` | `T` nível A | `T` nível B | iguais? |
|---|---:|---:|:--:|
| `7, 5` | 258 962 256 | 258 962 256 | sim |
| `11, 4` | 150 070 250 | 150 070 250 | sim |
| `17, 3` | 11 319 552 | 11 319 552 | sim |
| `19, 3` | 22 223 160 | 22 223 160 | sim |
| `23, 3` | 70 665 936 | 70 665 936 | sim |

Reproduzi a mesma coincidência em código independente em mais sete pares (`## Contrato e
execução`). Não é coincidência empírica: é a fórmula de Legendre, que a §6.3 da própria entrega
deriva.

**Por que a conclusão não se sustenta como escrita.** §13, último item, afirma:
*"a igualdade testada é a composição de dois teoremas provados. Zero em mais primos testa
implementação e faixa, **não** uma questão matemática aberta."* Se isso é verdade — e é —, então
**nenhuma** das duas colunas testa matemática, e a distinção entre elas é sobre qual implementação
foi exercitada, não sobre qual carrega conteúdo aritmético. Rotular os `140,7e9` coeficientes do
nível B como *"sem conteúdo aritmético"* enquanto os `365,9e6` do nível A são *"lastro"* exige que
o nível A teste algo que o nível B não testa; §13 nega que exista esse algo, e o portão 4 mede que,
em base prima, não existe diferença nenhuma a testar.

O que a rejeição em base composta estabelece é mais estreito do que a entrega diz: que `v_b` (a
valoração `b`-ádica verdadeira) **não é** a expressão em somas de dígitos quando `b` é composto.
Isso é um fato sobre `v_b` fora do domínio da afirmação — o domínio é `p` primo. Não estabelece que
o valor produzido pelo nível B **dentro** do domínio seja de segunda classe.

**Efeito, e ele é o veredito.** §12.1 declara que o eixo *"a faixa que conta é a do nível A"* foi
*"decidido **depois** de medir o controle positivo 2"*. Esse eixo pós-hoc é o que separa
"braço 2 dispara" de "braço 2 não dispara": pela faixa medida (§9), `m=5` foi alcançado em `p=11` e
`p=13`, e `m=4` em `p=17`, `p=19` e `p=23` — todos primos novos, todos com diferença exata `0`.

**Menor conserto — e não envolve rodar nada.** Reescrever o escopo de quatro passagens — §1 (*"não
carrega primalidade"*), §9 (a rotulagem das duas linhas da tabela de anatomia e a leitura da razão
`384,54:1`), §13 (*"buraco central"*) e §15.1 (*"coluna errada"*) — para dizer o que o portão 4 e a
§6.3 sustentam: que o nível B **pressupõe** Legendre em vez de reexercitá-lo, e que o que falta em
`p=13, m=4` é um caminho de implementação independente, não o valor. E, feito isso, reafirmar o
veredito do braço 2 **pelo texto da `tarefa.md`** — que nomeia a fatoração real como *"a única rota
que carrega primalidade"* e portanto o sustenta por contrato — em vez de o sustentar pela alegação
de conteúdo, que é a que não passa. Não peço experimento novo e não escrevo a tese substituta:
aponto a contradição e as quatro passagens onde ela vive.

### Achado 2 — `menor` — o próprio programa publica o poder do controle positivo diluído por cinco linhas que não podiam rejeitar, e é o defeito que `OP-118` existe para pegar

Saída verbatim de §6.1: *"PODER DO CONTROLE (`OP-118`): **12 de 17** linhas de base composta
REJEITARAM"*, e a tabela de §3 repete `12/17`. A prosa logo abaixo corrige para *"12 de 12 linhas
com `m >= 2`"* e identifica as cinco restantes como `m=1` em potência de primo, onde os dois lados
são identicamente zero.

Confirmei a degenerescência em código independente: `b = 4, 8, 9, 25, 27` com `m=1` dão `T_A = 0`,
`T_B = 0` e diferença `0` nos dois níveis — **estruturalmente incapazes de rejeitar**. Incluí-las no
denominador do poder é exatamente o que `OP-118` mede, invertido: em vez de nulo sem poder entrando
como controle, é controle com poder sendo publicado como se tivesse menos.

**Menor conserto.** Uma linha: o programa deve imprimir o denominador sobre as linhas elegíveis
(`m >= 2`) e listar as inelegíveis à parte, e a tabela de §3 deve citar `12/12`.

### Achado 3 — `menor` — a medição de nível A mais cara da entrega não está no CSV, e a linha que está lá afirma o contrário

§7.1 reporta o lockstep em `p=11, m=4`: `107 186 761` coeficientes de fato fatorados, `954,2 s`,
`T_A = 150 070 250`. É **29,3%** de todo o lastro de nível A que §9 declara. No artefato:

```
p,m,coeficientes,T_medido,diferenca_exata,segundos,nivel,conferido_por_nivel_A
11,4,107186761,150070250,0,0.554,B (1 proc),nao
```

Uma única linha, nível `B`, e a coluna `conferido_por_nivel_A` diz `nao` — quando §7.1 mostra que
foi conferido um a um. Outros pontos com as duas colunas (`17,3` e `7,5`) têm **duas** linhas cada,
uma `A` e uma `B`; `11,4` tem só a `B`. Quem reconciliar §9 a partir do CSV fica `107 526 658`
coeficientes curto e encontra um campo que nega a medição.

A saída verbatim está colada em §7.1, então não é número sem lastro — mas é precisamente o padrão
que esta entrega critica em `T-065` (*"números publicados sem artefato"*, limite 11.4) reproduzido
dentro do próprio CSV, e as colunas `nivel` e `conferido_por_nivel_A` existem para carregar isso.

**Menor conserto.** Uma linha no CSV (`11,4,...,954.2,1.123e+05,A (literal),sim`) e corrigir
`conferido_por_nivel_A` na linha `B` existente.

## Explicação rival

**A rival mais barata para o achado da §1, e ela não foi excluída.** A entrega explica *"o nível B
concorda com a forma fechada em base composta"* por *"o nível B não carrega primalidade"*. A
explicação mais barata é outra, e a própria §6.3 a estabelece:
`W(x) = sum_i floor(x/b^i) = (x - s_b(x))/(b-1)` vale em qualquer base, logo a identidade
`T = forma fechada` **nunca dependeu de primalidade** — a primalidade entra só em *nomear*
`W(n)-W(k)-W(n-k)` como `v_p`, que é Legendre. Sob essa rival, a concordância do nível B em base
composta não diz nada sobre o nível B: diz que a identidade sob teste é a identidade de dígitos, e
que a rejeição do nível A em base composta mede `v_b !=` diferença de `W` fora do primo — um fato
sobre `v_b`, não sobre a identidade.

A entrega deriva a rival (§6.3) e conclui o oposto dela (§1). Por `revisor-critico.md` §6, rival
construída e não excluída é achado bloqueante, e é o achado 1.

**Rival testada e descartada.** Considerei que os zeros do nível A pudessem ser artefato da
recorrência aditiva de Pascal (§2, pergunta 2) — uma implementação que propagasse erro consistente
daria zero espúrio. Descartada: minha implementação independente reproduz `T` idêntico em 7 pares
com verificação cruzada da forma fechada em `Fraction`; e o portão 3 da entrega pegou um erro real
da tabela de expectativa do próprio executor (`v_2(C(10,5))`), o que demonstra que o portão podia
acusar.

**Gate de tautologia (`revisor-critico.md` §3), rodado.** Avaliei a forma fechada em `b` não-primo
pela definição natural (`v_b` verdadeira, nível A): **falha** em 12 de 12 linhas com `m>=2`,
verificado no meu código. O gate **passa**. Registro que ele passa pelo nível A e **não** passa pelo
nível B — que é o achado 1 visto do outro lado. Critério de morte automático do gate (polinômio de
grau baixo reproduzindo o alvo com resíduo relativo `< 1e-9`): **não disparou** nos pares medidos —
o termo `(p+1)/((p-1)(p^m+1))` vale `5,6e-4` em `p=7, m=4` e `3,1e-6` em `p=13, m=5`, e a comparação
é exata, não em ponto flutuante.

**Pergunta 9 (`AGENTS.md` §2.11), conferida.** Varri a entrega por afirmações de ausência sobre
fonte externa. Não há nenhuma: as referências externas (Kummer 1852, Legendre) são afirmações de
**presença**, atribuídas à auditoria `P-012` em §15.6. Nada a marcar.

## O que não caiu

**Praticamente tudo o que é medição, e é muito.**

1. **Os números.** Reproduzi 14 valores de `T` em código independente — 7 em base prima pelos dois
   níveis, 7 em base composta pelo nível A com as frações exatas — e **todos batem**. Reproduzi
   também a degenerescência das 5 linhas `m=1`. Não achei um único erro aritmético.
2. **A contabilidade.** `365 944 715` e `140 720 260 614` fecham exatamente a partir do CSV, do
   lockstep e do portão 4 (conta em `## Contrato e execução`). A razão `384,54` está certa. Nenhum
   número órfão.
3. **Braço 1 — não acionado, e sustentado.** Diferença exata `0` em todos os pares do nível A,
   comparados como `Fraction == Fraction`. Kummer não caiu em nenhum primo testado. Isto é
   resultado, e o parecer não o toca.
4. **O achado contra a própria entrega (§1) é real e foi reportado antes da interpretação**, como o
   papel manda. O controle positivo 2 não estava no bundle — foi o executor que o escreveu, e ele
   **derrubou a própria entrega**. O executor declara isso como limitação 3 em vez de esconder. É o
   comportamento que o fluxo existe para produzir, e o achado 1 não o retira: refina o que o
   controle estabelece, não nega que ele fosse necessário.
5. **A honestidade operacional.** A rodada interrompida de `p=13, m=4` é declarada como interrompida,
   sem medição parcial, com o defeito (*"o script só imprime o ponto quando ele termina"*) atribuído
   ao próprio executor. As três rodadas fora do default estão declaradas com comando. A concorrência
   de até 3 processos está declarada e as taxas afetadas rotuladas como piso. Os dois CSVs auxiliares
   fora da allowlist foram consolidados e removidos, e o ato está registrado — a outbox tem
   exatamente os 4 nomes do `MANIFESTO.md`, conferido.
6. **A predição de custo foi pré-registrada e a falha dela declarada.** O executor previu `~1/N`,
   mediu não-monotonicidade, e registra verbatim que *"cheguei a ler esses três pontos como taxa
   plana e estava errado"*. §10.1 rotula as próprias taxas como piso por contenção.
7. **A curva de custo e o teto** (§10.3) são o resultado que o braço 2 nomeia, e estão medidos, não
   extrapolados — os cinco pontos da tabela são tempos observados. O piso de `p=13, m=4` (`1,40 h`)
   é coerente com a rodada interrompida em `1,52 h` sem conclusão.
8. **O nível C** está declarado como cruzamento de implementação e não como rota independente, com
   `OP-149` citada. Correto.
9. **Nada promove `C-093`** e nada foi escrito em `obsidian/`. Conferido.

Nada disso é endosso: é o que sobreviveu à tentativa de derrubar.

## Menor conserto

O parecer deixa de ser bloqueante com **reescrita de escopo de quatro passagens, sem rodar nada**:

1. **§1, §9, §13 e §15.1** — trocar a afirmação *"o nível B não carrega primalidade / não é lastro
   aritmético"* pelo que o portão 4 e a §6.3 sustentam: o nível B **pressupõe** Legendre em vez de
   reexercitá-lo, e por isso o que falta em `p=13, m=4` é caminho de implementação independente, não
   valor. A razão `384,54:1` passa a ser lida como razão entre coeficientes reexercitados e
   coeficientes obtidos por teorema — não entre "com" e "sem" conteúdo aritmético;
2. **§12.3** — sustentar o veredito do braço 2 pelo texto da `tarefa.md`, que nomeia a fatoração
   real como *"a única rota que carrega primalidade"* e portanto o decide por contrato, retirando o
   eixo pós-hoc de §12.1 como fundamento do veredito (ele pode permanecer como observação);
3. **§6.1 e §3** — denominador do poder sobre as linhas elegíveis: `12/12`, com as 5 linhas `m=1`
   listadas à parte como estruturalmente inelegíveis;
4. **CSV** — acrescentar a linha `A (literal)` de `p=11, m=4` e corrigir `conferido_por_nivel_A` na
   linha `B`.

Os itens 3 e 4 são `menor` e não sustentam o bloqueio sozinhos. O bloqueio é o item 1.

## Oportunidades

- **`OP-125` recorreu, e agora tem a medição que faltava.** O critério de morte de `OP-125` pergunta
  se `PAPEIS.md` §9 contém qualificação que reconcilie `DESPERTAR.md` §1 com `revisor-critico.md`
  §10. **Contém, e ela não reconcilia: agrava.** §9 declara verbatim *"Montador != critico e
  montador != integrador **não** são impostas. É decisão declarada"* — mas a **mesma seção**, dois
  parágrafos acima, declara *"Um mesmo agente nunca ocupa dois papéis na mesma tarefa"*. A
  divergência é de 3 contra 1 (`DESPERTAR` §1, `PAPEIS` §9 tabela, `tarefas.js`) contra
  `revisor-critico.md` §10, **mais uma contradição interna dentro do próprio `PAPEIS.md` §9** que
  ninguém havia registrado. Não abro oportunidade nova: estendo `OP-125`, que é onde isso mora.
- **`OP-108` recorreu, medida em ato nesta rodada.** `revisao-critica.js criar` **não tem** flag
  `--ator`: a linha 130 escreve `origem` a partir de `--origem` e nada mais, enquanto a linha 47 lê
  `meta.ator` ao listar — campo que `criar` nunca grava. Passei `--ator agente-2` e ele foi ignorado
  em silêncio; corrigi `origem` à mão. `OP-139` já mede que o consumidor também não existe.
- **O que a extensão em `m` compra decai como `p^-m`, e a entrega mede só o lado do custo.** Todo o
  conteúdo não-trivial da forma fechada vive no termo `(p+1)/((p-1)(p^m+1))`: o resto é
  `m/2 - 1/2 - 1/(p-1)`, polinômio de grau 1 em `m`. O peso relativo desse termo cai como `p^-m`
  (`5,6e-4` em `p=7,m=4`; `3,1e-6` em `p=13,m=5`) enquanto o custo sobe como `~p^{3m}` (§10.3:
  `1,40 h` para `p=13,m=4`, `237 h` para `p=13,m=5`). A comparação exata preserva a detectabilidade,
  então isto **não** dispara o critério automático do gate de tautologia — mas significa que "faixa
  em `m`" mede avanço cada vez menor por unidade de custo, e a §10 mede o custo sem nunca medir o
  que ele compra. Vizinha de `OP-172`. **Registro como oportunidade e não como achado**, por
  `revisor-critico.md` §8: é risco futuro, não defeito da medição.
- **`OP-193` e `OP-194`** foram abertas nesta mesma rodada, encaminhadas de `PROP-T-067` porque
  `propor.js confirmar` só cria tarefas. Cobrem, respectivamente, a ambiguidade do rótulo *"coluna
  por fatoração real"* e a ambiguidade do braço 2 — e o achado 1 deste parecer é a medição mais forte
  que ambas já têm.
- **`OP-150` recorreu.** `propostas.md` registra as duas propostas de oportunidade como
  **"recusada"**, quando na verdade foram aceitas e encaminhadas para `OP-193` e `OP-194`. Um leitor
  futuro lerá rejeição onde houve admissão por outra porta. É exatamente o que `OP-150` mede.
