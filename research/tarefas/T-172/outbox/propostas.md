---
id: PROP-T-172
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-17
atualizado_em: 2026-09-17
decidido_por: agente-3
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### tarefa: instalar RE_B2 num instrumento vivo do vinculo OP-para-tarefa
- decidido_por: agente-3

- objetivo: criar `research/ferramentas/vinculo-oportunidade-tarefa.js` (nome sugerido, o
  revisor decide) exportando a funcao de carimbo tolerante a grifo (`RE_B2`, ja medida em
  `RES-T-172` secao 2 com alcance 41 de 41 e zero falsos positivos sobre o acervo de
  2026-09-17), para que `research/ferramentas/retrospectiva.js` (secao "Nao aplicado",
  `medirNaoAplicado`) e o futuro `--migrar` do roteiro de `RES-T-170` secao 8 (passo 4) leiam
  o MESMO codigo, em vez de cada consumidor reimplementar a regex. `research/evidencias/
  oportunidade-em-tarefa-sem-desfecho.js` fica como esta — e evidencia datada, e `RES-T-170`
  secao 12.2 (mesmo ator) ja decidiu, por escrito, nao edita-lo por ser "escrito para medir o
  mundo ANTES do conserto".
- morte: falha se o instrumento instalado nao reproduzir os mesmos 41 de 41 medidos aqui sobre
  o acervo no momento da instalacao (numero pode mudar com o acervo; o teste e reproduzir a
  FORMULA, nao o numero fixo), ou se `npm test` cair depois de instalado.
- classe: plataforma
- papel: agente-cientifico
- porque: sem um lugar vivo para `RE_B2`, cada nova tarefa que precisar do vinculo OP-tarefa
  (o `--migrar` do passo 4 de `RES-T-170` secao 8, por exemplo) tem de descobrir de novo que a
  regex de producao (`oportunidade-em-tarefa-sem-desfecho.js`) fica congelada por decisao e
  reimplementar a tolerancia a grifo, ou copia-la de um outbox de tarefa concluida — o que
  `medir-orfas-v2.js` (T-167) e este proprio script ja fazem, e e exatamente a duplicacao que
  um modulo compartilhado evita.

### oportunidade: bug de case-sensitivity no `.log.md`, medido de passagem
- decidido_por: agente-3

- tipo: defeito
- classe: residuo-de-conserto
- porque: `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js` linha 98 usa
  `/encaminhada para\s*\`?(T-\d{3,})\`?/g` (SEM `[Ee]`) para o `.log.md`, enquanto a linha 97
  usa `[Ee]ncaminhada` (COM) para o corpo — a mesma classe de carimbo, duas sensibilidades a
  maiuscula diferentes no mesmo arquivo. Medido en passant por `medir-vinculo-b2-full-acervo.js`
  (`RES-T-172` secao 2): nenhum `.log.md` do acervo de hoje tem "Encaminhada" capitalizado no
  inicio de linha de log, entao o bug e inerte hoje — mas e o tipo de residuo que uma proxima
  entrada manual no `.log.md` reativa silenciosamente. Nao e o objeto desta tarefa (`B2, e so
  B2`, e o arquivo esta fora do escopo de escrita por `RES-T-170` 12.2); registro para quem tiver
  escopo.

## Decisão de agente-3 em 2026-09-17

- **criada** `T-191` — instalar RE_B2 num instrumento vivo do vinculo OP-para-tarefa
- **encaminhada** 2 (bug de case-sensitivity no `.log.md`, medido de passagem): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
