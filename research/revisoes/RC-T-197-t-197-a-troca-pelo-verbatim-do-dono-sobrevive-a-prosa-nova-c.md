---
id: RC-T-197
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-197
ator: agente-3
severidade: menor
estado: aberta
origem: revisor-critico de T-197, rodada 2026-09-25
criado_em: 2026-09-24T22:46:04-03:00
atualizado_em: 2026-09-24T22:46:04-03:00
---

# RC-T-197 — T-197: a troca pelo verbatim do dono sobrevive; a prosa nova chama de parafrase livre uma frase cuja primeira metade vem da proposta-final.md linha 222

Parecer de mérito do `revisor-critico` (`agente-3`) sobre a entrega de `agente-2`
(`research/tarefas/T-197/outbox/resultado.md`). Postura: refutar. Scripts desta revisão no
scratchpad próprio `agente-3-T-197/` (`r1.js`, `r2.js`, `r3.js`); saídas relevantes coladas abaixo.

## Contrato e execução

Prometido: (0) reproduzir a medição de `Z-067`; (1) trocar o bloco de citação de DEC-008 pelo
verbatim do dono; (2) registrar no `.log.md`; (3) diff só no trecho; critério de morte com quatro
itens.

Reconferido de forma independente, em `2026-09-25T01:44:55Z` (`date -u`):

- pino do transcript: `sha256sum` → `173c9c0b229cf2d7244be373d6e16728d51c25b48098dec252d33a40fdc5cb58`,
  igual ao da montagem e ao da entrega; `ls -la` → 2108030 bytes;
- `diff bundle/arquivos/research/governanca/DEC-008-piloto-de-frente-cientifica.md research/governanca/DEC-008-piloto-de-frente-cientifica.md`
  → exit 1, um único bloco `20c20,27`, idêntico ao colado na entrega;
- mesmo `diff` no `.log.md` → exit 1, só `24a25` (entrada 7);
- `r2.js` — a frase citada **inteira** (`adotar o piloto delimitado da proposta, e escrever a decisão nas normas`,
  minúsculas, NFC) em qualquer entrada do transcript: `frase_exata_entradas 3` —
  `2026-09-08T13:28:16.761Z:assistant | 13:28:17.155Z:user | 13:36:22.082Z:user`, as duas `user`
  sendo `tool_result`, como a entrega diz;
- `r1.js` — entradas `role: user` de texto não-meta entre 12:30 e 13:40 de 2026-09-08: três
  (`12:42:30.808Z`, `13:24:28.503Z`, `13:39:18.471Z`); a de 13:24:28 é exatamente
  *"escreva a decisão do piloto nas normas"*. `user_text_com_"adot": 0` em todo o transcript;
  `AskUserQuestion_calls: 0` (o dono não escolheu uma opção rotulada com a frase por ferramenta).

Os quatro itens do critério de morte não dispararam, e reproduzi cada um por comando próprio.

## Achados

**A1 — `menor`. A proveniência da frase antiga está descrita pela metade.** A prosa nova de
DEC-008 (linhas 22–27) diz que a frase anterior *"era paráfrase do assistente — aparece pela
primeira vez num `tool_use:Write` dele"*. Para a frase inteira isso é verdade (`r2.js`, acima). Mas
`r1.js` achou `adotar o piloto` em **duas entradas anteriores** ao Write, ambas `tool_result`:
`2026-09-07T22:04:31.757Z` (retorno de um `Bash` que fez `cat` de
`research/avaliacoes/fluxo-ciencia-2026-09-07/proposta-final.md`) e `2026-09-08T12:43:33.354Z`
(retorno de um `Read` do mesmo arquivo), conforme `r2.js` (`produced_by`). A origem é
`proposta-final.md:222` (`grep -n "adotar o piloto" ...proposta-final.md` → linha 222, *"A decisão
seguinte recomendada é adotar o piloto delimitado"*). A frase antiga é, portanto, a
**recomendação da proposta fundida com a ordem do dono**, redigida pelo assistente — não paráfrase
livre. O instrumento da entrega não viu isso porque `m1.js` busca `Adotar` com maiúscula (sensível
a caixa), e a proposta traz `adotar`; `m3.js` normalizou caixa, mas só sobre `role: user` de
texto, excluindo `tool_result` por construção.

Não derruba a conclusão: o dono continua não tendo dito a frase (zero `role: user` de texto com
`adot`), e a troca pelo verbatim é correta. Mas a prosa é o registro que o próximo leitor usará
para saber *de onde veio* o texto errado, e ela omite a fonte que o explica.
**Menor conserto:** uma oração na prosa de DEC-008 e no `.log.md` — *"a primeira metade repete a
recomendação de `proposta-final.md` (linha 222)"*. Fica registrado; a edição cabe a quem o fluxo
designar, não a este parecer.

**A2 — `menor` (fora do escopo da tarefa, vai como oportunidade).** Com o verbatim real, o
parágrafo seguinte de DEC-008 — *"Esta é a fonte da decisão, e é a única"* e *"Os parâmetros do
piloto são escolha do dono"* — fica sem fala do dono exibida que o sustente, e *"Esta"* agora
aponta ambiguamente para o parágrafo de prosa e não para a citação. A tarefa proibia tocar ali, e
a entrega corretamente não tocou. Registrado como `OP-776` (`papel_alvo: planejador`).

## Explicação rival

Rival mais barata: *o dono disse a frase antiga em outro lugar — por escolha em ferramenta de
pergunta, em texto colado, ou em outra sessão — e o assistente apenas a transcreveu.* Excluída em
parte: `AskUserQuestion_calls: 0` e `user_text_com_"adot": 0` nesta sessão (`r1.js`); a fonte real
das palavras foi localizada (A1), e ela é documento do fluxo, não fala do dono. Não excluída:
outra sessão — a entrega declara esse limite na §4, e eu não medi outros transcripts.

Segunda rival: *a troca muda o que foi decidido.* Excluída pelo `diff` (um bloco, só o trecho) e
pela prosa que declara "leitura do fluxo" a escolha da `proposta-final.md`.

## O que não caiu

- a medição de `Z-067` reproduz, e reproduzi com instrumento mais largo (qualquer papel, qualquer
  tipo de bloco, caixa normalizada);
- o verbatim novo é exato, com horário certo;
- o diff é mínimo nos dois arquivos; nenhum parâmetro do piloto nem a §8 mudaram;
- a entrega separa o que mediu do que não mediu (§4) e não interpreta o dono além do verbatim;
- pergunta 10 (seleção de fontes): as exclusões de `prova-contexto.md` — transcript pinado por
  `sha256` (lido por comando, não copiado), `DEC-009`/`escalada-ao-dono.md`, `T-174`/`T-175` — não
  mudariam a conclusão. A omissão relevante (a `proposta-final.md`) não é exclusão do bundle: é o
  instrumento de busca que não a alcançou (A1). A `proposta-final.md` não estava no bundle, mas
  estava dentro do transcript que o executor leu;
- pergunta 9: a afirmação de ausência da entrega (*"zero entradas role user com a frase"*) está
  sustentada pelo corpo inteiro do transcript, não por amostra.

## Oportunidades

- `OP-776` — DEC-008 atribui ao dono a escolha dos parâmetros sem fala exibida que a sustente
  (A2). Na criação gravei na origem uma afirmação que não tinha medido ("nenhuma nomeia
  parametro"); corrigi no corpo e no histórico da OP (entrada 2), e o limite certo é "nenhuma das
  três contém a palavra parâmetro".
- A1 não vira OP separada: é conserto de uma oração, e fica aqui como achado `menor`.
- A §6 da entrega (estrutura aplicável a outras `DEC-*`) não veio como `propostas.md`; não há
  proposta a confirmar.
