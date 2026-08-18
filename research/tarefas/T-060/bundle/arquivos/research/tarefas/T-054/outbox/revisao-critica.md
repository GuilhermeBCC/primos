---
id: REV-CRITICA-T-054
tipo_documento: avaliacao.revisao_critica
estado_documental: final
autoria: Guilherme Farias Lima
tarefa_id: T-054
ator: agente-3
criado_em: 2026-08-17
atualizado_em: 2026-08-17
---

# Parecer de mérito — T-054

Postura: refutar. **Severidade do parecer: `maior`.** A conclusão sobrevive; o escopo
declarado da verificação não.

Tudo abaixo foi remedido do disco por este ator: recompilei e reexecutei
`omega-central-binomial.c`, reescrevi e rodei os dois scripts auxiliares do §9 da entrega,
instrumentei uma cópia do `.c` no diretório de sessão para separar as três regiões, e refiz
por conta própria cada `grep` que a entrega e o manifesto reportam. Não reusei nenhum número
da entrega sem regenerá-lo.

---

## Contrato e execução

| prometido | medido por mim | lacuna |
|---|---|---|
| regenerar a medição, dois caminhos batendo, `frac_meia ≈ 0,392` (ordem 1 do planejador) | recompilei com `gcc -O2` e rodei em `n = 10⁸`: **as 6 linhas do CSV saem idênticas**, `sha256 = aca7a05…52d1c` bate com o publicado no §1.4; `rc = 0`; 2,666 s | nenhuma |
| `sha256` do `.c` conferido antes de rodar | `e42398…3938f`, 3.553 B — confere com o manifesto §12 e com o §1.1 | nenhuma |
| precedência do item 7 (ordem 2, a "parte cara") | **não decidida**, e a entrega diz isso em §6 sem disfarçar; decide corretamente a metade (a) — identidade = Legendre conhecido | a lacuna é declarada, não escondida; ver "O que não caiu" |
| redigir o texto da correção sem aplicá-la (ordem 3) | `obsidian/` intocado; §10 marcado como proposta; nenhum claim promovido | o texto proposto excede a evidência em dois pontos — Achados 1 e 4 |
| Rotas 16–21 (ordem 4) | negativo confirmado por mim, arquivo a arquivo | nenhuma |
| critério de aceitação adicional: dizer se o item 7 sobreviveu como candidato | responde explicitamente, e separa (a) de (b) | nenhuma |

**O critério de morte pré-registrado não disparou, e conferi ramo a ramo contra a minha
própria execução.** Os quatro ramos são de `tarefa.md`, não reinterpretados depois do
resultado.

---

## Gate de tautologia — aplicado, e o resultado não é o esperado

Obrigatório antes de fórmula fechada sobre quantidade aritmética subir a R2+. A entrega
declara R2 e **não menciona o gate**; apliquei-o.

**Perna 1 — a fórmula falha fora dos primos?** A identidade da §3.1
(`v = (2s_b(n) − s_b(2n))/(b−1)` = nº de carries ao somar `n+n` na base `b`) é o alicerce de
toda a medição. Testei 45 pares `(base, n)` com bases **compostas** — 4, 6, 8, 9, 10, 12, 15,
100, 1000 contra `n` ∈ {7, 123, 4567, 99999, 1234567}:

```
GATE1 bases compostas: testes=45 falhas=0
```

**Zero falhas.** Pela regra do gate, uma fórmula que continua valendo fora dos primos é
identidade sem conteúdo aritmético, e como enunciado isolado teto **R0**. Isto **não** rebaixa
a entrega, porque o claim dela não é a identidade: é a assintótica, cujo conteúdo vem do TNP
e não da álgebra de dígitos. Mas tem duas consequências, e ambas importam:

1. **confirma o §6.1 por outro caminho.** A entrega concluiu "a identidade é Legendre
   [conhecido], não é candidata a originalidade" por atribuição documental; eu chego ao mesmo
   por medição. Convergência de dois métodos independentes — este é um ponto **a favor** da
   entrega, e o registro;
2. **destrói o valor probatório do cross-check** — Achado 1.

**Perna 2 — critério de morte automático.** Ajustei polinômios de grau 1, 2 e 3 em `1/ln n`
às seis linhas de `razao`. Resíduo relativo máximo: **1,2e−2 / 1,0e−3 / 6,8e−4**, todos sete
ordens de grandeza acima do gatilho de 1e−9. **O gate não dispara**: o alvo não é reproduzível
por polinômio de grau baixo na variável de escala.

---

## Achados

### Achado 1 — `maior` — "dois mecanismos independentes" não são independentes

**O que a entrega afirma.** §1.2: *"O programa aborta com `rc = 1` … em qualquer ponto onde o
caminho de Legendre e o caminho de carries de Kummer discordem … **os dois caminhos batem nos
6 degraus da escada.** Este é o controle que o manifesto §8 nomeia como fazendo o papel do
modelo nulo, e ele passou."* E o texto proposto para a superfície canônica (§10.2) afirma:
*"verificada por dois mecanismos independentes (Legendre e carries de Kummer) até `n = 10⁸`,
zero divergências"*.

**O que eu medi.** Os dois caminhos são a **mesma identidade**, e ela vale em qualquer base —
45/45 acima, incluindo bases compostas. `carries(n,b)` e `(2s_b(n) − s_b(2n))/(b−1)` são iguais
por álgebra de dígitos para todo par `(n,b)`, primo ou não. Além disso, no `.c` os dois são
computados **dentro do mesmo laço** (linhas 70–78), sobre o **mesmo `primes[]`** vindo do
**mesmo crivo**.

**Consequência.** `if (om != om2)` (linha 79) não pode disparar por erro de modelo, de crivo,
de fronteira de região ou de enumeração de primos — só por bug de implementação em um dos dois
trechos de dígitos. "Zero divergências em 6 degraus" é uma **tautologia**, não evidência.
Chamá-la de "modelo nulo" (a frase é do manifesto §8; a entrega a repete) é erro de categoria:
um modelo nulo é uma hipótese alternativa que poderia vencer, e esta não podia perder.

**Isto invalida a conclusão? Não.** Invalida o *escopo declarado da verificação*. O que
realmente sustenta a corretude do programa é outra coisa, e ela está lá: o ground truth de
`π(n)` batendo exato em 10⁶/10⁷/10⁸ (isso sim testa o crivo), mais duas consistências exatas
que eu medi e a entrega não (ver "O que não caiu").

**Menor conserto.** Em §1.2 e no texto de §10.2, trocar *"dois mecanismos independentes"* por
*"dois caminhos de cálculo da mesma identidade de base — checagem de implementação, não de
modelo"*, e mover o peso probatório para o ground truth de `π(n)`. A frase como está entraria
no `REGISTRY` e na Rota 22 afirmando um padrão de verificação que a verificação não tem.

---

### Achado 2 — `menor` — os dois modelos do `.c` não são a fórmula da Rota 22

**O que a entrega afirma.** §1.5: *"os dois modelos são **a mesma fórmula da Rota 22 avaliada
em `n` finito**, trocando só o termo em disputa"*.

**O que eu medi.** Não são. A Rota 22 (linha 58 + região 1 da linha 47) dá, dividido por `π(n)`
e com `s = π(√2n)/π(n)`:

- `3/2`: `π(2n)/π(n) − 0,5 + `**`0,5·s`**
- `2ln2`: `π(2n)/π(n) − 1 + (2ln2−1) + `**`(1 − (2ln2−1))·s`**

O `.c` (linhas 82–83) escreve `+ s` nos dois. Instrumentei uma cópia e computei as duas
versões lado a lado:

| `n` | `m_2ln2` do `.c` | `m_2ln2` da Rota 22 | Δ | `m_3/2` do `.c` | `m_3/2` da Rota 22 | Δ |
|---:|---:|---:|---:|---:|---:|---:|
| 10³ | 1,27319912 | 1,24100793 | **0,0322** | 1,38690476 | 1,34523810 | **0,0417** |
| 10⁴ | 1,25447988 | 1,24379313 | 0,0107 | 1,36818552 | 1,35435313 | 0,0138 |
| 10⁸ | 1,30952382 | 1,30941232 | 0,00011 | 1,42322946 | 1,42308514 | 0,00014 |

Em `n = 10⁸` é irrelevante (1e−4 contra um discriminante de 0,1076). Em `n = 10³` o desvio é
**0,032–0,042, ou seja 28–37% da lacuna inteira em disputa (0,1137)** — e o argumento do §1.5
(*"os erros andam em direções opostas ao longo da escada"*) lê justamente a escada inteira,
incluindo os degraus onde o modelo avaliado não é o modelo em disputa.

**Refiz o argumento com a fórmula literal da Rota 22.** Erro do `2ln2`: 0,0507 → 0,0280 →
0,0126 → 0,0083 → 0,0071 → **0,0062** (cai monotonicamente). Módulo do erro do `3/2`: 0,0536 →
0,0826 → 0,1001 → 0,1051 → 0,1065 → **0,1075** (cresce monotonicamente). **A conclusão não
muda, e o argumento direcional sobrevive intacto.** Registro isso porque a entrega não podia
saber, e agora sabe.

Observo que o **comentário do `.c` está certo** onde a entrega errou: ele diz apenas que o
termo de primos pequenos *"esta somado nos dois modelos, para nao favorecer nenhum dos dois"* —
e isso é verdade e é o que importa para a comparação. A afirmação forte é da entrega, não do
programa.

**Menor conserto.** Em §1.5, substituir *"a mesma fórmula da Rota 22"* por *"as duas fórmulas
com o termo de primos pequenos entrando idêntico nos dois, o que preserva o discriminante mas
não reproduz a Rota 22 abaixo de ~10⁵"*.

---

### Achado 3 — `menor` — declarou não medido o que o programa já media

**O que a entrega afirma.** §11.5 e §13: a hipótese de uniformidade da região 1 *"continua não
verificada e ninguém mediu"*; `Ω_small` entra na lista de "não medi"; e a proposta 5 da outbox
diz *"o programa da medicao ja tem a estrutura para separar `Omega_small`"* — reconhecendo a
possibilidade e mesmo assim deixando-a para outra tarefa.

**O que eu medi**, com 3 linhas acrescentadas a uma cópia do mesmo `.c`, no mesmo tempo de
execução:

| `n` | `Ω_small` medido | `π(√2n)` (a estimativa da região 1) | erro da região 1 |
|---:|---:|---:|---:|
| 10³ | 20 | 14 | +43% |
| 10⁸ | **1 928** | **1 663** | **+16%** |

A estimativa `Ω_small ≈ π(√2n)` da linha 47 da Rota 22 é **16% baixa em `n = 10⁸`**. O efeito
sobre a razão é 4,6e−5 — **exatamente tão irrelevante quanto a entrega previu** (§11.5:
"não afeta a decisão"), e por isso o achado é `menor` e não maior. Mas "não medi" era evitável
ao custo de zero, e a entrega chegou a nomear que era evitável.

**Menor conserto.** Reportar `Ω_small` medido em §13 com o tamanho do desvio, em vez de listá-lo
como não medido — a hipótese distributiva mais ampla (dígitos independentes e uniformes)
continua aberta e continua valendo como oportunidade.

---

### Achado 4 — `menor` — a leitura de "documento superado" é inferência cronológica sem cronologia

**O que a entrega afirma.** §8 escolhe a leitura *"documento intermediário superado"* contra
*"erro numérico"*, e sustenta com: *"Um índice não discorda do documento que ele indexa por
acidente: discorda porque o conteúdo mudou depois e o documento não foi atualizado."* A
entrega declara logo abaixo que **não tem datas** e que se o histórico contradisser, o
histórico ganha.

**O problema.** A concessão fica no §8; o texto proposto para a superfície canônica não a
carrega. §10.1 manda escrever no `REGISTRY`, como fato: *"está **superada** pela §4.7 da Rota
24"*, e §10.2 intitula a nota *"Nota de superação"*. Existe uma explicação rival mais barata,
que a entrega não constrói: **a Rota 22 sempre esteve errada e nenhum documento a jusante
jamais adotou o número dela.** Essa leitura explica os mesmos três sinais (índice, roadmap,
script) sem nenhuma afirmação de ordem de escrita — e a própria entrega mede que o script que a
Rota 22 cita como *sua* validação já implementava `2ln2`, o que é mais natural sob a leitura
rival do que sob "o conteúdo mudou depois".

**Não invalida nada do conteúdo.** O valor correto é o da Rota 24 em qualquer das duas leituras,
e isso está medido.

**Menor conserto.** No §10.1, trocar *"está superada pela §4.7 da Rota 24"* por *"contradiz esta
linha; o valor correto é o da §4.7 da Rota 24, medido"*, e no título do §10.2 preferir "Nota de
divergência medida" a "Nota de superação" — ou, se a moldura de superação for mantida, que ela
seja aplicada por quem tem acesso ao histórico de git, que é a única evidência que a decide.

---

## Explicação rival

Construí a mais barata que produziria os mesmos números: **o limite não é nem `3/2` nem `2ln2`,
e `0,392` é uma constante genuína** — o platô lido como limite. O risco é nomeado e é real
neste repositório: `R-08` retratou `disp_min = 0,3921` por *drift ln(x) + confirmation bias*,
numericamente idêntico até a quarta casa ao platô daqui.

**A rival não sobrevive, e não é por curva ajustada.** Instrumentando o programa eu medi a
decomposição **exata**, sem modelo nenhum:

```
n = 10^8:  Omega = 7.579.835 = 1.928 (p<=sqrt2n) + 2.260.425 (sqrt2n<p<=n) + 5.317.482 (n<p<=2n)
```

e duas identidades exatas em **todos os seis degraus**:

- `Ω_big = π(2n) − π(n)` exato (5.317.482 = 11.078.937 − 5.761.455);
- `Ω_mid = meia` exato — 62 / 477 / 3761 / 30852 / 261056 / **2.260.425**, igual em cada degrau.

A segunda **prova por medição o "se e somente se" da linha 55 da Rota 22**, que a entrega
endossa em §2 mas não mede. Com ela, toda a pergunta assintótica se reduz, sem modelo, a
`lim meia/π(n) = lim Σ_k [π(n/(k+½)) − π(n/(k+1))]/π(n)`, e pelo TNP cada termo tende a
`1/(k+½) − 1/(k+1)`, somando `2ln2 − 1`. **Uma constante rival exigiria que o TNP falhasse.**
A rival está excluída, e por isso não há achado bloqueante neste eixo.

Reproduzi também, e batem em todos os dígitos publicados, os dois cálculos auxiliares que a
entrega usa contra a rival: a soma termo a termo do §3 (`maxdif = 0`, A = B = 0,386294336) e a
tabela `li` do §4 (10⁻⁵ de erro em `n = 10⁸`, incluindo o máximo não trivial em 10⁶).

---

## O que não caiu

Não é endosso: é a lista do que tentei derrubar e não consegui.

- **a medição regenera byte a byte.** Compilei e rodei do zero: as 6 linhas e o
  `sha256 = aca7a05…52d1c` do CSV saem idênticos ao §1.4. `rc = 0`;
- **ground truth de `π(n)`** exato em 10⁶ / 10⁷ / 10⁸ — e este é o controle que de fato testa
  o crivo, ao contrário do cross-check do Achado 1;
- **as sete fontes do §8**, todas verbatim, arquivo e linha conferidos um a um por mim
  (Rota 22:30, Rota 24:197, `.tex`:395, P-012:62, `REGISTRY`:208, Hub:33, Roadmap:101);
- **§5 confirmado exatamente**: no script `18_kummer_central_valuation_sum.py` as únicas
  ocorrências de `1.5` são `linewidth=1.5` (linhas 93–95); a linha 55 é
  `c1 = 2 - 2 * math.log(2)`. A §4 da Rota 22 realmente não é sustentada pelo script que nomeia;
- **as duas discordâncias contra o montador (§11.2, §11.3) estão certas, e reproduzi as duas**:
  são **5** ocorrências de `3/2`/`1.5` na Rota 22 (18, 30, 64, **65**, **73**), não 3; e
  `Teorema demonstrado` é **21 e 21**, não 19 e 11 — enquanto `Teorema conhecido` é **0 e 0**,
  que é o número que decide;
- **§12 confirmado arquivo a arquivo**: zero ocorrências de `uniforme`/`uniformidade`/
  `equidistrib` nas seis Rotas; 7 linhas com o radical `independen`, das quais exatamente 3 são
  `independentes`, em 17:82, 18:71 e 20:61 — como reportado. A leitura estrutural (as seis
  somam sobre conjunto de índice completo; a 22 soma sobre primos, com densidade `1/ln p`) é
  correta e é o conteúdo real da seção;
- **a disciplina de escopo.** Nada fora de `outbox/`. Nenhum claim promovido, retratado ou
  reclassificado. §10 marcado como proposta em três lugares. `C-093` continua 🟡;
- **a honestidade sobre o que ficou aberto.** §6.2 recusa explicitamente concluir originalidade
  a partir de ausência de precedente dentro do bundle, e recusa o argumento "parece fácil, logo
  é antigo". Isso é o comportamento certo e é a razão de o parecer não ser bloqueante;
- **R2 é o rigor certo.** Seis escalas e uma configuração; a entrega poderia ter pedido mais e
  não pediu.

---

## Oportunidades

Registradas na fila por este ator (não são bloqueios):

1. **manifesto §8 chama de "modelo nulo" um cross-check que é identidade de base** — origem do
   Achado 1, e o defeito nasce na montagem, não na execução; `papel_alvo: montador-contexto`;
2. **`propor.js confirmar` grava "recusada" para toda proposta do tipo oportunidade**, mesmo
   quando o revisor a aceitou. Aceitei as 7; o registro permanente em `propostas.md` agora diz
   "recusada" em 5 delas, e um leitor futuro lerá rejeição onde houve aceitação com
   encaminhamento; `papel_alvo: revisor-critico`;
3. as **cinco** oportunidades propostas pelo executor, que aceitei e encaminhei conforme a
   instrução da própria ferramenta.

**Decisão sobre `outbox/propostas.md` (as 7):** aceitei todas as 7. É fora do comum e digo por
quê: cada uma nomeia a medição desta tarefa que a pediu, nenhuma é tema favorito de quem
executou, e as duas de tipo tarefa trazem condição de parada pré-escrita. `T-059` (precedência
externa) e `T-060` (cruzar Rotas 16–21 com seus scripts) foram criadas; as cinco de tipo
oportunidade a ferramenta encaminha para `oportunidades.js`, e encaminhei.

**Ressalva sobre `T-059`:** ela depende de literatura externa, que o papel do executor proíbe e
o bundle não tem. Aceitei porque o precedente `OP-105`/`OP-106`/`C-081` mostra que este fluxo já
fechou uma pergunta de precedência com citação nomeada — logo é executável por algum papel. Se
não for, `T-059` deve ir a `bloqueada` com oportunidade na primeira rodada, e não consumir três.

---

## Veredito

**A entrega sustenta a sua conclusão.** `lim Ω(C(2n,n))/π(n)` é `2ln2` e não `3/2`; o passo
defeituoso é a hipótese de uniformidade da linha 55 da Rota 22; o item 7 do `C-093` está certo
e quem erra é a Rota 22. Isso eu regenerei, e a explicação rival mais barata está excluída por
medição exata, não por ajuste.

**O que não se sustenta é o escopo declarado da verificação** (Achado 1) e três afirmações
menores que excedem o medido (Achados 2, 3 e 4). Nenhum é bloqueante; todos os quatro têm
menor conserto escrito acima, e dois deles (1 e 4) precisam ser consertados **antes** de o
texto do §10 tocar qualquer superfície canônica, porque é lá que o excesso viraria registro.
