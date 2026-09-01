---
id: RC-PROP-LINGUAGEM-ASERCAO
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: PROP-LINGUAGEM-ASERCAO
ator: auditoria-externa
severidade: bloqueante
estado: aberta
origem: avaliacao da proposta a pedido do dono, 2026-08-31
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# RC-PROP-LINGUAGEM-ASERCAO — o numero que sustenta a proposta esta errado em duas direcoes, e o erro esconde o requisito que falta: poder discriminante

## Contrato e execução

**O que a proposta promete.** `PROP-LINGUAGEM-ASERCAO` §3 afirma que tornar o efeito avaliável
troca *"este texto sustenta aquele texto?"* por **executar**, e sustenta a afirmação com um
teste já feito sobre `C-074`:

| fórmula | batem | falham |
|---|--:|--:|
| `/1536` | **36** | 0 |
| `/1537` | 0 | **36** |

E conclui: *"a camada 1 de `T-138` também pega o `1537` — mas porque o dígito não aparece na
prosa citada. **Isto pega porque a igualdade é falsa.** É uma diferença de natureza, não de
grau."*

**O que este parecer mediu.** Refiz a avaliação contra o mesmo artefato,
`research/tarefas/T-095/outbox/dados-contagens.csv` (4819 bytes, 39 linhas de dados), com a
mesma forma declarada na §3 — `c4/(p(p−1)) = (p² − 22p + 81 + 4a²)/den`, domínio
`p ≡ 1 mod 4, 5 ≤ p ≤ 409`.

| denominador | batem | falham |
|---|--:|--:|
| `/1536` (declarada) | **39** | 0 |
| `/1537` (adulterada) | **3** | 36 |
| `/1000` inventada da §1 | 0 | 39 |

As 39 linhas do CSV estão **todas** dentro do domínio declarado (`p` de 5 a 409, todos
`≡ 1 mod 4`), então nenhuma foi filtrada e a diferença não vem de recorte.

**A lacuna.** A tese da §3 está certa — a igualdade falsa é pega, e é diferente de grau. O
número que a ilustra está errado nas duas direções, e é o erro do lado `/1537` que importa.

## Achados

### 1. `bloqueante` — três linhas passam com QUALQUER denominador, e a proposta as conta como refutação

As 36 linhas que falham conferem exatamente. As outras três são estas:

| p | a | `c4_M0` | numerador `p²−22p+81+4a²` |
|--:|--:|--:|--:|
| 5 | 1 | 0 | **0** |
| 13 | −3 | 0 | **0** |
| 17 | 1 | 0 | **0** |

Nelas `0 = 0/1536 = 0/1537`. São **algebricamente mudas**: satisfazem a igualdade para qualquer
denominador, verdadeiro ou inventado. A §3 as contabiliza como `0 batem` no lado `/1537`; elas
batem.

**Por que isto é bloqueante, e não um errinho de contagem.** A consequência não é aritmética,
é de desenho:

> Uma asserção pode ser **verdadeira nos dados** enquanto os dados **não têm poder de
> distinguir** essa asserção de uma variante falsa.

Se o CSV tivesse apenas as três linhas mudas, `/1537` sairia **verdadeiro**, e o avaliador
imprimiria `batem: 3, falham: 0`. Ninguém saberia que a medição não mediu nada.

Isso é **a falha de `RC-T-126` um andar acima**: um veredito com aparência de conteúdo que não
carrega conteúdo. A proposta nasce para matar exatamente esse defeito e o recria na própria
saída — porque `verdadeiro/falso` sem poder discriminante é o `plan_found` da linguagem nova.

**Menor conserto:** o formato da §4 ganha, no resultado da avaliação, a contagem de linhas que
**separam** a asserção de uma variante adulterada — não só `batem/falham`. Medido aqui:
**36 de 39 (92,3%)** discriminam contra `/1537`. Esse número é o que autoriza ler `verdadeiro`
como lastro; sem ele, `verdadeiro` é o mesmo lastro fraco de antes, com sintaxe melhor.

Isto **não derruba a proposta.** Fortalece-a, e é barato: é uma coluna a mais, decidida agora,
enquanto o formato ainda é rascunho.

### 2. `maior` — a §9 põe como passo 2 uma ferramenta que hoje se recusa a rodar

A §9 ordena: *"2. **Estender `auditar-escala.js`** (…) Mais barato que formato novo"*, e
apresenta os passos 3 e 4 como os que dependem da decisão do passo 1.

Rodado em 2026-08-31, `node research/ferramentas/auditar-escala.js` sai com:

```
[auditar-escala] varredura incompleta: raiz resolvida = fontes-legadas
Rodar assim faz TODO claim sair como `nao_verificavel` — o que nao e um
resultado, e a ausencia de um.
```

A ferramenta **não roda na árvore de hoje**, pelo mesmo motivo da §7. Logo o passo 2 também
está atrás do passo 1, e a ordem proposta sugere que ele pode andar antes.

**Menor conserto:** a §9 declara que **os quatro** passos estão atrás da decisão sobre os
artefatos, em vez de dois.

### 3. `maior` — a §8 chega ao destino certo pelo argumento errado, e o argumento certo muda a decisão

A §8 justifica manter a linguagem fora do harness assim: *"misturá-las dentro do mesmo motor
recriaria a confusão que `RC-T-126` desmontou"*.

**Esse argumento não se sustenta contra o código de hoje.** `research/ferramentas/harness/motor.py`
já mistura, e ninguém alega que isso recriou confusão:

```
motor.py:528   citacoes = conferir_citacoes(metodos)      # T-135
motor.py:530   numeros  = conferir_numeros(...)           # T-138, camada 1
motor.py:538   rel      = busca(...)                      # o motor
motor.py:539   codigo, veredito = audita(prob, rel)       # auditor, subprocesso

motor.py:548   r["auditor"]  = {codigo, veredito}
motor.py:551   r["citacoes"] = citacoes
motor.py:552   r["numeros"]  = numeros
```

Confusão de leitor se resolve com **campos de veredito distintos**, que o `resumo.json` já tem,
não com ferramenta em outro lugar.

**O argumento que de fato sustenta a fronteira é outro, e a §8 não o dá:** `audita()` roda em
subprocesso e recebe **apenas `spec.json` e `report.json`**. Nada de disco. Uma avaliação de
asserção lê um CSV cujo caminho não está no spec — logo **o auditor independente não tem como
re-derivar `verdadeiro`**.

Pela regra do próprio acervo, isso torna `verdadeiro` **auto-relato**, da mesma natureza de
`r["citacoes"]` e `r["numeros"]`, que hoje já ficam grudados ao lado do veredito auditado sem
nunca passar por ele.

**Por que isto muda a decisão, e não só a redação.** A fronteira real não é
*"harness ou ferramenta própria"*; é *"o auditor enxerga o dado?"*. E aí a decisão bifurca:

| | o dado | consequência |
|---|---|---|
| **A** | entra no corpus declarado, endereçado por conteúdo | a avaliação **é auditável**: ganha regra espelho e forjaria, e cabe dentro do harness como qualquer capacidade |
| **B** | fica fora | `verdadeiro` tem de ser rotulado auto-relato, e nunca conta como auditado |

**A rota A dissolve o bloqueio da §7 no mesmo problema.** *"Os artefatos não sobreviveram ao
`legacy/`"* e *"o auditor não enxerga o dado"* são a mesma frase dita duas vezes: **o dado não é
corpus declarado**. Consertar a declaração fecha os dois.

E é barato de testar onde a proposta já testou: o CSV do `C-074` tem **4819 bytes e 39 linhas**.

**Menor conserto:** a §8 troca o argumento, e a §9 passo 1 deixa de ser *"decidir o destino dos
artefatos"* para ser *"decidir se o dado vira corpus declarado"* — que é a mesma decisão, dita
de um jeito que resolve os dois problemas de uma vez.

## Explicação rival

**Rival 1 — as três linhas mudas são recorte errado meu, não propriedade do dado.** Excluída
por medição: as 39 linhas estão todas dentro do domínio declarado (`p ≡ 1 mod 4`, `5 ≤ p ≤ 409`,
`p` de 5 a 409), então nenhum filtro escondeu ou incluiu linha. As três têm `c4_M0 = 0` **e**
numerador 0 — a mudez é algébrica, não de amostra.

**Rival 2 — a proposta usou outro artefato, ou outra coluna.** Não excluída com certeza: a §3
nomeia `dados-contagens.csv` e `c4: c4_M0`, que é o que usei, mas não publica o script. Se o
teste original filtrou as linhas de `c4 = 0` por alguma razão não escrita, o `36` do lado
`/1536` se explica — **e o `0` do lado `/1537` continua sem explicar**, porque sob esse mesmo
filtro as três não seriam contadas em nenhum dos dois lados. O achado 1 sobrevive às duas
leituras, e é por isso que ele é o bloqueante.

**Rival 3 — poder discriminante é preciosismo, já que `36 de 39` é alto.** Não excluída para
este caso, e é justamente o ponto: **hoje** é 92,3%. O número que interessa é o dos claims que
ainda não foram avaliados, e não há motivo para supor que todos tenham amostra tão limpa.
Medir isso custa uma coluna; descobrir depois custa outra `RC-T-126`.

## O que não caiu

Conferido e **de pé**:

- **§1, o diagnóstico.** `research/ferramentas/harness/motor.py:222` é literalmente
  `if not pre <= afirmado`, conjunto de strings contra conjunto de strings. A leitura da §1 —
  *"isso não é defeito do motor, é o que ele faz por desenho"* — está correta, e é a parte
  difícil de acertar;
- **§6, a classificação.** 32 + 11 + 17 = 60 executáveis, 20 sem forma, sobre 80. Bate com
  `RES-T-139` §2;
- **§7, o bloqueio do dado.** 9 de 80 citam artefato existente, 5 de forma executável. Bate com
  `RES-T-139`. E `329f324e` de fato removeu **3693 arquivos** sob `legacy/`;
- **§2, a recusa do modelo.** A sonda que mede antes de decidir, e a conclusão de que
  *"um juiz que diz sim para tudo é pior que nenhum"*, é o mesmo raciocínio que
  `RES-T-138` §5 já havia registrado. Não reexecutei a sonda; o argumento não depende dela para
  este parecer;
- **§5, a assimetria propor × julgar.** *"Um parser ruim custa tempo; um juiz ruim custa
  correção"* é a formulação certa, e é o que torna a rota do modelo defensável se um dia entrar;
- **§10, os três riscos declarados.** A proposta antecipa *"avaliar não é provar"*,
  *"formato novo é dívida nova"* e a fragilidade da classificação 60/20 — inclusive nomeando
  `C-078` e `C-108` como fronteira. Nenhum dos três achados deste parecer contradiz a §10; o
  achado 1 é justamente o quarto risco que ela não previu.

**A proposta é bem feita, e este parecer não pede que ela seja abandonada.** Pede que a vitrine
seja corrigida antes de ser usada para decidir — porque a §10 declara que `T-139` foi escrita
para permitir o desfecho *"não construir"*, e decidir por qualquer um dos dois lados sobre um
número errado é decidir sobre nada.

## Oportunidades

1. **`defeito` / `divergencia-nao-comparada`** — o avaliador de asserção não pode publicar
   `verdadeiro` sem publicar quantas linhas discriminam. É o achado 1 promovido a regra do
   formato, antes de existir formato.

2. **`defeito` / `residuo-de-conserto`** — **fora do escopo desta proposta, e mais urgente que
   ela.** `RES-T-139` §3 registra: *"Os dois primeiros são meus. Em 21/ago eu nomeei
   `np_cm_transition.cpp` na célula de `C-020` para fechar `RC-C-020`, e **recompilei e rodei**
   `auditoria_r_crivo.cpp` para fechar `RC-C-043`."* Os dois arquivos estão fora da árvore desde
   `329f324e`. Portanto **há revisões críticas já fechadas cujo lastro nenhum terceiro consegue
   reproduzir hoje** — passivo aberto, independente de a linguagem ser construída ou não. A
   proposta cita a perda como bloqueio logístico da §7; a consequência para o que já foi fechado
   não é tratada em lugar nenhum.

3. **`registro`** — o `resumo.json` já publica dois tipos de veredito lado a lado
   (`r["auditor"]`, re-derivado; `r["citacoes"]` e `r["numeros"]`, auto-relato) sem que o
   documento diga qual é qual. Antes de acrescentar um terceiro, vale nomear a distinção no
   próprio artefato — é a *fronteira honesta* que o projeto irmão já aplica à instrumentação de
   custo.
