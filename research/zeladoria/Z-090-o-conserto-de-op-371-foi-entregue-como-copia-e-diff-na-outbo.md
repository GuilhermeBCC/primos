---
id: Z-090
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/retrospectiva.js
origem: T-072 / PROP-T-072 proposta 7 (agente-1), confirmada por agente-2 como revisor-critico
ator_fechamento: agente-3
criado_em: 2026-10-02
atualizado_em: 2026-10-02
---

# Z-090 — o conserto de OP-371 foi entregue como copia e diff na outbox de T-072 e nao esta aplicado: research/ferramentas/retrospectiva.js vivo (sha256sum aa593055) segue com severidade media em gargalo-espera-recente na linha 718 (grep -n), dentro de EMITEM; e o comentario da copia precisa de escopo antes de ir ao vivo (RC-T-072-r2)

## O que esta errado

`research/ferramentas/retrospectiva.js`, linha 718: `grep -n 'chave: "gargalo-espera-recente"'`
devolve `severidade: "media"`, e a linha 788 tem `const EMITEM = new Set(["alta", "media"]);`.
O reescopo de `T-072` (saida 2 de `OP-371`) manda `baixa`, fora de `EMITEM`. O executor nao
podia escrever fora da `outbox/` e entregou o conserto como copia
(`research/tarefas/T-072/outbox/codigo/retrospectiva.js`, `sha256sum` `193cf91a…`) e diff
(`research/tarefas/T-072/outbox/tabelas/retrospectiva-diff.txt`, `95776ac2…`), sobre a base
`aa593055…`, que e o vivo de hoje. Proposta 7 de `outbox/propostas.md`, confirmada pelo
`revisor-critico`.

Conferido pelo revisor em arvore descartavel (`sonda.js`, Apendice A de
[[research/revisoes/RC-T-072-r2-segunda-volta-o-reescopo-esta-aplicado-na-entrega-e-na-copia.md]]):
com a copia, `achados()` produz o achado em `baixa`, `emitir()` o devolve em `ignoradas` com
motivo "severidade baixa" sem chamar `criar`, e `renderizar()` continua imprimindo o texto.

Segundo defeito, na propria copia: o comentario acrescentado nas linhas 712 a 716 diz "o unico
disparo fora da amostra era um lote de destravamento e nao uma taxa", sem escopo.
`grep -l "espera recente em '" research/projecoes/retrospectiva-*.md` devolve 15 das 32
projecoes gravadas, todas posteriores a amostra de `RES-T-072` (achado 1 de `RC-T-072-r2`,
`maior`).

## O menor conserto

1. `sha256sum research/ferramentas/retrospectiva.js`: se devolver `aa593055…a759e45e`, aplicar
   o diff com `patch -p1 < research/tarefas/T-072/outbox/tabelas/retrospectiva-diff.txt` a
   partir da raiz. Se tiver divergido, aplicar o diff e nao a copia inteira.
2. No comentario aplicado, trocar "o unico disparo fora da amostra era" por "o unico disparo
   fora da amostra de RES-T-072 (seis instantes, ate 2026-08-24) era".
3. Rodar `node --test research/testes/operacao.test.js`. A suite **nao** foi rodada contra a
   copia por ninguem: o executor nao a tinha no bundle, e a tentativa do revisor em arvore
   parcial parou em `MODULE_NOT_FOUND`.

Se o papel que servir este item nao puder escrever em ferramenta, promova: o conserto de codigo
ja esta pronto e conferido, o que falta e o ato de aplicar.
