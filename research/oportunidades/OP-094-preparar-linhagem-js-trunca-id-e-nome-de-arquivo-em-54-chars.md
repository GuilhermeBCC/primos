---
id: OP-094
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: recusada
origem: T-041 (agente-2, revisor-critico), achado 2 de RC-T-041
papel_alvo: montador-contexto
criado_em: 2026-08-15
atualizado_em: 2026-08-24
---

# OP-094 — preparar-linhagem.js trunca ID e nome de arquivo em 54 chars sem marca de elisao: em T-041 3 de 45 saem cortados e um perde o ultimo digito da data da origem (2026-07-23 vira 2026-07-2)

## Oportunidade

`preparar-linhagem.js` corta o ID derivado (e o nome do arquivo preparado) em 54 caracteres sem
nenhuma marca de que houve corte; nada compara o ID emitido com o nome da origem, entao a perda
nao aparece em auditoria nenhuma.

## Por que vale

Medido em `T-041` (lote `sato-s5`, 45 preparados). **3 de 45** saem em exatamente 54 chars:

| ID emitido | chars | o que se perdeu |
|---|--:|---|
| `STV-AUDITORIA-CAMERON-GOETHALS-SEIDEL-1978-SUBCONSTITU` | 54 | `INTES` |
| `STV-TRANSCRICAO-PARNAMI-AGRAWAL-RAJWADE-1982-AIJ-JACOB` | 54 | `I` |
| `STV-BUSCA-CAMADA-ESTRUTURAL-REGULARIDADE-SRG-2026-07-2` | 54 | **`3`** — a data vira `2026-07-2` |

O terceiro e o que importa: a origem e `BUSCA_CAMADA_ESTRUTURAL_REGULARIDADE_SRG_2026-07-23.md`
e o ID guarda `2026-07-2`, ambiguo entre `07-20` e `07-29`. O corte chega tambem ao **nome do
arquivo** (`STV-busca-camada-estrutural-regularidade-srg-2026-07-2.md`).

**Colisoes neste lote: zero** — 45 IDs, 45 unicos — e o criterio de aceitacao *"nenhum ID
historico renumerado"* esta **cumprido**: truncar nao e renumerar. O problema e a folga, que e
nula: o mesmo lote ja carrega `BUSCA_..._2026-07-23`, `..._2026-07-27` e `..._2026-07-28`, e a
familia `BUSCA_CAMADA_ESTRUTURAL_REGULARIDADE_SRG_` esta a **zero caractere** de produzir dois
IDs identicos a partir de dois documentos diferentes.

**O que se perde ao nao fazer.** Duas coisas, e a segunda e pior que a primeira:

1. a datacao da origem, que em documento de busca bibliografica e parte da identidade;
2. a garantia de unicidade passa a depender do acaso dos nomes. Quando colidir, dois documentos
   distintos disputam um ID na superficie canonica — e a auditoria de fidelidade, que hoje
   afirma `IDs fora da allowlist: 0`, continuara afirmando isso, porque **ninguem compara o ID
   emitido com o nome da origem**.

## Custo estimado

Baixo. Duas rotas, e a barata ja resolve:

1. **detectar e recusar:** se o ID derivado bateu no teto, abortar e exigir ID explicito na
   lista — o executor decide o encurtamento, a ferramenta nao decide por ele;
2. **desambiguar:** manter o teto e anexar um sufixo curto derivado do digest da origem quando
   houver corte, mais uma marca de elisao visivel no documento.

O que a torna cara: se o teto de 54 existir por causa de algum consumidor a jusante (caminho
maximo, indice), mudar o teto exige achar esse consumidor primeiro. A rota (1) nao depende
disso.

## Critério de morte

Rodar `preparar-linhagem.js` sobre um par construido de proposito — duas origens cujos nomes so
divergem **depois** do caractere 54 (por exemplo `..._SRG_2026-07-23` e `..._SRG_2026-07-27`).
A tarefa derivada **falha** se:

- a ferramenta emitir **dois IDs iguais** sem erro e sem aviso (o conserto nao pegou o caso que
  motivou a oportunidade); **ou**
- passar a recusar algum dos **45 IDs de `sato-s5` que hoje sao validos** — regressao: o
  conserto quebrou o que funcionava;
- e, se o par construido **nao** colidir, a oportunidade esta errada como escrita e deve ser
  retirada: a folga que eu medi como nula nao era nula.

## Busca de duplicata

Buscado por `trunc`, `slug` e `id` na fila de oportunidades (190 arquivos).

- **`OP-043`** e **`OP-046`** — truncamento em `montar-contexto.js`, mas de **instrucoes do
  bundle** (`--secao` cortando na primeira quebra). Mesmo verbo, outro objeto e outra
  ferramenta;
- **`OP-075`** — elisao em `preparar-linhagem.js`, mas na **transcricao da declaracao**, nao no
  ID. Parente proximo pelo padrao *"cortou e nao marcou"*; consertar a transcricao nao toca o
  ID;
- **`OP-026`** — hashes do legado. Objeto diferente.

Nenhuma cobre truncamento de identificador. Nao encontrei duplicata.

## Decisão

**Recusada pelo planejador em 2026-08-24.** O próprio critério de morte da oportunidade foi
exercido sobre o par proposto. `idPara` produz inicialmente os dois IDs truncados iguais,
mas `idsUnicos` detecta a colisão antes de qualquer escrita e reprocessa os caminhos,
produzindo IDs distintos e completos em `2026-07-23` e `2026-07-27`. Portanto a afirmação de
que o par atravessa a ferramenta com dois IDs iguais não se reproduz no comportamento vivo.

Comando executado:

```text
node -e "const {idPara,idsUnicos}=require('./research/ferramentas/preparar-linhagem.js'); const xs=['x/BUSCA_CAMADA_ESTRUTURAL_REGULARIDADE_SRG_2026-07-23.md','x/BUSCA_CAMADA_ESTRUTURAL_REGULARIDADE_SRG_2026-07-27.md']; console.log(xs.map(x=>idPara('STV',x))); console.log([...idsUnicos('STV',xs)]);"
```

Resultado relevante: o mapa final contém
`STV-busca-camada-estrutural-regularidade-srg-2026-07-23` e
`STV-busca-camada-estrutural-regularidade-srg-2026-07-27`. Nenhum código foi alterado.
