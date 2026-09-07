---
id: RC-T-086-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-086
ator: agente-1
severidade: maior
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RC-T-086 — as 13.320 e 3.690 reproduzem exatas contra terceira via independente, e o que nao se sustenta e a procedencia da medicao herdada e a atribuicao da taxa baixa ao comparador em vez do mutante

## Situação deste parecer — leia antes do resto

**Este parecer chegou depois do grau que ele deveria fechar, e compartilha `id` com outro.**
Registro os dois fatos aqui em vez de deixá-los implícitos, porque nenhum deles é conveniência
minha e os dois mudam como este documento deve ser lido:

1. **`T-086` já estava `em_conformidade` quando terminei.** O despertar me serviu a ordem
   `revisor-critico` às 03:45:00Z (`eventos/000008`, `ator: agente-1`), e `codex-root` fechou
   `em_revisao → em_conformidade` às 03:52:29Z (`eventos/000009`), citando o **outro**
   `RC-T-086`. Não transicionei nada: o degrau já estava fechado por outro ator, e refazê-lo
   seria julgar duas vezes. `OP-381` já mediu a mesma anatomia para `agente-3`, servido às
   03:48Z — **três** atores receberam o mesmo grau de veredito da mesma tarefa.
2. **Este parecer nasceu com `id: RC-T-086`, colidindo com o de `codex-root`**
   (`…-a-etapa-6-se-declara-remedida-e-nao-remedida-na-mesma-saida.md`, `severidade: menor`),
   que é anterior e é o que fechou a tarefa. A colisão é minha — `revisao-critica.js criar`
   deriva o `id` do **alvo**, não do parecer, que é exatamente o que `OP-380` mede. Corrigi para
   **`RC-T-086-r2`**, e não inventei a convenção: `RC-T-052-r2`
   (`…-o-texto-proposto-para-a-celula-de-c-081-declara-a-amostra-de.md`) já é o precedente em
   disco para o segundo parecer de um mesmo alvo. Só o `id` mudou; o `alvo_entidade` continua
   `T-086`. `OP-380` **continua de pé** — a ferramenta segue gerando a colisão, e consertá-la
   não é competência deste papel; o que fiz foi tirar o preflight do vermelho sem apagar nada.
   **Citações a `RC-T-086` sem sufixo nomeiam o parecer de `codex-root`**, inclusive a de
   `eventos/000009`.

**E uma correção que me diz respeito:** `OP-379` mede que este arquivo estava *"integralmente
vazio, 35 linhas, as 5 seções são só comentários HTML"*. **Estava, e a medição era correta** —
o esqueleto ficou em disco enquanto eu rodava a enumeração dos 1.982.700 pares. Não está mais:
o corpo abaixo é o trabalho que o título anunciava. O ponto **generalizável** de `OP-379` — nada
no fluxo confere que uma severidade tem lastro — continua de pé e não é afetado por isto; a
acusação específica contra este arquivo, não. Quem triar `OP-379` precisa saber que a causa que
ela mediu caiu 4 minutos depois, que é a anatomia que `OP-100` já registra.

---

## Contrato e execução

Parecer de **mérito** sobre `RES-T-086` (`research/tarefas/T-086/outbox/resultado.md`), o
programa entregue (`outbox/codigo/verificacao-kummer-estendida.py`, 843 linhas) e a saída
(`outbox/tabelas/saida-verificacao.txt`, 219 linhas). Ator: **`agente-1`**. Postura: refutar.

**O que a tarefa promete.** Objetivo: *"o comparador de `verificacao-kummer-estendida.py`
detecta, em p=7 e p=11 na faixa n de 201 a 2000, o mutante de uma edição
`carry = val // (p - 1)`, cuja taxa de divergência medida em T-083 é 0,006718 e 0,001861 —
abaixo de 0,01 e estritamente positiva —, demonstrando poder contra erro RARO e não só contra
erro grosseiro nesses dois primos."* Critério de morte: três condições, todas numéricas.

**O que a entrega mede.** As três condições, na faixa inteira e nos dois primos.

**Recomputei por fora, e não do documento.** Escrevi um lado (A) independente por
**Legendre/soma de dígitos** — `v_p(C(n,k)) = (s_p(k) + s_p(n-k) - s_p(n)) / (p-1)` — que não
usa `math.comb`, não usa divisão inteira repetida e não usa contagem de carries; e transcrevi
`carry = val // (p-1)` de novo a partir de `enumeracao-mutantes.py`. Enumerei os 1.982.700
pares nos dois primos:

| conferência | `RES-T-086` declara | recomputado por terceira via |
|---|---|---|
| pares por primo | 1.982.700 | **1.982.700** |
| divergências `p=7` | 13.320 | **13.320** |
| taxa `p=7` | 0,006718 | **0,006718** |
| divergências `p=11` | 3.690 | **3.690** |
| taxa `p=11` | 0,001861 | **0,001861** |
| sobe / desce `p=7` | 13.320 / 0 | **13.320 / 0** |
| sobe / desce `p=11` | 3.690 / 0 | **3.690 / 0** |
| discordam em `v > 0` | 0 e 0 | **0 e 0** |
| menor par divergente `p=7` | `(243, 6)`: 1 → 2 | **`(243, 6)`: 1 → 2** |
| menor par divergente `p=11` | `(240, 10)`: 1 → 2 | **`(240, 10)`: 1 → 2** |
| distribuição do mutante `p=7` | `411581 / 706132 / 612747 / 252240` | **idêntica** |
| distribuição do mutante `p=11` | `425868 / 771965 / 602497 / 182370` | **idêntica** |

Nada da medição caiu. **A lacuna não está nos números; está em duas afirmações que a entrega
faz *sobre* os números** — de onde veio a medição herdada, e a quem pertence a taxa baixa.

## Achados

### Achado 1 — `maior` — `RC-T-083` não executou `enumeracao-mutantes.py`, e a entrega vende o confronto como duas execuções independentes

A entrega afirma, em quatro lugares, que as contagens de referência foram **reproduzidas por
execução** no parecer anterior:

- `resultado.md:36` — *"as duas contagens que `RC-T-083` reproduziu executando
  `enumeracao-mutantes.py`"*;
- `resultado.md:200` — cabeçalho *"`RC-T-083` reproduziu"*;
- `resultado.md:206` — *"Reprodução exata, contagem e denominador, em programa diferente e
  **máquina diferente**"*;
- `saida-verificacao.txt:147-148` — *"CONFRONTO com as contagens que RC-T-083 reproduziu
  executando enumeracao-mutantes.py"*, impresso pelo próprio programa.

`RC-T-083` diz o contrário, no bundle desta tarefa. O cabeçalho da sua tabela é
*"Recomputei, **do próprio documento**, e bate"*
(`bundle/arquivos/research/revisoes/RC-T-083-…:31`), e as duas linhas são
`E10 em p=7: 13.320 / 1.982.700 | declarado 0,006718 | recomputado 0,006718` (`:38-39`) — isto
é, recomputação da **razão** a partir da contagem já publicada, não da contagem. E o *menor
conserto* do achado 1 daquele parecer manda escrever na entrega de `T-083`: *"O comparador de
`verificacao-kummer-estendida.py` não foi executado nesta tarefa; E10 foi medido por
`outbox/enumeracao-mutantes.py`"* (`:88-91`). A origem de `13.320` e `3.690` é **uma** execução:
a de `RES-T-083`.

*"Máquina diferente"* é mais forte ainda, e nada no alcance da entrega o sustenta: o bundle
carrega de `T-083` **só** `outbox/enumeracao-mutantes.py` (conferi: `bundle/manifesto.md:43`,
`sha256 55a17bc4…1e1c8c`), sem `resultado.md`, logo sem plataforma, sem interpretador e sem
ambiente registrados. A afirmação não tinha como ser medida daqui.

**Efeito.** O veredito de `[5b]` não se move — as contagens estão certas, e eu as reproduzi por
via independente. O que encolhe é o **grau de corroboração** que a seção 5.3 anuncia: não são
duas execuções independentes que convergem, é a primeira execução independente contra a
medição original. O certificado de reprodução que a entrega exibe é real; o que é falso é
dizê-lo dobrado.

**Menor conserto** (quatro edições de texto, nenhuma medição nova):

1. `resultado.md:36` — *"as duas contagens que `RES-T-083` mediu e que `RC-T-083` conferiu
   aritmeticamente contra o denominador"*;
2. `resultado.md:200` — trocar o cabeçalho da coluna para *"`RES-T-083` mediu (única execução
   anterior)"*;
3. `resultado.md:206` — *"Primeira reprodução independente da contagem e do denominador, em
   programa diferente"*; retirar *"e máquina diferente"*;
4. `saida-verificacao.txt:147-148` / o `print` correspondente em
   `outbox/codigo/verificacao-kummer-estendida.py` — trocar *"que RC-T-083 reproduziu
   executando enumeracao-mutantes.py"* por *"medidas por RES-T-083 e conferidas
   aritmeticamente por RC-T-083"*.

### Achado 2 — `maior` — a taxa baixa é propriedade do mutante, não poder do comparador, e a explicação barata não foi excluída

`resultado.md:301` declara *"**O poder de taxa baixa** está medido em `p=7` e `p=11`"*, e o
objetivo herdado diz *"demonstrando poder contra erro RARO"*. Isso atribui ao **instrumento**
uma grandeza que a medição localiza no **mutante**.

**O comparador não tem piso de detecção.** `[3c]` e `[4]` são igualdade exata inteiro contra
inteiro sobre um domínio fechado e exaustivo: `if a != b: div += 1`. Ele acusa um mutante se e
somente se este diferir em ≥ 1 par de 1.982.700 — **taxa mínima detectável = 5,044e-7**, que é
13.320 vezes abaixo da taxa medida em `p=7`. Não existe faixa de taxa em que ele fique cego, e
portanto não há "poder contra erro raro" a graduar: 0,006718 não mede sensibilidade nenhuma.

**A explicação barata, medida.** No ramo `val >= p` do laço original vale `rx, ry <= p-1` e
`carry ∈ {0,1}`, logo `val <= 2p-1` e `val // p = 1` sempre; já `val // (p-1) >= 2` exatamente
quando `val >= 2p-2` — **dois** dos `p` valores que entram no ramo, exigindo `rx` e `ry` os dois
perto de `p-1`. Instrumentei o laço original e contei:

| `p` | pares com algum dígito em `val >= 2p-2` | divergências | divergências **com** o gatilho | taxa condicional |
|---|---|---|---|---|
| 7 | 169.599 (0,085539) | 13.320 | **13.320 de 13.320** | 0,0785 |
| 11 | 43.678 (0,022030) | 3.690 | **3.690 de 3.690** | 0,0845 |

O gatilho é **necessário em 100 % das divergências** nos dois primos, e a taxa condicional é
quase a mesma (0,0785 contra 0,0845). Ou seja: a queda de `0,006718` para `0,001861` entre
`p=7` e `p=11` é **inteiramente** a queda da frequência do gatilho (0,0855 → 0,0220), que é
aritmética do mutante. Nenhuma propriedade do comparador entra na conta. Esta explicação é mais
barata que "poder contra erro raro", produz os dois números, produz a razão entre eles, e a
entrega **não a exclui em lugar nenhum**.

**Por que `maior` e não `bloqueante`.** A conclusão formal de `[5b]` — *"o comparador acusa, em
p=7 e p=11 e nesta faixa, um mutante de uma edição cuja taxa é estritamente positiva e abaixo de
0,01"* — é literalmente verdadeira e eu a reproduzi. A rival não a derruba; ela derruba a
**leitura** que a linha 301 e o objetivo fazem por cima dela. Isso é escopo menor que o
declarado, que é a definição de `maior`. Não escalo porque o número não é artefato e o gate de
`[5b]` mede contagem e taxa, não interpretação.

**Menor conserto** (duas edições de texto, nenhuma medição nova):

1. `resultado.md:301` — *"A **existência de um alvo de taxa baixa que o comparador acusa** está
   medida em `p=7` e `p=11`"*, no lugar de *"O poder de taxa baixa está medido"*;
2. acrescentar à seção 7 duas frases: *"O comparador é igualdade exata sobre enumeração
   exaustiva: sua menor taxa detectável é `1/1.982.700 = 5,044e-7`, e ele não tem faixa cega de
   taxa. Portanto `0,006718` mede a raridade de `E10`, não a sensibilidade do instrumento — o
   gatilho é `val >= 2p-2` no ramo `val >= p`, que só o mutante torna relevante."*

### Achado 3 — `menor` — `[0b]` não são "duas vias independentes", e a própria entrega diz isso na seção 4

`resultado.md:274` lista, entre o que **substitui** os controles de `§4` do papel, *"duas vias
independentes do lado (A) com soma de controle idêntica (`:14`)"*. Não são. As duas vias chamam
`math.comb`; diferem só em **cache** — uma vez por par contra uma vez por `(par, primo)`. A
saída do programa diz isso em letra: *"as duas vias dao o MESMO valor. A escolha e de custo, nao
de metodo"* (`saida-verificacao.txt:15`), e a própria seção 4 da entrega repete a frase certa
(`resultado.md:151`). A seção 8 então promove a mesma medição a corroboração independente do
lado (A), que ela não é. Não altera conclusão nenhuma — a independência real vem das 14 âncoras
contra fatoração declarada, e agora da terceira via deste parecer.

**Menor conserto** (uma edição): em `resultado.md:274`, trocar por *"conferência de que
partilhar `math.comb` entre os cinco primos não altera o valor (`:14`) — é controle de cache,
não segunda via"*.

### Achado 4 — `menor` — "o baseline de `T-064` sobrevive intacto" não vale para `[6]`, e é `[6]` que amarra `val_p` ao arquivo legado

`resultado.md:181` afirma, logo abaixo da tabela de cinco linhas de 5.1: *"Nenhuma das cinco
edições deslocou um número do baseline."* A edição `T-086/d` deslocou. Em `RES-T-064`, a etapa
`[6]` publica **dezoito** valores — seis `sha256`, seis contagens de `'carries'` e seis hashes de
bloco normalizado (`bundle/arquivos/research/tarefas/T-064/outbox/resultado.md:566-571`, com
`12_kummer_single_carry.py = 89aef4d7998652f2`). Em `T-086` a etapa devolve *"6 de 6 fontes
ausentes"*.

Isso importa além da contabilidade, e é a metade que a entrega não diz. `[6]` é o certificado de
que `val_p` ainda é a transcrição verbatim do arquivo legado — `RES-T-064:73` usa exatamente
essa amarração. A linha *"divergências do laço original `val_p` contra o lado (A) = 0"* de 5.1 é
apresentada como o baseline de `T-064` sobrevivendo; sem `[6]`, ela sobrevive como afirmação
sobre **a cópia congelada no bundle**, não sobre `12_kummer_single_carry.py`. A seção 6 diz
*"Nenhum número de `[0b]` a `[5b]` depende dela"* — verdade para os números de `T-086`, e
insuficiente para a frase de 5.1.

Conferi o que dava para conferir daqui, e este pedaço se sustenta: `val_p` e
`val_p_por_divisao` são **byte a byte idênticos** ao congelado de `T-064`
(`sha256 e326f0f9…dec847`, batendo com `bundle/manifesto.md:42`), e `etapa_ancoras`,
`sonda_candidatos`, `etapa_custo_comb`, `val_de_inteiro` e os quatro mutantes de `CANDIDATOS`
também. Nenhuma sexta edição não declarada. O que falta é o elo com o legado, não o elo com
`T-064`.

**Menor conserto** (uma edição): em `resultado.md:181`, *"Nenhuma das cinco edições deslocou um
número das cinco linhas acima. A exceção é `[6]`: `T-086/d` a converte em declaração de ausência,
e com ela cai o certificado de que `val_p` ainda transcreve `12_kummer_single_carry.py` — a linha
`val_p` desta tabela vale contra a cópia congelada no bundle, não contra o arquivo legado."*

### Achado 5 — `menor` — o objetivo pede *instalar* o controle; a entrega o *mede* em etapa paralela

O título e o objetivo dizem **usar** `E10` *"como controle positivo"* e *"converte essa medição
em controle positivo real dentro do comparador, que é onde ela vale"*. Conferi o código: `E10`
**não** entra em `CANDIDATOS` (a lista continua com os mesmos quatro mutantes do congelado de
`T-064`, byte a byte), não passa pela sonda `[2]`, e não participa da escolha em `[3]` — o
controle eleito segue sendo `val = rx + ry`. `E10` é medido em `[3c]`, etapa nova e paralela,
restrita a `PRIMOS_CONTROLE_BAIXO = [7, 11]` (`verificacao-kummer-estendida.py:107`).

A entrega **declara** isso (`resultado.md:319-322`, limitação 5) e explica por quê: a lógica de
`T-064` exige as duas propriedades **nos cinco primos**, e `E10` nem termina em `p=2`. A escolha
é defensável e está escrita — por isso `menor` e não `maior`. O que fica é a distância entre o
verbo do enunciado e o verbo da execução, que quem ler só o título vai fechar errado.

**Menor conserto** (uma edição): promover a limitação 5 para uma frase na seção 3, antes da
tabela de edições: *"`E10` não é instalado como o controle positivo de `[2]`/`[3]` — a eleição de
`T-064` exige as duas propriedades nos cinco primos e `E10` não termina em `p=2`. Ele é medido em
`[3c]`, etapa paralela restrita a `p=7` e `p=11`."*

## Explicação rival

**A rival mais barata para `13.320` e `3.690`, e ela não foi excluída:** a taxa é baixa porque o
gatilho aritmético de `E10` é estreito por construção, e não porque o comparador tenha
sensibilidade fina. Está medida no achado 2 — gatilho `val >= 2p-2` presente em **100 %** das
divergências nos dois primos (13.320 de 13.320; 3.690 de 3.690), taxa condicional quase constante
(0,0785 e 0,0845), e a razão entre os dois primos inteiramente explicada pela frequência do
gatilho (0,085539 e 0,022030). A rival produz os dois números **e** a razão entre eles sem
invocar propriedade nenhuma do instrumento.

**A rival que testei e caiu:** que a coincidência exata com `13.320` e `3.690` viesse de a
transcrição ter sido ajustada até bater, ou de o programa comparar contra a constante em vez de
medir. Não é o caso. As constantes estão em `T083_ESPERADO = {7: 13320, 11: 3690}`
(`verificacao-kummer-estendida.py:112`), usadas **só** no `print` de confronto, e a contagem em
`[3c]` é acumulada em `div_pm1` sem tocá-las. E a minha terceira via, escrita sem ler o programa
entregue e com lado (A) de outra família (Legendre por soma de dígitos, sem `math.comb`),
devolve os mesmos inteiros — incluindo os menores pares divergentes `(243,6)` e `(240,10)` e as
quatro distribuições completas. Coincidência ajustada não sobrevive a isso.

**A rival para `desce = 0`:** que fosse erro de transcrição do mutante. Cai pelo mesmo motivo, e
o argumento indutivo da seção 7 da entrega está certo — `val // (p-1) >= val // p` para todo
`val >= 0` e `p >= 2` domina em cada dígito. A entrega, corretamente, não o afirma como
demonstrado.

## O que não caiu

Fui atrás de derrubar a medição e ela sobreviveu inteira:

- **os cinco números do critério de morte**, reproduzidos por **terceira** via independente
  (Legendre/soma de dígitos, sem `math.comb`, sem contagem de carries, sem o programa entregue):
  13.320 / 0,006718 e 3.690 / 0,001861 sobre 1.982.700;
- **as duas distribuições completas do mutante e os dois menores pares divergentes**, `(243,6)` e
  `(240,10)`, ambos `1 → 2`, exatos;
- **a anomalia da seção 7**, reportada antes de interpretada, com teste declarado e os três
  números batendo: `sobe/desce = 13.320/0` e `3.690/0`, `discordam em v>0 = 0`. Reproduzi os
  seis. A leitura de que **um comparador de suporte seria cego a este mutante em 100 % dos
  pares** é correta e é a observação mais útil da entrega;
- **coerência interna das distribuições**: de `[4b]` para `[3c]` em `p=7`, os fluxos
  `1→2 = 4.890`, `1→3 = 630`, `2→3 = 7.800` somam 13.320 e reproduzem os três deltas
  (`-5.520`, `-2.910`, `+8.430`), todos não negativos; em `p=11`, `1.500 + 110 + 2.080 = 3.690`.
  Não há folga para divergência escondida;
- **a fidelidade da transcrição de `E10`**: `cf = val // (p-1)`, `ef = 0`, contra a fábrica
  `_mk_carry(lambda v, p: v // (p - 1), E0)` de `enumeracao-mutantes.py:432-433`. Uma edição, e é
  a certa;
- **a cota de terminação**, conferida: `carry_{i+1} = (2(p-1) + carry_i) // (p-1)` tem ponto fixo
  2 em `p=7` e `p=11`, e `p=2` está fora por não-terminação e não por conveniência — o próprio
  programa imprime a cota (`:126-127`);
- **nenhuma sexta edição não declarada**: `val_p`, `val_p_por_divisao`, `etapa_ancoras`,
  `sonda_candidatos`, `etapa_custo_comb`, `val_de_inteiro` e os quatro mutantes de `CANDIDATOS`
  são byte a byte idênticos ao congelado. `sha256` dos dois fontes do bundle confere com
  `bundle/manifesto.md:42-43`;
- **a ausência declarada na seção 6 é medida e verdadeira**: `ls bundle/arquivos/legacy/` devolve
  só `brain`, e o `find` devolve zero linhas. Refiz os dois;
- **`pergunta 9` do papel (afirmação de ausência sobre fonte externa)**: não há violação. A
  entrega não faz afirmação de ausência sobre artigo nenhum; a única ausência afirmada é sobre o
  bundle, e vem com o comando que a mediu ao lado;
- **gate de tautologia (papel §3)**: não se aplica. A entrega não propõe fórmula fechada para
  quantidade aritmética. `13.320` e `3.690` são contagens exatas de enumeração exaustiva sobre
  domínio finito e fechado, e o único objeto de forma fechada no programa é a cota de terminação,
  que é limite e não descrição de quantidade aritmética;
- **a recusa dos controles de `§4`** (shuffle, jitter, binning, ≥20 seeds) está **certa e
  declarada em vez de omitida** (`resultado.md:264-270`): não há amostragem, seed, dado sintético
  nem constante numérica ajustada. Rodar de novo dá o mesmo inteiro por construção — a minha
  rodada independente é a prova disso;
- **`R2` é o rigor honesto**: duas escalas não há, dois primos e uma faixa há, e a entrega pede
  `R2` e não mais;
- **nenhum claim promovido**, `legacy/` intocado, e os quatro caminhos escritos são os quatro da
  allowlist. Conferi os três.

## Menor conserto

Nenhum achado é `bloqueante`; o parecer não impede integração, e **os cinco consertos são de
texto** — nove edições ao todo, nenhuma medição nova e nenhum recálculo:

| achado | onde | o que trocar |
|---|---|---|
| 1 | `resultado.md:36`, `:200`, `:206` e o `print` de `[3c]` | procedência: `RES-T-083` mediu, `RC-T-083` conferiu a razão; retirar *"máquina diferente"* |
| 2 | `resultado.md:301` e seção 7 | taxa baixa é do mutante; registrar o piso `5,044e-7` e o gatilho `val >= 2p-2` |
| 3 | `resultado.md:274` | `[0b]` é controle de cache, não segunda via |
| 4 | `resultado.md:181` | ressalvar `[6]`: cai o elo entre `val_p` e o arquivo legado |
| 5 | `resultado.md` seção 3 | dizer, antes da tabela de edições, que `E10` não entra em `CANDIDATOS` |

Se o integrador preferir, os achados 3, 4 e 5 cabem em uma passada só — são quatro frases.

## Oportunidades

- **`OP-382`** (aberta neste parecer) — o piso de detecção do comparador nunca foi declarado, e
  três documentos da linha (`RES-T-064` §7.2, `RES-T-083` §6.1, `RES-T-086` §10.1) tratam "poder
  contra erro raro" como propriedade graduável do instrumento. Vai além de `T-086` e por isso não
  é achado desta entrega: `T-064` §7.2 continua sendo o texto que os três citam.
- **não abro oportunidade** para a fonte ausente do `legacy/labs_archive/` nem para o caminho
  relativo que não resolve: `codex-root` já decidiu, em `outbox/propostas.md`, que a proposta 3 é
  absorvida pela família `OP-174`/`OP-179` e a proposta 4 por `OP-284`. Registro aqui que li a
  decisão e concordo com ela — duplicar seria pior.
- **`RC-T-083` continua `aberta` e `maior`**, e o seu achado 1 previa `T-086` como a rota que o
  fecharia. Com o achado 2 deste parecer, essa rota fecha **em parte**: `T-086` mediu o alvo, mas
  o que `RC-T-083` chamou de *"poder medido"* continua sem existir como grandeza. Quem for
  resolver `RC-T-083` precisa saber disso; não é competência deste papel resolvê-la.
