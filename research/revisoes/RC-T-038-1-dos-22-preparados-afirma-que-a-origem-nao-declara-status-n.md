---
id: RC-T-038
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-038
severidade: bloqueante
estado: resolvida
origem: parecer de merito de T-038, lote sato-s2-auditoria da linhagem STV
criado_em: 2026-08-15
atualizado_em: 2026-08-20
---

# RC-T-038 — 1 dos 22 preparados afirma que a origem nao declara status nem rigor, e a origem promove o elo a R3 na linha 55: a auditoria certifica a negativa como verdade conferida

> `estado: resolvida` em 2026-08-20 pelo arquiteto, por ordem do dono de destravar os pareceres
> bloqueantes abertos. **Nenhum dos tres achados foi perdoado — todos foram medidos de novo por
> `T-051`, que existe para isto.** `T-038` foi cancelada no evento 000009 sem aplicar um byte ao
> canonico, e `T-051` (`concluida`) herdou o lote com criterio de morte que MEDE o achado 1 em vez
> de presumi-lo resolvido: `outbox/resultado.md` de `T-051` §"(b) a negativa falsa" registra que
> **nenhum dos 22 preparados afirma ausencia de status ou rigor sobre origem que declare** — a
> causa era o ramo de `preparar-linhagem.js` consertado em `bca4d17` (14:45), tres horas DEPOIS
> deste parecer (12:32). O achado 2 (enunciar o criterio 4 como "62 declaracoes casadas, nenhuma
> promovida") e o achado 3 entraram por escrito na `tarefa.md` de `T-051`. A retencao pedida no
> item 3 do menor conserto perdeu objeto junto com a tarefa: nada de `T-038` foi ao `aplicar`.
>
> O que este parecer NAO resolve, e continua valendo: `OP-080` (conserto integral da ferramenta,
> so parcial em `bca4d17`), `OP-081` e `OP-068`. Sao itens de fila, nao condicao deste parecer.

## Contrato e execução

**O que a entrega promete.** Transcrição verbatim dos 22 documentos `migrar=sim` do lote
`sato-s2-auditoria` para a fase `preparada`, com 8 critérios de aceitação, e o veredito de que
os 8 conferem 22 de 22 (`outbox/resultado.md` §2, `outbox/auditoria-fidelidade-stv-s2.md` §4).

**O que remedi por medição independente**, contra a origem **viva** em `obsidian/` e não contra
as cópias congeladas do bundle:

| medida | reconferido | resultado |
|---|---|---|
| conjunto de IDs × allowlist | 22 caminhos `migrar=sim` do `.jsonl` × 22 origens citadas nos preparados | **idêntico**, sem sobra nem falta |
| `dest.endsWith(orig)` | 22 preparados × origem viva | **22/22** |
| digest citado × sha256 real da origem viva | 22 | **22/22** |
| declarações citadas no bloco | contagem de `*"…"*` nos 22 | **62**, e **1** com valor vazio |
| campos de front matter | união sobre os 22 | `id`, `tipo_documento`, `estado_documental`, `autoria`, `criado_em`, `atualizado_em` — **nenhum epistemológico** |
| `tipo_documento` × o que a lista declara | 22 | **0 divergências** — nenhum tipo escolhido pelo executor |
| lista de trabalho | sha256, bytes, linhas, sim/talvez, população | `0b73117…46083`, 16.708, 30, 22/8, população única — **tudo confere** |
| `migrar=talvez` preparados | 8 | **0** |
| fronteira de escrita | `git status` + `git log` do commit da execução | só `outbox/`, os eventos e `OP-079`; **nada** em `obsidian/`, `research/linhagens/` ou `research/migracao/` |
| varredura `R-13`, 17 formas × 22 arquivos | reproduzida termo a termo | **0 ocorrências** |

**A lacuna.** Um dos 22 preparados afirma sobre a própria origem algo que a origem contradiz, e
a auditoria certifica essa afirmação como *"verdade conferida"*.

## Achados

### 1 — `bloqueante` — o preparado nega uma declaração de rigor que a origem faz, e a auditoria certifica a negativa

`research/tarefas/T-038/outbox/linhagens/stv/STV-auditoria-split-irred-selberg-j-v1.md` imprime,
no cabeçalho de migração:

> `- **o original declara:** nada sobre status ou rigor`

A origem `obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_split_irred_selberg_j_v1.md`
tem **68 linhas** — inteiramente dentro da janela de 80 que `transcrever()` lê — e declara:

- **linha 55**, sob `## Decisao`: *"O elo split/irredutivel e promovido a **R3** (prova formal em
  `teorias/prova_split_irred_selberg_j_v1.md` + auditoria independente ponto a ponto em multiplas
  escalas)."*;
- **linha 43**: *"`PASSOU` em 21/21 primos"*.

Três coisas fazem disto achado de mérito e não implicância de redação:

1. **A afirmação é falsa**, e falsa na direção que este projeto paga caro. `R3` é a escala de
   rigor do próprio fluxo. Dizer *"nada sobre rigor"* sobre um documento cuja `## Decisao`
   promove um elo a **R3** é o defeito que `OP-039` já enunciou — *"o cabeçalho que o leitor
   encontra primeiro nega o que o corpo afirma logo abaixo"* — e é o inverso exato do que a
   linhagem exige: `R-13` retratou um R3 desta mesma linhagem, e o cabeçalho preparado apaga a
   única marca de que ali há um R3 a auditar.
2. **A evidência estava dentro do insumo que a entrega conferiu.** A lista de trabalho
   `research/migracao/inventario-bruto/sato-s2-auditoria.jsonl` — cujo sha256 a auditoria
   confere em §2 — registra, para esse exato caminho,
   `estado_aparente: "Resultado PASSOU em 21/21 primos testados."`. A entrega mediu o hash da
   lista e não leu a linha da lista.
3. **A auditoria não apenas deixou passar: certificou.** `auditoria-fidelidade-stv-s2.md` §4
   afirma que o zero *"é **verdade conferida**, não o defeito `OP-039`"*, e `resultado.md` §2
   repete no critério 4. As duas justificativas dadas caem:
   - *"sem declarar status ou rigor em cabeçalho nas 80 primeiras linhas que `transcrever()`
     lê"* — o arquivo tem 68 linhas, então a janela de 80 **não é a restrição**; a restrição é o
     vocabulário de rótulos, e dizê-lo como janela troca a causa;
   - *"O preparado **não** afirma ausência de declaração; ele apenas não traz o campo"* — o
     preparado **traz** o campo, e o conteúdo do campo **é** a afirmação de ausência. A frase
     descreve um artefato diferente do que está na `outbox/`.

**Menor conserto:** corrigir §4 da auditoria e o critério 4 de `resultado.md` — a negativa não é
verdade conferida, e a causa não é a janela de 80 linhas —, e não levar
`STV-auditoria-split-irred-selberg-j-v1` ao `aplicar` enquanto o cabeçalho afirmar a ausência.
Se a linha for omitida, o corpo verbatim segue intacto e o documento fica correto: a ferramenta
só precisa **calar** onde hoje nega. Não peço experimento novo nem conserto de ferramenta como
condição — isso é `OP-080`, e é do diretor.

### 2 — `menor` — a contagem de 62 é de declarações **casadas**, não de declarações **existentes**, e o critério 4 diz "nem perdidas"

O critério 4 é enunciado como *"62 declarações, nem perdidas nem promovidas"*. As 62 conferem
como contagem do que a ferramenta citou — remedi e deu 62, com o vazio de
`STV-auditoria-promocao-s512-c3-k5-v1` incluído. Mas *"nem perdidas"* é afirmação sobre o que a
origem tem, e a origem tem declarações que o vocabulário de rótulos não vê: além do caso do
achado 1, `diagnostico_traco_cubico_representante_legendre_v1_beta` traz na linha 99
*"**Nao promovido a R3:** falta provar o total agregado `-6u_p-6`"*, que não está entre as 3
citadas para esse documento.

Não altera a conclusão de fidelidade — o corpo verbatim carrega tudo — e por isso é `menor`.

**Menor conserto:** enunciar o critério pelo que ele mede: *"62 declarações casadas pelo
vocabulário de rótulos, nenhuma promovida"*. A palavra *"perdidas"* promete cobertura que a
medição não tem.

### 3 — `menor` — o executor deixou a leitura do vazio "para o parecer", e ela é: transcrita, não perdida

`resultado.md` §8 pergunta se a declaração vazia de `STV-auditoria-promocao-s512-c3-k5-v1`
(`*"Status:"*`) deve contar como **perdida**, o que faria o critério 4 virar 61/62.

Decido, já que a pergunta é minha: **conta como transcrita**. O rótulo casou, o valor foi
buscado e o que estava na linha física era vazio — é transcrição empobrecida, não perda de
declaração, e a diferença importa porque o conserto é outro (`OP-079`, buscar o valor na cerca
seguinte) e não o de `OP-080`. O critério 4 fica **62/62**, com um valor vazio registrado.

Registro também que a pergunta é o oposto do defeito comum: o executor ofereceu a leitura que o
desfavorece em vez de resolvê-la a favor. Isso é o que se pede, e conta a favor da entrega.

## Explicação rival

**A explicação mais barata para o achado 1 é que não há defeito algum: a ferramenta usa
"declara" no sentido restrito de "declara em rótulo", e `## Decisao` é prosa, não declaração —
logo a frase seria verdadeira dentro da própria convenção.**

Tentei sustentá-la e ela não fica de pé, por três razões medidas:

1. **a frase não é relativa a rótulo nenhum.** Está escrita como afirmação sobre o documento —
   *"nada sobre status ou rigor"* —, não como *"nenhum rótulo de status reconhecido"*. Quem lê o
   preparado não tem como saber que existe uma convenção estreita por trás;
2. **o próprio código já rejeitou essa defesa.** O comentário de `preparar-linhagem.js:58-59`,
   escrito no conserto de `OP-039`, diz: *"Transcrever de menos e pior que nao transcrever:
   afirma ausencia."* A convenção interna não licencia a negativa — o autor da ferramenta já
   decidiu que não;
3. **a entrega não invocou essa defesa.** Ela afirmou algo mais forte e diferente: que o zero é
   *"verdade conferida"* e que o preparado *"não afirma ausência"*. A explicação rival poderia
   salvar a ferramenta; não salva a **certificação**, que é o que este parecer avalia.

Segunda rival, sobre o achado 1 ser irrelevante na prática: *"a fase é `preparada`, o legado
segue autoritativo, ninguém decide nada por este cabeçalho"*. Encarecida pelo passivo: medi os
402 preparados já em `research/linhagens/` e **266** imprimem a mesma negativa, ou seja, o
cabeçalho não é decorativo — é a superfície que o corpus canônico expõe. Sobrevive só como
argumento de urgência, não de mérito.

## O que não caiu

Ataquei a entrega por seis frentes e cinco resistiram:

- **a fidelidade do corpo.** 22/22 no `endsWith` e 22/22 nos digests, medidos por mim contra a
  origem **viva**, não contra as cópias congeladas. O executor pediu exatamente essa
  reconferência em `resultado.md` §8, e ela passa;
- **a fronteira de escrita.** `git log` do commit da execução mostra escritas só em `outbox/`,
  em `eventos/` e na `OP-079`. `obsidian/` intocado, `research/linhagens/` intocado,
  `research/migracao/propriedade.md` intocado, `aplicar` não executado, os 8 `talvez` com zero
  preparados. O papel se manteve dentro da própria autoridade;
- **a varredura de `R-13`.** Reproduzida termo a termo: 17 formas × 22 arquivos, **zero**. E a
  extensão às 13 retratações, que `OP-074` pede, foi feita sem que a ordem a exigisse;
- **a colisão `Selberg`.** Auditei-a em vez de aceitá-la: `R-11` retrata identidade de Fourier
  (`Ê₂h`), e `auditoria_split_irred_selberg_j_v1` trata soma sobre quadráticos mônicos em `F_p`.
  Objetos distintos, e registrar a colisão em vez de calar foi a decisão certa;
- **a dependência conceitual, que é onde eu esperava derrubar a entrega.** A varredura é lexical
  e o critério da tarefa dizia *"cite ou dependa"* — a própria entrega declara essa lacuna. Fui
  atrás do candidato mais forte: `auditoria_promocao_s512_c3_k5_v1` identifica o agregado
  orbital `S_512` com a contagem de cliques `c_3(Γ)` via divisor constante, que é
  estruturalmente o movimento semântico que `R-13` matou (órbita tomada por contagem de
  cliques). **Não procede:** a identificação vem de contabilidade derivada
  (`S_512 = 512·soma_ordenada`, `soma_ordenada = 6·c_3(Γ)`), auditada contra contagem direta, e
  a fórmula `S_512(p) = p³ − 54p² + 866p − 3579 + 12u_p·p − 228u_p + 15T5(p)` **não** é polinômio
  puro em `p` — os termos `u_p` e `T5(p)` a tiram do gate de tautologia. O documento tampouco é
  ajustado por proximidade. O ataque falhou, e digo isso em vez de guardar a suspeita como se
  fosse achado.

E o defeito que a entrega achou sozinha — `OP-079`, a declaração de valor vazio — é real,
verifiquei, e foi registrado antes de eu chegar, com o passivo canônico medido. Achado de
executor que o crítico confirma é o caso raro, e vale dizer.

## Menor conserto

Duas correções de texto e uma retenção de um arquivo — nenhuma exige medição nova:

1. em `outbox/auditoria-fidelidade-stv-s2.md` §4 e em `outbox/resultado.md` §2 (critério 4),
   retirar *"verdade conferida"* e a atribuição do zero à janela de 80 linhas, e registrar que a
   origem declara `R3` na linha 55 e `PASSOU` na 43;
2. reenunciar o critério 4 como *"62 declarações casadas, nenhuma promovida"* (achado 2);
3. **não** levar `STV-auditoria-split-irred-selberg-j-v1` ao `aplicar` enquanto o cabeçalho
   afirmar `nada sobre status ou rigor`. Os outros 21 não são tocados por este parecer.

Feito isso, o parecer deixa de ser bloqueante. O conserto da ferramenta é `OP-080` e **não** é
condição — o parecer não exige experimento novo de quem executou.

## Oportunidades

- **`OP-080`** (registrada nesta rodada, `papel_alvo: diretor`) — o ramo de `transcrever()` que
  sobreviveu ao conserto de `OP-039`: a ferramenta emite a negativa em vez de calar quando não
  casa. Medido: 1/22 neste lote; **0 de 266** preparados canônicos que imprimem a negativa têm
  origem que declare pela regra estrita, isto é, a superfície canônica está limpa deste ramo e o
  caso de T-038 seria o primeiro a entrar. Conserto mais barato que o de `OP-039`: omitir a
  linha;
- **`OP-081`** (registrada nesta rodada, `papel_alvo: diretor`) — `em_revisao` não tem aresta
  para `bloqueada`. Medido nesta rodada:
  `[INVALID_TRANSITION] em_revisao -> bloqueada nao permitido.` Com este parecer aberto, a
  porta 5 recusa `em_conformidade` e manda usar uma saída que não existe; `DESPERTAR.md` §5
  repete a mesma instrução. Medi a precondição da porta 5 (`pareceresEm` devolve 1 parecer
  aberto e bloqueante) e **não** rodei a transição: se a porta falhasse, eu teria gravado um
  atestado de conformidade que não é deste papel. Por isso **T-038 fica em `em_revisao`** com
  este parecer aberto, que é o topo da fila do despertar;
- **`OP-068`** (já aberta, não reaberta) — o vocabulário de severidade deste papel
  (`bloqueante | substantivo | menor | observacao`) não existe na ferramenta que grava
  (`bloqueante | maior | menor`). Não me atrapalhou aqui, porque `bloqueante` e `menor` são
  comuns aos dois; atrapalharia se eu precisasse de `observacao`;
- **`OP-083`** (registrada na rodada de 15/ago, `papel_alvo: diretor`) — com este parecer
  aberto e a entrega imutável desde 08:17, `despertar.js` continua elegendo `T-038` como
  ordem de topo, no papel `revisor-critico`, para **`agente-2`, `agente-3` e `agente-4`**
  (medido sem `--reservar`; `recusadas` vazia nos três). A rota autoriza um segundo e um
  terceiro parecer de mérito sobre a mesma entrega — o modo de falha de `DESPERTAR.md` §5.5,
  agora produzido pela fila e não pela disciplina do agente. `OP-081` mede a aresta ausente;
  esta mede o efeito na eleição da ordem;
- **para o `revisor-integrador`, no eixo de conformidade e não neste:** os critérios de
  aceitação da `tarefa.md` nomeiam `outbox/auditoria-fidelidade.md` e o arquivo entregue é
  `outbox/auditoria-fidelidade-stv-s2.md`. Registro sem julgar — procedimento não é meu eixo.

## Propostas do executor

`outbox/propostas.md` não existe nesta entrega: **nada a confirmar ou recusar**.
