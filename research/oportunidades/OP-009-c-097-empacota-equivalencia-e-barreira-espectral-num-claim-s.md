---
id: OP-009
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: em_tarefa
origem: revisao adversarial do lote 2 de claims, 11/ago
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# OP-009 — C-097 empacota equivalencia e barreira espectral num claim so

## Oportunidade

O `C-097` afirma, numa linha só, **duas coisas distintas**: uma equivalência algébrica
(`𝒫_k ≡ f(A, A²,…, Aᵏ)`) **e** uma barreira espectral irremovível para SRGs cospectrais.
São enunciados diferentes, com evidências diferentes, e não podem receber um estado
epistemológico comum.

## Por que vale

Um claim é a unidade que recebe status, rigor e retratação. Empacotar dois enunciados num
só torna impossível responder perguntas básicas: se a barreira cair, o que acontece com a
equivalência? Se a equivalência for demonstrada e a barreira não, qual é o rigor da linha?

O efeito prático apareceu na classificação. O tipo `equivalencia` implica relação
demonstrada, mas a evidência disponível (um script e duas seções de um documento de teorema)
não sustenta demonstração, e o rigor honesto é R2. Ficou uma combinação internamente
incoerente: tipo que afirma prova, rigor que diz que não há.

Resolvido na migração classificando como `tese_argumentativa` — que descreve corretamente
uma afirmação sustentada por argumento e verificação parcial, sem alegar demonstração.
**Isso trata o sintoma, não a causa:** o claim continua sendo dois.

É o mesmo defeito de forma que o piso de rigor para retratações nomeia — *uma retratação
declara UMA causa* — aplicado ao lado da adição: **um claim declara UM enunciado**.

## Custo estimado

Baixo em execução, mas **não é ato de migração**. Dividir `C-097` em dois claims altera o
registro canônico e segue o rito de proposta com aprovação do dono. A migração não pode
fazê-lo, e por isso o documento migrou como está, com o defeito registrado aqui.

Se dividido, a numeração precisa preservar o histórico: `C-097` não pode ser renumerado, e
o segundo enunciado recebe ID novo com relação explícita ao original.

## Busca de duplicata

Buscado por `C-097`, `barreira espectral` e `equivalencia algebrica` em `research/`:
aparece no dossiê preparado e na auditoria do lote 2. Nenhuma oportunidade anterior sobre
claims que empacotam enunciados. `OP-003` trata de duas **causas** para uma retratação —
defeito irmão, do outro lado do registro.

## Decisão

**Decidida em 11/ago pelo arquiteto, por delegação explícita do dono.**

**Não é rebaixamento nem retratação: é divisão** — e só se a barreira for resultado próprio.
Encaminhada para **`T-011`**, que primeiro verifica em `TEOREMA_COMPLETUDE.md` §6/§8 se a
barreira é corolário da equivalência; se for, fecha sem dividir.

Fica registrado que a classificação atual como `tese_argumentativa`, feita na migração, é
paliativo — foi o único tipo que acomoda dois enunciados, e por isso mesmo é o que esconde o
defeito. Bloqueio ativo: `RC-C-097`, severidade `bloqueante`.
