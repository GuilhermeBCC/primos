---
id: OP-026
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
estado: aberta
origem: merge para main em 12/ago, que reexpos a arvore de trabalho
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# OP-026 — 45 hashes do legado certificam bytes que o git nunca armazenou

## Oportunidade

`research/migracao/propriedade.md` carrega **461** hashes de origem legada. Medido em
12/ago, arquivo por arquivo, contra as tres formas possiveis:

| forma | batem |
|---|--:|
| conteudo em **LF** | **416** |
| conteudo em **CRLF** | 42 |
| nenhuma das duas | 3 |

E o teste decisivo: **os blobs do git batem exatamente os mesmos 416.** Os 45 restantes
foram gravados contra bytes que **o repositorio nunca armazenou** — um estado transitorio
da arvore de trabalho, de antes do versionamento (o primeiro commit e de 14/jul; os
hashes sao de 05 a 11/ago, mas os arquivos legados datam de maio).

**Nenhuma configuracao de fim de linha reproduz os 461.** Com `eol=lf` batem 416 e falham
45; com `eol=crlf` batem 42 e falham 419. Nao e escolha de politica: e um estado que nao
existe mais em lugar nenhum.

Ate 12/ago isso era **latente**: a arvore de trabalho ainda continha o estado misto
original porque nunca tinha sido reescrita por um checkout. O merge para `main` reescreveu
tudo e tornou o defeito visivel. **Qualquer pessoa que clonasse o repositorio teria visto
os 45 na primeira execucao do preflight.**

## Por que vale

Sao os hashes que **certificam** a origem legada de 374 entidades — a base sobre a qual a
fase `preparada` afirma ter transcrito verbatim. Um hash que nao se reproduz nao certifica
nada: nao da para distinguir *"o arquivo mudou"* de *"o hash foi gravado contra outra
coisa"*.

E o custo operacional e imediato: **o preflight esta vermelho**, e ele roda a cada rodada
do fluxo. Enquanto durar, todo agente vai ler 44 erros que nao sao dele e a `§6` do
`DESPERTAR.md` manda registrar e nao consertar o que nao e da rodada — ou seja, o ruido
se repete indefinidamente.

## Custo estimado

Baixo em execucao, e a decisao e que pesa. Duas saidas, e a escolha e do dono porque mexe
em registro de procedencia:

- **(a) regravar os 45** a partir do conteudo que o git de fato guarda, com anotacao dizendo
  que o valor anterior certificava um estado nao reproduzivel. Restaura a verificabilidade
  e mantem a promessa do campo; o custo e admitir por escrito que 45 certificacoes valiam
  menos do que pareciam;
- **(b) marcar os 45 como nao verificaveis**, deixando o hash antigo intacto e acrescentando
  coluna ou nota de estado. Preserva o registro historico ao pe da letra; o custo e o
  preflight seguir vermelho, ou ganhar uma excecao — e excecao em validador e o comeco de
  validador que ninguem le.

Os **3 que nao batem em nenhuma forma** sao caso proprio dentro de qualquer das duas: nao
e questao de fim de linha, o conteudo mudou de verdade ou o hash foi mal gravado.

## Critério de morte

A medicao ja esta feita e e reproduzivel: para cada linha com `hash_legado`, comparar o
sha256 do arquivo em LF, em CRLF, e do blob (`git show HEAD:<caminho>`).

Se a releitura mostrar que os 45 batem sob **alguma** forma que eu nao testei — normalizacao
unicode, BOM, whitespace final —, entao existe politica que reproduz os 461, a tarefa falha
pelo proprio criterio, e o conserto e de configuracao e nao de registro.

## Busca de duplicata

O aviso de `propriedade.md:26` que aparecia antes do merge e outro: aquele e da fase
`legado`, onde o hash e marco de snapshot e nao invariante vivo, e o validador o trata como
aviso de proposito. Estes 45 sao erro, em fases `preparada` e `validada`. Busquei `hash`,
`CRLF` e `propriedade` em `research/oportunidades/*.md`: nenhuma ocorrencia.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
