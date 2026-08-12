---
id: RC-C-020
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: C-020
severidade: bloqueante
estado: aberta
origem: decisao das oportunidades abertas
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# RC-C-020 — evidencia declarada e uma frase, nao um artefato

## Contrato e execução

`C-020` afirma *"Transição NP x CM: Lei Ressonador governa SAT->UNSAT"*, status `CONFIRMED`.
A evidência declarada, na íntegra, é: **"3 frentes unificadas"**.

Não há artefato. Não há script, dataset, saída, nem referência a documento. A célula de
evidência contém uma afirmação sobre o estado do projeto, não um meio de verificar o
enunciado.

## Achados

**1 — `bloqueante`. Nenhum estado epistêmico é atribuível.**
Não é o caso de a evidência ser fraca: ela não existe como evidência. `confirmado_no_escopo`
exige artefato regenerável; `apoiado` exige medição; até `inconclusivo` exige que algo tenha
sido testado. "3 frentes unificadas" não sustenta nenhum dos três.
*Menor conserto:* nomear o artefato que já existe, se existir — as três frentes citadas
presumivelmente produziram alguma coisa.

**2 — `maior`. O tipo de enunciado foi escolhido pela guarda que ele evita.**
`hipotese_experimental` combinado com `CONFIRMED` e o rigor que esta evidência sustenta
**quebra o validador** — a ferramenta está funcionando. A saída de trocar o tipo por um que
passe no gate é o defeito, não o conserto.
*Menor conserto:* manter o tipo correto e ajustar o estado, não o contrário.

**3 — `menor`. "Governa" é mais forte do que qualquer evidência aqui autorizaria.**
O verbo afirma relação causal entre a Lei Ressonador e a transição SAT->UNSAT. Mesmo com
artefato, correlação medida não sustenta "governa".

## Explicação rival

**A rival mais barata: as três frentes concordam por construção, não por descoberta.**
Se as três compartilham parametrização, gerador de instâncias ou critério de transição, a
"unificação" é consequência da montagem, não evidência de uma lei comum.

**Não foi excluída** — não há como excluir sem saber quais são as três frentes e o que cada
uma mediu. Essa é precisamente a informação que a célula de evidência deveria conter.

## O que não caiu

**Nada foi refutado, e isso não é endosso.** O enunciado pode estar certo: não há neste
parecer nenhum dado que o contrarie. O que há é ausência total de meio de verificação — que
é motivo para não afirmar, não para negar.

A distinção importa para o destino: `C-020` **não deve ser retratado**. Retratação afirma que
o enunciado caiu; aqui ele nunca foi levantado.

## Menor conserto

Uma de duas, e as duas são baratas:

1. **nomear o artefato** — se as três frentes produziram script, dataset ou documento,
   citá-lo fecha o parecer sem mudar o enunciado. É a primeira coisa a tentar;
2. **rebaixar o estado** para `nao_testado`, mantendo `hipotese_experimental`, e mover o
   enunciado para a fila de investigação com critério de morte declarado.

A segunda é a saída honesta se a primeira falhar, e não custa nada além de aceitar que o
`CONFIRMED` estava errado desde maio.
