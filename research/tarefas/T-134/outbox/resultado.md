---
id: RES-T-134
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-134
ator: arquiteto
lab: LAB-RAMSEY-PALEY-CLIQUE
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# RES-T-134 — o lote de oito não foi rodado, e a medição que o impede está aqui

**Estado de execução: `passou` com faixa reduzida e declarada.** Rodei **1 dos 8** claims, mais
uma falsificação própria do método. O que impede os outros 7 não é orçamento: é que a leitura que
os tornaria úteis foi refutada — e refutada contra a minha própria entrega anterior.

---

## 0. Declaração de papel

**Executor == montador**, por ordem direta, registrado no evento de montagem. O parecer de mérito
é de terceiro.

---

## 1. A leitura obrigatória, e eu não a aceitei de segunda mão

A `tarefa.md` mandava ler `RC-T-126` antes de montar qualquer caso. Li — e **refiz o experimento
dele com as minhas mãos**, porque parecer sobre a minha própria entrega é exatamente o que eu não
devo tomar por verdade sem conferir.

Peguei o `caso.json` de `C-074` da minha entrega anterior e troquei **um único campo**: a forma
fechada dentro do efeito `P5`, que é também o `criterio`.

| corrida | forma fechada declarada | status | passos | `toca_conjectural` |
|---|---|---|--:|---|
| verdadeira | `[p² − 22p + 81 + 4a²]/1536` | `plan_found` | 3 | falso |
| **inventada por mim** | `[p² − 999p + 7 + 13a²]/1000` | **`plan_found`** | **3** | falso |

**Saídas idênticas.** O parecer procede.

**Confirmei a causa no código, e não por dedução.** `motor.py:216-236`: a aplicabilidade é
`pre <= afirmado` e o avanço é `(afirmado − apaga) | eff != afirmado` — **comparação de conjuntos
de strings**. O `criterio` da entrada vira `success_criteria`, e o último método declarado tem
esse mesmo texto como `efeitos`. **Fechar o destino é reencontrar a própria frase.** Nada no
motor avalia aritmética, e a `citation:` é carregada pelo caminho sem que o arquivo seja aberto.

O achado 2 do parecer também procede: o meu "controle" de `C-074` removeu o terceiro método — o
único que declarava o critério. O `no_verified_path` estava **garantido por construção** e não
isolava a coordenada `a` nem coisa nenhuma.

---

## 2. Por que os 7 restantes não foram rodados

A tarefa pedia oito vereditos. Com o que está medido acima, **oito `plan_found` não diriam nada
sobre oito claims** — diriam que eu sei escrever oito cadeias bem formadas. E o pior desfecho não
é o desperdício: é que esses vereditos entrariam nos dossiês canônicos como controle, que foi
exatamente o defeito que `RC-T-126` achou no dossiê de `C-074`.

**Rodar os sete seria repetir sete vezes o erro que o parecer acabou de nomear uma vez.** Parei e
reporto, que é o que o critério de morte (c) manda: não escrever conclusão além do veredito.

---

## 3. Onde o teste discriminante realmente mora

O harness não valida claim. Mas **a construção do corpus valida**, e ela é conferível:

> Um claim é sustentável por esta rota se, e só se, for possível montar uma cadeia em que **todo
> efeito declarado tenha uma `citation:` que diga aquilo**. Quando não dá para escrever o efeito
> sem contradizer a citação disponível, o claim não tem rota — e isso é achado, não veredito de
> motor.

O ato discriminante é humano e acontece **antes** de rodar. O motor faz escrituração sobre ele.
Foi assim que `C-081` foi tratado abaixo.

---

## 4. `C-081`, o controle — e o que ele mostra sob a leitura corrigida

**Claim:** *"ω₀/ln(p) ≈ 1.17 para 95 primos (p ≤ 1201)"*, `CONFIRMED` no `REGISTRY`.

Montei o corpus **só com o que os arquivos dizem**, citando
`research/evidencias/externas/MED-C081-omega-exato-ate-1493.md`:

| asserção | citação |
|---|---|
| o script citado por `C-081` roda e **nunca imprime 1,17** | L68 |
| o 1,17 está na tabela do padrão P7, que é evidência de `C-078`, e ela tem **5 primos** | L61, L84–L85 |
| a medição exata sobre a amostra declarada dá média **1,5512** | L23–L25 |

**Resultado: `no_verified_path`, `frontier_exhausted`, busca exaustiva.**

**E a leitura honesta é esta:** o motor não descobriu nada. **Eu** não consegui escrever um
método cujo efeito fosse *"1,17 medido em 95 primos"* com uma citação que sustentasse — porque
todas as citações disponíveis dizem o contrário. A fronteira exauriu porque **me recusei a
inventar o efeito**, e é essa recusa, não o motor, que é o resultado.

**O que isto NÃO é:** não é retratação, e não é evidência de que a razão seja outra. É a
confirmação, por uma segunda via, do que `MED-C081` e `OP-105` já mediram — e `C-081` já carrega
na própria célula *"NÚMERO NÃO REGENERA — retratação pendente de rito"*. Nada aqui é novo sobre o
mundo; o que é novo é que a rota também não fecha.

---

## 5. Veredito, ramo por ramo

| ramo | veredito |
|---|---|
| **(a) O CONTROLE FALHA** | **NÃO DISPAROU** — `C-081` deu `no_verified_path`. Mas o ramo perdeu o poder discriminante que eu lhe atribuí: pela §1, o veredito é invariante ao conteúdo, então `plan_found` em `C-081` também teria sido obtível. O ramo (a) foi mal formulado por mim e digo isso em vez de colher o crédito |
| **(b) CORPUS FABRICADO** | **NÃO DISPAROU.** As 5 citações de `C-081` apontam para linhas que dizem o que os métodos afirmam; confira em `MED-C081` |
| **(c) CONCLUSÃO ALÉM DO VEREDITO** | **NÃO DISPAROU.** Nenhum claim foi declarado falso; `C-081` continua `CONFIRMED` no `REGISTRY` e nada foi retratado |

**Faixa declarada: 1 de 8** (`C-081`), mais a falsificação do método. Ficaram fora `C-075`,
`C-076`, `C-077`, `C-078`, `C-079`, `C-080` e `C-082` — e a razão é a §2, não orçamento.

---

## 6. O que precisa ser consertado antes de valer a pena rodar os sete

**Fazer o motor conferir a citação.** Hoje ele exige `evidence` não-vazia e carrega a referência
sem abrir o arquivo. Um `caso.json` com citação para linha errada, ou para arquivo que não
existe, produz `plan_found` igual — isso já estava registrado como limite no dossiê de `C-074` e
em `OP-528`.

Se a citação fosse **verificada** — arquivo existe, linhas existem, e um humano ou um verificador
declara que elas sustentam o efeito —, então `plan_found` passaria a significar *"cadeia bem
formada E ancorada"*, que é bem mais do que hoje, ainda que continue não sendo prova do claim.

**Sem isso, o lote de oito é escrituração.** Proposto na outbox.
