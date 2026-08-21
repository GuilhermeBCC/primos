---
id: bundle:e0fcf20f-19ba-4c0c-8c4c-402cee2bef1f:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:e0fcf20f-19ba-4c0c-8c4c-402cee2bef1f
---

# Instrucoes

Ordem direta do dono em 2026-08-15, prioridade 0, furando o teto de 12 tarefas vivas (precedente: T-050). Oportunidade de origem: research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md (OP-105, estado aceita, com criterio declarado e escopo gravado). Medicao que sustenta: research/evidencias/externas/MED-C081-omega-exato-ate-1493.md, regeneravel em 2,2s por research/evidencias/omega-paley-exato.c. PRIMEIRO: reproduza a medicao voce mesmo antes de escrever qualquer coisa (compile e rode os dois modos, inclusive o cross-check sem a reducao arco-transitiva); a tarefa nao e transcrever o numero de outro ator. ESCOPO: (1) texto de R-14 para a secao 3 do REGISTRY, append-only, citando C-078 como origem real do 1,17; (2) substituicao da tabela empirica pela exata; (3) omega(P_p)=O(polylog p) registrado como o claim vivo que sobrevive. NAO promover claim, nao classificar e nao escrever em obsidian/: a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. A nota de alerta ja posta na celula de C-081 e sinalizacao da secao 2.4 e NAO e a retratacao. Nao tocar C-076 nem C-078: eles mediram o que mediram e estao certos no escopo deles; o defeito e a migracao de escopo entre C-078 e C-081. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

### REESCOPE DE 2026-08-21 — leia isto antes do paragrafo acima

O paragrafo de escopo acima e a ordem original do dono, de 2026-08-15, e continua valendo
como contrato de fundo. Mas esta tarefa **ja foi executada e ja foi criticada**: a rodada 1
entregou `RES-T-052` (congelado neste bundle), e o parecer `RC-T-052` (tambem congelado)
saiu **bloqueante**. O dono reescopou a tarefa em 2026-08-21, e o texto abaixo e a ordem
dele, verbatim do evento 000013 de `T-052`:

> Reescopada para o achado 1 de RC-T-052, o unico bloqueante: separar o destino das duas
> pernas da retratacao, de modo que a superficie append-only nao afirme como estabelecido o
> que a secao 10 da propria entrega declara como nao verificado. O parecer oferece duas
> saidas e diz que qualquer uma serve, e se recusa a escolher por ser tese substituta.
> ESCOLHA DO DONO, 2026-08-21, para a tarefa nao voltar a parar na mesma bifurcacao: vale a
> SAIDA 1, a barata — a perna 'O(log p)' desce a CONTESTADO e o texto de R-NN retrata apenas
> o que tem artefato, o 1,17 como medida de 95 primos. A saida 2 (conferir Graham-Ringrose
> 1990 na fonte e registrar com marcador de profundidade) exige acesso a literatura que esta
> cadeia nao tem, e o parecer e explicito em que ela e a alternativa cara e nao o preco do
> parecer. Achados 2 e 3 sao maior e o 4 e menor: nao impedem integracao sozinhos.
> Destravada por ordem do dono. Ao encerrar, resolva o parecer com
> 'node research/ferramentas/revisao-critica.js resolver', comando que passou a existir hoje.

**O que isso significa em trabalho concreto:**

1. **Nao remeça a medicao.** O parecer diz, na secao "O que nao caiu", que reproduziu os 9
   numeros da secao 4.3 de `RES-T-052` digito a digito em compilacao independente, e que os
   tres criterios de morte foram medidos e nenhum disparou. A medicao exata **sobreviveu a
   critica**. O produtor (`omega-paley-exato.c`) segue congelado neste bundle e voce pode
   roda-lo se quiser conferir, mas reproduzi-lo do zero nao e mais o trabalho desta rodada:
   o trabalho e o **texto**;
2. **Separe as duas pernas** (achado 1, o unico bloqueante). A retratacao proposta na rodada 1
   derrubava, com uma linha `R-NN` so, duas coisas de status diferente: (a) o `1,17` como
   medida de 95 primos — que **tem artefato** e cai; e (b) o rotulo "consistente com
   omega=O(log p)" — que so cai pelo passo Graham-Ringrose (1990) da secao 6 de `MED-C081`,
   que **ninguem nesta cadeia leu na fonte** (`OP-209`). Pela saida 1: a linha de retratacao
   retrata **somente** (a); a perna (b) desce a **contestado**, registrada como disputa
   aberta, e o texto append-only **nao** pode afirma-la como estabelecida;
3. **Reescreva o provenance como inferencia datada** (achado 2, maior). O parecer mediu que
   os `.js` legados entraram no git como insercao pura em 18/ago sobre baseline de 14/jul,
   logo o estado de 24/mai nao existe no repositorio e a atribuicao do `1,17` a
   `pattern_search.js` **nao e excluivel** — e inferencia, e o texto tem de dize-lo assim
   (`OP-210`);
4. **Uma causa por linha de retratacao** (achado 3, maior): o texto da rodada 1 declara duas
   causas independentes onde a secao 7 do papel `revisor-critico` pede uma;
5. **Achado 4 e `menor`**: a tabela da "faixa fresca" publica 3 de 20 linhas sob cabecalho
   que nomeia a faixa inteira. Registre e siga.

**O que NAO mudou:** o ID `R-14` continua em disputa (`OP-203`, tres reivindicantes,
`RETRACTIONS.md` conferido nesta rodada por `tail -3` e ainda terminando em `R-13`) —
declare a disputa, nao escolha o numero. Continua proibido promover claim, classificar rigor
e escrever em `obsidian/`. Continua valendo nao tocar `C-076` nem `C-078`.

**Encerramento:** `RC-T-052` esta com `estado: aberta` e severidade `bloqueante`. Enquanto
estiver assim, a porta `PARECER_BLOQUEANTE_ABERTO` barra a tarefa. Quem encerra resolve o
parecer com `node research/ferramentas/revisao-critica.js resolver`. Voce, executor, entrega
na `outbox/` e declara na entrega se considera o achado 1 sanado e por que — a resolucao em
si nao e sua.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

---

### Nota de montagem (montador-contexto, agente-1, 2026-08-19)

Escrita por quem montou, sobre o que a montagem mediu. Nao altera o objetivo nem o escopo
acima — os dois seguem como o dono os gravou em 2026-08-15.

#### 1. Conflito de identificador: `R-14` ja tem tres reivindicantes

O portao de precedencia da secao 2 do papel `montador-contexto` foi rodado por **termo
exato**, e nao por tema (licao de `OP-074` e `OP-093`):

```
grep -rIn -- '\bR-14\b' research legacy
tail -1 legacy/brain/.research/RETRACTIONS.md
```

`RETRACTIONS.md` termina em `R-13`. Nenhum `R-14` foi enactado. Mas **tres** retratacoes
distintas ja reservaram esse numero em prosa:

| reivindicante | objeto | estado |
|---|---|---|
| `P-017` (congelado neste bundle) | duas secoes do preprint *Primorial Hyperplane Geometry* | texto da linha `R-14` **ja redigido**, aguardando aprovacao do dono desde 2026-08-02 |
| `OP-053` (congelada neste bundle) | `C-013` | oportunidade aberta |
| `OP-105` / esta tarefa | `C-081` | o que voce vai escrever |

Registrado como `OP-203`, tambem congelada neste bundle, com `papel_alvo:
revisor-integrador`.

**O que isso muda para voce:** escreva o texto da retratacao de `C-081` como o escopo manda,
e **declare explicitamente que o numero `R-14` esta em disputa** — o ID definitivo nao e
seu para escolher, e sim de quem enacta na superficie canonica. Nao assuma o numero livre,
e nao resolva a disputa por conta propria: `RETRACTIONS.md` e append-only por regra escrita
no proprio arquivo, e ID errado ali nao se corrige depois.

#### 2. `research/evidencias/brain/C-081/evidencia.md` ficou de fora, de proposito

Nao e esquecimento. `propriedade.md` registra `C-081` na fase `preparada`, e nessa fase o
lado autoritativo e o legado (secao 1 do papel `montador-contexto`). O portador autoritativo
do enunciado de `C-081` e `legacy/brain/REGISTRY.md`, que **esta** no bundle como
entidade-nucleo. Incluir tambem o dossie de `research/` seria dual-write. O mesmo vale para
`C-076` e `C-078`: os tres resolvem para o mesmo `REGISTRY.md`. Consta em `## Exclusoes`.

#### 3. O produtor esta congelado, e da para roda-lo

`research/evidencias/omega-paley-exato.c` esta em `bundle/arquivos/`, e e autossuficiente —
nao le arquivo de entrada nenhum. Comandos, do cabecalho do proprio `.c`:

```
gcc -O2 -o omega_paley omega_paley.c -lm
./omega_paley 1493        > exato.csv     (reducao arco-transitiva)
./omega_paley 200 b       > brute.csv     (B&B no grafo inteiro, cross-check)
```

Compilador conferido nesta maquina em 2026-08-19 por `gcc --version`:
`gcc.exe (MinGW-W64 x86_64-ucrt-posix-seh, r7) 15.2.0`.

**Permissao explicita:** compile e rode num diretorio temporario **fora** do bundle. O
binario e os `.csv` intermediarios sao trabalho, nao entrega — nao os escreva na `outbox/`,
e nao escreva dentro de `bundle/`. So o que a allowlist da `outbox/` nomeia e entrega.

Congelados junto, porque a tarefa exige medir contra eles e nao contra a lembranca deles:

- `complexity_analysis.js` — a evidencia que `C-081` **cita**. O primeiro criterio de morte
  da tarefa e "alguma execucao dele produzir 1,17 sobre 95 primos";
- `pattern_search.js` — a evidencia de `C-078`, onde o 1,17 de fato mora.

#### 4. Limites desta montagem

- o portao de precedencia da secao 2 e busca por termo, nao prova de originalidade: ele diz
  que `R-14` esta disputado e que `R-15` em diante nao aparece, nao que mais nada exista;
- a tabela `## Registro que ja mediu estas entidades` **lista** documentos; os que valiam
  para esta tarefa foram congelados em `## Arquivos`. Quem nao foi congelado, nao esta no
  bundle — nao o procure no repositorio, registre a lacuna;
- `AGENTS.md` nao pode ser congelado por esta ferramenta (o resolvedor so aceita fonte sob
  `research/` ou raiz legada). O escopo cita a secao 2.5 dele como a barra de promocao: voce
  **nao** a atravessa, e nao precisa do texto para nao atravessar. Se a sua conclusao
  depender de ler `AGENTS.md`, registre a lacuna em vez de reconstrui-lo de memoria.

### Nota de montagem (montador-contexto, agente-1, rodada 2, 2026-08-21)

Remontagem, nao montagem nova. A nota da rodada 1 acima continua inteira e verdadeira; esta
diz **so o que mudou** entre 2026-08-19 e hoje.

#### 1. Conflito de norma, declarado antes de tudo

Montei o bundle da rodada 1 **e** emiti `RC-T-052` como `revisor-critico`. Agora remonto o
bundle do reescope que aquele parecer causou. `PAPEIS.md` secao 9 permite que o montador
coincida com o critico por decisao deliberada, e a agenda desta rodada nao ofereceu outro
ator (`T-052` foi a unica ordem servivel para `agente-1`; as outras 13 vieram em
`recusadas`). Fica declarado: **quem escreveu o parecer escreveu tambem estas instrucoes**.
Terceira ocorrencia de `OP-125` na mesma tarefa. Nao reescrevi o achado — copiei a ordem do
dono verbatim e traduzi os quatro achados em itens de trabalho; a tese substituta continua
nao sendo minha.

#### 2. Sete fontes tinham mudado no repositorio desde a rodada 1

O bundle antigo nao podia mais ser reconstruido: sete dos 44 `sha256` divergiam. Conferidos
um a um e atualizados, nenhum deles tocando o objeto desta tarefa:

| fonte | o que mudou |
|---|---|
| `legacy/brain/REGISTRY.md` | commit `fe76a62` (21/ago) — `git diff 425706c fe76a62` mostra 4 insercoes e 3 remocoes: `C-020`, `C-043`, divisao de `C-097` e nascimento de `C-112`. **A celula de `C-081` nao foi tocada** |
| `research/migracao/propriedade.md` | `hash_legado` de `C-076`, `C-078` e `C-081` ja aponta para o `REGISTRY.md` novo; a fase dos tres continua `preparada`, entao a exclusao por dual-write da nota da rodada 1 continua valendo |
| `research/governanca/PAPEIS.md`, `papeis/revisor-critico.md`, `protocolos/ciclo-tarefa.md`, `taxonomia/estados.md`, `schemas/tarefa.schema.md` | norma viva; congelados no estado de hoje |

#### 3. Cinco fontes novas congeladas

`RC-T-052` (o parecer), `RES-T-052` (a entrega da rodada 1), `PROP-T-052` (as 5 propostas
ja confirmadas), `OP-209` e `OP-210`. As duas primeiras sao o que o reescope corrige — sem
elas voce estaria reescrevendo as cegas o texto que o parecer criticou.

**Cuidado operacional:** `RES-T-052` e `PROP-T-052` vivem em
`research/tarefas/T-052/outbox/`, que e onde **voce** vai escrever. Escrever `resultado.md`
sobrescreve a entrega da rodada 1 no disco. As copias congeladas em `bundle/arquivos/`
preservam o original, e e por isso que elas estao no bundle.

#### 4. `OP-204` a `OP-208` ficaram de fora, de proposito

Sao as cinco propostas da rodada 1, ja confirmadas e ja na fila. Tres delas (`OP-204`,
`OP-205`, `OP-206`) sao anomalias medidas dentro de `MED-C081`, e o parecer confirmou as
tres — mas nenhuma e o achado 1, que e o unico bloqueante e o unico escopo desta rodada.
Estao nomeadas em `## Exclusoes` e o corpo delas esta resumido em `PROP-T-052`, que **esta**
congelado. Nao as procure no repositorio: se precisar de uma, registre a lacuna.

#### 5. O que esta montagem nao fez

- nao rodou o portao de precedencia inteiro de novo: conferi so o que podia ter mudado, o
  ledger `RETRACTIONS.md` (`tail -3`, ainda termina em `R-13`) e as ocorrencias vivas de
  `R-14` (`grep -rIn -- '\bR-14\b' research legacy`, mesmos tres reivindicantes de `OP-203`);
- nao decidiu se o achado 1 esta sanado — isso e da entrega e do rito, nao da montagem;
- nao resolveu `RC-T-052`, que segue `aberta` e `bloqueante` de proposito.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
