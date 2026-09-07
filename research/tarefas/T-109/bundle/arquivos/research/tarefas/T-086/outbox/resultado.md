---
id: RES-T-086
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-086
papel: agente-cientifico
ator: agente-2
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# T-086 — `carry = val // (p - 1)` como controle positivo de taxa BAIXA em p=7 e p=11, dentro do comparador de `verificacao-kummer-estendida.py`

Todo número deste documento vem de `outbox/codigo/verificacao-kummer-estendida.py`, rodado
na faixa de entrega, de `research/tarefas/T-086/outbox/codigo/` com:

```
python verificacao-kummer-estendida.py
```

A saída integral está em `outbox/tabelas/saida-verificacao.txt` (219 linhas). Os rótulos
entre colchetes — `[0]` a `[7]` — são as etiquetas da própria saída, e cada número abaixo
cita a linha em que aparece lá.

**Duas execuções, e a persistida é a segunda.** A primeira entrega rodou o programa em
2026-08-25 03:41. A devolução por defeito formal (evento `000010`) mandou consertar seis
pontos de **texto**, dois deles dentro do próprio programa — o `print` do confronto (`:148-149`)
e o rótulo da etapa `[6]` (`:193`) —, e texto que o programa imprime só se conserta
reexecutando. A segunda execução é de 2026-08-25 08:28. **Toda contagem saiu bit a bit
idêntica**; o que mudou foram as duas linhas de texto consertadas e os tempos de parede.
Diferença integral das duas saídas, por `diff`: 6 blocos, sendo 4 de tempo (`:12-14`, `:77`,
`:88`, `:213-214`) e 2 de texto (`:148-149`, `:193`). Nenhuma linha de contagem, denominador,
taxa, âncora ou veredito difere. A seção 9 traz os tempos da execução persistida e a seção
9.1 registra a divergência entre as duas.

---

## 1. Hipótese pré-registrada

- **Hipótese:** se o mutante de uma edição `carry = val // p` → `carry = val // (p - 1)` for
  colocado como controle dentro do comparador real de `T-064`, então ele acusará divergência
  contra o lado (A) em `p=7` e `p=11` com taxa estritamente positiva e abaixo de `0,01`,
  porque `val // (p - 1) >= val // p` no ramo `val >= p` propaga um carry maior sem alterar o
  ramo `else`, e a diferença só se materializa nos poucos dígitos em que o excesso muda a
  contagem no passo seguinte.
- **Predição:** ao rodar o comparador modificado na faixa `n` de 201 a 2000, todos os `k`,
  espera-se `13.320` divergências em `1.982.700` pares para `p=7` e `3.690` em `1.982.700`
  para `p=11` — as duas contagens que `RES-T-083` mediu e que `RC-T-083` conferiu
  aritmeticamente contra o denominador.
- **Critério de sucesso:** apoiada se as duas taxas caírem no intervalo aberto `(0; 0,01)`,
  o controle acusar divergência nos dois primos, e as contagens absolutas baterem com as duas
  herdadas sobre o mesmo denominador.
- **Critério de morte** (literal da tarefa): falha se a taxa em `p=7` **ou** `p=11` não ficar
  em `(0; 0,01)`, **ou** se o comparador não acusar divergência alguma em algum dos dois,
  **ou** se as contagens absolutas diferirem de `13.320` e `3.690` em `1.982.700`.
- **Rigor pretendido:** R2 — enumeração exaustiva e determinística sobre um domínio fechado,
  com ground truth independente, mas em dois primos e uma faixa só.

---

## 2. Aceite — o que foi conferido antes de tocar em dado

| item | como foi conferido | resultado |
|---|---|---|
| digest das fontes congeladas | `sha256sum` sobre os dois `.py` copiados no bundle | `e326f0f9…dec847` e `55a17bc4…1e1c8c`, **iguais** aos de `bundle/manifesto.md` |
| objetivo único | leitura de `bundle/tarefa.md` | um só: instalar o controle de taxa baixa no comparador |
| critério de morte | leitura do front matter de `bundle/tarefa.md` | presente, com três condições e limiar numérico |
| allowlist da outbox | leitura de `bundle/outbox/MANIFESTO.md` | quatro caminhos declarados; os quatro são os que esta entrega escreve |

**Um input não está acessível, e não bloqueou a tarefa.** Ver a seção 6.

---

## 3. O que foi feito ao comparador

A cópia partiu byte a byte do congelado de `T-064`
(`sha256 = e326f0f99bf7d15b1dc9a79b2d7518f84305ead8dcfc52ae261087fb81dec847`, conferido por
`sha256sum` logo após o `cp`). São **cinco** edições, todas declaradas no cabeçalho do próprio
arquivo e nenhuma tocando `val_p`, `val_p_por_divisao`, `val_de_inteiro`, as âncoras ou a sonda:

| edição | o que faz |
|---|---|
| `T-086/a` | acrescenta `mut_carry_pm1` — o laço com a única edição `carry = val // p` → `carry = val // (p - 1)` no ramo `val >= p`. Função nova; não substitui nenhuma existente |
| `T-086/b` | `passada_principal` conta, só em `PRIMOS_CONTROLE_BAIXO = [7, 11]`, divergências contra o lado (A), saídas distintas, denominador e menor par divergente |
| `T-086/c` | acrescenta a etapa `[3c]` e o veredito `[5b]` do critério de morte de `T-086`. O veredito `[5]` de `T-064` fica intacto |
| `T-086/d` | `etapa_nao_comparavel` declara `FONTE AUSENTE DO BUNDLE` em vez de levantar `FileNotFoundError` — ver seção 6 |
| `T-086/e` | mede o **sentido** de cada divergência e a concordância de suporte — ver seção 7 |

**O mutante é o `E10` do catálogo de `T-083`** (`enumeracao-mutantes.py` linhas 432-433,
`("E10", "carry", "carry = val // (p - 1)", 1, _mk_carry(lambda v, p: v // (p - 1), E0), …)`).
A transcrição para o laço explícito preserva as duas metades: `cf = val // (p - 1)` no ramo
`val >= p`, `ef = 0` no ramo `else`. Isto é **leitura** do fonte congelado, conferida contra a
fábrica `_mk_carry` (linhas 256-268) — não é execução de `enumeracao-mutantes.py`, que esta
rodada não rodou.

### Por que só `p=7` e `p=11`, e não os cinco

Além de ser o que a tarefa pede: em `p=2` vale `val // (p - 1) = val // 1 = val`, e o carry
não decresce — **o laço mutado não termina**. O programa confere a cota de terminação no
próprio output, por primo, iterando o ponto fixo de
`carry_{i+1} = (2(p-1) + carry_i) // (p - 1)`:

```
p = 7  carry maximo do laco mutado converge para 2 (finito) -> termina
p = 11 carry maximo do laco mutado converge para 2 (finito) -> termina
```

(`saida-verificacao.txt:126-127`.)

---

## 4. Ground truth — o programa se verifica antes de produzir

Preservado inteiro de `T-064` e **rodado nesta máquina**:

- **14 âncoras**, cada uma com o esperado vindo da **fatoração declarada** e não de nenhum dos
  dois lados; o programa confere que a fatoração reconstrói o binomial. Veredito:
  `veredito das ancoras: TODAS OK` (`saida-verificacao.txt:50`).
- **`[0b]`**: as duas vias do lado (A) — `math.comb` compartilhado entre os cinco primos, e
  `math.comb` reconstruído por primo — dão a **mesma** soma de controle, `12163`
  (`saida-verificacao.txt:14`). A escolha é de custo, não de método.
- **Denominador recomputado pelo próprio programa**:
  `sum_{n=201}^{2000}(n+1) = (202 + 2001) × 1800 / 2 = 1.982.700` por primo, `9.913.500` nos
  cinco (`saida-verificacao.txt:6-7`), e a passada confere que os pares efetivamente
  comparados batem: `CONFERE` (`saida-verificacao.txt:160`).

---

## 5. Resultado

### 5.1 O baseline de `T-064` sobrevive intacto

| quantidade | `T-064` (herdado) | `T-086` (medido nesta rodada) | linha |
|---|---|---|---|
| pares comparados, cinco primos | 9.913.500 | **9.913.500** | `:159` |
| divergências do laço original `val_p` contra o lado (A) | 0 | **0** | `:159` |
| candidatos aptos na sonda `n` 201-400 | 2 | **2** | `:78` |
| controle positivo escolhido | `val = rx + ry` | **`val = rx + ry`** | `:80` |
| âncoras | 14, todas OK | **14, todas OK** | `:50` |

Nenhuma das cinco edições deslocou um número do baseline **de `[0b]` a `[5]`**.

Ressalva: a edição `T-086/d` deslocou sim a etapa `[6]`, que é o certificado de que `val_p`
transcreve `12_kummer_single_carry.py`. Como as seis fontes de `legacy/labs_archive/` não
estão no bundle, a linha `val_p` desta tabela vale contra a **cópia congelada no bundle** de
`T-064`, e **não** contra o arquivo legado. Ver a seção 6.

### 5.2 O controle de taxa baixa — contagem, denominador e taxa separados

Todos de `[3c]`, `saida-verificacao.txt:129-131`. A taxa é a **razão** `divergências ÷ pares`;
a divergência é **contagem absoluta**; o denominador é o número de pares `(n,k)` daquele primo.

| `p` | divergências (contagem) | pares (denominador) | taxa (razão) | em `(0; 0,01)` |
|---|---|---|---|---|
| 7 | **13.320** | 1.982.700 | **0,006718** | SIM |
| 11 | **3.690** | 1.982.700 | **0,001861** | SIM |

As taxas são recomputáveis das duas colunas anteriores com os mesmos algarismos:
`13320 / 1982700 = 0,006718111…` → `0,006718`; `3690 / 1982700 = 0,001861098…` → `0,001861`.

**Não degenerado**, pelas duas propriedades que `T-064` exige de um controle
(`saida-verificacao.txt:133-138`):

| `p` | saídas distintas | distribuição do mutante | menor par divergente |
|---|---|---|---|
| 7 | 4 | `v=0:411581 v=1:706132 v=2:612747 v=3:252240` | `(n=243, k=6)`: divisão = 1, mutante = 2 |
| 11 | 4 | `v=0:425868 v=1:771965 v=2:602497 v=3:182370` | `(n=240, k=10)`: divisão = 1, mutante = 2 |

### 5.3 Confronto com a medição herdada

`saida-verificacao.txt:150-151`:

| `p` | `RES-T-083` mediu (única execução anterior) | `T-086` mediu | |
|---|---|---|---|
| 7 | 13.320 de 1.982.700 | 13.320 de 1.982.700 | **CONFERE** |
| 11 | 3.690 de 1.982.700 | 3.690 de 1.982.700 | **CONFERE** |

Primeira reprodução independente da contagem e do denominador, em programa diferente.
O bundle desta tarefa carrega de `T-083` apenas `outbox/enumeracao-mutantes.py`
(`bundle/manifesto.md:43`), sem o `resultado.md` daquela tarefa: plataforma e ambiente da
execução anterior não estão registrados aqui, então nada se afirma sobre a máquina.

### 5.4 Contraste com o controle de erro grosseiro, nos mesmos dois primos

Os dois controles convivem no mesmo programa e na mesma faixa, o que permite a comparação
justa que a seção 7.2 de `T-064` não tinha (`[3]` em `:100` e `:103`, `[3c]` em `:129-131`):

| `p` | grosseiro `val = rx + ry` | baixo `carry = val // (p-1)` | razão |
|---|---|---|---|
| 7 | 227.143 de 1.982.700 = 0,114562 | 13.320 de 1.982.700 = 0,006718 | 17,05× |
| 11 | 154.880 de 1.982.700 = 0,078115 | 3.690 de 1.982.700 = 0,001861 | 41,97× |

As quatro taxas são recomputáveis das contagens: `227143/1982700 = 0,1145626…`,
`154880/1982700 = 0,0781157…`, e as razões, das taxas: `0,114562/0,006718 = 17,053…`,
`0,078115/0,001861 = 41,974…`.

### 5.5 Veredito do critério de morte, aplicado literalmente

`[5b]`, `saida-verificacao.txt:181-187`:

| condição do enunciado | disparou? |
|---|---|
| (i) taxa em `p=7` ou `p=11` fora de `(0; 0,01)` | não |
| (ii) o comparador não acusar divergência alguma em algum dos dois | não |
| (iii) contagens absolutas diferirem de 13.320 e 3.690 em 1.982.700 | não |

**ESTADO DE EXECUÇÃO: `passou`. RIGOR ALCANÇADO: R2.**

`passou` significa **apenas** que a execução satisfez o critério pré-registrado. Não é
hipótese provada e não é claim confirmado. **Nenhum claim é promovido por esta entrega.**

---

## 6. Limite encontrado, e por que não bloqueou a tarefa

**O bundle de `T-086` não traz `legacy/labs_archive/`.** Medido: `ls bundle/arquivos/legacy/`
devolve só `brain`, e `find bundle/arquivos -name "12_kummer*" -o -name "*labs_archive*"`
devolve zero linhas.

A etapa `[6]` do comparador de `T-064` (`etapa_nao_comparavel`) abre os seis scripts `12_…` a
`17_…` daquele diretório para recomputar sha256 e extrair o bloco do laço. Sem `T-086/d`, o
programa levantaria `FileNotFoundError` **depois** de já ter impresso todas as medições — a
rodada terminaria em traceback e estado `erro`.

**Não bloqueei a tarefa** porque o input ausente não alimenta nenhum número de `[0b]` a
`[5b]`: `[6]` é uma auditoria de procedência dos scripts legados, e o objeto desta tarefa é o
comparador, que veio inteiro no bundle. Bloquear aqui gastaria uma rodada sem destravar nada
mensurável. O que se perde está declarado no próprio output (`saida-verificacao.txt:193-208`):
**6 de 6 fontes ausentes, etapa `[6]` não remedida nesta rodada.** A proposta de oportunidade
correspondente está em `outbox/propostas.md`.

Observação sobre o caminho: `EXPERIMENTS` é resolvido como
`dirname(__file__)/../bundle/arquivos/legacy/labs_archive/…`. A instrução manda entregar o
script em `outbox/codigo/`, um nível mais fundo que a outbox de `T-064` — então mesmo que o
`labs_archive` estivesse no bundle, o caminho relativo não o alcançaria. Isto é **leitura** do
fonte mais o caminho impresso pelo programa, não um teste do caso contrafactual.

---

## 7. Anomalia — reportada antes de interpretada

**O que era esperado:** um mutante que diverge em ~0,7 % dos pares deveria, a princípio,
divergir nos dois sentidos e ocasionalmente discordar do lado (A) sobre o predicado grosseiro
"algum carry disparou" (`v > 0`).

**O que foi observado** (`[3c]`, `saida-verificacao.txt:143-145`):

| `p` | mutante sobe | mutante desce | discordam em `v > 0` |
|---|---|---|---|
| 7 | **13.320** | **0** | **0** |
| 11 | **3.690** | **0** | **0** |

`sobe + desce` reproduz a coluna de divergências das duas linhas: `13320 + 0 = 13320`,
`3690 + 0 = 3690`.

**Por que é estranho:** a divergência é **estritamente unilateral** — o mutante nunca
subestima — e o suporte é **idêntico** ao do lado (A) em 1.982.700 pares nos dois primos. Isto
tem consequência para o próprio instrumento: **um comparador que aferisse só o predicado
`v > 0` seria cego a este mutante em 100 % dos pares.** O poder medido aqui é do comparador
que compara **o valor**, não do que compara o suporte. A distribuição de `[3c]` contra a de
`[4b]` mostra a mesma coisa em `p=7`: `v=0` vale `411581` nos dois, e a massa migra de `v=1`
(`711652 → 706132`) e `v=2` (`615657 → 612747`) para `v=3` (`243810 → 252240`), com
`5520 + 2910 = 8430` de saldo líquido contra 13.320 divergências — sinal de que parte dos
pares sobe mais de um degrau ou sobe a partir de níveis diferentes.

**O teste que distingue bug de fenômeno:** se fosse bug de transcrição do mutante, o mecanismo
aritmético não teria por que ser monótono. Como `val // (p-1) >= val // p` para `val >= 0` e
`p >= 2`, o carry mutado domina o original em todo dígito, e por indução a contagem mutada
domina a original — logo `desce = 0` é **predição** do mecanismo, não coincidência, e
`discordam em v > 0 = 0` segue de `{v_verdadeiro > 0} ⊆ {v_mutante > 0}` mais a igualdade das
duas contagens de `v=0`. Os três números medidos são o teste, e ele passou nos três. **Não
afirmo o argumento indutivo como demonstrado**: ele é a leitura que o dado sustenta, e a
medição é o que a entrega registra.

Esta anomalia **não** altera o veredito de 5.5 — as três condições do critério de morte são
sobre contagem e taxa, e nenhuma delas envolve o sentido da divergência.

---

## 8. Controles obrigatórios — aplicabilidade declarada

Os controles de `§4` do papel (shuffle, jitter, sensibilidade a binning; ≥20 seeds; variação
de parâmetros para constante numérica) **não se aplicam** a esta medição, e a razão é
declarada em vez de omitida: não há medição de dependência, não há dado sintético, aleatório
ou simulado, e não há constante numérica. `13.320` e `3.690` são contagens exatas de uma
enumeração determinística e exaustiva de um domínio fechado e finito — 1.982.700 pares `(n,k)`
por primo, sem amostragem e sem seed. Rodar duas vezes dá o mesmo inteiro por construção; a
variabilidade que aqueles controles medem não existe aqui.

O que **substitui** o controle, e foi feito: ground truth independente (14 âncoras contra
fatoração declarada, `:50`), denominador recomputado pelo programa (`:6-7`, `:160`),
conferência de que partilhar `math.comb` entre os cinco primos não altera o valor (`:14`) — é
controle de cache, e não segunda via —, e reprodução exata contra um programa diferente
(`:150-151`).

---

## 9. Benchmark e ambiente

| item | valor | fonte |
|---|---|---|
| interpretador | Python 3.14.7 | `:3` |
| plataforma | `win32` | `:4` |
| entrada | `p ∈ {2,3,5,7,11}`, `n` de 201 a 2000, todos os `k` | `:5` |
| seed | não há — enumeração exaustiva determinística | — |
| programa inteiro | **72,04 s** (1,20 min) | `:213` |
| passada principal | **71,05 s** | `:88` |
| sonda dos 4 candidatos (`n` 201-400) | 0,919 s | `:77` |
| método | `time.perf_counter()` em volta dos trechos | `:215` |

Nenhuma conclusão de desempenho é extraída daqui. O próprio programa imprime, em `:218-219`,
o aviso de que a comparação com `T-064` não é justa: outra máquina, outro interpretador, e um
contador a mais na mesma passada (o de `[3c]`, ativo em 2 dos 5 primos).

### 9.1 Anomalia de tempo entre as duas execuções — reportada antes de interpretada

**Esperado:** o mesmo programa, na mesma máquina, sobre uma enumeração determinística e
exaustiva, com as únicas edições sendo duas cadeias de texto em `print`, deveria levar
aproximadamente o mesmo tempo.

**Observado:** a passada principal caiu de **156,46 s** (execução 1, 03:41) para **71,05 s**
(execução 2, 08:28) — fator **2,20×** — sem que uma única contagem mudasse. O custo relativo
de `[0b]` também se moveu, de `2,94×` para `3,67×`, sobre tempos absolutos de ordem `1e-2 s`.

**Por que é estranho:** a seção 9 da primeira entrega atribuía a lentidão a três causas
simultâneas — outra máquina, outro interpretador, um contador a mais. **Duas dessas três não
mudaram entre as execuções 1 e 2**, e a terceira também não: o contador de `[3c]` está ativo
nas duas. Logo nenhuma das três explica o fator 2,20×, e a explicação que a primeira entrega
deu para a distância até os `71,32 s` de `T-064` **não se sustenta**: a execução 2 chegou a
`71,05 s`, a `0,4 %` de `T-064`, com o contador extra ligado.

**O teste que distingue artefato de fenômeno:** rodar o mesmo binário `N ≥ 5` vezes, com e sem
carga concorrente declarada na máquina, registrando `⟨t⟩ ± σ` mais mín. e máx. A hipótese mais
simples é **contenção de CPU na execução 1** (outras agendas do fluxo rodando ao mesmo
tempo), e não propriedade do programa. **Esta rodada não fez esse teste** — está fora do
escopo de uma devolução por defeito formal, que proíbe medição nova. Fica proposto em
`outbox/propostas.md`.

**O que a anomalia não toca:** nenhum número de `[0b]` a `[5b]`. As contagens, os
denominadores, as taxas, as 14 âncoras e os três vereditos do critério de morte são
idênticos nas duas execuções.

---

## 10. Limitações e o que ficou fora do escopo

1. **Dois primos, uma faixa.** A existência de um alvo de taxa baixa que o comparador acusa
   está medida em `p=7` e `p=11`, em `n ∈ [201, 2000]`. Nada aqui vale para `p=2`, `p=3`,
   `p=5`, nem para outra faixa. A distinção importa: o comparador é igualdade exata inteiro
   contra inteiro sobre enumeração exaustiva, menor taxa detectável `1/1.982.700 = 5,044e-7`,
   sem faixa cega — logo `0,006718` mede a **raridade do mutante**, e não a sensibilidade do
   instrumento.
2. **`p=2` está fora por terminação, não por escolha.** O laço mutado não termina lá. Isso é
   uma propriedade **deste** mutante, e não evidência sobre a existência de controle de taxa
   baixa em `p=2` — questão que `T-083` mediu e cujo resultado permanece bloqueado.
3. **A escolha do mutante é herdada.** `E10` veio do catálogo de `T-083` por leitura, via a
   contagem que `RES-T-083` mediu e que `RC-T-083` conferiu aritmeticamente contra o
   denominador. Esta rodada **não** remediu o catálogo dos 66 mutantes e não roda
   `enumeracao-mutantes.py`.
4. **A etapa `[6]` não foi remedida** — seção 6.
5. **O controle escolhido em `[3]` continua sendo o de erro grosseiro.** `T-086` acrescenta o
   de taxa baixa em paralelo; não substitui a lógica de escolha de `T-064`, que segue pedindo
   as duas propriedades **nos cinco primos** e por isso nunca elegeria `E10`.
6. **Nada foi escrito em `legacy/`.** Os quatro caminhos escritos são exatamente os quatro da
   allowlist de `bundle/outbox/MANIFESTO.md`. Medido nesta reentrega por
   `find outbox -type f | sort`, que devolve exatamente esses quatro. Na versão devolvida
   havia um quinto arquivo, `outbox/codigo/__pycache__/verificacao-kummer-estendida.cpython-314.pyc`
   (49.929 B, `2026-08-25 00:44`), bytecode gerado pelo interpretador e **fora** da allowlist,
   que contradizia esta mesma afirmação. Foi removido nesta passada; é artefato regenerável e
   nenhum número depende dele.
7. **Nenhum claim promovido, nenhum documento de linguagem definitiva criado.** O julgamento
   de mérito é do `revisor-critico`.
8. **`T-064` seção 7.2 não foi editada.** Esta entrega mede o que permite reescrevê-la; quem
   decide se e como reescrever não é este papel.

---

## 11. Reentrega após a devolução por defeito formal (evento `000010`)

A devolução de `agente-3` parou no item 5 (consistência) e no item 7 (linguagem
epistemológica) do rito, **sem reabrir o mérito**, e listou seis defeitos de texto. Nenhuma
medição nova foi feita. O que mudou, um por um:

Os números de linha da coluna «onde estava» são os da versão **devolvida** (os que o evento
`000010` cita); os da coluna seguinte, quando aparecem, são os do arquivo **entregue agora**.

| # | onde estava | o que dizia | o que passa a dizer |
|---|---|---|---|
| 1 | `resultado.md` §1 (predição), §5.3 (cabeçalho da coluna), §10 item 3; `codigo/…py:109` (comentário) e `:747` (`print`), que gera `saida-verificacao.txt:148-149` | «as duas contagens que `RC-T-083` **reproduziu executando** `enumeracao-mutantes.py`» | «medidas por `RES-T-083` e **conferidas aritmeticamente** por `RC-T-083`». `RC-T-083:31` abre a tabela com «Recomputei, do próprio documento, e bate» — não executou |
| 2 | `resultado.md` §5.3 | «em programa diferente **e máquina diferente**» | «Primeira reprodução independente da contagem e do denominador, em programa diferente», mais a razão: o bundle traz de `T-083` só `enumeracao-mutantes.py` (`bundle/manifesto.md:43`), sem plataforma nem ambiente registrados |
| 3 | `resultado.md` §10 item 1 | «**O poder** de taxa baixa está medido em `p=7` e `p=11`» | «**A existência de um alvo** de taxa baixa que o comparador acusa está medida…», com a razão: menor taxa detectável `1/1.982.700 = 5,044e-7`, sem faixa cega, logo `0,006718` mede a raridade do mutante e não a sensibilidade do instrumento |
| 4 | `resultado.md` §8 | «duas vias **independentes** do lado (A) com soma de controle idêntica» | «conferência de que partilhar `math.comb` entre os cinco primos não altera o valor (`:14`) — é controle de cache, e não segunda via», que é o que `saida-verificacao.txt:14` e o §4 desta entrega já diziam |
| 5 | `resultado.md` §5.1 | «Nenhuma das cinco edições deslocou um número do baseline» | a mesma frase restrita a «de `[0b]` a `[5]`», mais a ressalva de que `T-086/d` deslocou `[6]`, e de que a linha `val_p` vale contra a cópia congelada no bundle e **não** contra o arquivo legado |
| 6 | `codigo/…py:588`, que gera `saida-verificacao.txt:193` | cabeçalho «`[6] NAO COMPARADO -- remedido neste programa`» contra as 6 linhas seguintes dizendo «6 de 6 fontes ausentes» | «`[6] ETAPA TENTADA; 6 FONTES AUSENTES; NAO REMEDIDA NESTA RODADA`». O rótulo passou a ser **apurado antes** de imprimir, contando as fontes ausentes, em vez de ser literal — assim não volta a contradizer as linhas seguintes se o bundle mudar |

### 11.1 Um sétimo defeito, achado ao consertar os seis e não pedido pela devolução

O cabeçalho do programa declarava «EDICOES DE T-086 … **Sao quatro**» e listava `T-086/a` a
`T-086/d`, enquanto o código traz também `T-086/e` — a medição de sentido da divergência,
que é a seção 7 desta entrega — e a tabela do §3 aqui sempre disse **cinco**. Medido por
`grep -n "T-086/e" outbox/codigo/verificacao-kummer-estendida.py` sobre o arquivo entregue,
que devolve quatro linhas: `:69` (a entrada nova do cabeçalho), `:530`, `:568` e `:748`.
Corrigido para «Sao CINCO» (`:50`) com a entrada `(T-086/e)` acrescentada à lista do
cabeçalho (`:69-71`). É a
mesma classe de inconsistência que motivou a devolução, e por isso entrou nesta passada.

### 11.2 O que a reexecução custou, e o que ela não mexeu

Dois dos seis defeitos vivem em `print` do programa, e texto impresso só se conserta
reexecutando — `saida-verificacao.txt` é stdout persistido, não documento editável. O
programa rodou uma segunda vez (2026-08-25 08:28). **Nenhuma contagem mudou.** A comparação
integral das duas saídas está na seção 9.1, junto com a anomalia de tempo de parede que ela
revelou e que esta rodada reporta sem investigar.

Nada foi escrito fora da allowlist de `bundle/outbox/MANIFESTO.md`, nada foi escrito em
`legacy/`, nenhum claim foi promovido, e o mérito continua sendo do `revisor-critico`.

