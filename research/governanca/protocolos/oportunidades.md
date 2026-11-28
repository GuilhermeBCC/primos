---
id: research.protocolo.oportunidades.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-11-28
---

# Protocolo de detecção e fila de oportunidades

Uma **oportunidade** é algo que vale fazer e que ninguém pediu: efeito lateral observado,
teste sugerido por um parecer mas fora de escopo, pergunta melhor revelada por um resultado
negativo, defeito de ferramenta, vão de literatura.

Oportunidade não registrada morre com a tarefa. Registrar é barato; a perda é assimétrica.

## 1. Quem detecta

**Qualquer papel, a qualquer momento.** Detectar não exige autorização e nunca interrompe
a tarefa em curso: registra-se e segue.

**Quem detecta não decide se vale.** Essa separação é o que impede a fila de virar agenda
própria de quem escreve nela.

## 1-bis. Gatilhos de detecção

Detectar não é esperar a ideia aparecer. Estes são os gatilhos que, historicamente, deram
resultado neste projeto — quando um disparar, registre, mesmo no meio de outra coisa.

**Coincidência numérica.** Um número aparece em dois contextos independentes; um algoritmo
converge para valor "bonito" (inteiro, fração simples, raiz); duas frentes produzem o mesmo
padrão. Registre **antes** de julgar se é coincidência — julgar primeiro é como se perde.

**Anomalia estrutural.** Estrutura que se repete em escala diferente sem previsão;
simplificação que remove informação e melhora o resultado; bug que revela algo que funciona
melhor. Erro produtivo é oportunidade, não constrangimento.

**Adjacência não explorada.** Áreas que tocam o problema por um lado diferente do óbvio:
teoria de números → geometria algébrica; distribuição de primos → matrizes aleatórias;
crivos → teoria da informação; aritmética modular → representações; cascatas
multiplicativas → física estatística; primalidade → complexidade; fórmulas exatas →
análise funcional. Ao registrar, diga **por que ainda não foi explorada** — em geral é o
dado mais informativo da linha.

**Resultado negativo bem-feito.** Refutação pré-registrada revela a pergunta melhor com
mais frequência do que confirmação. Ao fechar uma linha por critério de morte, a pergunta
que sobrou é candidata natural a oportunidade.

**Pergunta não óbvia.** Ao terminar uma tarefa com sinal positivo, force três perguntas que
não sejam o próximo passo lógico, sendo ao menos uma de outro domínio. Prefira as que geram
predição testável às filosóficas. Se as três saírem óbvias, o registro honesto é *"estou
preso em padrões conhecidos"* — e isso também é informação sobre o estado da linha.

**Disciplina do especulativo.** Especulação sem limite vira lixo e some. Cada item nasce com
uma frase de hipótese, uma de por que pode funcionar e uma de teste mínimo. Não cabe nisso,
não está pronto para virar oportunidade. Nenhuma especulação vira código sem decisão do
dono.

## 2. Tipagem — antes de qualquer coisa

> Se o desfecho ideal for **uma edição em documento do projeto**, não é `pesquisa`.

| tipo | o que é | quem resolve |
|---|---|---|
| `pesquisa` | pergunta sobre o objeto de estudo | `planejador` decide virar tarefa |
| `defeito` | erro em ferramenta, schema, norma ou processo | `planejador` decide; correção é de quem tem permissão |
| `registro` | classificação errada, escopo inflado, enunciado sem incerteza | corrige-se pelo rito do artefato afetado |

Fila que mistura tipos gasta o decisor no tipo errado: ele abre esperando uma pergunta de
pesquisa e encontra um bug de parser.

## 3. Identidade — alocação sem colisão

IDs são `OP-NNN`, alocados **exclusivamente** por
`node research/ferramentas/oportunidades.js criar`. A ferramenta reserva o número com
lockfile exclusivo e grava em `research/oportunidades/RESERVAS.jsonl` antes de escrever o
documento.

**É proibido escolher o ID lendo o maior e somando 1.** Dois autores simultâneos leem o
mesmo maior e produzem o mesmo número — isso já aconteceu e custou um dia de trabalho.
A regra não é "reler antes de gravar"; é **não alocar à mão**.

## 4. Registro

Cada oportunidade é um documento `investigacao.oportunidade` em
`research/oportunidades/OP-NNN-<slug>.md`, conforme
[[research/schemas/oportunidade.schema.md]].

Campos que carregam decisão: `tipo`, `estado`, `origem`. `origem` nomeia a tarefa e o
artefato onde a oportunidade apareceu — sem isso ela vira folclore em três semanas.

## 5. Estados

`aberta → aceita → em_tarefa → encerrada`, `aceita → encerrada`, `aberta → encerrada`,
`em_tarefa → sem_desfecho`, e `aberta → recusada`.

- **`aceita`** e **`recusada`** são decisões do `planejador` (`DEC-004`), tomadas com
  critério declarado. O dono pode reverter qualquer uma, e não é esperado para nenhuma;
- **`aberta → aceita` é ato com rastro, não edição à mão** (`T-308`, `Z-109` parte a):
  `node research/ferramentas/oportunidades.js aceitar --id OP-NNN --motivo "<critério declarado>" --papel planejador`.
  O comando escreve `estado: aceita`, `atualizado_em` e a linha do `.log.md` (origem
  `oportunidades.js aceitar`) no mesmo ato, e recusa: `--motivo` ausente ou com menos de 20
  caracteres; `--papel` diferente de `planejador` (rótulo declarado, comparado como texto — a
  ferramenta não autentica quem o escreve, como em `encerrar`); qualquer origem que não seja
  `aberta` (`aceita`, `em_tarefa`, `sem_desfecho`, `recusada`, `encerrada`), nomeando a aresta
  e esta seção; e parecer bloqueante aberto contra a tarefa citada na `origem`, que só se
  contorna com `--mesmo-com-parecer true` dito no `--motivo`. O caminho de
  `planejar.js --criar` não passa por aqui: ele leva `aberta` direto a `em_tarefa` e escreve a
  marca "Aceita pelo planejador" no corpo (`marcarEmTarefa`);
- **`aberta`/`aceita → em_tarefa` por tarefa criada fora da triagem também é ato com rastro**
  (`T-309`, `Z-109` parte b; decisão do dono de 2026-11-27, `DEC-006` §6d/§6e):
  `node research/ferramentas/tarefas.js create --root research/tarefas ... --oportunidade OP-NNN --ator <quem criou>`.
  O comando grava `oportunidade` no payload do evento `tarefa.criada` e, no mesmo ato, escreve
  `estado: em_tarefa`, `atualizado_em`, a marca "Aceita pelo planejador em <data> por `<ator>`.
  Encaminhada para `T-NNN`." no corpo e a linha do `.log.md` (origem `tarefas.js create`) — o
  mesmo texto de `planejar.js`, porque as duas rotas chamam `marcar-em-tarefa.js`.
  Recusa, sem criar a tarefa nem tocar a OP: `--oportunidade` fora do formato `OP-NNN`; falta de
  `--ator`; OP inexistente; qualquer origem que não seja `aberta` ou `aceita` (`em_tarefa`,
  `sem_desfecho`, `recusada`, `encerrada`), nomeando a aresta e esta seção; e OP que já tem tarefa
  em curso criada com `--oportunidade`. Se a escrita na OP falhar, a tarefa recém-criada é
  desfeita. Sem `--oportunidade`, `create` não muda. **Este ato não é o gancho de saída de
  `em_tarefa`** (quem a move ao concluir, `DEC-006` §6d) **nem decide a faixa
  `falhou`/`cancelada`** (§6b): continuavam abertos em 2026-11-27, e a faixa foi decidida em
  2026-11-28 — ver `sem_desfecho` abaixo;
- **`recusada` exige motivo escrito.** Recusar é legítimo e não precisa de justificativa
  elaborada — mas **silêncio não é recusa**. Item parado sem decisão trava a fila e é
  exatamente o que a retrospectiva vai cobrar;
- **`encerrada`** exige apontar o que a resolveu.
- **`aberta → encerrada` e `aceita → encerrada` são ato do `revisor-integrador`, e de nenhum
  outro papel** (`em_tarefa → encerrada` também: é o ato do item 10 do papel). Vale para
  oportunidade `aberta` ou `aceita` que um artefato já resolveu sem que ela fosse origem
  `em_tarefa` de tarefa — a `aberta` nasce de proposta, e uma tarefa feita à mão pode resolvê-la
  sem passar pela triagem. A decisão `aceita` do `planejador` (`DEC-004`) decide **destino**, e
  não é pré-requisito de encerrar por artefato que já existe. Exige as mesmas três provas nas
  duas origens, escritas no papel
  ([[research/governanca/papeis/revisor-integrador.md]] §1, depois do item 10): o artefato
  existe no repositório no instante do ato; o `--motivo` nomeia o comando que reconfere ali o
  critério da própria oportunidade e a saída dele; e quem encerra não produziu o artefato. Não
  vale para oportunidade cuja tarefa derivada esteja em curso, nem quando o critério só foi
  satisfeito por leitura. Não cria `aceita → recusada`: esse rótulo segue sem decisão.
  **`sem_desfecho` e `recusada` não têm aresta para `encerrada`.** `oportunidades.js encerrar`
  recusa essas origens, e recusa também qualquer `--papel` diferente de `revisor-integrador`
  (`T-307`, `OP-1018`); a recusa nomeia a aresta e esta seção. O `--papel` é rótulo declarado,
  comparado como texto: a ferramenta não autentica quem o escreve, e a separação de atores
  continua sendo do rito (`tarefas.js`).

### `sem_desfecho` — a saída de `em_tarefa` (`DEC-006`)

Até 2026-09-07 `em_tarefa` tinha entrada automática e **nenhuma saída**: quando a tarefa
derivada chegava a estado terminal, nada movia a oportunidade, e o rótulo passava a mentir para
a triagem seguinte. Medido em `T-167`: **25 oportunidades** nessa situação, **24** com tarefa
`concluida`. `DEC-006` decidiu que essa oportunidade ganha estado próprio.

- **o que `sem_desfecho` afirma:** nada resolveu esta oportunidade, e não há tarefa a caminho
  nem em curso. **Nada além disso** — não afirma que a oportunidade esteja errada, morta ou
  recusada, nem que não deva ser refeita;
- **`sem_desfecho` exige nomear a tarefa** que terminou sem resolver, como `recusada` exige
  motivo e `encerrada` exige artefato. Sem o `T-NNN` o rótulo seria afirmação sem referente,
  que é o mesmo defeito de `em_tarefa` sem tarefa. **A exigência é o rastro do próprio ato** — a
  entrada do `.log.md` com origem `oportunidades.js sem-desfecho` nomeando a tarefa —, e não uma
  citação solta no corpo: `node research/tarefas/T-170/outbox/codigo/medir-guarda-sem-desfecho.js`
  mediu em 2026-09-07T19:04:32-03:00 que a versão frouxa da regra era satisfeita por acidente por
  `{"total":663,"passariam_guarda_antiga":636,"pct_antiga":"95.9"}`, contra
  `"passariam_guarda_nova":0` pelo rastro;
- **a entrada é ato com rastro, não edição à mão:**
  `node research/ferramentas/oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN --motivo "<o que a tarefa respondeu, e por que isso não resolve a OP>"`.
  O comando escreve o `estado` e a linha de histórico no mesmo ato, e recusa se a tarefa **não
  estiver em estado terminal** (`concluida`, `falhou` ou `cancelada`, `T-311`) ou se a
  oportunidade não estiver em `em_tarefa`. Para `falhou` por critério de morte exige ainda
  `--criterio-da-op coincide|difere` (faixa `falhou`/`cancelada`, abaixo);
- **quem move, e em que ponto do rito:** é ato de **quem conclui a tarefa** — o
  `revisor-integrador`, ao atestar a conformidade (`em_conformidade → concluida`). É o único
  ator que lê a outbox da tarefa e a oportunidade de origem no mesmo passo, e é o último ponto
  do rito em que alguém está olhando para o par. **Não há gancho automático**, e a razão está
  em `DEC-006` §6d/§6e: qualquer gancho depende do vínculo OP→tarefa, que hoje alcança 20 de 29
  pares, e fazer `tarefas.js` escrever em `research/oportunidades/` seria acoplamento novo —
  hoje ela só lê de lá. As duas coisas seguem decisão aberta do dono;
- **`sem_desfecho` não volta sozinha para a fila.** A triagem do `planejador` só serve `aberta`
  e `aceita` (`research/ferramentas/planejar.js`), e é isso que mantém a oportunidade fora do
  laço de recriação. Reabrir é ato explícito de quem reabre, com motivo escrito;
- **`sem_desfecho` continua prendendo tarefa bloqueada.** Para o degrau das bloqueadas do
  despertar, só `encerrada` e `recusada` derrubam a causa. Nada resolveu a oportunidade, então o
  obstáculo continua de pé — o que muda é que não há tarefa a esperar;
- **faixa `falhou`/`cancelada` — decidida pelo fluxo em 2026-11-28 (`T-311`, `OP-670`).**
  `DEC-006` respondeu a faixa `concluida` e deixou as outras duas por decidir (§6b: *"decidir
  essa subfaixa ou escalar de novo"*). Escalar deixou de ser saída: `DEC-009` §4 derrubou o item
  1 da lista fechada de `protocolos/escalada-ao-dono.md` §1 (hoje `AGENTS.md` §2.12), e a ordem do
  dono de 2026-11-28 foi que nada dependa dele. A regra, lida do **evento terminal** da tarefa
  (`tarefas.js readTask`), por caso — todas as três com a aresta única `em_tarefa → …`:
  1. **`cancelada` → `sem_desfecho`.** Nada foi respondido; o rótulo afirma só isso e que não há
     tarefa a caminho. Quem cancelou é o `diretor` (medido: 32 das 38 `cancelada` saem de
     `bloqueada`, 5 de `criada`, 1 de `em_revisao`), a tarefa nunca passa pelo integrador, e por
     isso o ato é do `revisor-integrador` em **rodada própria**, depois da transição;
  2. **`falhou` com `--oportunidade` → `sem_desfecho`.** O achado voltou para a fila como OP
     nova e a pergunta desta segue aberta (caso `OP-018 → T-032`: o gatilho declarado não
     disparou, a falha mediu outra coisa e `OP-027` carregou o achado). Nada a resolveu;
  3. **`falhou` com `--por-criterio-de-morte` → depende de o critério que disparou ser o da
     própria OP.** A tarefa respondeu **a pergunta dela** "não"; se isso responde **a da OP**
     é outro fato. O comando exige `--criterio-da-op coincide|difere`, rótulo declarado como
     `--papel` (a ferramenta não compara os dois textos):
     - **`difere` → `sem_desfecho`.** Caso `OP-681 → T-176`: a OP pergunta qual é o guardião da
       barra de evidência e morre por *resposta* (decisão registrada com parecer e conformidade), por
       *refutação* (guarda já existente) ou por *duplicata*; `T-176` morreu pelo gatilho 3 do critério
       **dela** (não existir verificação executável que reprove afrouxamento: a catraca reprova
       deleção e não afrouxamento) — nenhuma das três mortes da OP. A pergunta segue aberta;
     - **`coincide` → `encerrada`, por `oportunidades.js encerrar`.** Caso `OP-1020 → T-310`: o
       critério de morte da OP (*"nenhum enunciado dos dois papers tocar afirmação do Objetivo 3"*)
       é o mesmo gatilho que `T-310` declarou e que disparou. A pergunta foi respondida, e o artefato
       que a respondeu existe (a outbox e o parecer da tarefa), que é o que a linha 47 do schema
       cobra de `encerrada`. O comando `sem-desfecho` **recusa** esse caso e aponta `encerrar`,
       porque `sem_desfecho` afirmaria que nada a resolveu e não há aresta de `sem_desfecho` para
       `encerrada`. O ato segue o parágrafo das três provas acima (artefato existente, comando que
       reconfere o critério da OP, encerrador distinto do produtor) e é do integrador;
     - **o que separa as duas** é o **gatilho que disparou**, não o texto que a tarefa herdou: o
       planejador copia o critério da OP para a tarefa, e copiar não faz coincidir. Compare o
       gatilho nomeado no `--reason` do evento terminal e no parecer com a seção
       `## Critério de morte` da OP; na dúvida, `difere` — erra para o lado reversível por ato
       explícito, e `encerrada` errada fecha uma pergunta viva;
  - **quem aplica, nos três casos: o `revisor-integrador`** (`DEC-007`), em qualquer rodada
    sua depois da transição terminal, com `--papel` rótulo declarado e não autenticado. Não é
    "na rodada que conclui": `falhou` sai de `em_conformidade` (25 de 33, e aí o integrador já
    está olhando o par, como no caso de `T-310`) ou de `em_revisao` (8 de 33, falha do crítico,
    antes de o integrador ver a tarefa), e `cancelada` é ato do `diretor` que nunca passa pelo
    integrador. O que o integrador lê é o `--reason` do evento terminal, que é imutável;
  - **o campo `oportunidade` do evento não é a origem.** No evento de `falhou` nomeia o achado
    novo; no de `bloqueada`, que antecede a `cancelada`, nomeia a **causa do bloqueio**
    (`T-150 → OP-606`, `T-179 → OP-758`; medido: 0 das 38 `cancelada` o trazem no evento
    terminal). A origem é o `--id` declarado, e o comando recusa o `--id` que aparece nesse campo
    sem ser o vínculo gravado em `tarefa.criada`;
  - **por que `sem_desfecho` e não outro estado.** `encerrada` exige o artefato que **resolveu**
    (`DEC-006` §2; schema linha 47) e em 1 e 2 nada resolveu. `aceita`/`aberta` reabrem o laço de
    recriação, e a guarda de duplicata não fecha o laço — remedida em 2026-11-28 chamando
    `planejar.triar` de verdade: dispara em 33 de 66 pares OP→tarefa (30 apontando a tarefa certa) e
    em **nenhum** dos quatro casos presos (`OP-1020`, `OP-681`, `OP-598`, `OP-694`), e
    `tarefasVinculadasA` acha tarefa para 0 de 67 OPs.
    `recusada` é decisão do planejador sobre OP não trabalhada e não tem aresta desde `em_tarefa`;
  - **o que a regra não faz.** `sem_desfecho` não é fim nem decide que o trabalho não vale: OP que
    carrega trabalho vivo (`OP-681`, `OP-694`) continua visível na retrospectiva como parada. Hoje
    **nenhum comando tira uma OP de `sem_desfecho`** — `encerrar` a recusa e `aceitar` só sai de
    `aberta` — e a retrospectiva sugere "encerrar ou recusar" que a ferramenta não faz; isso é
    oportunidade registrada, não parte desta regra.

## 6. Projeção

A fila legível é gerada por `node research/ferramentas/oportunidades.js fila` em
`research/projecoes/fila-oportunidades.md`. É **projeção**: regenerável, nunca editada à
mão, nunca fonte. Divergência entre a projeção e os documentos é defeito da projeção.

## 7. Duplicata

Antes de criar, a ferramenta exige uma busca e registra o que foi buscado. Oportunidade
que já existe recebe **evidência nova na mesma linha** — não uma segunda linha. Duas
entradas para o mesmo item dividem a atenção do decisor e nenhuma das duas parece urgente.
