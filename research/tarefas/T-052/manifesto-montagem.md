---
id: montagem:T-052:6a74f0c4-ec9e-4f5e-bdef-6ff62cc57a1d
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-21
atualizado_em: 2026-08-21
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-052
papel: agente-cientifico
tarefa_sha256: 4941301f00e6165d41b54397dff6205d43162a415e8c59d7c9d64710207b6676
outbox: [resultado.md]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-052

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 66a2fc0d49eca0ff1044cb763f7f240fbc4e929ec5138ff223935dcad9562864 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 7d48ba5dcc613a7e44342ae89e4d8f56b92d2254e5de90b935cf7866b6f3d4ff | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | efe2bff40086d9312a1d738f4ad499511d849bc53113ee449210d07e53a26aea | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | bda68d6995a32d8af2aef074bed80ca0511d4bb70dbaf75500b43624fa8f1f46 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 6107f18ff7e9f251bfda77aab1bdd6710c756fa4625070c65fc77d3ae940ab92 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 130ccb3ac16d3025155666d66e90ea13584025ae2aa6de26c5328db6f8c730ce | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| MED-C081-omega-exato-ate-1493 | research/evidencias/externas/MED-C081-omega-exato-ate-1493.md | f7548561ac22383281758f574a4fe01b448302c5a63d2137d912308a4a274b11 | medicao que sustenta a retratacao; a tarefa manda reproduzi-la, nao transcreve-la |
| research.evidencias.omega-paley-exato | research/evidencias/omega-paley-exato.c | 27398010a9a4f2aec1a38f365b1ad2bd2285157ee458a7a6143dd92ddd7db2d8 | produtor do numero: compilar e rodar os DOIS modos, inclusive o cross-check -b sem a reducao arco-transitiva |
| OP-105 | research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md | f0dc865d567173164a6659c5ed64fa144356882258272df2b077aecb382014ab | oportunidade de origem, aceita, com criterio e escopo gravados |
| OP-106 | research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md | 22193bcdaafd93041454065035d32684a9c4ade95231db01e4af4591b361f74e | nascida do mesmo achado: por que o rotulo O(log p) e falso por citacao e o que sobrevive |
| OP-203 | research/oportunidades/OP-203-o-id-r-14-tem-tres-reivindicantes-distintos-e-nenhum-enactad.md | 971fb7b825e5fbee0c781d1f434cdf98ef47d44e59f7a3a3c8b6a5430efe3783 | conflito medido nesta montagem: o ID R-14 tem tres reivindicantes |
| OP-053 | research/oportunidades/OP-053-resumo-do-registry-declara-c-013-retratado-por-r-10-mas-a-r-.md | a988c3ff40514ac32c56d4a4634da8a971f0295f790ff0c04e6f259e6d7391f2 | segundo reivindicante de R-14 (C-013) |
| OP-178 | research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.md | b45dc612c8c8a82de5852dd073e0218e351d74c9c10452984f1416953b4d3332 | cruzamento do registro: ja mediu C-076, que a tarefa manda NAO tocar |
| LAB-RAMSEY-PALEY-CLIQUE | research/labs/ramsey-paley-clique/lab.md | 2ed0c39a8483a0d6efbb5a540737c64f5aa3b92a0ee075752dcdac3a23f38b54 | lab que ja registrava a fragilidade da amostra dos 95 primos |
| SRC-LAB-RAMSEY-COMPLEXITY-ANALYSIS | legacy/labs_archive/ramsey_paley_clique/src/complexity_analysis.js | c67c2d725db656044f2f58e9104d20ddf466e7726e5ea81f851e4cd79b37abae | evidencia CITADA por C-081; primeiro criterio de morte da tarefa exige roda-la |
| SRC-LAB-RAMSEY-PATTERN-SEARCH | legacy/labs_archive/ramsey_paley_clique/src/pattern_search.js | ee3ee0916f4c7a1a9018f0c3b9ea415339458bc20b322b7f2eafc3bf6f1e3a11 | evidencia de C-078, origem real do 1,17 (tabela P7, 5 primos) |
| SRC-BRAIN-PROPOSTA-P-017 | legacy/brain/propostas/P-017_retratacao_preprint_coordenadas_primoriais/PROPOSTA.md | 5a55516495610475b64d01d4ad5257d167111c508feec13ad9ce8fb6c6b647f0 | terceiro reivindicante de R-14, com o texto da linha ja redigido (OP-203) |
| RC-T-052 | research/revisoes/RC-T-052-a-perna-que-derruba-o-rotulo-o-log-p-e-uma-citacao-que-ningu.md | b62daf4ada47d1dd0bbe17e5c27353cd70ee00cfa828ad1345ea875c4a26e252 | o parecer bloqueante que reescopou esta tarefa; o achado 1 e o unico trabalho desta rodada |
| RES-T-052 | research/tarefas/T-052/outbox/resultado.md | 1d138562b3adb3682765b475cb1c4364ce919f3d7323ab6acd94cca518a0651e | entrega da rodada 1, congelada: a medicao NAO caiu e nao se remede; so o texto proposto muda |
| PROP-T-052 | research/tarefas/T-052/outbox/propostas.md | 9f1e80ad66a55b7ed8ee1317ea3d67ace0bad6a0bd023da6fad89a08a86f706f | as 5 propostas da rodada 1, ja confirmadas (OP-204 a OP-208); nao reproponha o que ja esta na fila |
| OP-209 | research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md | de3fc0527290ce63ce1674bdfac7e2183d267de7ded991c204e50ffe6e8a8db5 | aberta pelo achado 1: a perna Graham-Ringrose nao tem leitura de fonte nesta cadeia |
| OP-210 | research/oportunidades/OP-210-o-repositorio-nao-guarda-o-estado-de-24-mai-dos-js-legados-d.md | 7013603afad6a7bd620ed38c1b356aed4c1889b2e33948a81a2b4196a54e8564 | aberta pelo achado 2: o provenance do 1,17 nao e excluivel pelo repositorio |

## Exclusoes

| caminho | motivo |
|---|---|
| research/evidencias/brain/C-081/evidencia.md | dual-write: propriedade.md registra C-081 na fase preparada, logo o lado autoritativo e o legado; o enunciado ja entra por legacy/brain/REGISTRY.md (entidade-nucleo) |
| research/evidencias/brain/C-076/evidencia.md | idem C-081: fase preparada, autoritativo e legacy/brain/REGISTRY.md |
| research/evidencias/brain/C-078/evidencia.md | idem C-081: fase preparada, autoritativo e legacy/brain/REGISTRY.md |
| AGENTS.md | fora do alcance do resolvedor de fontes (so research/ ou raiz legada); citado pelo escopo como barra de promocao, que esta tarefa nao atravessa (OP-176) |
| research/oportunidades/OP-204-...md | anomalia da rodada 1 contra MED-C081 (26/26 do cross-check sao 21/21): ja confirmada e na fila; fora do reescope, que e so o achado 1 de RC-T-052 |
| research/oportunidades/OP-205-...md | idem OP-204 (1,9380 x 1,9378 em p=1373) |
| research/oportunidades/OP-206-...md | idem OP-204 (a secao 8 de MED-C081 nao regenera a coluna n(p)) |
| research/oportunidades/OP-207-...md | achado de processo sobre tentativas.jsonl; nao toca o objeto cientifico desta tarefa |
| research/oportunidades/OP-208-...md | achado sobre a escala R0-R4; na fila, e esta tarefa nao atribui rigor (nao promove claim) |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/evidencias/externas/MED-C081-omega-exato-ate-1493.md | C-081 | alvo_entidade | Medição — `ω(P_p)` exato para todo primo `p ≡ 1 (mod 4)`, `p ≤ 1493` |
| research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md | C-078, C-081 | titulo | OP-105 — C-081 registra 1,17 como medida de 95 primos mas o valor vem dos 5 primos de C-07 |
| research/oportunidades/OP-178-c-076-registra-algoritmo-o-p-1-88-marcado-condicional-sem-no.md | C-076 | titulo | OP-178 — C-076 registra algoritmo O(p^1.88) marcado condicional sem nomear a condicao, e a |
