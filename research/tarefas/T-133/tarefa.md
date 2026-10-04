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
criterio_de_morte: (a) AMOSTRA CEGA: a amostra e a mesma de 25 fixada pela regra pre-registrada na secao 1.4 da entrega original (indices floor(i x 374 / 25), i = 0..24, sobre os 374 destinos em ordem alfabetica); trocar a amostra, o tamanho ou a regra que separa derivavel de exige-julgamento depois de ver conteudo faz a tarefa falhar — ampliar a amostra e objeto de T-142, nao desta. (b) CLASSIFICACAO INVENTADA: se para fechar a conta a entrega atribuir campo que a linhagem nao sustenta, ou tratar o bloco "Classificacao proposta" como dado transcrito, falha — derivar do texto transcrito e diferente de decidir por ele. (c) o desfecho "a maioria exige julgamento" e RESULTADO e nao falha. (d) NUMERO SEM ARTEFATO: todo numero de outbox/resultado.md sai de script em outbox/codigo/ e de extrato linha a linha em outbox/tabelas/, com o commit do corpus declarado; um unico numero publicado so em prosa, ou que o script entregue nao regenere, faz a tarefa falhar. (e) EXPLICACAO RIVAL: se a entrega nao reportar quantos documentos passam em cada um dos tres eixos isoladamente — em particular `tipo_enunciado` aplicado documento a documento aos que trazem rigor e status no cabecalho —, a manchete sobre a conjuncao mede a regra e nao o corpus, e a tarefa falha. (f) DIVERGENCIA CALADA: se o censo regenerado da linha `o original declara:` nao reproduzir 248 / 102 / 2 / 11 / 11 sobre 374 e a entrega nao publicar a divergencia com o extrato que a mostra, falha — a divergencia declarada e resultado, a escolha silenciosa de um dos dois numeros nao.
criado_em: 2026-08-31T21:58:06.737Z
atualizado_em: 2026-10-04T03:28:41.017Z
---

# T-133 — medir quantas das 374 linhagens validadas dao para classificar so com o que elas ja transcrevem, antes de classificar qualquer uma

## Objetivo

Refazer com artefato regeneravel a medicao que a entrega de 2026-08-31 publicou sem ele, e corrigir `outbox/resultado.md`: quantas das 374 linhagens em fase `validada` podem receber `tipo_enunciado`, `rigor` e `estado_epistemico` derivados do que a propria linhagem transcreve, reportando CADA eixo isoladamente e a conjuncao, documento a documento. O que mudou desde o contrato original, medido em main em 2026-10-02: (1) as contagens centrais da entrega nao reproduzem — a linha `o original declara:` das 374 da nada 248, so status 102, so rigor 2, ambos 11, outra forma 11 (`RC-T-133`; reproduzido por `agente-1` ao fechar o parecer e recontado nesta data), contra 351 para nada e 0 para ambos publicados; (2) a premissa "antes de classificar qualquer uma" nao vale mais por inteiro: as 374 carregam o bloco "Classificacao proposta — pendente de confirmacao do revisor" (commit `ffed4303`, merge `0867f6fa`, `OP-600`) e 0 linhas de `propriedade.md` estao em `migrada`; o numero deixa de decidir SE se classifica em lote e passa a dizer, a quem for confirmar as propostas, quantas sao derivaveis do transcrito e quantas sao atribuicao. Esse bloco NAO e dado transcrito e nao entra na medicao: valem so a linha `o original declara:` e o corpo verbatim abaixo do bloco. ONDE: a medicao e somente leitura de `research/linhagens/` e de `research/migracao/propriedade.md` e escreve apenas na outbox desta tarefa; a ponta da branch `migracao/classificar-linhagens` (`ac6eac7e`) ja e ancestral de main, de modo que o paragrafo "ONDE ESTE TRABALHO ACONTECE" das Instrucoes fica superado para esta reentrega — mede-se em main, declarando o commit do corpus. ENTREGA: `outbox/codigo/` com o script que gera cada numero; `outbox/tabelas/censo-374.csv` (destino, linha declarada, veredito por eixo); `outbox/tabelas/amostra-25.csv` (os mesmos 25 da regra da secao 1.4 da entrega original, com ID, veredito e motivo em uma linha); e `outbox/resultado.md` reescrito a partir deles, com o plano em faixas recomputado e o pre-registro original preservado. Continua valendo: nao classificar, nao promover, nao tocar em `fontes-legadas/`, nao confirmar nem remover o bloco de classificacao proposta, nao decidir o destino dos arquivos nao declarados.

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
