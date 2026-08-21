---
id: montagem:T-090:adf4dd84-45ab-4f1c-a2b7-437df404b52c
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-21
atualizado_em: 2026-08-21
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-090
papel: agente-cientifico
tarefa_sha256: f8eca32dcad68677d258427788d050bec2990cfee62b9eb9afcbe0993a4216a2
outbox: [resultado.md]
outbox_opcional: [propostas.md, codigo/decompor-separacao.sh, tabelas/saida_baseline.txt, tabelas/saida_grade.txt, tabelas/saida_amostras.txt, tabelas/saida_ambas.txt]
---

# Plano automático de contexto — T-090

## Instrucoes

Proposta pelo executor de T-087, confirmada por agente-1. Motivo declarado: `T-087` mediu que o detrend, o `mu`, o `S2` e as 7 janelas sao identicos nos dois CRITERIO DE MORTE: morre se, com **as duas** trocas aplicadas, o `theta` LINEAR de `m2_ec_logdetrend` NAO promover claim e nao escrever em obsidian/.

### O objetivo completo — e por que ele nao esta inteiro em `tarefa.md`

`tarefa.md` traz o objetivo cortado no meio (*"rodar `m2_ec_logdetrend.cpp` a 10⁹ com a
configuracao de amostragem e de grade de"*) e a instrucao cortada duas vezes. Isso e efeito de
`planejar.js` ao criar tarefa a partir de proposta, e nao ha objetivo escondido: o texto
integral esta na proposta 4 de `research/tarefas/T-087/outbox/propostas.md`, confirmada por
`agente-1` em 2026-08-21. Verbatim, e **este** e o objetivo desta tarefa:

> rodar `m2_ec_logdetrend.cpp` a 10⁹ com a configuracao de amostragem e de grade de
> `m2_ec_fast.cpp` (1000 alvos em vez de 1200; `-0.2 + 0.8*t/2999` em vez de
> `-0.3 + 1.0*ti/3999`), variando **uma de cada vez**, e medir quanto da separacao de `4e-4`
> cada uma explica

E o criterio de morte, tambem verbatim da mesma proposta:

> morre se, com **as duas** trocas aplicadas, o `theta` LINEAR de `m2_ec_logdetrend` nao
> convergir para `0.8938 ± 1e-4` — porque entao existe uma terceira diferenca entre os dois
> programas que ninguem localizou, e a decomposicao proposta esta errada na raiz

**Este criterio nao sofre a ambiguidade de `OP-319`** (congelada aqui): ele e escrito na forma
`|a-b| < eps`, com `eps = 1e-4` explicito, e nao "identico ate a N-esima casa". Nao ha leitura
por truncamento nem por arredondamento a escolher. Se ainda assim voce precisar interpreta-lo,
isso e achado e vai para `propostas.md`.

### A linha de base, e de onde ela vem

Nada aqui e remedido: `T-087` (entrega congelada em
`research/tarefas/T-087/outbox/resultado.md`, parecer de merito em `RC-T-087`, tambem
congelado) executou os dois fontes a 10⁹ e mediu

| programa | theta LINEAR a 10⁹ | CV | onde |
|---|---|---|---|
| `m2_ec_fast.cpp` | `0.8938` | `0.6859` | `resultado.md` §4, linha `DETRENDED: α=0.3938 → θ_EC=0.8938` |
| `m2_ec_logdetrend.cpp` | `0.8934` | `0.6770` | `resultado.md` §4, linha `LINEAR (mu*pi)      0.8934    0.6770` |

`0.8938` e o alvo do criterio de morte. `0.8934` e o ponto de partida. A separacao e `4.0e-4`.

Os dois programas concordam em `S2 = 6433402.87` e `mu = 0.12652340` ate o ultimo digito
impresso, e o ground truth confere nos dois (`pi(10⁶) = 78498`, `pi(10⁹) = 50847534`).

**Correcao de citacao que voce herda pronta.** `RC-T-087` (Achado 1, `menor`) auditou as
citacoes `arquivo:linha` de `resultado.md` e achou quatro erradas: `:56`, `:57` e `:58` de
`resultados_m2_ec_logdetrend_2026-05-17.md` sao na verdade `:53`, `:54` e `:56`; e
`m2_ec_fast.cpp:300`, descrita como a linha do quadro `θ_EC(det)`, e `:301` — `:300` e a linha
`θ_EC(raw)`. Os valores conferem; so as linhas nao. Nao repita as quatro citacoes erradas.

### As duas trocas — os pontos exatos de edicao, medidos nos fontes congelados

`T-087` §4.3 mediu, por leitura, que o detrend, o `mu`, o `S2`, a deduplicacao de `X` e as 7
janelas sao **identicos** nos dois fontes. Leitura reconferida nesta montagem, nos arquivos que
estao no bundle:

- detrend: `m2_ec_fast.cpp:225` (`s2d = s2r - mu*pi_x`) contra `m2_ec_logdetrend.cpp:244` (`lin = s2r - mu*pi_x`);
- `mu`: `m2_ec_fast.cpp:218` contra `m2_ec_logdetrend.cpp:229`, os dois `S2/total`;
- deduplicacao por `X` igual ao anterior: `m2_ec_fast.cpp:228-234` contra `m2_ec_logdetrend.cpp:219-225`;
- janelas: `m2_ec_fast.cpp:240-242` contra `m2_ec_logdetrend.cpp:252-254`, as mesmas 7;
- captura de amostra: `m2_ec_fast.cpp:168-170` e `:199-201` contra `m2_ec_logdetrend.cpp:172-174` e `:200-202`, mesma forma;
- corte `if(vv<4)continue`: `m2_ec_fast.cpp:283` contra `m2_ec_logdetrend.cpp:273`.

Sobram **duas** diferencas, e sao as duas trocas da tarefa.

**Troca A — grade de busca em `alpha`.** Em `m2_ec_logdetrend.cpp:261-262`:

```
for(int ti=0;ti<4000;ti++){
    double alpha=-0.3+1.0*ti/3999.0;
```

o correspondente em `m2_ec_fast.cpp:273-274` e:

```
for(int t=0;t<3000;t++){
    double a=-0.2+0.8*t/2999.0;
```

Passo `2.501e-4` contra `2.668e-4`; dominio de `theta` de `[0.2, 1.2]` contra `[0.3, 1.1]`.

**Troca B — numero de alvos de amostragem.** Em `m2_ec_logdetrend.cpp:157-158`:

```
for(int i=0;i<1200;i++){
    double e=log10(500.0)+(log10((double)MAX_P)-log10(500.0))*i/1199.0;
```

o correspondente em `m2_ec_fast.cpp:149-150` e:

```
for(int i=0;i<1000;i++){
    double e=log10(500.0)+(log10((double)MAX_P)-log10(500.0))*i/999.0;
```

**Atencao, e isto e o que mais provavelmente estraga a tarefa:** a troca B sao **duas**
constantes que andam juntas, `1200` para `1000` **e** `1199.0` para `999.0`. Trocar so a
primeira nao produz "a amostragem de `m2_ec_fast`" — produz 1000 alvos espalhados sobre
`999/1199` do intervalo logaritmico, isto e, um teto de amostragem perto de `10^7.9` em vez de
`10⁹`. Isso seria uma **terceira** alteracao, que nao existe em nenhum dos dois programas, e
faria o criterio de morte disparar por um motivo que nao e o que ele mede. Com as duas
constantes trocadas os alvos ficam identicos aos de `m2_ec_fast`, porque a formula e a mesma e
`MAX_P` e o mesmo.

Efeito medido em `T-087`: `994` amostras unicas em `[503, 985581811]` (fast) contra `1188` em
`[503, 987972329]` (logdetrend) — parte dos alvos colapsa por duplicata de `X`.

**O que a troca B nao muda:** `mu = S2/total_p` soma sobre **todos** os primos, nao sobre as
amostras (`m2_ec_logdetrend.cpp:229`). Trocar a amostragem nao mexe em `mu` nem em `S2`. Se o
seu `S2` ou o seu `mu` mudarem, voce alterou outra coisa.

**Fronteira das trocas:** `find_theta`, em `m2_ec_logdetrend.cpp:258-279`, e a **mesma lambda**
para os quatro metodos (`RAW`, `LINEAR`, `LOG`, `LOGFIT`). A troca A muda os quatro. So o
`LINEAR` e objeto desta tarefa; os outros tres vao mudar, e isso e esperado, nao anomalia.

### As quatro corridas, e a que voce pode pular

| corrida | troca A (grade) | troca B (alvos) | theta LINEAR esperado |
|---|---|---|---|
| baseline | nao | nao | `0.8934`, ja medido por `T-087` |
| so grade | sim | nao | a medir |
| so amostras | nao | sim | a medir |
| ambas | sim | sim | `0.8938 ± 1e-4` — e o criterio de morte |

O baseline nao precisa ser rerodado se voce citar `T-087`; rerodar e mais forte e custa uma
corrida. As outras tres sao obrigatorias: sem `so grade` e `so amostras` separadas nao ha
decomposicao, e a tarefa vira repeticao de `T-087`.

### Custo, medido — e a pre-checagem barata que existe

`T-087` mediu `2778.3s`, cerca de 46 min, para uma corrida de `m2_ec_logdetrend` a 10⁹, num
Windows 11 com 12 nucleos, e rodou duas em paralelo em nucleos distintos sem penalidade
aparente. Tres corridas a 10⁹ sao cerca de 2,3 h de CPU e cerca de 50 min de relogio se
paralelizadas. A linha de compilacao esta no cabecalho de cada fonte (`m2_ec_fast.cpp:2`,
`m2_ec_logdetrend.cpp:11`): `g++ -O3 -march=native -std=c++17 -o <bin> <fonte> -lm`. `MAX_P` e
constante de compilacao (`m2_ec_fast.cpp:131`, `m2_ec_logdetrend.cpp:138`).

**Antes de gastar as 2,3 h, existe uma escala onde as quatro corridas custam segundos.**
`OP-318`, congelada aqui, traz a medicao que o `revisor-critico` de `T-087` fez a **10⁶** com
os mesmos fontes e so `MAX_P` alterado: theta LINEAR `0.9157` (fast) e `0.9149` (logdetrend),
separacao `8e-4`, com `pi(10⁶) = 78498` conferido nos dois. Rodar o quadro 2x2 a 10⁶ primeiro
custa segundos, valida que as suas duas edicoes estao certas — a corrida "ambas" tem de
reproduzir `0.9157` — e so entao voce paga 10⁹. **Isso e pre-checagem, nao a medicao:** o
criterio de morte e escrito em `0.8938`, que e valor de 10⁹, e a tarefa nao morre nem passa por
resultado de 10⁶.

### Portao de precedencia — executado, e o que ele limita

Varredura por constante e termo exato, nao por tema, com as grafias que `OP-093` e `OP-253`
mandam incluir. Termos: `theta_EC`, `θ_EC`, as grafias LaTeX do mesmo simbolo, `0.8938`,
`0.8934`, `0.894`, `0.893`, `m2_ec_fast`, `m2_ec_logdetrend`, `C-013`; mais uma varredura por
distancia (`theta[^a-z0-9]{0,12}(ec|curva|eliptic)`) e uma por `grade de busca`, `minimizador`,
`satura`, `2999`, `3999`, `1199`.

```
grep -nEi '<uniao acima>' legacy/brain/.research/RETRACTIONS.md   -> 0 acertos nas tres varreduras
```

**Esse zero e artefato da fonte, e nao licenca** — mesmo limite que `T-087` registrou. A
retratacao existe fora do ledger: `F-02_curvas_elipticas.md:7` traz `retracted: [C-012, C-013]`
e `:30` traz `~~[C-013]~~ "θ_EC = 0.894 mede GRH" — RETRATADO.` (alvo em colchete simples aqui
porque `validar.js` resolve wikilink dentro de citacao verbatim — `OP-120`). Ja registrado em
`OP-136`, aberta desde 16/ago. **Nao registre de novo.**

O que o portao **acha de precedente para esta pergunta: nada.** Nenhum documento do legado nem
de `research/` mede a separacao entre `0.8938` e `0.8934`, nem compara as duas configuracoes de
amostragem. `T-087` e a unica medicao dos dois valores, e declara explicitamente (§4.3 e §8
item 2) que **nao** isolou a causa. Ausencia de precedente nao prova originalidade; prova so
que ninguem publicou este teste.

**Achado desta montagem, registrado e nao contornado:** `OP-198` (aberta 19/ago, de `T-049`) e
`OP-318` (aberta 21/ago, de `T-087`) medem o mesmo defeito — o teto de grade do theta RAW em
`m2_ec_logdetrend.cpp` — com o mesmo criterio de morte, e a busca de duplicata de `OP-318`
declara que nao havia duplicata. Registrado como `OP-324`, com `papel-alvo: curador`. **Nao e
trabalho seu** e nao toca esta tarefa; esta aqui para que voce nao o registre uma terceira vez.

### A fronteira que voce nao atravessa

1. **theta RAW nao e desta tarefa.** Os valores `1.10` e `1.200` sao teto de grade (`OP-318`,
   `OP-198`), e quantifica-los e `T-089`, ja na fila. Com a troca A aplicada, o RAW de
   `m2_ec_logdetrend` vai passar a saturar em `1.1000` em vez de `1.2000`, porque o teto da
   grade mudou. **Isso e consequencia mecanica da troca, nao resultado**; registre e siga.
   `OP-318` mede que o artefato do RAW **nao afeta** o theta LINEAR, que para em minimo interior
   nos dois programas e nas duas escalas — e o LINEAR e o unico eixo desta tarefa;
2. **`C-013` esta retratado e nao volta a valer aqui.** `F-02:30` retrata a *interpretacao*
   ("θ_EC = 0.894 mede GRH"); `REGISTRY.md:101` afirma o *valor*. Esta tarefa mede por que dois
   programas devolvem valores diferentes — pergunta que sobrevive a retratacao e nao a reabre;
3. **`R-09` retratou a soma.** A linha `R-09` de `RETRACTIONS.md` (17/mai/2026) retrata
   "Σa_p/√p é soma correta para M₂ EC", com evidencia `C-012, m2_generic_run.cpp`. Todo theta
   desta tarefa e calculado sobre essa soma. Nada aqui conclui que a soma e a certa, que
   theta_lin perto de `0.89` mede GRH, ou que `0.503` esta ao alcance;
4. **Nao promova claim, e nao escreva em `obsidian/` nem em `legacy/`.**

### Modelo nulo

Esta tarefa **nao propoe estatistica candidata**: ela decompoe a diferenca entre duas
configuracoes do mesmo programa congelado, sobre os mesmos dados. Nao ha hipotese sobre
estrutura aritmetica que uma replica de mesma densidade pudesse reproduzir, e por isso o bundle
**nao exige** modelo nulo. Registrado explicitamente para que a ausencia nao seja lida como
omissao da montagem.

O controle que ocupa esse lugar aqui e outro, e e obrigatorio: **ground truth antes de
interpretar**. Toda corrida tem de imprimir `Total: 50847534 primos` a 10⁹ (ou `78498` a 10⁶)
antes de qualquer theta ser lido. Contagem errada invalida a corrida.

### O que ficou de fora do bundle, e por que

- `research/tarefas/T-087/outbox/tabelas/saida_m2_ec_fast.txt`,
  `.../saida_m2_ec_logdetrend.txt` e `research/tarefas/T-087/outbox/codigo/compilar-e-medir.sh`
  — **quis congelar e nao consegui**: `montar-contexto.js` so resolve fonte cujo
  `parseMarkdownFile` devolve `id`, e `.txt` e `.sh` nao tem front matter. Mesma classe de
  `OP-174`, ja aberta; nao registrei duplicata. O que esses arquivos carregam esta em
  `resultado.md` §4 e §9, que **esta** congelado. O script de `T-087` fazia, em ordem:
  `sha256sum` dos fontes; copia com
  `sed 's/const i64 MAX_P=1000000000LL/const i64 MAX_P=1000000LL/'` para o ground truth;
  compilacao com a linha do cabecalho; `./bin > saida.txt`; e `grep -E "DETRENDED:"` ou
  `grep -E "LINEAR"` para extrair a linha final. Reescreva-o em `codigo/decompor-separacao.sh`,
  que a outbox autoriza;
- `resultados_m2_ec_2026-05-16.md` e `LOG_PESQUISA.md` — sao duas das quatro passagens que
  `OP-318` nomeia como afetadas, e as quatro usam theta **RAW** como linha de base. RAW e
  escopo de `T-089`. Ficaram fora para nao convidar a atravessar a fronteira 1;
- `m2_ec_logdetrend_v3.cpp` e `m2_ec_psiE.cpp` — ancoras que `T-087` usou para atribuir
  `0.894` e `0.893` a cada programa, pergunta ja respondida. Esta tarefa parte dos numeros
  medidos, nao dos documentados;
- `resultados_m2_ec_logdetrend_v2_2026-05-17.md` — segundo documento do mesmo dia, com o mesmo
  `0.893`; nao acrescenta nada a decomposicao.

Se algo dessa lista fizer falta, **devolva a tarefa**: a devolucao e falha desta montagem, nao
sua.

### Outbox

Obrigatoria: `resultado.md`. Opcionais: `propostas.md`, `codigo/decompor-separacao.sh`, e
quatro tabelas — `tabelas/saida_baseline.txt`, `tabelas/saida_grade.txt`,
`tabelas/saida_amostras.txt` e `tabelas/saida_ambas.txt`. As tabelas existem para que a saida
bruta de cada uma das quatro corridas seja anexada verbatim: numero em `resultado.md` sem a
saida que o produziu e numero sem fonte. Se voce pular o baseline citando `T-087`, deixe
`tabelas/saida_baseline.txt` fora — ela e opcional e nao barra a entrega.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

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

| PSQ-CODIGO-M2-EC-LOGDETREND | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp | bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a | o programa a ser modificado: alvos em :157-158, grade em :261-262 |
| PSQ-CODIGO-M2-EC-FAST | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | doador da configuracao (:149-150 e :273-274) e dono do alvo 0.8938 |
| T-087:resultado | research/tarefas/T-087/outbox/resultado.md | fae6ec035c4b76b2a7d1746858747b891cd46d99f99609313909d53abf32a0a0 | linha de base medida: 0.8938 contra 0.8934 a 10^9, e a secao 4.3 que originou esta tarefa |
| RC-T-087 | research/revisoes/RC-T-087-entrega-sustenta-a-conclusao-e-reproduz-os-dois-documentos-h.md | b834c52e9aa2d9850e31e886bfa067ba71d3622d8f98e45e90ecbe9852a24399 | parecer de merito de T-087: reconfere a 10^6 e corrige 4 citacoes arquivo:linha |
| OP-318 | research/oportunidades/OP-318-theta-ec-raw-de-1-10-e-1-200-e-o-teto-da-grade-de-busca-em-a.md | 69f65d87a62007c37f2acbd92211030c640de50049a354315edebf60ed0b83b3 | fronteira do RAW, e a tabela de 10^6 que permite a pre-checagem barata |
| OP-319 | research/oportunidades/OP-319-identico-ate-a-terceira-casa-decimal-nao-diz-se-e-truncament.md | f2b4d3cfce62484e87e43c2e650bf1b7d680a547d94ff80228eca1c80accfc9a | a ambiguidade de criterio numerico que o criterio desta tarefa evita por construcao |
| PSQ-RESULTADOS-M2-EC-2026-05-14 | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md | 3bcd27e773f61a61513d76a78b0ad639e151c5a6ae16daa219c0739edc8fd9c8 | documento historico do 0.894, o LINEAR de m2_ec_fast, em :9 |
| PSQ-RESULTADOS-M2-EC-LOGDETREND-2026-05-17 | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md | d0eaecbc0d3ef217b76c504c9edc4b7449298f9b0f2440013981a95a9eb2e3d3 | documento historico do 0.893, o LINEAR de m2_ec_logdetrend, em :11 |
| SRC-BRAIN-FRONTEIRA-F-02 | legacy/brain/fronteiras/F-02_curvas_elipticas.md | 9dc44baf573f0e3f93f9629ced987ba9234aee10eedcf5d12e99744df9d67ae7 | portao de precedencia: retrata a INTERPRETACAO de C-013, nao o valor |
## Exclusoes

| caminho | motivo |
|---|---|
| C-013 | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via obsidian/brain/REGISTRY.md (entidade-nucleo) |

| research/tarefas/T-087/outbox/tabelas/saida_m2_ec_fast.txt | montar-contexto.js so resolve fonte com front matter; .txt nao tem. Mesma classe de OP-174, ja aberta. O conteudo relevante esta em T-087:resultado secoes 4 e 9, congelado |
| research/tarefas/T-087/outbox/tabelas/saida_m2_ec_logdetrend.txt | idem: sem front matter, nao resolvivel. OP-174 |
| research/tarefas/T-087/outbox/codigo/compilar-e-medir.sh | idem: .sh sem front matter. OP-174. Os comandos estao transcritos na secao Instrucoes |
| legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | usa theta RAW como linha de base; RAW e escopo de T-089 e de OP-318 e OP-198, nao de T-090 |
| legacy/brain/pesquisas/primos_curva_eliptica/LOG_PESQUISA.md | idem: a passagem relevante, :36, e sobre theta RAW |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend_v3.cpp | ancora do literal 0.8934 para a atribuicao ja resolvida por T-087; esta tarefa parte do valor medido |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | ancora do 0.894 ANTIGO; a pergunta de atribuicao ja foi respondida por T-087 |
| legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md | segundo documento do mesmo dia com o mesmo 0.893; nao acrescenta nada a decomposicao |
## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-033-registry-linha-101-c-013-e-incoerente-com-seu-proprio-docume.md | C-013 | titulo | OP-033 — REGISTRY linha 101 (C-013) e incoerente com seu proprio documento-base: datada 14 |
| research/oportunidades/OP-053-resumo-do-registry-declara-c-013-retratado-por-r-10-mas-a-r-.md | C-013 | titulo | OP-053 — resumo do REGISTRY declara C-013 retratado por R-10, mas a R-10 retrata outra fra |
| research/oportunidades/OP-120-validar-js-resolve-wikilink-dentro-de-citacao-verbatim-no-ma.md | C-013 | titulo | OP-120 — validar.js resolve wikilink dentro de citacao verbatim no manifesto-montagem e re |
| research/oportunidades/OP-136-a-retratacao-de-c-013-e-afirmada-em-4-lugares-e-registrada-e.md | C-013 | titulo | OP-136 — a retratacao de C-013 e afirmada em 4 lugares e registrada em 0: F-02 traz enunci |
| research/oportunidades/OP-156-o-objetivo-de-t-058-e-o-enunciado-verbatim-de-c-013-claim-re.md | C-013 | titulo | OP-156 — o objetivo de T-058 e o enunciado verbatim de C-013, claim RETRATADO: REGISTRY li |
| research/oportunidades/OP-198-theta-raw-1-200-da-base-de-c-013-e-o-teto-exato-da-grade-de-.md | C-013 | titulo | OP-198 — theta_RAW=1.200 da base de C-013 e o teto exato da grade de find_theta em m2_ec_l |
| research/oportunidades/OP-200-m2-ec-logdetrend-cpp-produziu-os-quatro-theta-de-c-013-sem-c.md | C-013 | titulo | OP-200 — m2_ec_logdetrend.cpp produziu os quatro theta de C-013 sem conferir nenhum valor  |
| research/oportunidades/OP-201-criterio-de-morte-de-t-049-preve-so-claim-vivo-substitui-ou-.md | C-013 | titulo | OP-201 — criterio de morte de T-049 preve so claim vivo (substitui ou convive) e o acervo  |
| research/oportunidades/OP-203-o-id-r-14-tem-tres-reivindicantes-distintos-e-nenhum-enactad.md | C-013 | titulo | OP-203 — o ID R-14 tem tres reivindicantes distintos e nenhum enactado: P-017 (preprint co |
| research/oportunidades/OP-294-registry-md-linhas-21-22-listam-c-013-entre-os-claims-retrat.md | C-013 | titulo | OP-294 — REGISTRY.md linhas 21-22 listam C-013 entre os claims retratados e a linha 101 ma |
| research/oportunidades/OP-304-o-documento-que-se-declara-base-de-c-013-registra-linear-0-8.md | C-013 | titulo | OP-304 — o documento que se declara base de C-013 registra LINEAR 0.893 e LOG 0.547 e nao  |
| research/oportunidades/OP-315-c-013-esta-retratado-em-f-02-frontmatter-retracted-c-012-c-0.md | C-013 | titulo | OP-315 — ENCERRADA COMO DUPLICATA DE OP-136 — C-013 esta retratado em F-02 e o REGISTRY:10 |
| research/revisoes/RC-T-045-a-entrega-conta-tres-lugares-afirmando-a-retratacao-de-c-013.md | C-013 | titulo | RC-T-045 — a entrega conta tres lugares afirmando a retratacao de C-013 e sao quatro: REGI |
