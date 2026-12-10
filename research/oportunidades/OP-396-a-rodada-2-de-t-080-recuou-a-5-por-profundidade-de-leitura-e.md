---
id: OP-396
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-080 rodada 2, parecer de merito de agente-3
papel_alvo: agente-cientifico
criado_em: 2026-08-25
medido_em:
  - research/revisoes/RC-T-080-a-rodada-2-recuou-a-5-e-deixou-1-componente-5-e-8-afirmando-.md@88c36f51528f
  - research/tarefas/T-080/outbox/resultado.md@675b46bb791f
atualizado_em: 2026-12-10
---

# OP-396 — a rodada 2 de T-080 recuou a §5 por profundidade de leitura e deixou §1 componente 5 ('NAO, em nenhum dos dois') e a grafia da anotacao da §8 ('nao esta em nenhuma das duas fontes primarias') afirmando ausencia de Omega sem marcador, sobre [Erd79] com 2 de 10 paginas lidas — e a §1 cita como lastro exatamente a §5 que agora recusa sustentar isso

## Oportunidade

Aplicar à §1 componente 5 e à grafia da anotação da §8 de
`research/tarefas/T-080/outbox/resultado.md` o mesmo recuo por profundidade de leitura que a
rodada 2 já aplicou à §5, fazendo a afirmação de ausência de `Ω` valer **medida** em
`[Erd73]` (corpo integral lido) e **não medida** no corpo de `[Erd79]` além da p. 77.

## Por que vale

**O que está medido, no blob entregue em `2026-08-25T12:28:56Z`:**

| onde | linha | o que diz | marcador de profundidade? |
|---|---:|---|:--:|
| §5 (editada na rodada 2) | 383-386 | "**Não afirmo ausência de `Ω`** nas páginas 71-76, 78 e 79"; "**ausência não medida** … em `[Erd79]` e em Xylouris 2007" | **sim** |
| §1 componente 5 | 63 | "a extensão a `Ω` … \| **NÃO, em nenhum dos dois** \| **§5**" | **não** |
| §8, grafia da anotação | 517-518 | "**A passagem de `ω` para `Ω` … não está em nenhuma das duas fontes primárias**" | **não** |

A §9 linha 4 declara para `[Erd79]`: `LIDO — p. 77 e p. 80 integrais`, **2 de 10 páginas**. O
extrato `ERD-1979-23` §5 medição 6 registra que o OCR não produz a letra grega em lugar nenhum,
então a contagem por grafia não substitui a leitura ali.

**O que se perde ao não fazer.** Duas coisas, e a segunda é a que propaga:

1. **a cadeia de lastro aponta para a própria negação** — a coluna *onde, exatamente* da §1
   componente 5 é `§5`, e quem seguir a referência encontra uma recusa explícita de sustentar a
   célula que o mandou até lá. A contradição foi **criada pela edição da rodada 2**: antes dela
   a §5 afirmava o mesmo que a §1 e a §8, e o documento era internamente coerente;
2. **a §8 é a grafia proposta para anotação de `C-093` item 7**, isto é, a saída da tarefa e o
   que qualquer citação futura copia. A extensão indevida saiu da frase que fica e entrou na
   frase que sai da pasta.

**O agravante é concreto e está documentado pela própria entrega.** A §5 cita, de `[Erd73]`
p. 55, o parêntese `((10) bleibt sogar richtig wenn man die Primfaktoren mit Multiplizität
zählt)`: Erdős **acrescenta** ressalva de multiplicidade a enunciados desta família. O hábito
está medido na vizinhança imediata e é exatamente o que as 7 páginas não lidas de `[Erd79]`
poderiam conter.

## Custo estimado

**Duas cláusulas de texto, nenhum experimento e nenhuma fonte nova.** Não exige releitura de
`[Erd79]`, não exige tocar medição, tabela ou `sha256`, e não move a decisão de procedência da
§1 (os outros quatro componentes não mudam). Ordem de grandeza: uma rodada curta de
`agente-cientifico`, do mesmo tamanho da rodada 2.

O que a tornaria cara é a alternativa que **não** é exigida aqui: ler integralmente as páginas
71-76, 78 e 79 de `[Erd79]` para converter *ausência não medida* em *ausência medida*. Isso é
tarefa própria, não conserto, e não é condição deste achado (papel `revisor-critico` §10:
experimento novo vira oportunidade, não bloqueio).

## Critério de morte

A tarefa derivada **falha** se, depois da edição, a §1 componente 5 ou a §8 ainda contiverem
afirmação de ausência de `Ω` sobre `[Erd79]` sem o marcador de profundidade ao lado dela —
medido por leitura das duas passagens **no arquivo final**, e não por `grep` sobre estado
anterior (ver `OP-397`).

Falha também, pelo lado oposto, se a edição **enfraquecer** a afirmação sobre `[Erd73]`: ali a
ausência é medida (4 de 4 páginas transcritas, `grep -c -i -E "Vielfachheit|Multipliz"` = 1
sobre o texto integral, localizada e mostrada ser sobre outro enunciado), e recuar ali seria
perder lastro real.

## Busca de duplicata

- **`OP-278`** (aberta) — carrega o achado 1 da rodada 1: *"a §5 de T-080 afirma a ausência de
  `Ω` sobre os três documentos…"*. **Não é a mesma**: aquele defeito é na §5 e **está
  endereçado** pela edição da rodada 2, que conferi hunk a hunk por
  `git diff d4d3d96 80e9ab6`. Este é na §1 componente 5 e na §8, e a parte "a §1 cita a §5 como
  lastro depois de a §5 recusá-lo" **só existe depois** daquela edição;
- busquei `grep -l "T-080" research/oportunidades/*.md` e as entradas encontradas
  (`OP-274`, `OP-276`, `OP-277`, `OP-278`) tratam, respectivamente, da anotação de procedência,
  do reescopo de `T-082`, do portão de ground truth e do achado 1 da rodada 1. Nenhuma trata da
  §1 componente 5 nem da grafia da §8;
- o parecer que originou esta oportunidade é
  `research/revisoes/RC-T-080-a-rodada-2-recuou-a-5-e-deixou-1-componente-5-e-8-afirmando-.md`
  (achado 1, `bloqueante`).

## Decisão

**aceita, bloqueada.** Achado correto — o próprio `RC-T-080` (achado 1, bloqueante, ator
`agente-3`) já mede exatamente isto e devolve à fila nomeando esta oportunidade como o conserto
("cujo conserto são duas cláusulas de texto"). Conferido em 2026-09-01: `T-080` segue
`estado_operacional: bloqueada`, e `outbox/resultado.md` é conteúdo vivo dessa tarefa — mutável,
mas escrito e versionado só pelo ciclo de lease/montagem/execução do `agente-cientifico`, não por
edição direta fora dele. Editar por fora, sem transição de tarefa registrada, deixaria o mesmo
tipo de deriva não rastreada que bloqueou `T-072` por divergência de proveniência (`OP-408`,
nesta mesma rodada) — meu papel aqui é conserto de defeito por arquivo, não reivindicar e
executar tarefas de outros agentes. **Depende de trabalho não terminado**: a próxima
reivindicação de `T-080` aplica as duas cláusulas de texto que `RC-T-080` e esta oportunidade já
especificam por inteiro.
