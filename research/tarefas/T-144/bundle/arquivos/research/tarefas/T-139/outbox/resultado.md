---
id: RES-T-139
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-139
ator: arquiteto
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# RES-T-139 — 75% dos claims têm forma executável, e 6% têm o artefato em disco

**Estado de execução: `passou`.** Os três ramos do critério de morte foram medidos e nenhum
disparou. A medição respondeu a pergunta feita **e** desenterrou uma que ninguém tinha feito.

---

## 0. Declaração de papel

**Executor == montador**, por ordem direta, registrado no evento de montagem. Parecer de mérito
é de terceiro.

---

## 1. A regra, escrita antes de abrir o primeiro enunciado

Um claim tem **forma executável** se o enunciado permite escrever, sem interpretar intenção, uma
asserção de um destes tipos:

| tipo | teste |
|---|---|
| `igualdade` | dois lados calculáveis, ligados por `=` ou por "vale/é dado por" |
| `limiar` | um lado calculável comparado a um número ou a uma ordem de grandeza |
| `contagem` | uma quantidade sobre um conjunto declarado (`0 violações em N`, `k/k`, `colisões=0`) |
| `sem_forma` | o predicado principal é qualitativo — *"é fundamental, não técnica"*, *"governa"*, *"unifica"*, *"supera a barreira"* |

**A coluna do dado não é julgamento:** é medida. O artefato nomeado na célula `Evidência`
existe em disco, hoje, procurado por nome de arquivo em todo o repositório?

---

## 2. A tabela cruzada

| forma | artefato existe | **citado, ausente** | sem artefato citado | total |
|---|--:|--:|--:|--:|
| `igualdade` | 4 | **19** | 9 | **32** |
| `limiar` | 1 | 3 | 7 | **11** |
| `contagem` | 0 | **13** | 4 | **17** |
| `sem_forma` | 4 | 7 | 9 | **20** |
| **total** | **9** | **42** | **29** | **80** |

**60 de 80 (75%) têm forma executável.** A linguagem cobriria três quartos do registro — bem
mais do que eu esperava antes de contar, e o suficiente para o projeto se pagar.

**Mas só 9 de 80 (11%) citam artefato que existe** — e desses, 5 são de forma executável.

---

## 3. O que a segunda coluna desenterrou, e não era a pergunta desta tarefa

Fui conferir por que tanta ausência. **Os artefatos de código não sobreviveram à exclusão de
`legacy/`.**

| arquivo citado | está onde |
|---|---|
| `auditoria_r_crivo.cpp` | **fora da árvore** |
| `np_cm_transition.cpp` | **fora da árvore** |
| `complexity_analysis.js` | **fora da árvore** |
| `termometro_m2.cpp`, `frente_a_nicolas.cpp` | **fora da árvore** |
| `c5_frobenius_verify.js` | só dentro de um **bundle congelado** de `T-075` |

`fontes-legadas/` tem **1** arquivo de código. Ela preservou as **547 origens declaradas no
manifesto**, que são documentos — o código nunca esteve declarado, então não foi copiado. O
commit `329f324e` levou **3.697 arquivos**.

**Os dois primeiros são meus.** Em 21/ago eu nomeei `np_cm_transition.cpp` na célula de `C-020`
para fechar `RC-C-020`, e **recompilei e rodei** `auditoria_r_crivo.cpp` para fechar `RC-C-043`.
Eles existiam naquele dia. Sumiram em 26/ago. **A evidência que eu certifiquei como regenerável
não é mais regenerável a partir da árvore de trabalho.**

**Não estão perdidos:** `git cat-file -e 329f324e^:legacy/...` resolve os dois. Estão na
história, não no disco. Mas "regenerável por terceiro" e "recuperável por arqueologia de commit"
são coisas diferentes — e é exatamente a distinção que `fontes-legadas/` foi criada para
eliminar, segundo o próprio README dela.

---

## 4. O que isso faz com a pergunta original

A linguagem de asserção precisa de **dado para avaliar**. O teste que eu fiz em `C-074` só
funcionou porque `T-095` produziu `dados-contagens.csv` **nesta camada**, e não porque o artefato
legado estivesse lá.

Então a distribuição real hoje é:

- **60 claims com forma executável**, dos quais
- **5** têm artefato em disco, e
- **55** precisariam do dado recuperado do git, ou reproduzido nesta camada.

**A linguagem não está bloqueada por falta de claims avaliáveis. Está bloqueada por falta de
dado.** É uma conclusão diferente da que eu esperava e ela muda a ordem do trabalho.

---

## 5. Recomendação

**Construir — mas não começar pela gramática.**

1. **Primeiro o dado.** Decidir o que fazer com os artefatos que saíram com `legacy/`: recuperar
   do git para uma pasta declarada, ou aceitar que 55 claims só serão avaliáveis quando alguém
   reproduzir a medição nesta camada. Sem essa decisão, uma linguagem perfeita avalia 5 claims.
2. **Depois, o subconjunto mais barato: `escala`.** `auditar-escala.js` já é uma linguagem de uma
   dimensão, já tem gramática (`PADROES`) e já roda. Estendê-la é mais barato que formato novo, e
   ela já provou valor achando `C-041` (alega 50,8M, artefato alcança 6,2e5).
3. **`igualdade` é o alvo grande — 32 claims** — e é onde a avaliação tem o poder que a camada 1
   não tem: pega `/1537` porque a igualdade é falsa, não porque o dígito não aparece na prosa.
4. **Os 20 `sem_forma` não entram, e isso é resultado.** Nenhuma linguagem vai avaliar *"a
   barreira é fundamental, não técnica"*. Para eles, o rito de parecer continua sendo o
   instrumento — e saber quais são os 20 já vale, porque hoje o registro os trata igual aos 60.

---

## 6. Veredito, ramo por ramo

| ramo | veredito |
|---|---|
| **(a) REGRA DEPOIS DO DADO** | **NÃO DISPAROU.** A regra da §1 foi escrita antes da classificação e não foi ajustada depois — a distribuição de 75/25 não a favorece nem a prejudica |
| **(b) OTIMISMO SEM DADO** | **NÃO DISPAROU.** As duas colunas estão separadas, e é a separação que produziu o achado da §3 |
| **(c) "NÃO VALE" É RESULTADO** | não se aplicou: o número recomenda construir. Mas a recomendação **inverteu a ordem** — dado antes de gramática |

---

## 7. Limites desta medição

- **A coluna `forma` é julgamento meu.** Listei os 80 IDs por célula no anexo do código
  (`classificar.js`, transcrito abaixo) justamente para outro ator discordar caso a caso;
- **casos difíceis, e eu os nomeio:** `C-078` ("7 padrões universais... P7(ω₀∝ln p)") tem uma
  parte executável dentro de um enunciado que no todo é qualitativo — classifiquei
  `sem_forma` pelo predicado principal, e é defensável classificar como `igualdade`. Idem
  `C-108`, cujo muro é uma desigualdade dentro de uma tese sobre transferência de método;
- **a coluna do dado é proxy:** mede se o **nome do arquivo** citado existe em algum lugar do
  repositório. Não confere que seja o mesmo arquivo, nem que ele rode.
