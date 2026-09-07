---
id: PROP-LINGUAGEM-ASERCAO
tipo_documento: investigacao.proposta
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# Linguagem de asserção — proposta

**Origem:** ideia do dono em 2026-08-31, formulada como pergunta: *"e se tivéssemos uma
linguagem própria com regras que podem ser validadas ou até inferidas?"* — em resposta à
constatação de que julgar se uma citação sustenta um efeito exigiria um leitor.

**Estado:** rascunho. Nada foi construído. Os números vêm de `T-139`, e o teste de viabilidade,
de `T-138`.

> **Revisada em 2026-08-31 depois de avaliação crítica que refez as medições.** Três correções,
> e a primeira é minha: o número da vitrine (§3) estava errado por um filtro que eu apliquei e
> não declarei. O erro escondia um requisito de desenho que agora é §3.1 — **poder
> discriminante**. A ordem de construção (§9) também estava errada. O diagnóstico das §§1, 2, 6
> e 7 foi reconferido e se sustenta.

---

## 1. O problema, medido

O harness diz se existe **rota declarada** até um destino. Ele não diz se a afirmação é
verdadeira — e `RC-T-126` mediu isso com um experimento que eu reproduzi:

| forma fechada declarada no efeito | veredito |
|---|---|
| `[p² − 22p + 81 + 4a²]/1536` (verdadeira) | `plan_found`, 3 passos |
| `[p² − 999p + 7 + 13a²]/1000` (inventada) | **`plan_found`, 3 passos** |

Saídas idênticas. A causa está em `motor.py`: a aplicabilidade de um método é
`set(pre) ⊆ set(afirmado)` — **comparação de strings** — e o critério de sucesso é uma frase que
o próprio autor da entrada escreveu como efeito de um passo seu. Fechar o destino é reencontrar
a própria frase.

Isso **não é defeito do motor**. É o que ele faz por desenho. O defeito foi de leitura: eu
escrevi no dossiê canônico de `C-074` que o par caso/controle dava conteúdo ao veredito.

---

## 2. Por que não um modelo de linguagem — medido, não suposto

Sonda com o Ollama local, em 2026-08-31:

| via | resultado |
|---|---|
| `qwen3-embedding:0.6b` — assunto certo × assunto alheio | 0,6956 × 0,3404 — **separa** |
| `qwen3-embedding:0.6b` — fórmula certa × inventada, **mesma citação** | 0,6956 × 0,6530 — **não separa** (0,04 é ruído) |
| `qwen3:0.6b` como juiz, temp 0, 3 rodadas | `SIM` para as três variantes, inclusive `/1537` × `/1536` |

Um juiz que diz sim para tudo é **pior que nenhum**: o `resumo.json` passaria a dizer
"conferido". Seria trocar um lastro falso por outro — exatamente o defeito que `RC-T-126`
acabou de derrubar.

---

## 3. A proposta

**Parar de comparar prosa com prosa. Tornar o efeito avaliável.**

Hoje o efeito é uma frase:

```json
"efeitos": ["P5: c_4(P_p)/(p(p-1)) = [p^2 - 22p + 81 + 4a^2]/1536, forma fechada polinomial em (p, a)."]
```

Na proposta, ele é uma asserção com forma:

```yaml
forma: igualdade
esquerda: c4 / (p * (p - 1))
direita: (p^2 - 22*p + 81 + 4*a^2) / 1536
sobre:   research/tarefas/T-095/outbox/dados-contagens.csv
colunas: { p: p, a: a, c4: c4_M0 }
dominio: p ≡ 1 mod 4, 5 ≤ p ≤ 409
```

A conferência deixa de ser *"este texto sustenta aquele texto?"* e passa a ser **executar**.
Não há juiz: há avaliador.

### O teste já foi feito — e a primeira versão desta seção estava errada

Avaliei a forma de `C-074` contra o CSV que `T-095` produziu. **Os números corretos:**

| fórmula | batem | falham |
|---|--:|--:|
| `/1536` | **39** | 0 |
| `/1537` | **3** | 36 |

A primeira versão publicou `36 / 0` e `0 / 36`. **O erro foi meu e é de método:** apliquei um
filtro `p < 29` — a faixa onde `c₄ = 0` — e **não o declarei**. Número produzido por recorte não
declarado é a classe `conclusao-alem-da-amostra` que este repositório contabiliza, e ela apareceu
justamente na seção que vende a proposta.

A camada 1 de `T-138` também pega o `1537` — mas porque o dígito não aparece na prosa citada.
**Isto pega porque a igualdade é falsa.** É uma diferença de natureza, não de grau — e continua
sendo, com os números certos.

**Mas os 3 que batem com `/1537` são o achado, e ele é maior que a correção.**

---

## 3.1. Poder discriminante — requisito que a primeira versão não tinha

As três linhas que passam com `/1537` são estas:

```
p=5,  a=1,  c4=0   → numerador p²−22p+81+4a² = 0
p=13, a=-3, c4=0   → numerador 0
p=17, a=1,  c4=0   → numerador 0
```

`0 = 0/1536 = 0/1537`. **Passam com qualquer denominador.**

Daí o requisito, e ele é o mais importante deste documento:

> Uma asserção pode ser **verdadeira nos dados** enquanto os dados **não têm poder de distinguir**
> ela de uma versão falsa.

Se o CSV tivesse apenas as três linhas degeneradas, `/1537` sairia **verdadeiro**, o avaliador
imprimiria `batem: 3, falham: 0` e ninguém saberia que não mediu nada.

**É a falha de `RC-T-126` um andar acima:** um veredito com cara de conteúdo que não é conteúdo.
Esta proposta existe para matar essa classe de erro e a recriou na própria vitrine.

**Portanto, no formato desde o início e não como melhoria posterior:** o avaliador reporta
`verdadeiro`/`falso` **e** o poder discriminante — quantas linhas de fato separam esta asserção
de uma variante adulterada. Uma forma barata de medir isso é a que o próprio caso sugere:
avaliar a asserção e uma **variante perturbada** sobre as mesmas linhas, e contar em quantas as
duas divergem. Linha em que não divergem não mediu nada, e tem de aparecer como tal.

Sem isso, `verdadeiro` volta a ser lastro fraco — com sintaxe melhor.

## 4. O vocabulário mínimo

Quatro formas cobrem o que foi medido em `T-139`:

| forma | o que declara | exemplo do registro |
|---|---|---|
| `igualdade` | dois lados calculáveis | `C-074`, `C-075`, `C-079`, `C-100` |
| `limiar` | um lado calculável contra número ou ordem | `C-001`, `C-076`, `C-110` |
| `contagem` | quantidade sobre conjunto declarado | `C-041` (`0 violações em 50,8M`), `C-095` (`colisões=0`) |
| `escala` | grandeza que um artefato alcança | já implementado, ver §7 |

E um verificador declarado: o arquivo de dados, com o mapeamento de colunas. Sem ele a asserção
não é avaliável e **isso tem de ser dizível** — asserção sem verificador é o estado atual, e o
formato não pode escondê-lo.

E, por §3.1, um campo de **perturbação**: a variante contra a qual medir poder discriminante.
Para `igualdade` ela é natural (mexer num coeficiente); para `contagem` e `limiar` ela precisa
ser pensada, e isso é parte do trabalho de projeto e não detalhe de implementação.

---

## 5. Sobre "inferir" — e onde um modelo caberia sem risco

Ninguém escreve a forma estruturada de 630 entidades à mão. As duas metades se separam bem:

- **inferir** a estrutura candidata a partir da prosa — é *parsing*;
- **avaliar** a estrutura — determinístico, e é onde mora a verdade.

**A assimetria é o ponto:** se um dia um modelo entrar, ele **propõe estrutura e não julga
nada**. Proposta errada falha na avaliação. Um parser ruim custa tempo; um juiz ruim custa
correção.

E boa parte da inferência não precisa de modelo: `auditar-escala.js` já extrai grandezas da
prosa por gramática (`10⁷`, `50.8M`, `1.018.997.864`) e foi assim que achou que `C-041` alega
50,8M com artefato que alcança 6,2e5.

---

## 6. Escopo — 60 de 80, e os 20 que ficam de fora

Medido em `T-139`, com regra escrita antes de classificar:

| forma | claims |
|---|--:|
| `igualdade` | 32 |
| `limiar` | 11 |
| `contagem` | 17 |
| **sem forma executável** | **20** |

**Os 20 não entram, e isso é resultado.** Nenhuma linguagem avalia *"a barreira é fundamental,
não técnica"* ou *"a Lei Ressonador governa SAT→UNSAT"*. Para eles o rito de parecer continua
sendo o instrumento — e **saber quais são os 20 já vale**, porque hoje o registro trata os 80
como se fossem da mesma natureza.

---

## 7. O bloqueio real não é a gramática — é o dado

`T-139` mediu a segunda coluna: **dos 80 claims, apenas 9 citam artefato que existe em disco**, e
desses só 5 são de forma executável.

A causa: os artefatos de código **não sobreviveram à exclusão de `legacy/`** em 2026-08-26.
`fontes-legadas/` preservou as **547 origens declaradas no manifesto**, que são documentos; o
código nunca esteve declarado, então não foi copiado. Estão no git (`329f324e^`), não no disco —
e *recuperável por arqueologia de commit* não é *regenerável por terceiro*.

**Consequência para esta proposta:** uma linguagem perfeita, construída hoje, avaliaria **5**
claims. O teste de `C-074` só funcionou porque `T-095` produziu o CSV **nesta camada**.

---

## 8. Fronteira com o harness — e a primeira versão errou o argumento

**A conclusão desta seção não mudou. O motivo mudou inteiro**, e o motivo certo transforma a
fronteira numa decisão que a primeira versão nem formulava. Achado 3 de
`RC-PROP-LINGUAGEM-ASERCAO`.

### O que a primeira versão dizia, e por que não se sustenta

> *"Misturá-las dentro do mesmo motor recriaria a confusão que `RC-T-126` desmontou: alguém
> lendo `plan_found` como verdade do claim."*

Esse argumento não sobrevive ao código de hoje. `research/ferramentas/harness/motor.py` **já
mistura**, e ninguém alega que isso recriou confusão:

```
:528   citacoes = conferir_citacoes(metodos)      # T-135  — na PORTA
:530   numeros  = conferir_numeros(...)           # T-138  — camada 1
:537   rel      = busca(...)                      # o motor
:538   codigo, veredito = audita(prob, rel)       # auditor, em SUBPROCESSO

:548   r["auditor"]  = {codigo, veredito}
:551   r["citacoes"] = citacoes
:552   r["numeros"]  = numeros
```

Confusão de leitor se resolve com **campos de veredito distintos** — que o `resumo.json` já tem
— e não com ferramenta em outro repositório. Uma linguagem seria o quarto campo, não o primeiro.

### O argumento que de fato sustenta a fronteira

`audita()` roda em subprocesso e recebe **apenas `spec.json` e `report.json`**. Nada de disco —
e o comentário da própria função explica por quê: *"o auditor tem de poder discordar do motor, e
dividir processo com o código sob auditoria é como isso deixa de ser verdade"*.

Uma avaliação de asserção lê um CSV cujo caminho **não está no spec**. Logo:

> **o auditor independente não tem como re-derivar `verdadeiro`.**

Pela regra deste acervo, isso torna `verdadeiro` **auto-relato** — exatamente da natureza de
`r["citacoes"]` e `r["numeros"]`, que hoje já ficam ao lado do veredito auditado sem nunca
passar por ele. É o que `OP-546` registra.

### A decisão que isto abre, e que a primeira versão não formulava

A fronteira real não é *"harness ou ferramenta própria"*. É **"o auditor enxerga o dado?"** — e
a resposta bifurca:

| | o dado | consequência |
|---|---|---|
| **A** | entra no corpus declarado, endereçado por conteúdo | a avaliação **é auditável**: ganha regra espelho e forjaria, e cabe **dentro** do harness como qualquer outra capacidade |
| **B** | fica fora | `verdadeiro` tem de ser rotulado auto-relato, e nunca conta como auditado |

**A rota A dissolve o bloqueio da §7 no mesmo problema.** *"Os artefatos não sobreviveram ao
`legacy/`"* e *"o auditor não enxerga o dado"* são a mesma frase dita duas vezes: **o dado não é
corpus declarado.** Consertar a declaração fecha os dois — e é o mesmo passo 1 da §9, dito de um
jeito que resolve mais.

E é barato de testar onde esta proposta já testou: o CSV do `C-074` tem **4819 bytes e 39
linhas**. Cabe num spec sem esforço.

**Esta proposta não decide entre A e B.** A decisão é do dono, e as duas continuam defensáveis:
A paga declaração de dado e ganha auditoria; B é mais barata e aceita que o veredito nunca seja
auditado. O que a primeira versão fazia era escolher B **sem saber que estava escolhendo**.

### O que permanece, com o motivo corrigido

- o **motor externo** (`harness/versoes/<id>/`) fica congelado — é cópia com proveniência, e
  alterá-lo quebraria a capacidade de rodar a entrada de ontem no motor de ontem. Isto vale nas
  duas rotas;
- o **driver** (`harness/motor.py`) pode crescer com conferências determinísticas — foi o que
  `T-135` e `T-138` fizeram, e é onde a rota B moraria;
- a rota **A** não é "alimentar o harness depois": é declarar o dado e deixar a avaliação nascer
  auditável, com o mesmo regime de regra espelho e forjaria de toda capacidade do motor.

---

## 9. Ordem de construção proposta

**Os quatro passos estão atrás do passo 1, e a primeira versão dizia que só 3 e 4 estavam.**

1. **Decidir o destino dos artefatos** que saíram com `legacy/`. É decisão, não código, e **nada
   anda antes**.
2. **Estender `auditar-escala.js`** — que já é uma linguagem de uma dimensão, com gramática e
   valor provado. **Mas ela não roda hoje:** executada em 2026-08-31 devolve
   *"varredura incompleta: raiz resolvida = fontes-legadas"*, e a própria mensagem explica que
   ali só estão as 547 origens declaradas, não a árvore legada. Chamar este passo de "mais
   barato" sem dizer isso foi erro da primeira versão: ele também depende do passo 1.
3. **`igualdade`** — o alvo grande, 32 claims, e onde a avaliação tem o poder que nenhuma camada
   de conferência textual tem. Já nasce com o campo de perturbação de §3.1.
4. **`contagem` e `limiar`** — depois, com o que os dois primeiros ensinarem, e com a
   perturbação de cada forma decidida.

---

## 9.1. Um passivo que não é desta proposta e não pode ficar como rodapé

`T-139` §3 registrou, e a primeira versão deste documento tratou como detalhe logístico da
falta de dado:

> *"Em 21/ago eu nomeei `np_cm_transition.cpp` na célula de `C-020` para fechar `RC-C-020`, e
> **recompilei e rodei** `auditoria_r_crivo.cpp` para fechar `RC-C-043`."*

Os dois saíram da árvore em 26/ago. **Isso não é sobre a linguagem.** É que **dois pareceres já
fechados se apoiam em artefatos que hoje ninguém consegue rodar** — e o fecho de cada um afirma,
por escrito, que a evidência é regenerável.

É passivo aberto agora, com ou sem linguagem nova, e merece objeto próprio. Está proposto em
`PROP-T-139` como tarefa de decisão sobre os artefatos; o recorte de **revisões fechadas
apoiadas em artefato ausente** é mais estreito e mais urgente que aquele, e ainda não tem dono.

## 10. O que pode dar errado, e é honesto dizer antes

- **A classificação 60/20 é julgamento de um ator só.** `C-078` e `C-108` ficaram na fronteira —
  têm parte executável dentro de enunciado qualitativo, e classifiquei pelo predicado principal.
  A leitura oposta é defensável e move o número que sustenta esta proposta;
- **avaliar não é provar.** Uma igualdade que bate em 36 primos continua sendo verdade sobre 36
  primos. A linguagem elimina o erro de transcrição e a fórmula adulterada; ela **não** eleva
  rigor, e ler `verdadeiro` como `R3` seria o mesmo erro de leitura de novo, com sintaxe melhor;
- **formato novo é dívida nova.** Se a linguagem cobrir menos claims do que custa manter, o
  desfecho certo é não construir — e `T-139` foi escrita para permitir esse desfecho;
- **o que esta seção NÃO previu, e a revisão de 2026-08-31 achou:** que **o próprio avaliador
  precisa ser auditável, e não só correto**. §10 antecipava erro na classificação, na leitura do
  rigor e no custo de manutenção — e não que a saída do avaliador pudesse afirmar `verdadeiro`
  sobre linhas que não distinguem nada. A correção virou §3.1. A lição que fica é que **toda
  camada nova de conferência precisa nascer declarando o que ela não mede**, porque foi
  exatamente isso que faltou no harness, faltou na camada 1 e faltou aqui.
