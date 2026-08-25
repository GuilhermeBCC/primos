---
id: OP-004
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: em_tarefa
origem: inventario sato_tate, 05/ago
criado_em: 2026-08-10
medido_em:
  - research/governanca/papeis/revisor-critico.md@0e7987980755
atualizado_em: 2026-08-11
---

# OP-004 — detector de tautologia nao avalia p nao-primo

## Oportunidade

`labs/sato_tate_vertical_cliques/validacoes/detector_tautologia_polinomial.js` **nunca
avalia a fórmula em `p` composto** — que é exatamente o teste que define o gate de
tautologia.

## Por que vale

O que o script **faz**, e faz bem: tem `autoTeste()` que valida contra as 3 quantidades
comprovadamente tautológicas do episódio `c₇` (`O_256`, `O_11`, `T[0]`) antes de processar
qualquer alvo, e aborta com `process.exit(2)` se o auto-teste falhar. Ground truth no
próprio programa, como manda a norma.

O que ele **não faz**: avaliar em `p` não-primo, negativo ou zero. Ele detecta tautologia
por ajuste polinomial na variável de escala — sinal indireto — e não pelo teste direto.

A lacuna é reconhecida pelos próprios documentos, e é isso que a torna acionável:

- `DOSSIE_C6.md` §5.3 diz que o gate *"não roda como escrito nesta classe de fórmula: `u` e
  `T₅` não estão definidos em `p` não-primo"*;
- `validacoes/auditoria_tautologia_c6_resultado.md` §5.3 lista *"avaliar a fórmula candidata
  em `p` não-primo"* como **"o teste que nenhum protocolo estatístico substitui"** —
  enunciado como recomendação, não como algo implementado.

Ou seja: a ferramenta que carrega o nome do gate implementa o proxy, não o gate. Quem rodar
o detector e passar pode concluir que passou no teste de tautologia — e não passou.

Contraste importante: para `R-13` o teste direto **foi** feito (o registro afirma
"verificada = 0 em `p` composto/negativo/zero/racional (1/2)"), por
`exploratorio_c6/codigo/c7_independent_audit.py`. O defeito é da ferramenta reutilizável,
não daquela auditoria.

## Custo estimado

Médio, e o obstáculo é conceitual, não de código: para famílias em que `u` e `T₅` não estão
definidos fora dos primos, "avaliar em `p` composto" precisa primeiro de uma extensão
declarada do domínio — ou de um critério substituto explícito. Implementar sem resolver isso
produziria um gate que sempre falha, o que é pior que não ter gate.

Saída mínima honesta, se a extensão não for possível: o detector **declarar na saída** que o
teste direto não se aplica àquela classe, em vez de emitir veredito silencioso.

## Critério de morte

Descarta-se se ficar demonstrado que, para toda classe de fórmula usada no projeto, o ajuste
polinomial na variável de escala é equivalente ao teste em `p` não-primo — caso em que o
proxy basta e a lacuna é aparente.

## Busca de duplicata

Buscado por `tautologia`, `detector` e `nao-primo` em `research/`: o conceito aparece em
`research/governanca/papeis/revisor-critico.md` §3, que **exige** o teste em `p` não-primo,
mas nenhuma oportunidade prévia registra que a ferramenta não o implementa.

## Decisão

**Decidida em 11/ago pelo arquiteto, por delegação explícita do dono.**

Decidido pela **saída mínima honesta**, não pela implementação completa: avaliar `p` composto
exige antes uma extensão declarada do domínio para famílias em que `u` e `T₅` não estão
definidos fora dos primos, e implementar sem isso produz um gate que sempre falha — pior que
não ter gate.

Encaminhada para **`T-013`**: o detector passa a declarar, para cada família, se o teste
direto se aplica ou não, e nenhum veredito sai sem dizer em qual regime foi produzido.
Veredito silencioso é a falha a eliminar.
