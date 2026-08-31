---
id: RES-T-131
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-131
ator: arquiteto
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# RES-T-131 — `projetar.js` enumera pela união e publica a distância entre as camadas

**Estado de execução: `passou`.** Os três ramos do critério de morte foram medidos e nenhum
disparou.

---

## 0. Declaração de papel

**Executor == montador**, como nas rodadas anteriores, por ordem direta e registrado no evento
de montagem. Não é conformidade; o parecer de mérito é de terceiro.

---

## 1. A troca cega foi recusada, e essa é a decisão da entrega

A tarefa pedia enumerar de `research/`. **Medido antes de codar:** o `REGISTRY` tem **80**
claims e `research/evidencias/brain/` tem **70** dossiês. Trocar a fonte publicaria 70 e sumiria
com **10** — `C-012`, `C-013`, `C-020`, `C-043`, `C-044`, `C-083`, `C-092`, `C-093`, `C-094` e
`C-112` — sem nenhum sinal para o leitor.

Projeção que encolhe sem se declarar é **pior** que projeção legada, porque parece completa. É o
ramo (a) do critério de morte, e ele existia justamente para impedir que eu fizesse o que foi
pedido literalmente.

**O que foi feito no lugar:** a lista passa a ser a **união** das duas camadas, cada claim
carrega `presente_em` (`ambos` | `so_legado` | `so_research`), e a projeção **publica a
distância**.

---

## 2. O que `index.md` ganhou

```
## Reconciliacao das duas camadas

- nas duas camadas: 70
- so no legado, ainda sem dossie em `research/`: 10 — C-012, C-013, C-020, C-083,
  C-112, C-043, C-044, C-092, C-093, C-094
- so em `research/`, sem linha no `REGISTRY`: 0
```

Mais o critério de encerramento, escrito na própria projeção: **a leitura do legado pode cair
quando essa lista ficar vazia E todas as entidades estiverem em `migrada`** — as duas condições,
não uma. Hoje faltam 10 dossiês para a primeira e 70 promoções para a segunda.

Isso é o que transforma "a projeção encolheu" em "a projeção declara o que ainda não migrou", e
é o número que diz **quando** o legado deixa de ser necessário para enumerar.

**`so_research` é zero hoje, e o dia em que deixar de ser é achado:** significa que a camada
nova ganhou entidade que o legado nunca teve. Com a enumeração saindo só do legado, ninguém
enxergaria isso.

---

## 3. Autoridade não mudou, e a entrega afirma isso explicitamente

`applyResearchOwnership` continua sobrepondo campos **apenas** em fase `migrada`. Enquanto a
fase for `preparada`, o conteúdo do claim segue vindo do legado, por `AGENTS.md` §2.4.

**Enumerar é dizer quem está na lista; autoridade é dizer de onde vem o conteúdo de quem está
nela.** As duas se parecem e são coisas diferentes — o ramo (b) do critério de morte existia
para essa confusão, e não disparou.

---

## 4. Veredito, ramo por ramo

| ramo | veredito |
|---|---|
| **(a) TRUNCAMENTO SILENCIOSO** | **NÃO DISPAROU.** A projeção publica 80 claims e nomeia os 10 que só existem no legado |
| **(b) AUTORIDADE TROCADA** | **NÃO DISPAROU.** `applyResearchOwnership` intocado; sobreposição só em `migrada` |
| **(c) REGRESSÃO** | **NÃO DISPAROU.** `npm test` 238 passando, 0 falhando; `validar.js` passa com 4524 documentos; `projetar.js` regenera com 80 claims e 13 retratações |

---

## 5. O teste mudou de enunciado, e não foi afrouxado

`"projecao viva representa o REGISTRY completo"` afirmava `graph.claims.length ===
registry.claims.length`. Com a união, essa igualdade vale **só enquanto** não houver dossiê sem
linha no legado — ela viraria falsa exatamente no caso que a mudança existe para tornar visível.

Passou a afirmar a **relação**, que é verdadeira nos dois regimes:

- `claims.length === registry.claims.length + so_research.length`
- `ambos + so_legado.length === registry.claims.length`
- cada ID em `so_legado` sai marcado `presente_em: "so_legado"`
- `renderIndex` contém a seção de reconciliação — a distância tem de ser **publicada**, não só
  calculada

O piso `>= 79` do REGISTRY continua, pela razão que o comentário dele já declarava.

---

## 6. O que isto NÃO resolve

**Não solta `fontes-legadas/`.** Este era o item 2 de três, e os outros dois seguem de pé:

1. faltam **10 dossiês** (`T-127` prepara 8; `C-012` e `C-013` ficam fora por contradição viva
   registrada em `OP-020`);
2. **630 linhas** de `propriedade.md` declaram `origem_legada` em `fontes-legadas/` com
   `hash_legado`, e `propriedade.js` exige o arquivo vivo e batendo **em toda fase, inclusive
   depois de `migrada`**. Nenhuma migração solta um byte dali. É decisão de norma, não conserto.

E não promove nada: as 70 entidades seguem em `preparada`, e promover é ato do
revisor-integrador com comando próprio (`migrar.js promote`, de `T-128`).
