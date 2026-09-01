---
id: OP-548
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: Z-025 (agente-1, zelador), medido em research/tarefas/T-139/outbox/propostas.md e T-144/tarefa.md
papel_alvo: diretor
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# OP-548 — o preambulo escrito a mao em 7 outbox/propostas.md manda declarar a classe dentro do 'porque' e contradiz o template que propor.js iniciar escreve: T-139 declarou 'classe passivo-cientifico' na prosa, confirmar avisou o default, e T-144 nasceu 'classe: pesquisa' mesmo assim

## Oportunidade

Sete `outbox/propostas.md` (`T-128`, `T-131`, `T-133`, `T-134`, `T-135`, `T-138`, `T-139`)
abrem com um preâmbulo escrito à mão, idêntico nos sete, na linha 15: *"a classe pretendida
vai dentro do `porque` (`OP-291`)"*. Nenhuma ferramenta escreve esse texto — o template que
`propor.js iniciar` grava manda o oposto, `- classe:` como campo próprio de linha
(`propor.js:114` para bloco `tarefa`, `propor.js:121` para bloco `oportunidade`) — e
`confirmar` não lê prosa por decisão registrada. Falseável: se algum arquivo de
`research/ferramentas/`, `lib/` ou `research/governanca/` gerar essa linha, o achado muda de
objeto; se algum dos 21 blocos dos sete arquivos trouxer `- classe:`, o preâmbulo não estava
sendo seguido.

## Por que vale

**Medido em 2026-08-31, a partir de `Z-025`.** Nos sete arquivos:

| arquivo | blocos `###` | blocos com `- classe:` | avisos de default | tarefas criadas |
|---|--:|--:|--:|--:|
| `T-128` | 3 | 0 | 1 | 1 |
| `T-131` | 3 | 0 | 1 | 1 |
| `T-133` | 3 | 0 | 1 | 1 |
| `T-134` | 3 | 0 | 1 | 1 |
| `T-135` | 3 | 0 | 0 | 0 |
| `T-138` | 3 | 0 | 1 | 1 |
| `T-139` | 3 | 0 | 2 | 2 |
| **total** | **21** | **0** | **7** | **7** |

**Zero de 21.** O campo que o template ensina não foi usado uma única vez nos sete arquivos
que carregam o preâmbulo. As sete tarefas nascidas deles — `T-132`, `T-136`, `T-137`,
`T-140`, `T-142`, `T-144`, `T-145` — têm todas `classe: pesquisa`, e nenhuma dessas sete
classes foi declarada por quem mediu: as sete vêm do default de `propor.js:263`
(`String(p.classe || "pesquisa")`).

**O caso mais nítido é `T-139`.** O bloco `### tarefa: decidir o destino dos artefatos de
codigo…` fecha o `porque` com `Tipo: defeito, classe passivo-cientifico` — a classe foi
declarada, em prosa, exatamente onde o preâmbulo mandou. `T-144` nasceu `classe: pesquisa`.
O bloco vizinho fecha com `Tipo: pesquisa` e `T-145` nasceu `pesquisa`: acerto por
coincidência, não por leitura.

**O aviso existe e não bastou.** `propor.js:276` grava `sem '- classe:'; sera gravada a
classe default 'pesquisa'` na decisão, e ele apareceu nas sete vezes — está no rodapé dos
próprios arquivos. Foi o remédio que `OP-443` (encerrada) pediu, e ele fecha a torneira só
se alguém agir sobre o aviso; nas sete o revisor confirmou mesmo assim. O buraco que sobrou
não é do leitor: é uma instrução errada que se replica por cópia entre tarefas vizinhas, e
que o aviso não contradiz em nenhum lugar que o executor leia antes de escrever.

**Por que a prosa não é o conserto.** `OP-443` registra o critério oposto no próprio critério
de morte: casar chave aproximada (`classe pretendida`) faria o parse *inventar* campo a partir
de prosa, "que é pior que o silêncio". Este achado não pede isso. Pede que a instrução errada
pare de circular.

**O que se perde ao não fazer:** `classe` é lida pelo pulso da retrospectiva (`OP-114`) e
pelo portão de congelamento (`propor.js:265`). Enquanto o preâmbulo circular, cada tarefa
nova nascida deste canal mede a data do template, não o objeto da tarefa — e o preâmbulo já
saltou de `T-128` a `T-139` por cópia, sem nenhum ato que o autorizasse.

## Custo estimado

**Baixo, e separável em três atos independentes:**

1. **parar a réplica** — o preâmbulo vive só em artefato de tarefa congelado; o ato barato é
   `propor.js iniciar` passar a reescrever/conferir o preâmbulo quando o arquivo já existe
   (hoje `iniciar` devolve `{criado: false}` e não olha o conteúdo), ou o papel do executor
   dizer que o preâmbulo canônico é o que a ferramenta escreve;
2. **fechar a torneira de verdade** — decidir se `confirmar` continua *avisando* ou passa a
   *recusar* bloco `tarefa` sem `- classe:`, como já recusa bloco `oportunidade` de tipo
   `defeito` sem classe (`propor.js:248-252`). Isso muda quem decide, e por isso é `diretor`;
3. **re-derivar as sete** — trocar `classe` nas sete `tarefa.md`. `OP-443` já registrou que
   isso não é coberto pelos `objetivo_sha256`/`instrucoes_sha256` do evento `000001`, e que
   quem decide se a reescrita cabe fora do fluxo é o `diretor`, não quem mede. Só `T-144` tem
   classe declarada recuperável da origem (`passivo-cientifico`); nas outras seis a classe
   nunca foi declarada em lugar nenhum, então re-derivar exigiria julgar o objeto de cada uma.

O que a encarece é só o item 3, e ele é opcional em relação a 1 e 2.

## Critério de morte

Rodar `grep -rn "vai dentro do .porque." research/tarefas/*/outbox/propostas.md`. Morre se
não houver ocorrência — o preâmbulo parou de circular.

Morre também, pelo lado oposto, se algum arquivo de `research/ferramentas/`, `lib/` ou
`research/governanca/` for encontrado gerando ou prescrevendo essa linha: aí o defeito é de
norma ou de gerador, não de artefato replicado por cópia, e o achado tem de ser reescrito
contra esse alvo. Buscado em 2026-08-31 por `grep -rn "Escrito pelo executor"` e
`grep -rn "UMA linha"` sobre `research/ferramentas/`, `lib/` e `bin/`, e por `propostas.md`
sobre `research/governanca/`: `agente-cientifico.md` §9.5 descreve o canal e não menciona
`classe`; nenhum gerador escreve o preâmbulo.

Falha por motivo oposto se o conserto passar a casar chaves aproximadas — o critério de morte
de `OP-443` já proíbe, e `- classe pretendida: plataforma` tem de continuar **não** sendo
lido como `classe`.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` (não-log) por `propostas.md`, `classe`, `propor.js`
e `classe pretendida`, e conferido o estado de cada vizinha.

- **`OP-291`** (`encerrada`, 2026-08-25) — pediu o campo `- classe:` no template. **Foi
  feito**, e é o template que este achado mostra sendo contradito. O preâmbulo cita `OP-291`
  como se ela mandasse escrever em prosa; ela manda o contrário. Não reabrir;
- **`OP-443`** (`encerrada`) — a classe declarada em prosa era descartada **em silêncio**, em
  proposta congelada antes de o campo existir. **Mesmo campo, outra janela e outro
  mecanismo**: lá o executor não *podia* usar a chave (o template não a tinha); aqui ele
  podia, e um preâmbulo errado o mandou não usar. O remédio dela — o aviso — está vivo e
  disparou nas sete, o que este achado mede como insuficiente, não como ausente;
- **`OP-431`** (`encerrada`) — corte no primeiro newline (resíduo de `OP-138`). Mesmo arquivo,
  outro campo e outro mecanismo;
- **`OP-212`** (`encerrada`) — `confirmar` carimbava valor fixo. Encerrada quando passou a ler
  `p.classe`; este achado é sobre o campo não ser preenchido, não sobre não ser lido;
- **`OP-114`** e **`OP-135`** — `planejar.js` carimba `classe`/`papel`. **Outra ferramenta**,
  mesma família; `OP-114` é citada aqui como consumidor vivo do valor;
- **`OP-441`** (`recusada`) e **`OP-378`** (`encerrada`) — o portão de congelamento. Citados
  como consumidor do campo, não como duplicata;
- **`Z-025`** — o item de zeladoria que originou esta busca. Ele nomeia o mesmo objeto e
  atribui a causa ao template de `propor.js`; a medição acima mostra que o template está
  correto e a instrução errada está no artefato de tarefa, que é fila de oportunidade.

Nenhuma oportunidade aberta trata do preâmbulo replicado. Nova.

## Decisão

**Encerrada em 2026-09-01, item 1 do custo estimado.** Conserto real:
`research/ferramentas/propor.js:iniciar()` agora corrige o preâmbulo quando o arquivo já
existe — antes só escrevia se `!fs.existsSync(arquivo)`, e nunca olhava o conteúdo de um
arquivo copiado à mão. `corrigirPreambulo()` casa só o parágrafo de blockquote logo após
`# Propostas desta tarefa` contra a frase errada (`/vai dentro do.*porque/`) e o substitui pelo
texto canônico — preservando linhas em branco ao redor e qualquer bloco `###` já escrito pelo
executor, testado com `assert.doesNotMatch`/`assert.match` linha a linha. Idempotente: segunda
chamada sobre arquivo já corrigido não muda nada e não marca `preambuloCorrigido`. Arquivo com
preâmbulo já canônico nunca é tocado.

Aplicado às sete tarefas reais que a medição nomeou — rodei
`iniciar('research/tarefas/T-NNN')` para `T-128, T-131, T-133, T-134, T-135, T-138, T-139` e as
sete reportaram `preambuloCorrigido: true`; `git diff --stat` confirma só 4 linhas trocadas por
arquivo (as duas do preâmbulo), nada mais. `validateResearch` continua `ok: true` depois.
Formalizado em `research/testes/operacao.test.js`
(`"OP-548: iniciar corrige o preambulo errado copiado de tarefa vizinha, sem tocar nos blocos ja
escritos"`). `node --test research/testes/operacao.test.js` — 161 testes, 161 passando.

**Itens 2 e 3 do custo estimado ficam de fora**, como a própria OP diz: decidir se `confirmar`
passa a RECUSAR bloco `tarefa` sem `- classe:` (item 2) e decidir se as sete `tarefa.md` já
nascidas com `classe: pesquisa` errada devem ser re-derivadas fora do fluxo normal (item 3) são
explicitamente "decisão do diretor" no próprio texto — mudam quem decide ou reescrevem histórico
fora do `objetivo_sha256`/`instrucoes_sha256` do evento de criação. Não são meus para decidir.
O que era código, e barato, está consertado; o que é norma, fica registrado para o diretor.
