---
id: OP-075
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-037 (agente-2, revisor-critico), achado A do parecer de merito
papel_alvo: diretor
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-075 — preparar-linhagem.js transcreve so a primeira linha fisica da declaracao em cabecalho, sem marca de elisao: em prova_composicao_j_2u_v1 o trecho perdido e 'Promovido a R3 como identidade global', a frase que liga o documento ao modo de falha de R-13

## Oportunidade

`transcrever()` em `research/ferramentas/preparar-linhagem.js` (linha ~105,
`linhas.slice(i + 1, i + 4).find((l) => l.trim())`) leva **a primeira linha nao-vazia** depois de
um cabecalho de declaracao e descarta o resto do paragrafo sem marca de elisao, de modo que o
bloco `o original declara` do documento preparado apresenta como citacao literal uma frase
cortada.

## Por que vale

Medido em T-037, nos 4 preparados da linhagem STV, 2 de 4 saem cortados:

- `STV-prova-composicao-j-2u-v1` transcreve *"Status: Composicao de elos R3 auditados isoladamente,
  com lema de paridade interno novo."* e descarta a linha seguinte do mesmo paragrafo:
  **"Promovido a R3 como identidade global."**;
- `STV-prova-monomios-t5-g1-g2-v1` transcreve *"...(orbitas G1 e G2 do grupo"* — corta no meio do
  parentese — e descarta **"A orbita G3 (6 monomios com fator `y-z`) permanece pendente."**

O primeiro caso e o caro. `R-13` retratou o R3 desta mesma linhagem por **erro semantico:
identidade formal em `Z[p]`, sem conteudo aritmetico**. A frase descartada e a unica no
cabecalho do documento que declara promocao a R3 **como identidade global** — exatamente o
padrao do modo de falha. Quem ler o preparado na fase `preparada` para decidir promocao le um
cabecalho que nao contem o sinal, e o sinal so aparece se abrir o corpo.

Nao e o mesmo defeito de `OP-039` (encerrada), que era o cabecalho **nao reconhecido** e o
preparado afirmando "nada sobre status ou rigor". Aqui o cabecalho e reconhecido e a
declaracao e transcrita **de menos**, que e o risco que o proprio comentario da linha 60 do
arquivo nomeia: *"Transcrever de menos e pior que nao transcrever: afirma ausencia."*

E classe, nao caso: atinge toda origem cujo `## Status` ocupe mais de uma linha fisica, e o
legado quebra linha por largura, nao por sentido. Nao fazer custa a fidelidade declarada do
bloco de citacao em todo o corpus migrado — e o corpo verbatim continua correto, o que torna
o defeito invisivel a qualquer conferencia que compare digest ou `endsWith`.

## Custo estimado

Baixo para consertar, baixo para medir. O conserto e acumular as linhas nao-vazias ate a
proxima linha em branco ou o proximo cabecalho, em vez de `find`. Medir o passivo: varrer os
374 preparados da superficie canonica comparando cada valor do bloco `o original declara`
com o paragrafo correspondente da origem legada. O que a encarece e decidir o que fazer com
o passivo ja integrado — reemitir o bloco exige reverificacao de procedencia, que e ato do
`revisor-integrador`.

## Critério de morte

Rodar `transcrever()` sobre origem cuja declaracao de `## Status` ocupe **uma unica** linha
fisica e sobre origem cuja declaracao ocupe **duas ou mais**, e comparar o valor transcrito
com o paragrafo integral da origem. Se os dois casos transcreverem o paragrafo integral, o
defeito nao existe e esta oportunidade morre. Se apenas o caso de uma linha coincidir, o
defeito e o descrito. Medicao adicional que a mata por irrelevancia: se a varredura dos 374
preparados canonicos achar **zero** documentos com declaracao multilinha, o defeito e real
mas sem passivo, e vira nota no arquivo da ferramenta em vez de tarefa.

## Busca de duplicata

Buscadas as 74 oportunidades por `preparar-linhagem` (21 achadas: OP-016, 017, 021, 025, 027,
028, 039, 040, 041, 042, 043, 044, 045, 047, 048, 049, 050, 056, 070, 071, 073) e por
`truncad`, `primeira linha`, `multilinha` (zero achadas). As tres adjacentes foram lidas e
nenhuma cobre isto: **OP-039** (encerrada) e cabecalho nao reconhecido, nao cabecalho
reconhecido e cortado; **OP-044** (encerrada) e o mesmo eixo de OP-039; **OP-043** (encerrada)
e truncamento de `instrucoes.md` na montagem, outra ferramenta e outro artefato. Sem
duplicata.

## Decisão

Aceita e consertada em 2026-08-15 (drenagem do cluster preparar-linhagem.js).

**Medido antes do conserto**, com o critério de morte da própria oportunidade: rodei
`transcrever()` sobre `"## Status\n\nComposicao de elos R3 auditados isoladamente, com lema
de\nparidade interno novo. Promovido a R3 como identidade global.\n"` — reproduz a estrutura
real de `STV-prova-composicao-j-2u-v1`. Antes do conserto, o achado saía cortado na primeira
linha física: `["Status: Composicao de elos R3 auditados isoladamente, com lema de"]` — a
frase que liga o documento ao modo de falha de R-13 (*"Promovido a R3 como identidade
global."*) não aparecia.

**O que consertei:** a via de **cabeçalho** de `transcrever()` (`## Status` com valor na
linha seguinte). Trocado o `linhas.slice(i+1, i+4).find(l => l.trim())` — que pega só a
primeira linha não vazia da janela de 3 linhas — por uma acumulação de todas as linhas não
vazias da mesma janela até a primeira linha em branco (ou o fim da janela). Depois do
conserto, o mesmo caso devolve o parágrafo inteiro:
`["Status: Composicao de elos R3 auditados isoladamente, com lema de paridade interno novo.
Promovido a R3 como identidade global."]`. Os testes já existentes para essa via (parágrafo
de uma linha só, veredito em negrito) continuam passando sem alteração — a janela de 3 linhas
não mudou de tamanho, só passou a acumular em vez de parar na primeira.

**O que deixei de fora, e por quê:**

- **a janela continua limitada a 3 linhas** (`linhas.slice(i+1, i+4)`), o mesmo teto que já
  existia. Um parágrafo com 4+ linhas de continuação ainda perde o final, sem marca de
  elisão — não medi nenhum caso real assim no corpus, e alargar a janela é decisão
  independente (custo de escaneamento vs. cobertura) que não estava no critério de morte
  desta oportunidade.
- **o passivo já integrado** (os preparados que já saíram cortados, incluindo
  `STV-prova-composicao-j-2u-v1` e `STV-prova-monomios-t5-g1-g2-v1`) não foi reemitido — isso
  é ato do `revisor-integrador`, que reverifica proveniência antes de qualquer reescrita na
  superfície canônica.
- **a via de segmento** (`Status:` no meio da linha) é outro ramo da mesma função — ver
  OP-079, corrigida separadamente nesta mesma drenagem.

Teste de regressão em `research/testes/operacao.test.js`. Histórico registrado via
`historico.js registrar` nesta execução.
