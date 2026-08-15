---
id: OP-079
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-038 (agente-1, ato 1 do lote s2-auditoria)
papel_alvo: diretor
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-079 — preparar-linhagem.js transcreve rotulo de declaracao sem valor quando o valor esta em bloco cercado: em auditoria_promocao_s512_c3_k5_v1 o preparado cita 'Status:' vazio e perde 'status: PASSOU'

## Oportunidade

`transcrever()` em `research/ferramentas/preparar-linhagem.js` casa o rótulo `Status:` pela via
de `PADROES_DECLARACAO` (segmento de linha, não cabeçalho) e transcreve o que sobra **na
mesma linha física**; quando o valor da declaração está no bloco cercado logo abaixo, sobra
uma string vazia, e o documento preparado apresenta como citação literal do original o
fragmento `*"Status:"*` — um rótulo que declara nada, sobre origem que declara.

## Por que vale

Medido em `T-038` (ato 1, lote s2-auditoria) e depois na superfície canônica inteira.

Caso que originou a medição — `auditoria_promocao_s512_c3_k5_v1.md`, linhas 78–82, onde o
rótulo `Status:` está sozinho na linha 78, a linha 79 é vazia, e o valor `status: PASSOU`
está dentro da cerca ```` ```txt ```` que abre na linha 80 e fecha na linha 82.

O preparado `STV-auditoria-promocao-s512-c3-k5-v1` cita
*"Status: auditoria de rigor."* · *"Nivel de rigor: R1 documental com decisao de classificacao."* ·
**"Status:"** — a terceira sai vazia, e `status: PASSOU` não aparece no cabeçalho.

O passivo **já está integrado**: dos **402** preparados de `research/linhagens/` que trazem
bloco `o original declara`, **46** carregam ao menos uma declaração de valor vazio — 11,4% —
e os 46 estão todos em `ccl`. Em `ccl` o caso é pior que no STV, porque a declaração vazia é
a **única** do bloco: `CCL-c10-assinatura-hiperplanos-2026-05-10` imprime o bloco inteiro
como *"Status:"*, enquanto a origem
`obsidian/brain/concluidas/coordenadas_primoriais/resultados/c10_assinatura_hiperplanos_2026-05-10.md`
declara, na linha 34 e no bloco seguinte, `C10_ASSINATURA_HIPERPLANOS_OK`.

Isto **não** é `OP-039` (encerrada), onde o rótulo não era reconhecido e o preparado afirmava
"nada sobre status ou rigor". Aqui o rótulo é reconhecido, o bloco de citação existe, e o que
ele cita é vazio — a afirmação de ausência mudou de forma, não de efeito. E não é `OP-075`,
que atinge a via de **cabeçalho** (`linhas.slice(i+1, i+4).find(...)`, primeira linha física do
parágrafo) e perde a continuação em prosa; esta atinge a via de **segmento de linha**, onde o
valor não está em nenhuma linha de prosa, mas dentro de uma cerca. Mesma função, dois ramos
distintos, e o conserto de um não conserta o outro.

Não fazer custa a fidelidade declarada do bloco que o leitor da fase `preparada` encontra
primeiro, exatamente no campo que quem classificar para a fase `migrada` vai usar para decidir
promoção — e custa em 46 documentos já certificados, que nenhuma conferência por digest ou por
`endsWith` detecta, porque o corpo verbatim continua correto.

## Custo estimado

Baixo para consertar, baixo para medir. O conserto é: quando o segmento casado deixar valor
vazio após `limparRotulo`, olhar as linhas seguintes — pulando linha em branco — e, se vier
cerca (```` ``` ````), transcrever o conteúdo dela até o fechamento, com a mesma regra de
verbatim que o resto da função já aplica. Medir o passivo: a varredura que produziu os 46
números acima, que é uma passada sobre `research/linhagens/`.

O que encarece é o passivo já integrado: reemitir o bloco de citação de 46 documentos
certificados exige reverificação de procedência contra o legado, que é ato do
`revisor-integrador`, não da ferramenta. Vale separar as duas decisões — consertar a função
para as migrações futuras é barato e independente.

## Critério de morte

Rodar a função corrigida sobre `auditoria_promocao_s512_c3_k5_v1.md` e sobre
`c10_assinatura_hiperplanos_2026-05-10.md` e comparar o bloco emitido com o parágrafo/cerca da
origem. Se as duas passarem a citar `status: PASSOU` e `C10_ASSINATURA_HIPERPLANOS_OK`, o
defeito está fechado para esta forma. **Morre** se a varredura sobre os 402 preparados
canônicos, refeita, devolver zero declarações de valor vazio sem nenhuma mudança na
ferramenta — isto é, se os 46 forem artefato da minha expressão de busca (`/[:：]\s*$/`) e não
do que está gravado nos arquivos.

## Busca de duplicata

Buscado nos 78 documentos de `research/oportunidades/` por `transcrever`, `declaracao`/`declaração`,
`preparar-linhagem`. Conferidas uma a uma:

- **`OP-039`** (encerrada) — `PADROES_DECLARACAO` não reconhece cabeçalho Markdown nem rótulo
  no meio da linha; o preparado afirma "nada sobre status ou rigor". Eixo **diferente**: lá o
  rótulo não casa; aqui casa e sai vazio;
- **`OP-075`** (aberta) — `transcrever()` leva só a primeira linha física do parágrafo na via de
  **cabeçalho**, sem marca de elisão. Eixo **adjacente mas distinto**: outro ramo da mesma
  função, e o conserto proposto lá (acumular linhas não-vazias até a linha em branco) **não**
  alcança valor dentro de cerca, porque a cerca vem depois de uma linha em branco;
- **`OP-071`** (aberta) — `criado_em` carimbado com a data da migração. Campo diferente, eixo
  diferente;
- **`OP-070`**, **`OP-047`**, **`OP-048`**, **`OP-050`** — allowlist do `.log.md`, `alvo` do
  histórico, lista multi-população e campo `motivo` do inventário. Nenhuma toca o bloco de
  citação;
- **`OP-005`**, **`OP-042`**, **`OP-045`**, **`OP-049`** — comparação de campos no passo 3 e
  retenções de integração por linhagem. Eixo de integração, não de transcrição.

Nenhuma duplicata. `OP-075` é a vizinha mais próxima e vale referenciá-la na triagem: se o
diretor decidir consertar `transcrever()`, os dois ramos devem ser tratados no mesmo ato.

## Decisão

Aceita e consertada em 2026-08-15 (drenagem do cluster preparar-linhagem.js).

**Medido antes do conserto**, com o critério de morte da própria oportunidade, sobre os DOIS
casos que ela nomeia: rodei `transcrever()` sobre o conteúdo real de
`obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_promocao_s512_c3_k5_v1.md` (rótulo
`Status:` sozinho na linha 78, valor `status: PASSOU` numa cerca que fecha na linha 82) e de
`obsidian/brain/concluidas/coordenadas_primoriais/resultados/c10_assinatura_hiperplanos_2026-05-10.md`
(mesma forma, valor `C10_ASSINATURA_HIPERPLANOS_OK`). Antes do conserto, os achados incluíam
`"Status:"` vazio nos dois casos, e o valor da cerca nunca aparecia — exatamente como descrito.

**O que consertei:** quando o segmento casado deixa o rótulo sem valor na mesma linha
(`/[:：]\s*$/`), a função agora olha as linhas seguintes — pulando linha em branco — e, se vier
cerca (` ``` `), transcreve o conteúdo dela até o fechamento, anexado ao rótulo. Depois do
conserto: o caso do STV passa a incluir `"Status: status: PASSOU"` (contém `status: PASSOU`,
o critério de morte pede exatamente isso) e o caso `c10` passa a `["Status:
C10_ASSINATURA_HIPERPLANOS_OK"]`.

**Achado durante a medição, fora do escopo original da OP:** o rótulo `Status:` de
`auditoria_promocao_s512_c3_k5_v1.md` está na linha 78, e a varredura de `transcrever()` para
em 80 linhas — o lookahead da cerca, se restrito às mesmas 80 linhas capadas, não alcançava a
linha 81 (o conteúdo da cerca) e o defeito reaparecia só nesta borda, com o achado ainda saindo
vazio. Corrigido separando as duas fontes dentro de `transcrever()`: `linhas` (capada em 80,
para a varredura de rótulos — custo de escaneamento inalterado) e `todas` (sem teto, só para os
lookaheads de janela de cabeçalho e de cerca, que already are bounded pelo próprio padrão de
fechamento). Sem essa separação o teste de regressão com o arquivo real falharia.

**O que deixei de fora, e por quê:**

- **o passivo já integrado** — os 46/402 preparados canônicos com declaração de valor vazio
  medidos pela própria oportunidade, todos em `ccl` — não foi reemitido. É ato do
  `revisor-integrador`; a própria oportunidade já separava as duas decisões.
- **não refiz a varredura completa dos 402 preparados** para recontar o passivo após o
  conserto — isso muda o número só depois que o `revisor-integrador` reemitir os documentos
  afetados, e essa reemissão está fora do escopo desta ferramenta.
- **valor fora de cerca** (ex.: valor numa linha de prosa comum, sem crase tripla, logo após
  o rótulo vazio) continua não resolvido — o conserto cobre especificamente o caso cercado que
  a oportunidade mediu; prosa solta é outro padrão, não medido aqui.
- **a via de cabeçalho** (`## Status` com parágrafo cortado) é outro ramo da mesma função —
  ver OP-075, corrigida separadamente nesta mesma drenagem, como a própria OP-079 já previa
  (*"se o diretor decidir consertar `transcrever()`, os dois ramos devem ser tratados no mesmo
  ato"*).

Teste de regressão em `research/testes/operacao.test.js`, usando o arquivo real de origem (não
uma reconstrução sintética) para travar também o caso de borda da janela de 80 linhas.
Histórico registrado via `historico.js registrar` nesta execução.
