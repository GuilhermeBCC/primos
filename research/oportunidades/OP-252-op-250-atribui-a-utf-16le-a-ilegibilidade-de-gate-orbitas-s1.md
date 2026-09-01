---
id: OP-252
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-077 (montagem, agente-2)
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js@57d84e662331
atualizado_em: 2026-08-31
---

# OP-252 — OP-250 atribui a UTF-16LE a ilegibilidade de gate_orbitas_s1_311.js por grep, e o arquivo e UTF-8 valido: TextDecoder fatal decodifica os 25.232 bytes inteiros e a causa real sao 2 bytes NUL

## Oportunidade

`OP-250` afirma, como causa medida, que
`research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js` está em UTF-16LE e que por isso
o `grep` o reporta como binário. O arquivo é **UTF-8 válido**; a causa real são dois bytes NUL
em 25.232.

## Por que vale

**O que `OP-250` diz**, verbatim, na seção "Por que vale", item 1:

    (Lido com `node -e` decodificando o arquivo, que esta em UTF-16LE e por isso `grep` o
    reporta como `Binary file ... matches` — ver `OP-098`.)

**A medição.** Rodado nesta montagem:

    node -e "const b=require('fs').readFileSync('research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js');
      let nul=0,high=0; for(const c of b){ if(c===0) nul++; if(c>127) high++; }
      console.log('NUL',nul,'high',high);
      const {TextDecoder}=require('util');
      try{ new TextDecoder('utf-8',{fatal:true}).decode(b); console.log('UTF-8 valido: SIM'); }
      catch(e){ console.log('UTF-8 valido: NAO', e.message); }"

Saída: `NUL 2 high 3` e `UTF-8 valido: SIM`. Os primeiros 40 bytes em hexadecimal são
`2f2f20542d30353320e280942067617465...`, que decodifica em UTF-8 como
`// T-053 — gate de orbitas de D4 sob G...` — o travessão é `e28094`, sequência UTF-8 de três
bytes, e não um par UTF-16. Em UTF-16LE o mesmo prefixo teria um byte `00` a cada caractere
ASCII, e há apenas dois NUL no arquivo inteiro.

Confirmação pelo lado do `grep`: `grep -c "orbita"
research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js` devolve `33` — ele **lê** o
arquivo; é o modo de exibição de linha que ele suprime ao detectar NUL, não a decodificação
que falha.

**Por que a distinção tem consequência.** `OP-250` liga o achado a `OP-098`, que é o defeito
real de UTF-16LE (250 dos 1.195 arquivos textuais do lab, recusados por `montar-contexto.js`
com `INVALID_TEXT`). São classes diferentes com consertos diferentes:

- se fosse UTF-16LE, `textFile()` em `montar-contexto.js` recusaria o arquivo com
  `INVALID_TEXT` e o conserto seria de decodificação, junto com `OP-098`;
- sendo UTF-8 com NUL, `textFile()` o **aceitaria** — `new TextDecoder("utf-8",{fatal:true})`
  não rejeita NUL. O que impede o congelamento é outra coisa: o arquivo é `.js` sob
  `outbox/`, fora das três portas do resolvedor (`OP-141`, `OP-174`), e nenhuma correção de
  encoding muda isso.

Ou seja: quem for consertar `OP-098` não vai encontrar este arquivo no escopo, e quem ler
`OP-250` vai supor que encontrou.

**Ao não fazer:** um achado com causa errada vira precedente. `OP-250` é fonte congelada em
dois bundles (T-076 e T-077) e a frase viaja com eles.

## Custo estimado

Muito baixo. Uma linha corrigida no corpo de `OP-250` e uma entrada no histórico dela. Não é
autoridade desta rodada — `OP-250` tem origem `T-076 (montagem, agente-1)` e o corpo foi
preenchido por aquele montador; reescrever achado alheio sem o registro correspondente seria
o defeito que o histórico append-only existe para impedir.

## Critério de morte

Falha se, relido o arquivo com `TextDecoder('utf-8',{fatal:true})` em outra máquina ou depois
de qualquer normalização de linha, a decodificação lançar — porque então a leitura desta
montagem é que está errada. Falha também se `montar-contexto.js textFile()` recusar o arquivo
com `INVALID_TEXT`, porque então o efeito prático seria o de `OP-098` e a distinção não teria
consequência operacional nenhuma.

## Busca de duplicata

Buscado por termo exato sobre `research/oportunidades/`: `UTF-16`, `UTF-16LE`, `INVALID_TEXT`,
`gate_orbitas_s1_311`, `Binary file`, `NUL`. Hits em 8 arquivos além desta: `OP-098` (os 250
arquivos UTF-16LE do lab recusados por `INVALID_TEXT` — objeto diferente, arquivos diferentes,
e ali o diagnóstico está certo), `OP-101`, `OP-113`, `OP-141`, `OP-196` e `OP-199`, todas
citando UTF-16LE por referência a `OP-098` e nenhuma medindo este arquivo; `OP-235`, que cita
`gate_orbitas_s1_311` por outro motivo (o ramo insatisfazível do critério de morte de T-053); e
`OP-250`, o alvo desta. **Nenhuma** mede o encoding deste arquivo. Não é duplicata de
`OP-098`: aquela é sobre arquivos que **são** UTF-16LE; esta é sobre um que não é e foi
declarado como tal.

## Decisão

**Encerrada em 2026-08-31.** Reproduzi a medição (`node -e` com `TextDecoder('utf-8',
{fatal:true})`): `NUL 2 high 3`, `UTF-8 válido: SIM` — confirma exatamente o que esta
oportunidade media. Corrigi a linha errada em
`research/oportunidades/OP-250-...md` (que atribuía a causa a UTF-16LE/`OP-098`),
substituindo por uma nota de correção datada com a medição certa, e registrei o histórico do
arquivo de `OP-250` com origem `OP-252` — não reescrevi o achado alheio em silêncio, segui
exatamente o caminho que o "Custo estimado" desta oportunidade pedia (correção anotada, não
edição muda).
