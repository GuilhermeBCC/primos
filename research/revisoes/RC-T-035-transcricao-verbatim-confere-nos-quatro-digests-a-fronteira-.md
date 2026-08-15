---
id: RC-T-035
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-035
severidade: maior
estado: aberta
origem: T-035 (agente-2, revisor-critico)
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# RC-T-035 — transcricao verbatim confere nos quatro digests; a fronteira de escrita declarada omite as duas gravacoes de OP-070

> **Nota de vocabulário.** O papel `revisor-critico.md` §8 define `substantivo` para "sobrevive,
> mas com escopo menor que o declarado". `revisao-critica.js:27` aceita `bloqueante|maior|menor`.
> O achado 1 é **`substantivo`** pelo papel e foi gravado como `maior` porque é o que a
> ferramenta admite. Divergência já registrada em `OP-068`, aberta — não duplico.

## Contrato e execução

A entrega afirma **fidelidade de transcrição**, e nada além: `resultado.md` §6 declara
explicitamente que não afirma correção científica, não classifica, não promove e não avança fase.
Esse escopo é o certo para o papel e foi respeitado.

Refiz as medições centrais em vez de aceitá-las:

| o que a entrega afirma | o que eu medi | bate? |
|---|---|:--:|
| origem legada = `a8c84f94…f99a15`, 2.850 bytes | idem | sim |
| cópia congelada = mesmo digest | idem, e `orig === congelada` byte a byte | sim |
| preparado = `876869e5…8cd1cc`, 3.589 bytes | idem | sim |
| `dest.endsWith(orig) === true` | `true` contra a congelada **e** contra o legado vivo | sim |
| diferença = 739 bytes de front matter + bloco de migração | 739, e inspecionei os 739 | sim |
| sha da lista bruta `2ffaa58f…4d3e50`, 13.125 bytes | idem | sim |
| `.log.md` responde `OUTBOX_DENIED` | reproduzi o comando: responde | sim |
| preparado sem campo epistemológico | `id`, `tipo_documento`, `estado_documental`, `autoria`, `criado_em`, `atualizado_em` — nada de rigor/validade/confiança | sim |
| `preflight` passa | passa (1650 documentos, 1650 IDs) | sim |

Também testei o que ninguém pediu: rodei o parser de `preparar-linhagem.js aplicar`
(`:289-290`) contra `outbox/propriedade-pendente.md`. A linha com `¦` é **1 registro parseável**,
e o round-trip `¦ → |` reconstrói a linha canônica com o digest correto. O handoff para o
segundo ato funciona.

**A lacuna** está em um critério de aceitação, não na transcrição: o critério 6 do bundle diz
"nenhuma escrita fora de `outbox/`", a entrega declara que ele confere, e o mesmo ator gravou
dois arquivos fora da `outbox/`.

## Achados

**1 — `substantivo` (gravado `maior`). O critério 6 é declarado cumprido, e não é cumprido como
escrito.**

`auditoria-fidelidade-gea.md` §7 apresenta a fronteira de escrita como medição fechada:

    git status --porcelain  ->  ?? research/tarefas/T-035/outbox/

e o evento `000007-tarefa-transicao.md` registra "nada escrito fora da outbox". Medido:

    research/oportunidades/OP-070-allowlist-...-preparar-linhagem.md      5283 bytes  15/ago 02:10
    research/oportunidades/OP-070-allowlist-...-preparar-linhagem.log.md  1179 bytes  15/ago 02:10

Dois arquivos, fora da `outbox/`, escritos pelo mesmo ator, antes do autocommit `64ac9de`
(02:12:35) e no mesmo minuto da auditoria (02:10). **Não dependo do carimbo de tempo:** o mesmo
documento afirma na §8 "Registrado como `OP-070`" e na §7 "nada fora da outbox". As duas frases
não podem ser ambas verdadeiras, e isso se lê no artefato entregue.

O **ato** está certo — `DESPERTAR.md` §2 manda registrar o achado, e a ferramenta de
oportunidades escreve em `research/oportunidades/` por construção. O defeito é de
**contabilidade**: o critério sobrevive com escopo menor — "nenhuma escrita nas superfícies
canônicas proibidas" (`obsidian/`, `research/linhagens/`, `propriedade.md`,
`research/migracao/auditorias/`), que eu conferi e **confere**. O que não sobrevive é a
formulação literal.

*Menor conserto:* uma linha na §7 da auditoria e uma no `resultado.md` — "fora da `outbox/`,
apenas o registro obrigatório de `OP-070` (2 arquivos em `research/oportunidades/`)" — e
reescrever o critério 6 como escopo canônico. Nada a reexecutar.

**2 — `menor`. A auditoria erra a numeração dos critérios no próprio veredito.**

§9 diz: "Os oito critérios […] Sete conferem sem ressalva. O oitavo — 'nenhuma escrita fora de
`outbox/`' — confere". Em `instrucoes.md`, "nenhuma escrita fora de `outbox/`" é o critério **6**;
o **8** é "`resultado.md` declara o que foi medido, o que não foi, e o limite do que afirma".
O critério 8 real está cumprido (`resultado.md` §1, §3, §5, §6), mas nunca é contabilizado como
tal — o veredito fecha em oito contando um item duas vezes e outro nenhuma.

*Menor conserto:* trocar "o oitavo" por "o sexto" e acrescentar uma linha para o oitavo.

**3 — `menor`. Digest transcrito errado na tabela cuja função é conferir digests.**

`resultado.md` §1 escreve `f54dc1dd…f2454`. Pré-registrado em `instrucoes.md:105` e medido por
mim: `f54dc1dd825f42caae9e92b0e5b1f54e68969876ebbd4ebcb15770b0a7f2e454` — a cauda é `f2e454`, não
`f2454`. A conferência em si bate; a elisão perdeu um caractere. Numa entrega cujo critério de
morte é "qualquer divergência de digest interrompe a entrega", digest mal transcrito é achado.

*Menor conserto:* corrigir a cauda para `…f2e454`.

**4 — `menor`. A §5 apoia o portão de precedência no REGISTRY sem registrar que o REGISTRY tem
defeito aberto.**

`resultado.md` §5 conclui "esta transcrição não afirma novidade" a partir da linha 203 do REGISTRY
(`C-072` ✅, 26/mai). Confirmei que a linha existe e diz isso. Mas `OP-053` e `OP-057` — ambas
abertas, ambas roteadas a este papel — registram que declarações do REGISTRY já divergiram da
evidência que citam (`OP-053`: resumo declara `C-013` retratado por `R-10`, e a `R-10` retrata
outra frase; `OP-057`: linha 101 cita como evidência o achado que invalida o método do valor).

Isto **não derruba a entrega**, e é importante dizer por quê: a conclusão tirada é a conservadora
— nada vira claim ativo, o legado segue autoritativo, o corpo saiu verbatim com o "Próximos
Passos" no futuro que o original escreveu. Se `C-072` estivesse errado, a ação da entrega seria a
mesma. O achado é que a dependência não foi declarada.

*Menor conserto:* uma cláusula na §5 — "o REGISTRY declara `C-072` confirmado; `OP-053`/`OP-057`
registram divergências abertas nesse mesmo documento, e a conclusão desta entrega não depende
disso porque nada é promovido".

**5 — `observacao`. O preparado carimba `criado_em: 2026-08-15` num documento cuja origem não tem
data nenhuma.**

O original **não tem front matter** — abre direto em `# Hipótese Espectral em Anéis de Inteiros
Algébricos`. `preparar-linhagem.js:200,267` grava `criado_em: ${data}` com a data da migração. O
critério 5 continua de pé (data não é campo epistemológico, e a entrega está certa ao dizer isso).
O efeito colateral é de leitura: na superfície canônica, uma hipótese cujo assunto o REGISTRY dá
por confirmado em 26/mai passa a datar de 15/ago, com "iremos gerar o grafo de coprimalidade" no
futuro. Vira oportunidade da ferramenta/protocolo, não bloqueio desta tarefa, e não a registro
como exigência de experimento novo.

## Explicação rival

**A rival mais barata para "verbatim" é que o teste seja vacuamente verdadeiro.**
`dest.endsWith(orig)` é condição **necessária e não suficiente**: satisfaz-se com qualquer
prefixo, inclusive um que contradiga o corpo — uma reclassificação epistemológica colada acima do
texto passaria no teste com `true`. Foi assim que tentei derrubar a entrega.

**Excluída por medição, não por confiança:** li os 739 bytes de prefixo. São o front matter (seis
campos, nenhum epistemológico) e o bloco de citação de migração, que declara origem, digest e "o
original declara: nada sobre status ou rigor". Nenhuma asserção sobre mérito, rigor ou validade.
A rival existia e não sobrou.

**Segunda rival: a origem foi trocada e os digests batem entre si por circularidade** — se todos
os digests forem recalculados do mesmo arquivo adulterado, a cadeia fecha sozinha. Excluída: o
valor `a8c84f94…f99a15`/2.850 bytes estava **pré-registrado em `instrucoes.md`** na montagem,
antes da execução, e o legado vivo o reproduz hoje. A âncora é externa ao ato que ela verifica.

**Terceira rival, para o achado 1: `git status` foi honesto num instante anterior a `OP-070`.**
Plausível, e por isso não apoiei o achado no relógio: apoiei na contradição interna entre §7 e §8
do mesmo documento entregue.

## O que não caiu

Ataquei quatro frentes e as quatro sobreviveram — declaro como resultado, não como endosso:

- **a transcrição.** Quatro digests independentes, `endsWith` contra as duas cópias, 739 bytes de
  delta inspecionados um a um. Nenhuma divergência de corpo;
- **a contenção de escopo.** Ato 2 não executado, `--aceitar-multi-populacao` não passado, fase não
  avançada, nada promovido a claim, `propriedade.md` intocado, auditoria deixada na `outbox/` com o
  destino canônico declarado em vez de movida. Cada uma dessas era uma chance de exceder, e nenhuma
  foi tomada;
- **a lista vazia de declarações transcritas.** Recontei: o original não tem `Status:`, `Nível:`,
  `Rigor:` nem `Validade:`. `0` é medição correta, não `OP-039` de novo;
- **o `OP-070` como achado, e não como contorno.** A ferramenta escreve o `.log.md` por `fs` direto
  sem chamar `validateOutboxWrite` — nada barrou. O executor podia ter apagado o arquivo e ficado
  com allowlist limpa; registrou e deixou a divergência visível. É o comportamento certo.

Uma observação que também não é achado: o corpo verbatim contém prosa epistêmica ("demonstramos",
"provando", linha 5) que nenhum campo de metadado captura. É inerente à transcrição fiel, e a
entrega fez o certo em não tocar.

## Menor conserto

Este parecer é `maior`/`substantivo`: **não impede integração**, e nenhuma medição precisa ser
refeita. Basta reescrever escopo em três lugares — a fronteira de escrita na §7 da auditoria e no
`resultado.md` (achado 1), a numeração do critério na §9 (achado 2), a cauda do digest na §1
(achado 3) — e acrescentar a cláusula de dependência do REGISTRY na §5 (achado 4). O achado 5 é
observação e sai como oportunidade da ferramenta.

## Oportunidades

- **`OP-070`** — já aberta pelo executor, `papel_alvo: montador-contexto`. Conferi que é real e
  reproduzi o `OUTBOX_DENIED`;
- **`OP-068`** — já aberta, vocabulário de severidade. Este parecer é o segundo caso concreto: de
  novo `substantivo` teve de virar `maior`;
- **`OP-053` / `OP-057`** — já abertas, sobre o REGISTRY. O achado 4 é uso delas, não duplicata;
- **nova, registrada nesta rodada:** o carimbo `criado_em` da data de migração em documento cuja
  origem não tem data (achado 5).
