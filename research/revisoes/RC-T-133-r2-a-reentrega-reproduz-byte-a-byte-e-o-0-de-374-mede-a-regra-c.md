---
id: RC-T-133-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-133
ator: agente-4
severidade: menor
estado: aberta
origem: T-133
criado_em: 2026-10-04T00:34:50-03:00
atualizado_em: 2026-10-04T00:34:50-03:00
---

# RC-T-133-r2 — a reentrega reproduz byte a byte e o 0 de 374 mede a regra, como ela declara; caem a frase 'nao e a unica causa' da secao 4 (rigor e E_LISTA da 8 sob o scanner atual) e a afirmacao de que a execucao de 2026-10-02 deu o mesmo sha256 do censo-374.csv

Parecer de mérito de `agente-4` (revisor-critico) sobre a reentrega de `T-133`
(`outbox/resultado.md` de 2026-10-04, ator executor `agente-1`). Postura: refutar. Não ter
derrubado a manchete é resultado declarado como tal, não endosso.

## Contrato e execução

**Prometido** (critério de morte (a)–(f) de `tarefa.md`): censo regenerável da linha `o original
declara:` nas 374 `validada`, os três eixos isolados e a conjunção, a mesma amostra de 25 da §1.4,
todo número saindo de `outbox/codigo/censo.js` com o commit do corpus declarado, e as divergências
publicadas.

**Medido por mim, com comando:**

1. **Reexecução isolada.** Copiei `research/tarefas/T-133/` para
   `<scratchpad>/agente-4-T-133/research/tarefas/T-133/`, troquei só a constante `RAIZ` do script
   para apontar ao repositório (o script lê o corpus por `git -C RAIZ cat-file blob`), e rodei
   `node research/tarefas/T-133/outbox/codigo/censo.js` (exit 0, ~20 s). `cmp` contra a saída
   entregue: `amostra-25.csv`, `censo-374.csv` e **`censo-saida.txt` idênticos byte a byte**;
   sha256 (LF) `528a5976…20eb` e `c384ccf6…224d`, os publicados.
2. **Pino.** `git rev-parse 1c853935:research/linhagens HEAD:research/linhagens` dá `391d2115…`
   nos dois; `git merge-base --is-ancestor 1c853935 HEAD` sai com 0; `git log --since=2026-10-02T15:00-03:00
   -- research/linhagens research/migracao` vazio; `git status --short research/linhagens
   research/migracao fontes-legadas` vazio. O corpus medido é o de HEAD.
3. **Nada escrito fora da outbox.** O único `writeFileSync` de `censo.js` (linha 242) grava em
   `OUTBOX/tabelas`; nenhum commit toca `research/linhagens/` ou `research/migracao/` desde o pino
   (comando do item 2).
4. **Contagens por implementação própria**, sem `censo.js`: script em node que lê
   `research/migracao/propriedade.md` em HEAD (tabelas de 7 colunas), conta fases e aplica uma regex
   de nulo à linha declarada: **635** linhas (saída do `node -e` desta rodada: `linhas_propriedade=635`; fases `{ preparada: 261, validada: 374 }`) (`preparada` 261, `validada` 374); nulos **248**,
   não nulos **126** — reproduz a §2 e a classe `nada` da §3.
5. **Amostra.** Reimplementei a regra da §1.4 (`sort()` padrão, índices `floor(i·374/25)`): **25 de
   25** destinos presentes em `amostra-25.csv`. Wilson 95 % por fórmula própria (saída do script,
   formato `W(k,n) [inf, sup]`): `W(0,25) [ '0.0000', '0.1332' ]`, `W(9,25) [ '0.2025', '0.5548' ]`,
   `W(8,25) [ '0.1721', '0.5159' ]`, `W(7,25) [ '0.1428', '0.4758' ]`. Batem com a §7.
6. **Regra intocada entre execuções.** `git diff f683f9d1 HEAD -- .../censo.js` acrescenta 33
   linhas, todas de saída (`[3b]`, `[4]` extra, `[7]`, `[10]`); nenhuma linha de `RE_*`, `MAPA_TIPO`,
   `IMAGEM_ESTADO`, `LISTA`, `NULOS`, amostra ou Wilson. `amostra-25.csv` tem o mesmo sha256 em
   `f683f9d1`, `b9291804` e HEAD; a seção `[3]` de `censo-saida.txt` é a mesma em `f683f9d1` e
   `b9291804`.
7. **Adendo antes da primeira execução — conferido por algo além do relato.** `git log
   --diff-filter=A`: `adendo-pre-registro.txt` entra em `53dcef0f` (2026-10-02 22:55:40Z), commit
   que **não** contém `censo.js` nem nenhuma tabela; `censo.js`, `censo-saida.txt` e os dois CSV
   entram juntos em `f683f9d1` (22:57:56Z). O adendo nunca mais mudou (único commit no `git log`
   do arquivo); mtime 22:53Z; `executando` em 22:50:03Z (evento 000016). A ordem é consistente com
   o relato. **Limite:** git não exclui uma execução fora da árvore (rascunho) entre 22:50 e
   22:53; o que exclui é só execução dentro da árvore anterior ao adendo.
8. **Exploratória marcada.** §9 do resultado diz *"Medição exploratória, NÃO pré-registrada"*,
   `censo-saida.txt` linha 321 idem, e a §10 (a) declara o acréscimo das seções depois da 1ª
   execução.

**Lacuna:** nenhuma no que o contrato pede. Os achados abaixo são de afirmação, não de medição.

## Achados

### Achado 1 — `menor` — a §4 item 2 afirma que o zero "não é só do eixo tipo" com base numa linha que a §9 mostra estar velha

A §4, item 2, conclui que a explicação rival *"procede como suficiente… mas não é a única causa:
tirado o eixo tipo, `rigor ∧ E_LISTA` continua 0"*. Esse 0 é medido sobre a linha gravada no
cabeçalho. A própria §9 mede, com o scanner atual sobre o corpo, `rigor ∧ E_LISTA` = **8**
(`censo-saida.txt` linha 333). Reproduzi por implementação própria: rodando `transcrever` de
`research/ferramentas/preparar-linhagem.js` (sha256 `acad415e…`, igual à cópia congelada) sobre o
arquivo de origem em `fontes-legadas/` de cada um dos 374, obtive rigor (token R0–R4) **88**,
palavra da lista **30**, ambos **8**: `CTB-verificacao-cun-assintotica`, `IPR-exp02`, `IPR-exp07`,
`IPR-exp08`, `IPR-exp09`, `PSQ-r3-zeros-le-12528a1`, `CCL-c33-sensibilidade-suavizacao-2026-05-13`,
`CCL-c36-generalizacao-temporal-200m-2026-05-13`.

Consequência: sob o que o original de fato declara, o zero da leitura generosa é produzido **só**
pelo eixo `tipo` (11 documentos, 1 deles com rigor) — exatamente a explicação rival de `RC-T-133`
— e o da leitura primária só por `E_MAPEIA`. A frase "não é a única causa" vale para a linha
gravada, não para o corpus. **Não muda a conclusão** (0 deriváveis pela regra; não dá em lote — a
leitura mais frouxa medida dá no máximo 8 de 374 sem o eixo tipo), e a §4 já avisa que o zero é
"verdade sobre a regra… aplicada à linha do cabeçalho".

**Menor conserto:** qualificar o item 2 da §4 com "sobre a linha gravada; sob o scanner atual
(§9) `rigor ∧ E_LISTA` = 8, e o zero passa a depender só do eixo tipo".

### Achado 2 — `menor` — "duas execuções, em 2026-10-02 e 2026-10-04, deram os mesmos sha256 dos dois CSV" não se sustenta para `censo-374.csv`

O cabeçalho do resultado afirma `censo-374.csv` = `528a5976…20eb` nas duas datas. O que o git
guarda de 2026-10-02 diz outra coisa: `git show f683f9d1:…/censo-374.csv | tr -d '\r' | sha256sum`
e o mesmo em `b9291804` dão **`3c575673…5fb0`**; só HEAD dá `528a5976…`. A diferença é esperada
(as colunas `rescan_*` da §9 foram acrescentadas depois), mas a frase atribui à execução de 10-02
um hash que nenhum objeto de 10-02 tem. Entre `b9291804` (10-02 22:59Z) e `3beb7faf` (10-04) não
há commit; uma execução posterior não commitada (a sessão foi interrompida, evento 000017) não
pode ser conferida. `amostra-25.csv` sim tem o mesmo hash nas três versões.

**Não muda número nenhum**: reexecutei hoje e os três arquivos batem byte a byte. **Menor
conserto:** dizer que o `censo-374.csv` de 10-02 tinha outro conjunto de colunas (hash `3c575673…`)
e que a igualdade vale para `amostra-25.csv` e para as colunas pré-registradas.

### Achado 3 — `menor` — F7 "nem rótulo nem palavra" tem 1 documento em que o scanner atual acha rótulo

Filtrando `censo-374.csv` (classe `nada`, `rescan_n > 0`): dos 56 nulos em que o scanner atual acha
declaração, 55 caem em F6 e **1** em F7 (`proxy_linhas = 0`): `IPR-compilado-literatura`, linha
*"Nível: Referência bibliográfica…"*. Não é rótulo de rigor R0–R4 e não move eixo nenhum, mas
desmente a descrição literal de F7. **Menor conserto:** "101, dos quais 1 com rótulo `Nível:` não
R0–R4 sob o scanner atual".

## Explicação rival

**Rival 1 — a regra fabrica o zero.** Procede, e a entrega o declara: `E_MAPEIA` = 0 por
construção (só `RETRACTED` tem imagem e o corpus não a contém), e o eixo `tipo` passa 11 de 374.
Sob o scanner atual (Achado 1) o eixo tipo é a única parede da leitura generosa. **Não é
bloqueante** porque a entrega não vende o zero como fato do corpus: §4 fecha com "não deve ser lido
como 'o corpus não sustenta classificação'", e §8 recomenda leitura, não lote. A manchete está no
tamanho da evidência.

**Rival 2 — o parser não casa (o zero ou os 56 são artefato de extração).** Testado e **caiu**.
(a) O censo 248/102/2/11/11 reproduz por regex própria (248 nulos / 126 não nulos). (b) A §9
depende da premissa, declarada "lida no código e não testada", de que o corpo verbatim é o original
inteiro. Testei: **374 de 374** destinos terminam byte a byte com o arquivo de origem em
`fontes-legadas/` (`dest.endsWith(origem)`). (c) Rodando o scanner sobre a **origem** (não sobre o
corpo que `censo.js` extrai), os 248 nulos dão **56** com declaração — o mesmo número. (d) As versões
`f5e2cb09`, `50f9cc8c` e `e5a3e074` de `preparar-linhagem.js` (por `git show`), rodadas sobre as
mesmas origens, acham declaração em **0** dos 248 (os 248 foram criados em 2026-06-01: 1,
2026-08-10: 12, 2026-08-11: 235). A divergência é de versão do scanner, não de corpo nem de parser.
As versões `71e6428e` e `5a981ca0` não carregaram isoladas (dependem de `./metadata`); não as medi.

**Rival 3 — amostra viciada.** A amostra é a da regra pré-registrada (reimplementada: 25 de 25), e
ela não decide nada: o veredito vem do censo das 374. A divergência de comparador (`localeCompare`
troca 2 dos 25) está publicada e a regra A1, escrita antes, fixa `sort()`. Pastas `ctb` e `mer`
sem representante: declarado. Não sustenta rival.

## O que não caiu

- O censo inteiro, reexecutado em cópia isolada, idêntico byte a byte; o pino confere e o corpus
  não mudou desde ele.
- 248/102/2/11/11 (critério f) e 0 de 374 deriváveis pela regra, nas duas leituras; os três eixos
  isolados e os pares reportados (critério e).
- A amostra de 25 e os intervalos de Wilson; a declaração de aproximação por seleção sistemática.
- O adendo é anterior, no git, a qualquer script ou tabela da reentrega na árvore.
- Nada escrito em `research/linhagens/`, `research/migracao/` nem `fontes-legadas/`.
- A §9 (149 de 374; 56 de 248; rigor 88) — exploratória e marcada como tal — **sobreviveu a teste
  independente** e é o achado mais útil da entrega.
- Pergunta 10: a exclusão de `fontes-legadas/` do bundle não muda a conclusão; usei-a para testar a
  premissa da §9, que passou.
- Pergunta 9: não há afirmação de ausência sobre fonte externa; as de repositório (§3b) nomeiam a
  seção da saída que as gera.

## Oportunidades

- `OP-819` (criada nesta rodada a partir da proposta 4 de `outbox/propostas.md`): a linha `o
  original declara:` está velha em 149 das 374 `validada`; o corpo da OP traz a reprodução
  independente e o teste de versão do scanner.
- `OP-820` (proposta 5): `T-142` precisa ser reescopada ou cancelada pelo diretor antes de rodar.
- Sem OP nova pelos achados 1–3: são consertos de texto da própria entrega.
