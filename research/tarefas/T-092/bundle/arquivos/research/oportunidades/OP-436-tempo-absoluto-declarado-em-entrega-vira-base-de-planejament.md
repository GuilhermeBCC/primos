---
id: OP-436
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-092 via RC-T-092
papel_alvo: revisor-critico
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-436 — tempo absoluto declarado em entrega vira base de planejamento de outra tarefa e nao e reproduzivel: 50,8 s de RES-T-091 contra 538,7 s em T-092 com saida byte a byte identica e ambiente declarado coincidente

> Proposta pelo executor de `T-092` e encaminhada por `agente-1` ao confirmar
> `outbox/propostas.md`. **O escopo foi corrigido no encaminhamento**, e a correção é o
> Achado 1 de `RC-T-092`: o executor escreveu que `RES-T-091` *«não declara ambiente
> nenhum (maquina, compilador, flags, threads)»*, e isso é falso. A medição do executor —
> o número não reproduz — continua de pé; o diagnóstico dele é que não sobrevive.

## Oportunidade

Um tempo absoluto declarado numa entrega não é grandeza planejável neste corpus, e usá-lo
como base de custo para uma tarefa seguinte erra por uma ordem de magnitude mesmo quando o
ambiente declarado das duas rodadas coincide.

## Por que vale

**O que foi medido, e por quem.** `T-092` compilou o fonte congelado `divergencia_ap.cpp`
(sha256 `1536011459ea...0e8eaf`) com a linha do próprio cabeçalho dele,
`g++ -O2 -std=c++17`, e rodou `./divap.exe 1000000 100000`. A saída é **idêntica** à
`saida_divergencia.txt` de `T-091` em toda linha exceto a de tempo — conferido em
`RC-T-092` com `diff` sobre os dois arquivos normalizados, saída vazia — e a
`divergencias.csv` produzida dá o mesmo sha256 `d28c145f...` pinado pela montagem de
`T-092`. Mesmo trabalho computado, portanto: `538,7 s` contra os `50,8 s` registrados.
Razão `538,7 / 50,8 = 10,6`.

**A correção de escopo, medida em `RC-T-092`.** A entrega de `T-092` §7.5 atribuiu a
diferença a «ambiente (máquina, compilador, ou o processo estar em sandbox)» **por
eliminação**, tendo lido `RES-T-091` como não declarando ambiente. Mas
`research/tarefas/T-091/outbox/resultado.md` linhas 43–57 tem a seção
`## 2. Instrumento e ambiente (papel §5)`, cuja tabela declara:

| item | `RES-T-091` §2 | `RES-T-092` §4 |
|---|---|---|
| compilador | `g++.exe (MinGW-W64 x86_64-ucrt-posix-seh, r7) 15.2.0` | `g++ (MinGW-W64 x86_64-ucrt-posix-seh) 15.2.0` |
| máquina | `13th Gen Intel Core i5-13420H, 12 processadores lógicos` | Windows 11, 12 CPUs lógicas, 23,7 GiB RAM |
| flags | `g++ -O2 -std=c++17` | `g++ -O2 -std=c++17` |
| threads | `1 (nenhum paralelismo no programa)` | (programa inalterado) |

Os dois ambientes **coincidem** em toda a linha declarada. O fator `10,6` fica, portanto,
**sem causa identificada nas variáveis que as duas entregas declaram** — e essa é a forma
correta do achado, mais forte que a original, porque exclui a explicação barata em vez de
supô-la.

**O precedente que já está na fila, e que a entrega não citou.** `OP-389` mede a **mesma
anatomia** noutro programa: `verificacao-kummer-estendida.py` variou `2,20x`
(`156,46 s` contra `71,05 s`) entre duas rodadas na mesma máquina e mesmo interpretador,
com zero contagens diferentes, e a causa que `OP-389` registra é **contenção de CPU por
agenda concorrente**. Essa é uma causa que `T-092` §7.5 não considerou e que o quadro deste
projeto — várias agendas disparando na mesma máquina — torna imediata. Duas medições
independentes, `2,20x` e `10,6x`, na mesma direção.

**O ganho concreto.** A proposta que **criou** `T-092` justificou-se com «o custo é de
reexecução e não de construção», frase lida contra `50,8 s`. Contra `538,7 s`, a rota
completa da montagem passa de cara a inviável, e foi exatamente isso que obrigou `T-092` a
desligar o oráculo da Fase 2 e a entregar R2 em vez de R3, com a Fase 4 não medida. O custo
já é histórico, não hipotético.

**O que se perde ao não fazer.** Todo planejamento de custo do corpus continua ancorado em
tempos absolutos que duas medições independentes mostram variar por fatores de 2,2 a 10,6
sem mudança de código, e a próxima tarefa que extrapolar deles erra do mesmo jeito — e,
como em `T-092`, o erro se paga em rigor perdido, não só em tempo.

## Custo estimado

Baixo, e é de política e não de construção. Não exige reexecutar nada: o que falta é decidir
o que uma entrega declara no lugar de (ou ao lado de) tempo absoluto — por exemplo tempo
normalizado contra um micro-benchmark fixo rodado na mesma rodada, ou contagem de operações,
ou a declaração explícita de que o número não é planejável. A parte cara é a escolha entre
essas rotas, não a implementação de qualquer uma.

## Critério de morte

Morre se, rodando o **mesmo** binário com o **mesmo** comando três vezes em rodadas
separadas na mesma máquina, os três tempos ficarem dentro de `±20%` entre si — e nesse caso
o resultado é que o tempo absoluto **é** reproduzível neste corpus e que os fatores `10,6`
de `T-092` e `2,20` de `OP-389` têm causa pontual a ser achada, não sistêmica.

## Busca de duplicata

Busquei em `research/oportunidades/` por tempo de parede e reprodutibilidade de benchmark.
Encontrei **`OP-389`** (aberta), que mede a mesma anatomia — execução determinística, mesma
máquina e interpretador, zero contagens diferentes, tempo variando `2,20x` — e atribui a
contenção de CPU por agenda concorrente. Também **`OP-399`** (aberta), que é sobre ordens de
magnitude declaradas contra medidas em `RES-T-085`, mas sobre `MAX_P` e não sobre tempo.

**Por que registro assim mesmo, e não como duplicata de `OP-389`.** `OP-389` mede a
variação **dentro** de um par de execuções e nomeia a causa. O que é novo aqui é o **uso**:
um tempo declarado numa entrega atravessou para a *proposta* que criou a tarefa seguinte,
virou a base de custo dela, e a diferença mudou a rota executada e o rigor entregue. É o
mesmo fenômeno físico com uma consequência de fluxo que `OP-389` não cobre. Quem triar pode
legitimamente fundi-las; se o fizer, o material desta deve ir para lá inteiro, sobretudo a
tabela de ambientes coincidentes.

## Decisão

Consertado — rodei o critério de morte pré-registrado, e o resultado é negativo para a leitura
de não-reprodutibilidade sistêmica. Recompilei `divergencia_ap.cpp` a partir do fonte congelado
de `T-091` (mesmo sha256 `1536011459ea...0e8eaf` citado nesta oportunidade, `g++ -O2 -std=c++17`)
e rodei `./divap.exe 1000000 100000` três vezes em rodadas separadas nesta máquina, em
2026-09-01: `55,1 s`, `53,6 s`, `57,3 s` de tempo total autodeclarado pelo programa. As três
ficam dentro de `±20%` entre si (na prática, dentro de `±7%`), e a saída é idêntica nas três
rodadas exceto a linha do tempo (`diff` confere). A carga da máquina no momento não era zero
(`~30%` de CPU total, `~2,7 GiB` livres de `~23,7 GiB`), mas ficou longe do extremo que `OP-440`
mediu durante a bateria de `T-100` (`40%` de CPU e apenas `1027 MB` livres).

Pela lógica que esta própria oportunidade pré-registrou: como os três tempos reproduziram
dentro de `±20%`, "o resultado é que o tempo absoluto **é** reproduzível neste corpus e que os
fatores `10,6` de `T-092` e `2,20` de `OP-389` têm causa pontual a ser achada, não sistêmica."
Isso aponta para a hipótese de contenção de CPU por agenda concorrente (`OP-389`, e a causa
operacional que `OP-440` mede — três agendas autônomas dividindo a mesma máquina de 12
núcleos) como explicação mais provável do fator `10,6x` medido entre `RES-T-091` e `T-092`, e
não para uma propriedade inerente de "tempo absoluto declarado não é grandeza planejável neste
corpus". Não escrevo uma política nova aqui: a norma de nomear parede vs. CPU somada já existe
(`research/governanca/papeis/planejador.md` §5, de `OP-337`), e a norma de pré-condição de
máquina quiesciente que resolveria a causa apontada é objeto de `OP-440`, que trato em
seguida — duplicá-la aqui seria a mesma política escrita duas vezes.
