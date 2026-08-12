---
id: research.oportunidades.decisoes-pendentes.v1
tipo_documento: operacao.fila
estado_documental: substituido
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Decisões pendentes do dono — oportunidades que a migração não pode resolver


> **Substituido por `DEC-003` em 11/ago.** O dono delegou a decisao das dez oportunidades
> abertas ao arquiteto. Este documento existia porque a decisao era dele; deixa de valer como
> fila e permanece como registro do que estava pendente e por que. As seis descritas abaixo
> foram decididas em `DEC-003` secao 4.

Seis oportunidades ficaram abertas **por regra, não por falta de trabalho**. Cada uma exige
alterar o registro canônico ou tomar uma decisão científica, e nenhuma dessas é ato de
migração.

> A regra que as prende: nada entra ou muda na superfície canônica sem aprovação explícita
> do dono, e nenhum agente propõe redação de claim fora do canal de Proposta. Cinco delas
> mexem no `REGISTRY`; a sexta é matemática.

## 1. As seis, por severidade

### `OP-010` — `C-043` cita evidência que o refuta

O mais grave da migração. O claim afirma `R_crivo = -0.034`, está `CONFIRMED`, e o script
que cita como evidência conclui textualmente *"AMBOS contradizem 'R_crivo -> -0.034'"* e
*"O relatório original tinha ERRO DE SINAL no limite!"*.

Os 10 pontos medidos são negativos e sobem para zero; o ajuste extrapola **positivo**.

**Três saídas, e a primeira é a mais barata:**

1. **retratar** — a auditoria já satisfaz o piso de retratação confirmada (script nomeado,
   comando, saída). Custo: uma linha em `RETRACTIONS.md` e mudança de status;
2. **corrigir o enunciado** para o que os dados sustentam — valores negativos crescentes,
   limite extrapolado positivo. É afirmação diferente, e possivelmente mais interessante;
3. **contra-auditar** — se houver razão para crer que ajuste linear em `1/ln(x)` é a forma
   errada de extrapolar. Aí o artefato tem de ser produzido pela contra-auditoria.

### `OP-007` — `C-020` confirmado sem evidência que sustente classificação alguma

Evidência declarada, na íntegra: **"3 frentes unificadas"**. O tipo correto
(`hipotese_experimental`) combinado com `CONFIRMED` e o rigor que a evidência sustenta
**quebra o validador**. Não é falha de ferramenta: é a ferramenta funcionando.

**Saídas:** produzir medição própria que sustente R3; rebaixar o estado epistêmico no
registro; ou defender outro tipo de enunciado — mas escolher tipo pela guarda que ele evita
é o defeito, não a saída.

### `OP-008` — `C-041` cita script que não alcança a escala afirmada

O claim diz 50,8 milhões de primos; o script citado varre 10⁷ (~620 mil). O número vem de
`validacao_v2.cpp`, **não mencionado**. O rigor R3 sobrevive porque as duas escalas existem
— mas isso só é visível auditando o fonte.

**Saída:** acrescentar o script correto à evidência. Não altera rigor, estado nem enunciado.
Vale o passo adjacente: varrer os demais claims em busca do mesmo padrão.

### `OP-009` — `C-097` empacota dois enunciados

Uma equivalência algébrica **e** uma barreira espectral, na mesma linha. Um claim é a
unidade que recebe status, rigor e retratação; dois enunciados num só tornam o estado
indecidível.

**Saída:** dividir em dois claims, preservando `C-097` sem renumeração e dando ID novo ao
segundo, com relação explícita. Mitigado na migração classificando como
`tese_argumentativa` — o que trata o sintoma, não a causa.

### `OP-003` — duas causas para o mesmo sobreajuste de `W₃`

`DOSSIE_C6.md` §2 diz overfitting estatístico (34 features / 34 pontos); a hipótese `H-002`
diz erro de grau polinomial mais espaço de Hecke multidimensional. **Não são equivalentes** e
implicam correções diferentes: mudar o protocolo de validação, ou mudar o espaço de busca.

**Saída:** decisão de mérito — qual causa é a real, ou se ambas operam e em que ordem. Não é
conserto redacional. Precedente: `R-06` carrega o mesmo defeito ("Fabricado" × "sobreposição
CRT").

### `OP-004` — o detector de tautologia não implementa o teste que lhe dá nome

`detector_tautologia_polinomial.js` tem auto-teste de ground truth com abort, mas **nunca
avalia `p` composto**. A lacuna é reconhecida pelos próprios documentos como recomendação
não implementada.

**Por que não é minha:** para famílias em que `u` e `T₅` não estão definidos fora dos
primos, "avaliar em `p` composto" exige antes uma **extensão declarada do domínio** — decisão
matemática, não arquitetural. Implementar sem resolver isso produziria um gate que sempre
falha, pior que não ter gate.

**Saída mínima honesta, se a extensão não for possível:** o detector declarar na saída que o
teste direto não se aplica àquela classe, em vez de emitir veredito silencioso.

## 2. O que já foi feito para cada uma

Todas as seis estão documentadas com evidência verificável, caminho do artefato e as saídas
possíveis enumeradas. Nenhuma exige investigação nova para ser decidida — exigem **decisão**.

Duas têm consequência imediata na migração: `C-020` e `C-043` ficaram fora dos 70 claims
preparados, e continuarão fora enquanto não forem resolvidas.

## 3. O que NÃO fazer

Nenhuma destas se resolve marcando a oportunidade como encerrada sem tocar a causa.
`OP-005` foi encerrada porque a norma **mudou**; `OP-001`, `OP-002` e `OP-006` porque o
artefato **foi criado**. Encerrar as seis sem ato correspondente transformaria a fila em
teatro — que é exatamente o defeito que o loop legado tinha, e que esta arquitetura existe
para não repetir.
