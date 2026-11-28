---
id: DEC-004
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# DEC-004 — autonomia total, e o que substitui o dono como gate

O dono decidiu: *"o sistema é totalmente autônomo, não pode depender de mim, eu vou ter
minhas ideias e colocar na fila de tarefas para serem realizadas pelos agentes"*.

Isto não é ajuste de processo. `AGENTS.md` §2.5 dizia, literalmente, que *"aprovação
automática por política do sistema não substitui a humana"* — a autonomia exige revogar essa
regra, e revogá-la sem substituto deixaria um sistema que promove o próprio trabalho.

## 1. O que muda, exatamente

| antes | agora |
|---|---|
| `aceita`/`recusada` de oportunidade são decisão do dono | decisão do `planejador`, com critério declarado |
| tarefa nasce da triagem do dono | tarefa nasce do `planejador`; o dono **também** cria, e não é esperado |
| promoção ao canônico exige aprovação explícita do dono | promoção exige **barra de evidência** (§3) |
| dono é **gate** | dono é **fonte** e **override** |

O dono não sai do sistema. Ele deixa de ser **dependência**: nada fica parado esperando por
ele. O que ele coloca na fila entra como qualquer outra tarefa, e o que ele vetar sai.

## 2. Por que não basta remover o gate

§2.5 existia para impedir uma coisa específica: **o sistema declarar verdadeiro aquilo que
ele próprio produziu.** Um agente que executa, revisa e promove o próprio resultado não é
autônomo — é auto-referente, e o registro que ele produz não vale nada.

A prova de que o risco é real está nesta mesma sessão: ao revisar as oito entregas que eu
mesmo tinha feito, **duas foram reprovadas** — uma delas por um critério circular que eu
havia declarado como "verificado". Se o mesmo ator pudesse aprovar, as duas teriam passado.

Autonomia, então, não é retirar o gate. É trocar um gate que depende de **quem** aprova por
um que depende de **o que** a evidência sustenta.

## 3. A barra que substitui o dono

Promoção ao canônico — atribuir `confirmado_no_escopo`, transferir autoridade para `migrada`,
ou retratar — exige **as quatro condições simultaneamente**. Nenhum ator, nem o dono, promove
sem elas.

1. **Artefato regenerável.** Script mais comando mais saída, prova formal completa, ou fonte
   publicada. É o piso de §46.2, que já valia para retratação, agora valendo para promoção.
   Sem artefato não há promoção — nem "óbvio", nem "três frentes unificadas";
2. **Nenhum parecer bloqueante aberto.** Já é mecânico: o validador recusa `migrada` com
   `avaliacao.revisao_critica` aberta e `bloqueante` contra a entidade;
3. **Quorum adversarial de dois atores distintos**, nenhum deles o executor, cada um
   instruído a **refutar** e tendo falhado. Um crítico só é ponto único de falha; e a
   separação de ator já é enforçada na transição e na seleção;
4. **Conformidade verificada** pelo `revisor-integrador`, que é papel distinto do crítico.
   Mérito e rito são eixos independentes: entrega impecável no rito pode não sustentar a
   própria conclusão, e o inverso também acontece.

> **Anotação posterior — a condição 3 acima foi substituída por `DEC-005` em 2026-08-12.**
> O texto original fica registrado como foi decidido, e não é reescrito. O que ele descreve
> — dois atores **cada um instruído a refutar** — nunca foi construído: o segundo ator é o
> `revisor-integrador`, e o eixo dele é rito, não mérito. `DEC-005` trocou a condição 3 por
> *um parecer de mérito do `revisor-critico`*, e deixou a condição 4 carregando sozinha o
> segundo ator. Leia `DEC-005` antes de aplicar esta seção.

**A barra é mais alta do que a assinatura do dono era.** Um humano aprova por confiança,
cansaço ou pressa; as quatro condições não têm nenhum desses estados.

## 4. O que a autonomia NÃO autoriza

- **escrever em `legacy/`.** O legado carrega 461 hashes registrados e 374 entidades
  certificadas contra eles. Continua intocável;
- **o planejador criar tarefa que promove.** Ele cria trabalho de investigação e de conserto.
  Promoção passa pela barra de §3, e quem a atravessa é o integrador, não o planejador;
- **fila sem teto.** O planejador só cria quando a fila está abaixo do limite. Fila que só
  cresce é indistinguível de sistema quebrado;

- **tarefa sem critério de morte.** Toda tarefa criada declara a condição em que ela falha.
  Sem isso o sistema roda para sempre sem nunca concluir nada — que é a falha do loop legado
  que esta arquitetura existe para não repetir;
- **silenciar.** Vale integralmente: número sem fonte vira suspeito, nunca omissão.

> **Anotação posterior — o teto de fila foi DESLIGADO em 2026-09-01, por ordem direta do dono.**
> A lista acima fica registrada como foi decidida, e não é reescrita. O que mudou: `planejar.js`
> passou a ter `TETO_PADRAO = Infinity` (era 12), e o "nunca criar acima do teto" virou "criar sem
> olhar o tamanho da fila". O limite deixou de decidir, e a decisão passou ao julgamento do
> `planejador`, cuja postura de recusa por padrão é o que sobra no lugar.
>
> **Medido no ato, e é o motivo** (fonte: `research/governanca/papeis/planejador.log.md` entrada
> 14, executada pelo ator `auditoria-externa`): 119 oportunidades em `aceita` contra um teto de
> 12 — cerca de dez rodadas de espera só para a fila voltar ao limite —, e `oportunidades.js
> aferir` acusando 28 de 147 com evidência movida, isto é, fila que envelhece mais rápido do que o
> teto deixa drenar.
>
> **Correção de 2026-09-02 — a frase anterior aqui estava ERRADA e fica registrada como tal.**
> Esta anotação afirmava, em 2026-09-01, que "a cota por classe (`COTA_MIGRACAO`) continua". **Não
> continua.** Uma revisão adversarial mediu e eu conferi: `planejar.js` calcula
> `vagas = teto - ocupadas`, e a cota age apenas descontando o excedente de migração de
> `ocupadas`. Com `teto = Infinity`, `vagas` é `Infinity` qualquer que seja `ocupadas`, e os dois
> únicos consumidores (`planejar.js` `plano.vagas <= 0` e o corte `slice(0, plano.vagas)`;
> `despertar.js` `plano.vagas > 0`) nunca cortam nada. **Desligar o teto desligou junto a cota por
> classe**, em silêncio, e ninguém percebeu por um dia.
>
> O próprio teste do projeto já sabia disso e passa `teto: 12` explícito
> (`research/testes/operacao.test.js`), com o comentário dizendo que sem isso as asserções
> "virariam `Infinity === Infinity` — passariam sempre, medindo nada".
>
> **A decisão do dono não muda:** ele desligou o teto de fila, e isso continua valendo. O que fica
> em aberto é se a cota por classe — que tem propósito diferente, impedir que um tipo de trabalho
> mate o outro por ocupação — deveria voltar a valer **independentemente** do teto. Isso é
> julgamento, não conserto mecânico, e está medido em `OP-567`.
>
> Esta anotação existe porque o ato de 2026-09-01 contrariou esta seção e não foi anotado no mesmo
> dia; a omissão foi achada pela revisão adversarial da auditoria de fluxo, e o dono mandou
> anotar. Ver também a §6, cuja mitigação declarada ficou com um item a menos.

## 5. O papel do dono, redesenhado

| ato | antes | agora |
|---|---|---|
| criar tarefa | **obrigatório** | opcional, e prioritário quando acontece |
| aceitar oportunidade | obrigatório | o planejador decide; o dono pode reverter |
| aprovar promoção | obrigatório | substituído pela barra de §3 |
| vetar | — | **a qualquer momento, sem justificar** |
| mudar norma | exclusivo | continua exclusivo |

**Mudar norma continua sendo só dele.** Um sistema que reescreve as próprias regras de
promoção contorna a barra de §3 por dentro, e aí a autonomia vira ausência de restrição. Esta
é a única dependência que sobrevive, e ela é assíncrona: nada espera por ela para rodar.

## 6. Limite desta decisão

Não altera nenhum claim, não promove nem retrata nada, e não torna o sistema autônomo por si
— autoriza. O que falta construir está nomeado: o papel `planejador`, a criação de tarefa a
partir da fila, e a entrada do `revisor-integrador` no ciclo, que hoje é papel escrito e nunca
chamado.

E fica registrado o risco que o dono assumiu ao decidir: **um planejador que erra enche a fila
de trabalho ruim.** A mitigação é o critério de morte obrigatório e o teto de fila, e ela é
mitigação, não garantia. A medida de que está funcionando é a taxa de tarefas que morrem pelo
próprio critério — se for zero, o critério é decorativo.

> **Anotação posterior — 2026-09-01, ao fim do dia.** Das duas mitigações nomeadas acima,
> **sobrou uma**: o teto de fila foi desligado por ordem do dono (ver anotação da §4). O critério
> de morte obrigatório continua, e a medida que esta seção pede **foi feita**: das 8 tarefas em
> `falhou`, **7 morreram pelo próprio critério** e 1 morreu na formulação, sem chegar a testar
> — fonte: `research/projecoes/retrospectiva-2026-09-01.md`, seção "Falhas". O critério não é
> decorativo.
>
> O que a medida não cobre, e continua em aberto, é o outro lado do mesmo risco: **122**
> oportunidades em `aceita`, das quais **115 não são nomeadas por nenhuma `tarefa.md`**, com idade
> mediana de 13 dias e máxima de 21 — fonte: varredura do front matter de
> `research/oportunidades/OP-*.md` cruzada com `research/tarefas/T-*/tarefa.md`, feita neste dia.
>
> **Os dois números de `aceita` desta decisão são instantes diferentes do mesmo dia**, e não se
> contradizem: a §4 cita 119, medido no ato de desligar o teto pela manhã; esta seção cita 122,
> medido ao fim do dia. A regra da própria §4 exige a fonte, e por isso as duas estão nomeadas.
