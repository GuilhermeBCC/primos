---
id: T-133
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-133
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: migracao
prioridade: 1
criterio_de_morte: (a) AMOSTRA CEGA: a medicao se faz sobre uma amostra ALEATORIA declarada antes de olhar, com o tamanho escrito no pre-registro; se a entrega escolher quais ler depois de ver o conteudo, o resultado nao mede a populacao e a tarefa falha. (b) CLASSIFICACAO INVENTADA: se para fechar a conta a entrega atribuir campo que a linhagem nao sustenta, falha — o cabecalho de cada uma diz "nenhum campo epistemologico foi atribuido: a preparacao transcreve, nao atribui", e derivar do texto transcrito e diferente de decidir por ele. (c) o desfecho "a maioria exige julgamento" e RESULTADO e nao falha: ele muda o plano e e exatamente o que esta medicao existe para descobrir.
criado_em: 2026-08-31T21:58:06.737Z
atualizado_em: 2026-08-31T22:08:47.221Z
---

# T-133 — medir quantas das 374 linhagens validadas dao para classificar so com o que elas ja transcrevem, antes de classificar qualquer uma

## Objetivo

Medir, antes de classificar qualquer coisa, quantas das 374 linhagens em fase `validada` podem receber `tipo_enunciado`, `rigor` e `estado_epistemico` **derivados do que a propria linhagem ja transcreve**, e quantas exigem julgamento cientifico caso a caso. O numero decide o plano da migracao inteira: se a maioria e derivavel, classificar e trabalho de leitura e cabe em lote; se a maioria exige julgamento, e 630 decisoes cientificas e nenhum cronograma de lote se sustenta.

## Instrucoes

ORIGEM: ordem direta do dono em 2026-08-31, depois de ele corrigir o entendimento da
`fontes-legadas/`: aquela pasta era para ser conhecimento passado ao projeto novo, com a devida
classificacao, e nao um deposito de bytes pinado por hash.

ONDE ESTE TRABALHO ACONTECE — e isto e parte da ordem: na worktree
`.claude/worktrees/classificar-linhagens`, branch `migracao/classificar-linhagens`, criada em
2026-08-31. O motivo e churn: classificar 630 entidades toca a superficie canonica em massa, e
a pipeline roda na `main` a cada ~15 min. O REGISTRO da tarefa fica na `main`, que e onde o
ledger e visivel para o fluxo; o TRABALHO fica na branch. Quem executar entra na worktree,
trabalha la, e a entrega volta por merge.

O QUE JA ESTA MEDIDO, e nao precisa ser remedido:
- 547 origens distintas declaradas no manifesto, e **547 de 547 ja estao citadas** por algum
  documento de `research/linhagens/` — sao 548 documentos. A transferencia do conhecimento
  ACONTECEU;
- **0 dos 548** carregam `rigor`, `estado_epistemico` ou `tipo_enunciado`. A classificacao NAO
  aconteceu, e nao por esquecimento: o cabecalho de cada um declara que a fase `preparada`
  transcreve e nao atribui;
- fases das 630 linhas: **256 `preparada`, 374 `validada`, 0 `migrada`**;
- cada linhagem carrega no proprio cabecalho `origem legada:` e `digest da origem:` — a
  proveniencia ja mora dentro do conhecimento;
- uma linha `migrada` PODE largar `origem_legada` e `hash_legado` e o validador aceita
  (conferido em raiz temporaria); largar so uma das duas, ou apontar para arquivo inexistente,
  e recusado. E este o caminho que libera `fontes-legadas/`, e ele nao exige mudar norma;
- `fontes-legadas/` tem 700 arquivos e o manifesto declara 547 origens: **153 arquivos nao tem
  linha nenhuma**. Isso NAO e desta tarefa; e registro para quem for decidir o destino da pasta.

O QUE FAZER:

1. PRE-REGISTRAR, antes de abrir qualquer linhagem: o tamanho da amostra, o metodo de sorteio, e
a REGRA que separa "derivavel" de "exige julgamento". A regra tem de ser escrita de modo que
outra pessoa aplique e chegue ao mesmo lado — se ela depender de gosto, nao e regra.

2. SORTEAR a amostra entre as 374 em `validada` e ler cada uma, classificando em derivavel ou
nao, com o motivo em uma linha. Quem exige julgamento: dizer O QUE falta (o original nao declara
rigor? declara em prosa? o enunciado e ambiguo?).

3. REPORTAR a proporcao com a incerteza da amostra, e nao so o ponto. Amostra de 20 sobre 374
nao distingue 55% de 70%.

4. NAO CLASSIFICAR NADA nesta tarefa. O produto e o numero e a regra, nao os campos preenchidos.
Classificar em lote antes de saber a proporcao e exatamente o risco que esta medicao existe para
evitar.

ENTRADAS POR CAMINHO: `research/linhagens/` (os 548);
`research/migracao/propriedade.md` (as fases); `research/taxonomia/enunciados.md` e
`research/taxonomia/estados.md` (o vocabulario); `research/schemas/evidencia.schema.md`;
`research/governanca/protocolos/migracao-entidade.md`, que e o protocolo que declara que
preparar nao atribui.

O QUE NAO FAZER: nao classificar, nao promover, nao mexer em `fontes-legadas/`, nao trabalhar na
`main`. Nao decidir o destino dos 153 arquivos nao declarados.

CRITERIO DE ACEITACAO: a entrega traz o pre-registro ANTES dos numeros, a regra de separacao, a
amostra sorteada com a lista dos IDs, a proporcao com incerteza, e a recomendacao de plano que
o numero sustenta — inclusive se ela for "nao da para fazer em lote".
