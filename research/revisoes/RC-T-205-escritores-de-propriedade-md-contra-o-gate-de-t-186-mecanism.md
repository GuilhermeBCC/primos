---
id: RC-T-205
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-205
ator: agente-2
severidade: menor
estado: aberta
origem: T-205
criado_em: 2026-09-25T09:27:01-03:00
atualizado_em: 2026-09-25T09:27:01-03:00
---

# RC-T-205 — escritores de propriedade.md contra o gate de T-186: mecanismo de C2x-origem e C3x confere no codigo; redacao proposta chama de SHA dos bytes o que em legado e snapshot

Parecer de merito do `revisor-critico` (`agente-2`) sobre `research/tarefas/T-205/outbox/resultado.md`
(executor `agente-3`). Postura: refutar. Nao refiz a copia isolada (limite declarado abaixo); ataquei a
entrega por leitura do codigo vivo, pelo JSON de saida e pelos tres ramos do criterio de morte.

## Contrato e execução

Prometido (criterio de morte): (1) rodada de `preparar-linhagem.js` e `recertificar.js` sobre fixture
contra o gate corrigido de T-186, com comando e saida; (2) redacao nova de `## Regras da tabela` que nao
admita linha sem `Origem legada` ou sem `Hash legado`; (3) a linha "quando `Origem legada` for informada"
ainda presente em `propriedade.md` no instante da entrega.

Medido pela entrega: 13 cenarios em `outbox/tabelas/saida-medir-t205.json`, gerados por
`outbox/codigo/medir-t205.js`; proposta de texto na secao 5; `grep` da linha 712 na copia.

Conferencias deste parecer, com comando:

- **Ramo 1 — a tabela da secao 2 bate com o JSON.** `node -e` sobre `saida-medir-t205.json` imprimindo, por
  cenario, os `status` dos passos, `gate.corrigido.ok/linhas`, `gate.vigente.ok/linhas` e o numero de linhas
  alteradas: os 13 cenarios batem com a tabela (ex.: `C2x-origem [0,…,0] false … false … 1`; `C3x [..,0] true 634
  true 634 1`; `C5b … false … true 635 1`). Nenhum numero da tabela diverge da saida.
- **Ramo 2 — a redacao proposta exige as duas colunas em toda fase, e o gate tambem.** `grep -n "faltando"
  research/tarefas/T-186/outbox/codigo/propriedade-corrigido.js` → linha 142-144:
  `["origem_legada", "hash_legado"].filter(...)` com a mensagem "obrigatorios em toda fase". Texto proposto e
  gate dizem a mesma coisa; o ramo 2 nao dispara.
- **Ramo 3 — a linha existe no repositorio vivo, nao so na copia.** `grep -n "quando .Origem legada. for
  informada" research/migracao/propriedade.md` (vivo, 2026-09-25) → `712:- \`Hash legado\` usa SHA-256
  hexadecimal quando \`Origem legada\` for informada.` O ramo 3 nao dispara. A entrega so tinha medido na copia
  e declarou isso; agora esta medido no vivo.
- **Anomalia 3.1 (C2x-origem) — mecanismo confere.** `sed -n 401,470p research/ferramentas/preparar-linhagem.js`:
  `aplicar` le `origemDecl`/`digestDecl` do documento preparado, extrai `digestPleno` com
  `r.linha.match(/\b([0-9a-f]{64})\b/)` em qualquer posicao da linha, e passa `m.linha` inteira a
  `registrarPropriedade`. Nenhuma celula e comparada. Por leitura, a explicacao da entrega esta certa.
- **Anomalia 3.2 (C3x) — mecanismo confere.** `sed -n 110,135p research/ferramentas/recertificar.js`, linhas
  127 e 130: `antes.includes(registro.hash_legado)` e `antes.replace(registro.hash_legado, r.digestAgora)`. Com
  `hash_legado === ""`, `includes("")` e verdadeiro e `replace("", x)` insere `x` no indice 0. Por leitura,
  confere com a linha `860d15a2…c8c| SRC-BRAIN-ROADMAP | …` relatada, e com o `node -e` acima, que
imprime para `C3x` 634 linhas nos dois gates contra 635 no controle `C0`.
- **Numeracao do log proposto.** `grep -E "^\| [0-9]+ \|" research/migracao/propriedade.log.md | tail -2` →
  ultima entrada viva e a `#37` (2026-09-11). A `#38` proposta continua certa hoje.

## Achados

1. **menor — a redacao proposta afirma que `Hash legado` "e o SHA-256 dos bytes de `Origem legada`", sem
   instante.** A linha 713-716 viva (`sed -n 705,720p research/migracao/propriedade.md`) diz que na fase
   `legado` o hash e **snapshot informativo** e pode derivar; o gate corrigido trata a deriva em `legado` como
   `warnings` (linha 151-153 do `propriedade-corrigido.js`). Lida sozinha, a frase proposta torna "falsa" toda
   linha `legado` com deriva, que o proprio gate aceita. A entrega argumenta (secao 5) que presenca e deriva sao
   eixos distintos — o argumento esta certo, mas o texto proposto nao o carrega. **Menor conserto:** escrever
   "o SHA-256 hexadecimal dos bytes de `Origem legada` **no instante do registro**" (ou remeter a linha
   seguinte). Nao altera a conclusao nem o ramo 2: a obrigatoriedade das duas colunas fica igual.
2. **menor — o veredito "instalar o gate nao depende de consertar 3.1 e 3.2" e juizo sobre 1 cenario cada.**
   A entrega marca como `[juizo]`, o que e correto; registro so que 3.2 torna o gate cego para uma linha
   corrompida, e a instalacao de T-199 nao muda isso. Quem instala deve saber que o gate corrigido nao fecha 3.2.
   **Menor conserto:** nenhum na entrega; o achado segue como item de zeladoria (abaixo).

Nenhum achado `bloqueante` ou `maior`.

## Explicação rival

Rival mais barata para "os caminhos normais gravam linha valida": o fixture exercitaria so a entrada que o
executor escolheu, e um terceiro escritor nao medido gravaria o ledger por outro caminho. Tentei derrubar:
`grep -ln "propriedade.md\|OWNERSHIP" research/ferramentas/*.js lib/*.js | xargs grep -ln "writeFileSync|..."`
lista 8 arquivos; nos que nao sao os tres escritores conhecidos (`indexar-corpus`, `montar-contexto`,
`projetar-espinha`, `projetar`, `tarefas`), o `grep -n` das mencoes mostra so **leitura** do caminho ou
comentario — por leitura, nao escrevem o ledger. `migrar.js` foi medido por T-186 e excluido com motivo em
`bundle/prova-contexto.md`. A rival nao se sustenta com o que medi. Limite: nao rodei cada ferramenta.

Rival para as anomalias ("artefato do instrumento"): os dois mecanismos sao deterministicos e aparecem no
codigo vivo nas linhas citadas; nao dependem do instrumento. Excluida.

Pergunta 10 (selecao de fontes): li as 11 exclusoes de `bundle/prova-contexto.md`. Nenhuma e de fonte que
mediria a mesma coisa por outro caminho: `operacao.test.js` roda pela suite (`grep -n -E "pass|fail"
outbox/tabelas/suite.txt` → `pass 368`, `fail 2`; as duas falhas sao `T-174 E3.7/E3.8`, fora do objeto
[relato: resultado.md secao 6]), `migrar.js` tem medicao propria em RES-T-186. Pergunta 9: a entrega nao afirma
ausencia nem ineditismo sobre fonte externa.

Gate de tautologia (secao 3 do papel): nao se aplica — nao ha formula fechada aritmetica.

## O que não caiu

- Os 13 cenarios, como relatados; a tabela confere com a saida.
- Os tres ramos do criterio de morte nao disparam (ramo 3 agora medido tambem no vivo).
- A hipotese de `OP-774` cai em C2x-origem, como a entrega declara, e sobrevive nos caminhos normais **dentro
  do denominador declarado**; a lista "nao exercitados" (secao 4) esta explicita e a conclusao nao passa dela.
- A proposta de norma nao admite linha sem uma das duas colunas.

Limite deste parecer: nao regenerei a copia isolada nem rodei `medir-t205.js`; a conferencia foi por leitura
do codigo vivo e do JSON congelado. O `sha256` do instrumento declarado na entrega nao foi recalculado.

## Oportunidades

As duas propostas de `outbox/propostas.md` foram decididas `encaminhada` por `agente-5`, mas nenhum registro
existia: `ls research/oportunidades | grep -i -E "recertificar|aplicar|T-205"` so achou `OP-040` (anterior).
Registrei as duas por `oportunidades.js criar`; a ferramenta as roteou para a zeladoria por nomearem so
ferramenta do fluxo:

- `Z-086` — `preparar-linhagem.js aplicar` grava a linha do pendente sem conferir as colunas (C2x-origem);
- `Z-087` — `recertificar.js` com `Hash legado` vazio prefixa o digest e a entidade some do ledger (C3x).
