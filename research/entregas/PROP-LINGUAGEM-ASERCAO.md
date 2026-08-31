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

### O teste já foi feito

Avaliei a forma de `C-074` contra o CSV que `T-095` produziu:

| fórmula | batem | falham |
|---|--:|--:|
| `/1536` | **36** | 0 |
| `/1537` | 0 | **36** |

A camada 1 de `T-138` também pega o `1537` — mas porque o dígito não aparece na prosa citada.
**Isto pega porque a igualdade é falsa.** É uma diferença de natureza, não de grau.

---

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

## 8. Fronteira com o harness — e por que ela importa

**Esta linguagem não é uma alteração do harness.** As duas respondem perguntas diferentes:

| | pergunta | veredito |
|---|---|---|
| harness | existe rota declarada até o destino? | `plan_found` / `no_verified_path` |
| linguagem | esta afirmação vale nestes dados? | verdadeiro / falso / não avaliável |

Misturá-las dentro do mesmo motor recriaria a confusão que `RC-T-126` desmontou: alguém lendo
`plan_found` como verdade do claim.

**A fronteira proposta:**

- o **motor externo** (`harness/versoes/<id>/`) fica congelado — é cópia com proveniência, e
  alterá-lo quebraria a capacidade de rodar a entrada de ontem no motor de ontem;
- o **driver** (`harness/motor.py`) pode crescer com conferências determinísticas — foi o que
  `T-135` e `T-138` fizeram;
- a **linguagem** nasce como ferramenta própria. Pode alimentar o harness depois; não depende
  dele. O teste de `C-074` rodou direto contra o CSV, sem motor nenhum.

---

## 9. Ordem de construção proposta

1. **Decidir o destino dos artefatos** que saíram com `legacy/`. Sem isso, tudo abaixo avalia 5
   claims. É decisão, não código.
2. **Estender `auditar-escala.js`**, que já é uma linguagem de uma dimensão, com gramática e
   valor provado. Mais barato que formato novo, e ensina antes de generalizar.
3. **`igualdade`** — o alvo grande, 32 claims, e onde a avaliação tem o poder que nenhuma camada
   de conferência textual tem.
4. **`contagem` e `limiar`** — depois, com o que os dois primeiros ensinarem.

---

## 10. O que pode dar errado, e é honesto dizer antes

- **A classificação 60/20 é julgamento de um ator só.** `C-078` e `C-108` ficaram na fronteira —
  têm parte executável dentro de enunciado qualitativo, e classifiquei pelo predicado principal.
  A leitura oposta é defensável e move o número que sustenta esta proposta;
- **avaliar não é provar.** Uma igualdade que bate em 36 primos continua sendo verdade sobre 36
  primos. A linguagem elimina o erro de transcrição e a fórmula adulterada; ela **não** eleva
  rigor, e ler `verdadeiro` como `R3` seria o mesmo erro de leitura de novo, com sintaxe melhor;
- **formato novo é dívida nova.** Se a linguagem cobrir menos claims do que custa manter, o
  desfecho certo é não construir — e `T-139` foi escrita para permitir esse desfecho.
