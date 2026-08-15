---
id: OP-033
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-033
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-033 — REGISTRY linha 101 (C-013) e incoerente com seu proprio documento-base: datada 14/mai contra base de 17/mai, guarda 0.894 que a base chama insuficiente

## Oportunidade

A linha 101 do REGISTRY (C-013) esta incoerente com o documento que se declara sua base, independentemente da contradicao prosa contra tabela: e datada 14/mai enquanto a base e de 17/mai, guarda 0.894 (detrend LINEAR, que a base classifica como insuficiente) e cita como evidencia Drift residual e logaritmico, que e o achado que substitui esse valor por theta_LOG = 0.547.

## Por que vale

E separavel da decisao de merito sobre C-012/C-013: mesmo que o dono decida manter as duas linhas como confirmadas, a linha continua errada contra a sua propria fonte. Registrar em separado impede que o defeito seja enterrado junto com a decisao de merito, que e o que aconteceu ate agora. Alem disso os dois documentos-base discordam entre si na mesma corrida de 50.8M primos: o de 16/mai reporta theta_raw = 1.10 e detrended = 0.894; o de 17/mai reporta RAW = 1.200 e LINEAR = 0.893.

## Custo estimado

Baixo em execucao, alto em autoridade: uma linha do REGISTRY, que vive em obsidian/. Escolher qual valor vale (0.894, 0.893 ou 0.547) e revisao cientifica do dono, nao conserto de registro.

## Critério de morte

Comparar os dois documentos-base linha a linha para a mesma corrida. Se a diferenca 1.10 contra 1.200 e 0.894 contra 0.893 tiver explicacao declarada em algum dos dois (corridas distintas, arredondamento declarado), a incoerencia e aparente e esta oportunidade morre.

## Busca de duplicata

Buscado por C-013, por 0.894, por 0.893 e por linha 101 nas 47 fontes do bundle de T-033 e na fila OP-001..OP-030. OP-020 cobre a contradicao prosa contra tabela; este defeito e o que sobra depois de ela ser resolvida em qualquer direcao.

## Decisão

**Encerrada em 2026-08-14. A acusação como escrita cai; o defeito ao lado dela é real e foi
consertado.**

**O que cai.** A oportunidade afirma que a linha 101 é *"datada 14/mai contra base de
17/mai"*. A premissa é que a coluna `Data` registra quando a linha foi **escrita**, e o
próprio `REGISTRY` a refuta: `C-014`, três linhas abaixo, tem `13→21/mai`. Uma linha escrita
uma vez não tem duas datas de escrita; uma **medição** tem. `OP-038` já havia registrado
isso, e tem razão.

**O que é real, e nenhuma das duas viu.** O mesmo arquivo se contradizia: a linha 22 declara
*"Claims retratados: C-012, C-013"* enquanto a linha 100 mostrava `C-012` com **✅**. A
convenção de retratação existe e é aplicada em `C-004`, `C-034` e `C-046` — texto riscado,
`❌`, e o `R-NN`. `C-012` não a tinha. Agora tem:

> `| C-012 | ~~Σa_p/√p é soma correta para M₂ EC~~ | ❌ R-09 | … |`

O instrumento é mais duro que o registro: `m2_ec_psiE.cpp` imprime *"θ_EC (Σa_p/√p,
**ANTIGO**): 0.894 (era soma **ERRADA**!)"*. `R-09` retratou exatamente o enunciado de
`C-012`, em 17/mai.

**A varredura das 13, e dois falso-positivos meus.** Das 13 retrações, 6 citam claim. Três
estavam marcadas. Das outras três, **só `C-012` era defeito**:

| claim | por que não é defeito |
|---|---|
| `C-051` | `R-07` retrata *"Gaps seguem GUE"*; `C-051` diz *"não-GUE"* e *"Refuta GUE"*. É a **prova** da retração, não o retratado |
| `C-044` | `R-12` é retratação **parcial** da 4ª lei, e a linha de `C-044` já a documenta em texto. Leis 1–3 intactas |

A coluna de referência de uma retração mistura *o claim retratado* com *a evidência que a
sustenta*, e só ler o enunciado distingue os dois. Quase marquei `C-051` como retratado.

**O que ficou aberto:** `C-013` é declarado retratado **só no resumo** — a linha de `R-10`
retrata outra frase e cita `m2_generic_run.cpp`, não `C-013`. Marcá-lo com base só no resumo
seria afirmar mais do que a evidência sustenta. Registrado como `OP-053`, com as três saídas
possíveis e o critério que decide entre elas.

84 entidades recertificadas (`recertificar.js`).
