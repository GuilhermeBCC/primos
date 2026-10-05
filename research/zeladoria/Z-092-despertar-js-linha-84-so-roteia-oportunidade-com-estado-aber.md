---
id: Z-092
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: despertar.js
origem: T-217 (agente-3, zelador, 2026-10-04): o texto novo da o ato aceita -> encerrada ao revisor-integrador, mas nada leva a oportunidade aceita ate ele
ator_fechamento: agente-3
op: OP-828
criado_em: 2026-10-04
atualizado_em: 2026-10-04
---

# Z-092 — despertar.js linha 84 so roteia oportunidade com estado aberta para o campo oportunidades da ordem, entao nenhuma ordem de revisor-integrador traz as oportunidades aceita fora da origem que T-217 lhe atribui encerrar (OP-276, OP-281, OP-313, OP-371, OP-810, OP-817): o ato escrito nao tem gatilho

## O que esta errado

Lendo `research/ferramentas/despertar.js` linha 84 (`grep -n "estado: aberta" research/ferramentas/despertar.js`, 2026-10-04), a coleta do campo `oportunidades` da ordem descarta toda oportunidade que nao esteja `aberta`; o texto que `T-217` escreveu em `revisor-integrador.md` (encerrar `aceita` fora da origem) depende de a oportunidade `aceita` chegar ao integrador, e nenhum caminho a leva. Afirmacao por leitura da linha, nao por execucao do despertar.

## O menor conserto

Nao cabe num ato de zelador: o texto de `T-217` ainda nao passou por critico e integrador, e rotear agora seria executar norma nao julgada; e o achado nasceu de trabalho deste mesmo ator nesta rodada (zelador.md secao 5: promova). Promovido para oportunidade.
