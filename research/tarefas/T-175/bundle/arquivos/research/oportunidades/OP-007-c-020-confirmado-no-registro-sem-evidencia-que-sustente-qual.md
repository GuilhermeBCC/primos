---
id: OP-007
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: sem_desfecho
origem: auditoria de claims lote 1, 10/ago
criado_em: 2026-08-10
medido_em:
  - research/migracao/auditorias/claims-lote1-2026-08-10.md@7aa72e192549
atualizado_em: 2026-09-07
---

# OP-007 — C-020 confirmado no registro sem evidencia que sustente qualquer classificacao valida

## Oportunidade

`C-020` está no registro canônico como **CONFIRMED**, mas sua evidência declarada não
sustenta nenhuma combinação de classificação que o validador da camada nova aceite.

## Por que vale

A linha inteira do registro é:

```
| C-020 | Transição NP×CM: Lei Ressonador governa SAT→UNSAT | ✅ | 3 frentes unificadas | 15/mai |
```

**"3 frentes unificadas" é toda a evidência.** Sem script nomeado, sem escala, sem contagem,
sem controle. É leitura interpretativa de resultados de outras frentes, não medição própria.

O enunciado é uma hipótese mecanística falseável — algo *governa* uma transição —, logo o
tipo canônico correto é `hipotese_experimental`. Combinado com o status `CONFIRMED` do
registro, que `prepare-claim` mapeia para `confirmado_no_escopo`, e com o rigor que a
evidência sustenta (R1, no máximo), a combinação **quebra o validador**:

> `hipotese confirmada no escopo exige R3 ou R4` — `research/ferramentas/validar.js:126-130`

Não é problema de ferramenta: é a ferramenta funcionando. A regra existe exatamente para
impedir que hipótese sem evidência circule como confirmada.

**O que torna isto mais que um caso isolado:** durante a classificação, o tipo
`interpretacao` foi atribuído primeiro — e teria passado. O revisor adversarial mostrou que
essa escolha **contornava a guarda**. Ou seja, existe um caminho pelo qual um claim sem
evidência mensurável entra na camada nova sem disparar nada, se quem classificar escolher um
tipo que não tem regra condicional. A guarda depende de o tipo estar certo.

## Custo estimado

A correção não é técnica e não é do arquiteto. Três saídas, todas do dono:

1. **produzir evidência** que sustente R3 — medição própria, com script e escala, do que
   hoje é só "3 frentes unificadas";
2. **rebaixar o estado epistêmico** no registro legado, de confirmado para apoiado ou
   contestado, o que é ato de retratação parcial e segue o rito do §41;
3. **defender outro tipo de enunciado** — mas `interpretacao` não descreve o conteúdo, e
   escolher tipo pela guarda que ele evita é o defeito, não a saída.

Enquanto nenhuma acontecer, `C-020` fica fora da migração. Isso **não** o remove do registro
legado, que continua autoritativo.

## Busca de duplicata

Buscado por `C-020` e `Ressonador` em `research/`: aparece em
`research/migracao/auditorias/claims-lote1-2026-08-10.md` §4, que é a auditoria que originou
esta oportunidade. Nenhuma anterior. `OP-003` também trata de defeito no registro, mas é
sobre duas causas para uma retratação — assunto distinto.

Vale registrar um vizinho não-duplicado: `C-078` ("7 padrões **universais**" a partir de 5
primos) também não sustenta o piso R3, mas **passa** no validador porque
`resultado_computacional` não tem regra condicional. Ficou classificado em R1 e migrou. Se o
dono quiser varrer o registro por claims cuja evidência não sustenta o piso do §42, os dois
são os primeiros candidatos — mas essa varredura é decisão dele, não desta oportunidade.

## Decisão

**Decidida em 11/ago pelo arquiteto, por delegação explícita do dono.**

**Não é retratação e não é troca de tipo.** O enunciado nunca foi levantado — não há o que
derrubar; e escolher tipo pela guarda que ele evita é o defeito, não a saída.

Encaminhada para **`T-009`**: localizar o artefato das três frentes, ou propor rebaixamento
para `nao_testado` mantendo `hipotese_experimental`. Bloqueio ativo: `RC-C-020`, severidade
`bloqueante`.
