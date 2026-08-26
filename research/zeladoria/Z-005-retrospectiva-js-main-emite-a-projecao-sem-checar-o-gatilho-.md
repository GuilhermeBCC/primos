---
id: Z-005
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/retrospectiva.js
origem: OP-188
ator_fechamento: zelador
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Z-005 — retrospectiva.js main() emite a projecao sem checar o gatilho de melhoria-continua.md secao 1

## O que esta errado

`main()` escreve a projecao incondicionalmente. O gatilho da secao 1 de
`melhoria-continua.md` nunca e consultado, entao emissao por gatilho e emissao por chamada sao
indistinguiveis depois do fato.

## O menor conserto

O acumulado que o gatilho pede ja e computado por `medir()`. Falta a condicao antes da
escrita e uma decisao sobre o nome do arquivo, que hoje colide por dia.

## Procedencia

Migrado de [[research/oportunidades/OP-188-retrospectiva-js-main-emite-a-projecao-sem-checar-o-gatilho-.md]] por regra do dono de 2026-08-26: a fila de oportunidades passa a ser
so ciencia, e ferramenta do fluxo, norma, processo e texto vem para esta fila.
