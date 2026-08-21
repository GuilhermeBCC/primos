---
id: RC-C-020
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: C-020
severidade: bloqueante
estado: resolvida
origem: decisao das oportunidades abertas
criado_em: 2026-08-11
atualizado_em: 2026-08-21
---

# RC-C-020 — evidencia declarada e uma frase, nao um artefato

> `estado: resolvida` em 2026-08-21 pelo arquiteto, por ordem do dono de destravar os
> pareceres bloqueantes abertos. Fechado pela **saida 1 do menor conserto** — nomear o
> artefato —, que era a que o proprio parecer manda tentar primeiro. O artefato existia em
> disco desde maio e ninguem o havia citado na celula: `RC-T-032` (13/ago) mediu script,
> comando e saida, e `research/entregas/T-009-c-020.md` (11/ago) ja o localizara. A celula
> `Evidencia` de `C-020` em `legacy/brain/REGISTRY.md` deixou de ser a frase
> *"3 frentes unificadas"* e passou a nomear `np_cm_transition.cpp` (comando no cabecalho do
> fonte), a saida `resultados_np_cm_transition_2026-05-15.md` (664.579 primos ate 10^7, 21
> ressonantes contra 23 nao-ressonantes, q <= 199) e quais sao as tres frentes. As 84
> entidades que fixavam o digest do `REGISTRY` foram recertificadas por
> `research/ferramentas/recertificar.js`; `validar.js` passa.
>
> **O enunciado nao mudou e nada foi promovido nem rebaixado** — a saida 1 fecha o achado 1
> sem tocar no enunciado, e e por isso que ela e a preferida.
>
> **O que este parecer NAO resolve, e segue de pe:** o achado 3 (`menor`) — *"governa"*
> afirma causalidade que evidencia de correlacao nao autoriza —, agora registrado em texto na
> propria celula; e o achado 2 (`maior`), que so se decide quando `C-020` ganhar dossie em
> `research/evidencias/brain/` (hoje nao tem) e alguem tiver de escolher tipo de enunciado e
> estado epistemico. Nenhum dos dois e bloqueante, por classificacao do proprio parecer.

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
