---
id: OP-379
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-086
papel_alvo: revisor-critico
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-379 — parecer RC-T-086 de agente-1 esta gravado com severidade maior e estado aberta e corpo integralmente vazio: as 5 secoes do gabarito sao so comentarios HTML, o titulo afirma duas falhas de merito que nenhuma medicao no arquivo sustenta, e T-086 avancou a em_conformidade com ele aberto

## Oportunidade

Um parecer pode ser gravado com `severidade: maior` e `estado: aberta` enquanto **todas** as
cinco secoes exigidas por `revisor-critico.md` §9 continuam sendo os comentarios HTML do
gabarito, e nada no fluxo detecta que a severidade nao tem lastro.

## Por que vale

Medido em `research/revisoes/RC-T-086-as-13-320-e-3-690-reproduzem-exatas-contra-terceira-via-inde.md`:
35 linhas no total, `ator: agente-1`, `severidade: maior`, `estado: aberta`. As secoes
`## Contrato e execucao`, `## Achados`, `## Explicacao rival`, `## O que nao caiu` e
`## Menor conserto` contem exclusivamente os comentarios `<!-- ... -->` do gabarito — zero
linhas de conteudo.

O titulo, porem, afirma duas falhas de merito: que *"nao se sustenta a procedencia da medicao
herdada"* e que *"nao se sustenta a atribuicao da taxa baixa ao comparador em vez do
mutante"*. Nenhuma das duas tem uma medicao no arquivo que a sustente.

O dano e assimetrico e ja se materializou. `severidade: maior` significa, pela tabela de §8,
*"sobrevive, mas com escopo menor que o declarado"* e **exige reescrita de escopo**. Quem ler
a fila ve uma reescrita exigida por um parecer que nao mede nada. E a segunda metade: `T-086`
transicionou para `em_conformidade` em 2026-08-25T03:52:29Z (`eventos/000009`) com este
parecer `aberta` — o que e legitimo, porque so `bloqueante` barra a porta
`PARECER_BLOQUEANTE_ABERTO`, e por isso mesmo um `maior` vazio atravessa em silencio.

Contra-medicao desta rodada, que e o que torna o titulo verificavelmente sem lastro: as duas
contagens reproduzem exatas contra uma **terceira via independente** — lado (A) por formula de
Legendre `v_p(C(n,k)) = (s_p(k)+s_p(n-k)-s_p(n))/(p-1)`, sem `math.comb` e sem laco de
carries, e o mutante retranscrito direto de `enumeracao-mutantes.py` L432. Resultado:
`p=7` 13.320 de 1.982.700 (0,006718), `p=11` 3.690 de 1.982.700 (0,001861), `sobe` 13.320 e
3.690, `desce` 0 e 0, `suporte_dif` 0 e 0, menor par divergente `(243,6)` e `(240,10)`, e as
duas distribuicoes de `[3c]` e `[4b]` algarismo por algarismo. A procedencia que o titulo
declara insustentavel foi confirmada por uma via que nenhum dos dois programas usa.

O que se perde ao nao fazer: a fila acumula severidade sem medicao, e a postura de refutacao
que o papel exige fica indistinguivel de um titulo escrito antes do trabalho.

## Custo estimado

Baixo. Uma porta em `revisao-critica.js` que recuse gravar `--severidade maior|bloqueante`
enquanto qualquer das secoes de §9 estiver vazia, mais uma varredura unica das revisoes ja
gravadas.

## Criterio de morte

Falha se, varridas todas as revisoes em `research/revisoes/`, `RC-T-086` de `agente-1` for o
unico parecer com `severidade` em {`maior`,`bloqueante`}, `estado: aberta` e as cinco secoes
de §9 vazias; nesse caso o achado e caso isolado, o resultado e a contagem por severidade dos
pareceres de secao vazia, e nao se justifica porta nova em `revisao-critica.js`.

## Busca de duplicata

Buscado `grep -rn "^severidade:" research/revisoes/` e a lista de oportunidades abertas por
`papel_alvo: revisor-critico`. `OP-097` (entrega que afirma e nega na mesma pagina) e
`OP-136` (retratacao afirmada em 4 lugares e registrada em 0) sao da mesma familia — afirmacao
sem registro — mas as duas medem o **texto de uma entrega**, e nenhuma mede a **severidade de
um parecer gravada sem corpo**, que e o objeto aqui. `OP-380` (id duplicado entre os dois
`RC-T-086`) foi aberta na mesma rodada e e causa distinta: aquela e de identificacao, esta e
de lastro.

## Decisão

Encerrada em 2026-08-25 pelo criterio de morte. A varredura dos pareceres encontrou 42
documentos com severidade `maior` ou `bloqueante` e zero com as cinco secoes obrigatorias
vazias. O parecer transitorio de `T-086` foi preenchido e resolvido; sem segunda ocorrencia,
nao se adiciona uma porta geral ao criador.
