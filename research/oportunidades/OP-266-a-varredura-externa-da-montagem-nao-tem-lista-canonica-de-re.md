---
id: OP-266
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: T-080 (montagem), medindo o negativo declarado pela montagem de T-059
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-059/manifesto-montagem.md@6cdad9c16e58
atualizado_em: 2026-08-31
---

# OP-266 — a varredura externa da montagem nao tem lista canonica de repositorios e declarou negativo por ausencia: T-059 leu 'nenhuma copia aberta localizada' para dois artigos de Erdos que o Erdos Project serve em acesso aberto, achados em 3 comandos

## Oportunidade

A varredura externa da montagem e composta ad hoc, consulta por consulta, e por isso o
negativo que ela produz mede a lista de consultas que aquele agente improvisou, e nao a
disponibilidade da fonte. **Uma lista canonica de repositorios primarios, obrigatoria antes
de declarar fonte indisponivel, elimina a classe.**

## Por que vale

**Medido na montagem de T-080 em 2026-08-20, contra a montagem de T-059 do mesmo dia.**

A montagem de T-059 executou 14 consultas externas (secao 1.1 das Instrucoes congeladas em
`research/tarefas/T-059/manifesto-montagem.md`) e concluiu, na tabela de Exclusoes, para os
dois artigos de Erdos que sustentam a atribuicao do Teorema 2:

> sem copia aberta localizada em 2026-08-20

As 14 consultas foram 8 buscas por motor de busca, 2 `WebFetch` de PDF, 3 `curl` a OEIS e
arXiv, e 1 a Cambridge (bloqueada). **Nenhuma delas consultou um repositorio de corpus de
autor.**

A montagem de T-080 encontrou os dois em **tres comandos**:

    curl -sS -m 40 -A "Mozilla/5.0" "https://users.renyi.hu/~p_erdos/Erdos.html" -o erdos-index.html
    curl -sS -m 90 -A "Mozilla/5.0" "https://users.renyi.hu/~p_erdos/1979-23.pdf" -o 1979-23.pdf
    curl -sS -m 90 -A "Mozilla/5.0" "https://users.renyi.hu/~p_erdos/1973-29.pdf" -o 1973-29.pdf

Os tres devolveram **HTTP 200**. O indice tem 472.113 B e 1.229 links; `1979-23.pdf` tem
1.486.185 B e 10 paginas (= pp. 71-80); `1973-29.pdf` tem 353.186 B e 4 paginas (= pp. 53-56).
Os dois carregam a paginacao impressa do periodico, conferivel no scan. Os sha256 e as
transcricoes estao em `research/tarefas/T-080/fontes-externas/`.

O repositorio e The Erdos Project, do Instituto Alfred Renyi da Academia Hungara de Ciencias
— o arquivo aberto do corpus de Erdos, indexado por ano, existente ha decadas e o primeiro
resultado obvio para quem procura "artigo de Erdos". **Ele nao foi consultado porque nada na
norma manda consultar repositorio de corpus de autor; a secao 2 do papel `montador-contexto`
so fala do portao de precedencia INTERNO, e nao diz uma palavra sobre varredura externa.**

**O que se perde ao nao fazer.** Um negativo de disponibilidade e usado, a jusante, como se
fosse fato sobre o mundo: `T-059` entregou "a atribuicao repousa em citacao de terceiro,
fonte primaria nao verificada", `RC-T-059` a aceitou, `T-079` foi criada para gravar essa
ressalva como evidencia citavel, e `T-080` foi criada para tentar de novo. **Quatro artefatos
do fluxo pendurados num negativo que tres comandos derrubam.** O custo aqui foi contido
porque `T-080` existiu; nada garante que exista na proxima.

Note que isto **nao** e duplicata de `OP-082`: `OP-082` exige que o negativo venha com rastro,
e a montagem de T-059 **tinha** rastro — as 14 linhas estao la, com termo e desfecho. O rastro
completo nao torna a lista suficiente. Este achado e sobre a **cobertura** da lista, nao sobre
a sua existencia.

## Custo estimado

Baixo, e a maior parte e escrita e nao codigo. O trabalho e (a) escrever a lista canonica —
para matematica, no minimo: arquivo de corpus do autor quando existir, arXiv, EuDML, zbMATH,
Numdam, GDZ, DigiZeitschriften e o registro do periodico; (b) decidir onde ela mora, com a
secao 2 do papel `montador-contexto` sendo o lugar obvio, ao lado do portao interno; (c)
exigir que a tabela de varredura externa declare, por repositorio da lista, `consultado`,
`bloqueado` ou `nao aplicavel`, de modo que a omissao apareca em vez de sumir.

O que a encarece: repositorio bloqueado por desafio de bot. Nesta montagem, zbMATH e EuDML
devolveram **HTTP 403** e o desafio nao foi contornado — a lista tem de aceitar `bloqueado`
como desfecho legitimo, ou vira norma que ninguem cumpre.

## Critério de morte

A tarefa derivada falha se, escrita a lista canonica e aplicada retroativamente as varreduras
externas ja congeladas no repositorio, ela **nao** alcancar pelo menos uma fonte que a
varredura original declarou indisponivel. Isto e verificavel agora e o alvo ja esta nomeado:
`research/tarefas/T-059/manifesto-montagem.md`, tabela de Exclusoes, as duas linhas de Erdos.
Se a lista tambem nao alcancar os dois, o diagnostico esta errado e a causa e outra.

Falha tambem se a lista, aplicada a uma montagem nova, exigir mais de um punhado de consultas
para fonte que a primeira ja encontrou — criterio operacional: se cumprir a lista custar mais
de 10 requisicoes numa montagem cuja fonte foi achada na primeira, ela vira ritual e o
montador seguinte a ignora.

## Busca de duplicata

Buscado em 2026-08-20 sobre `research/oportunidades/` por `grep -l -i "varredura\|fonte extern\|repositorio\|negativo"` e por leitura dos titulos das 46 oportunidades roteadas para esta
ordem no despertar do mesmo dia.

As tres mais proximas, e nenhuma cobre esta:

- **OP-082** — a montagem declara verdade conferida um zero que a origem contradiz. E sobre
  negativo **sem rastro**; aqui o rastro existe e esta completo. Distinta pela razao dita
  acima;
- **OP-265** — a fonte externa nao entra no bundle nem nas Exclusoes. E sobre **custodia** do
  que se conseguiu obter; esta e sobre **o que nem se tentou obter**. As duas nascem da mesma
  montagem de T-059 e sao complementares: `OP-265` foi respondida por esta montagem, e o
  problema de cobertura sobreviveu a resposta;
- **OP-253** — o portao de precedencia por lista de grafias le 0 de 1. E a mesma **forma** de
  defeito — enumeracao de conjunto aberto produzindo falso zero — mas do lado **interno**, e a
  correcao la e trocar lista por regex de distancia, que nao tem analogo aqui. Vale a pena
  ler as duas juntas: `OP-253` sugere que o padrao "negativo por lista incompleta" e
  sistemico neste fluxo, e nao acidente de um agente.

Nao encontrei duplicata.

## Decisão

**Aceita em 2026-08-31, bloqueada por alvo em governança protegida.** O conserto proposto —
lista canônica de repositórios primários, obrigatória antes de declarar fonte indisponível —
mora, pela própria oportunidade, "na secção 2 do papel `montador-contexto`, ao lado do
portão interno". `research/governanca/papeis/` é governança protegida, exclusiva do dono
(`research/governanca/protocolos/escalada-ao-dono.md` §1.1: "papéis
(`research/governanca/papeis/`) ... Nenhum papel do fluxo edita norma, nem a que descreve o
próprio papel"). Não há outra superfície canônica hoje para uma exigência de processo desse
tipo — inventar uma fora de `research/governanca/` seria criar norma paralela que diverge do
papel na primeira edição, o mesmo defeito que `OP-036` (citada como precedente noutra parte
deste lote) já mostrou ser pior que não ter a norma. O achado em si — dois artigos de Erdős
achados em três comandos depois de a montagem de `T-059` os ter dado como indisponíveis —
está medido e correto; falta autoridade para editar o papel que fixaria a exigência.
