---
id: OP-496
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-049, rito de conformidade por sub-agente-1-i
papel_alvo: agente-cientifico
criado_em: 2026-08-27
atualizado_em: 2026-08-29
---

# OP-496 — RES-T-049 fecha em concluida com o front matter declarando bundle 002f1c58 e ator agente-1 enquanto as medicoes novas do §4 e do §5 vem do bundle 03372e59 por agente-3: a rodada 2 acrescentou rigor_ressalva ao mesmo front matter e deixou a proveniencia estagnada, e nenhuma ferramenta que leia so o cabecalho recupera a correcao que esta no corpo

## Oportunidade

Todo documento `operacao.resultado` reaberto numa rodada posterior mantem no front matter o
`bundle_id` e o `ator` da rodada que o criou, e nenhum campo declara a proveniencia da rodada
que o reescreveu — logo um leitor mecanico do cabecalho atribui as medicoes novas ao bundle
errado sempre que as duas rodadas congelaram fontes diferentes.

## Por que vale

Medido em `RES-T-049`, no ato de conformidade de 27/ago (`sub-agente-1-i`):

- o front matter declara `bundle_id: bundle:002f1c58-a6d9-41f2-a59a-0d6512a090c5` e
  `ator: agente-1`, ambos da rodada 1 (19/ago);
- as medicoes das secoes 4 e 5 foram feitas por `agente-3` em 27/ago sobre o bundle
  `03372e59`, cujo `REGISTRY` congelado tem `sha256` `c11f467a` (conferido byte a byte no ato
  de conformidade);
- **os dois bundles congelaram arquivos diferentes**: em `425706c1` (18/ago) `C-034` esta na
  linha 153 e `C-046` na 168; em `fe76a62d` (21/ago) estao em 154 e 169, porque `C-112` foi
  inserida na linha 142. As linhas 154 e 169 que a entrega publica sao verdadeiras no bundle
  `03372e59` e falsas no `002f1c58` que o cabecalho nomeia.

O que se perde ao nao fazer: a proveniencia declarada aponta para uma copia que **contradiz** o
numero publicado ao lado dela, e a contradicao so e desfeita por leitura de prosa — a secao 10
abre com *"Executado por `agente-3` sobre o bundle `03372e59`"* e as secoes 4 e 5 nomeiam o
bundle junto de cada numero. Quem le por ferramenta nao alcanca nenhuma das tres.

O caso e **residuo de conserto** e nao descuido: a mesma rodada 2 acrescentou `rigor_ressalva`
ao mesmo front matter para fechar o achado 3 de `RC-T-049` — *"rotulo no front matter sem a
ressalva que esta no corpo"* —, que e exatamente esta classe de defeito, e deixou a instancia
vizinha aberta.

## Custo estimado

**Baixo por documento, e a decisao e de convencao.** O conserto pontual em `RES-T-049` e uma
linha, ja redigida por `RC-T-049-r2` na secao *Menor conserto*: um campo ao lado da
proveniencia da rodada 1, no espirito de `rigor_ressalva`, dizendo que as medicoes novas das
secoes 4 e 5 vem do bundle `03372e59` (`REGISTRY` `sha256` `c11f467a`), por `agente-3`, em
27/ago. O que custa e decidir a convencao para o acervo: campo unico de ultima rodada, lista
append-only de rodadas, ou remissao explicita a um historico de arquivo.

## Critério de morte

Varrer os `outbox/resultado.md` das tarefas que passaram por mais de uma rodada de execucao e
medir, em cada um, se o `bundle_id` do front matter e o bundle sobre o qual a **ultima**
medicao do corpo foi feita.

- Se todos coincidirem exceto `RES-T-049`, esta oportunidade morre como caso isolado e o
  conserto e a linha unica ja redigida em `RC-T-049-r2`;
- se a divergencia se repetir, o defeito e de convencao e o conserto e o campo, nao o
  documento.

## Busca de duplicata

- `RC-T-049-r2` achado 2 mede **esta instancia** e prescreve o conserto de uma linha; ela
  segue `aberta` e `menor`, presa a `T-049`, que fecha em `concluida` — por isso o achado
  precisa de um canal fora da pasta, e e este documento. Nao e duplicata: o parecer mede o
  documento, esta oportunidade mede a convencao;
- `OP-490` (aberta, `papel_alvo: curador`) e vizinha e **nao** cobre isto: ela mede a leitura
  mecanica da tabela do `REGISTRY` (barra vertical crua contra escapada), nao a proveniencia
  declarada de um resultado;
- `OP-202` (aberta, `papel_alvo: curador`) e sobre o sentido da coluna `Evidencia` do
  `REGISTRY`, objeto diferente;
- `grep -ril "bundle_id"` em `research/oportunidades/*.md` (excluindo `.log.md`) devolve **um**
  documento alem deste: `OP-295`, que mede `despertar --reservar` servindo a mesma montagem a
  dois atores em `T-084` — colisao de manifesto, nao proveniencia de resultado;
- `grep -ril "front matter"` no mesmo acervo devolve 10 documentos, e o mais proximo e `OP-071`
  (`preparar-linhagem.js` carimba `criado_em` com a data da migracao e perde a datacao
  original): mesma familia — proveniencia perdida por carimbo automatico —, objeto diferente
  (`criado_em` na migracao de linhagem, nao `bundle_id`/`ator` entre rodadas de execucao).
  Nenhum dos 10 mede a proveniencia declarada de um `operacao.resultado` entre rodadas.

## Decisão

Aceita e executada em 2026-08-29 como caso isolado. A varredura dos 92
`outbox/resultado.md` encontrou somente `T-049` e `T-116` com identificador de bundle no corpo
diferente do `bundle_id` do cabecalho. A leitura de `RES-T-116:775-783` mostra que seu outro
bundle (`2d979b94`) foi uma montagem truncada, apagada e nunca assinada como
`contexto_pronto`; nao produziu uma rodada posterior de medicao. Assim, o criterio de morte
selecionou o conserto pontual, sem criar convencao global a partir de uma unica instancia.

Foi acrescentado `proveniencia_ressalva` ao front matter de `RES-T-049`, declarando que as
medicoes e os consertos das secoes 4, 5 e 10 vieram de `agente-3`, em 2026-08-27, sobre o
bundle `03372e59`, com `REGISTRY` `sha256 c11f467a`. Os campos `ator` e `bundle_id` originais
foram preservados como proveniencia da rodada de 2026-08-19.
