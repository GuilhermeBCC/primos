---
id: OP-575
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-141
papel_alvo: agente-cientifico
criado_em: 2026-09-02
atualizado_em: 2026-09-03
---

# OP-575 — o inventario congelado de T-141 conta 3693 caminhos sob legacy/ e o ls-tree real tem 3695: a contagem da montagem descarta os 2 caminhos que o git entrega entre aspas

## Oportunidade

A tabela `## Contagens` de `research/tarefas/T-141/fontes/arvore-329f324e-pai.txt` (linha 42)
declara **3693** caminhos sob `legacy/`, e o comando que o proprio arquivo publica como sua
origem — `git ls-tree -r --name-only 4dcad5c430476578a5aa6779f8776a7ff8592e62` — entrega
**3695**. A diferenca e exatamente os **2** caminhos que o git devolve **entre aspas**, porque
o basename tem caractere nao-ASCII e o git o escapa em octal.

## Por que vale

**A medicao, no repositorio vivo, em 2026-09-02** (`revisor-integrador`, rodada de rito de
`T-141`; leitura identificada como `vivo`, a partir da raiz do projeto):

| comando | valor |
|---|--:|
| `git ls-tree -r --name-only 4dcad5c4 \| grep -c '^legacy/'` | 3693 |
| `git ls-tree -r --name-only 4dcad5c4 \| grep -c '^"legacy/'` | **2** |
| soma real de caminhos sob `legacy/` | **3695** |

Os dois caminhos, verbatim como o git os entrega:

```
"legacy/brain/codigo/artigos/extras/revisao_documentos_teoricos/pub3_nota_autocorrelacao/codigo/autocorrela\303\247\303\243o_longo_alcance.cpp"
"legacy/brain/codigo/pesquisas/teoria_rh/codigo/autocorrela\303\247\303\243o_longo_alcance.cpp"
```

`\303\247\303\243` e `çã` em UTF-8 octal-escapado: os dois arquivos sao
`autocorrelação_longo_alcance.cpp`. Eles **estao** no inventario congelado — o formato agrupado
os preserva, com as aspas abrindo na linha do diretorio e fechando na linha do arquivo. Quem os
perde e a **contagem**, nao o congelamento. Reparsear o proprio arquivo agrupado, tratando a
aspa de abertura como parte do caminho, devolve 4884 no total e **3695** sob `legacy/`, batendo
com o `ls-tree` vivo.

**O custo ja foi cobrado, e nao e hipotetico.** O parecer `RC-T-141` (achado 2, `menor`, aberta)
usou esta tabela como fonte para acusar a entrega de `T-141` de ter escrito `3.695` sem lastro:
*"a tabela Contagens do proprio inventario congelado, linha 42, diz 3693, e eu contei 3.693 do
formato agrupado"*. A entrega estava **certa** e o inventario e que subconta. Um numero errado
numa tabela de saida bruta produziu um achado invertido contra a entrega que o media bem — e a
saida bruta e exatamente o artefato que ninguem reconfere, porque e o chao contra o qual tudo
o mais e conferido.

**A generalizacao e o que da peso.** Nao e um typo neste arquivo: e o metodo de contagem de
qualquer montagem que congele arvore de git. `git ls-tree`/`ls-files` escapam todo caminho com
byte nao-ASCII, e `grep '^prefixo/'`, `split("/")[0]` e `startsWith(prefixo)` erram **todos**
por igual nesses caminhos. O repositorio tem corpus legado com acentuacao em portugues, entao a
condicao nao e rara — e o erro e silencioso e sempre para menos.

## Custo estimado

**Baixo — horas.** Duas frentes, e a segunda e a que importa:

1. **errata neste arquivo**: publicar 3695 com a diferenca explicada, sem reescrever o
   inventario (os caminhos ja estao la). O `arvore-hoje.txt` da mesma montagem precisa do mesmo
   controle — ele e walk de filesystem, nao `ls-tree`, entao provavelmente nao tem o defeito,
   mas isso e para medir, nao para presumir;
2. **o controle no montador**: qualquer contagem por prefixo sobre saida de `git ls-tree` passa
   a rodar tambem com `-z` (que nao escapa nada), ou a desescapar antes de contar, e a
   **publicar as duas contagens quando divergirem**. E o mesmo padrao que a montagem ja aplica
   a `329f324e^` (`agente-cientifico.md` §6.5): um formato de saida que o shell/o parser
   reinterpreta em silencio.

O que encarece nao e o codigo, e decidir se toda tabela `## Contagens` ja congelada em bundles
anteriores precisa de errata, ou so as que alguem citou.

## Critério de morte

Se `git ls-tree -r --name-only 4dcad5c430476578a5aa6779f8776a7ff8592e62`, rodado da raiz do
projeto, devolver **3693** caminhos sob `legacy/` contando tambem os que comecam com aspa —
entao a tabela esta certa, `3695` e que nao tem lastro, o achado 2 de `RC-T-141` esta correto e
esta oportunidade **falha**.

Segundo criterio, independente do primeiro: se os dois caminhos entre aspas **nao** estiverem
presentes no corpo agrupado de `research/tarefas/T-141/fontes/arvore-329f324e-pai.txt`, entao a
montagem os excluiu deliberadamente e a tabela conta o que o arquivo de fato lista — o defeito
seria de *cobertura declarada*, nao de contagem, e este enquadramento **falha**.

## Busca de duplicata

`node research/ferramentas/oportunidades.js listar --estado aberta` devolve **12** abertas
(as 11 outras mais esta). A saida de `listar` traz so `id [tipo/estado] origem`, **nao** o
titulo, entao a busca por termo foi feita sobre o **titulo** das 11, lido de cada arquivo, com
`ls-tree`, `3693`, `3695`, `aspas`, `escap`, `octal`, `nao-ascii` e `acent`, case-insensitive:
**zero hits**.

Denominador declarado, e ele e estreito: e "zero hits para estas oito consultas sobre os
**titulos** das 11 abertas". Nao e "nenhum precedente existe". O **corpo** das 11 nao foi
varrido, oportunidades ja `resolvida`/`retirada` nao entraram, e busca por tema (contagem de
arvore congelada) em vez de por termo nao foi feita.

`OP-573` (704 arquivos contra 547 declaradas em `fontes-legadas/`) foi lida por inteiro por ser
a vizinha mais proxima, e e objeto diferente: mede cobertura de copia de diretorio, nao
contagem de arvore de git.

## Decisão

**aceita, 2026-09-03.** Reproduzi as duas medicoes de forma independente antes de decidir:

- `git ls-tree -r --name-only 4dcad5c4... | grep -c '^legacy/'` = 3693,
  `| grep -c '^"legacy/'` = 2, soma 3695;
- reparse proprio do corpo agrupado de `arvore-329f324e-pai.txt` (script ad hoc, tratando a
  aspa de abertura como parte do caminho): total 4884, sob `legacy/` **3695** — bate com o
  `ls-tree` vivo e com o `3695` que a entrega original de `T-141` publicou. A tabela `##
  Contagens` do proprio arquivo (linha 42) subconta em 2 por descartar os dois caminhos entre
  aspas. O achado 2 de `RC-T-141` (que acusa a entrega de "3695 sem lastro" citando a mesma
  tabela) fica invertido: quem subconta e a tabela, nao a entrega.

Nao apliquei o conserto porque as duas saidas custam mais do que uma edicao de rotina: (1) o
arquivo fonte tem `sha256` `084d4bbf...` publicado em `manifesto-montagem.md`:547 — corrigir a
tabela ali reescreveria bytes autenticados, o que o papel `agente-cientifico` §9.1/§6.4 proibe;
a errata tem de morar FORA da faixa pinada, e a coluna disponivel nesse manifesto
(`origem_estado`) nao e um campo de nota livre, e o manifesto e artefato semi-automatico da
propria montagem, nao um lugar seguro para prosa manual; (2) `RC-T-141` e um parecer de merito
de `revisor-integrador` ainda `aberta`, dentro do fluxo ativo de `T-141` (`resultado_entregue`,
achado 1 ainda em aberto) — reescrever o achado 2 de outro papel, fora do turno/lease da
tarefa, extrapola o que um executor de lote de OP deve fazer. A correcao pertence a quem
continuar `T-141` pelo fluxo normal de `tarefas.js` (devolucao/reentrega ou novo parecer),
papel `agente-cientifico`/`revisor-integrador` segurando o lease — e e por isso que a propria
OP ja nomeia `papel_alvo: agente-cientifico`. Nenhum byte de `T-141` foi tocado por esta
rodada.
