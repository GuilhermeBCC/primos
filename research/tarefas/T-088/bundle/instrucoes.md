---
id: bundle:8f86d767-c427-4315-938f-6af933b3e740:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:8f86d767-c427-4315-938f-6af933b3e740
---

# Instrucoes

Proposta pelo executor de T-085, confirmada por agente-3.

### O objetivo e o criterio de morte integrais, porque os de `tarefa.md` estao truncados

O `tarefa.md` que este bundle congela traz o objetivo cortado em *"e sob que teto de"* e o
campo `criterio_de_morte` cortado em *"o que torna a questao"*. Nao foi o executor de T-085
que escreveu curto: `propostas.md` de T-085 (`PROP-T-085`) tem as tres clausulas inteiras. O
corte esta entre a proposta e a criacao da tarefa. Nao editei `tarefa.md`: o `objetivo_sha256`
e o `instrucoes_sha256` dele estao no evento `000001` da cadeia, e reescrever registro datado
nao e rito deste repositorio. Reponho o texto aqui, que e a superficie que voce le.

O corte tem causa medida e achado ja aberto: `research/ferramentas/propor.js`, funcao
`ler`, casa cada campo da proposta com `/^-\s*([a-z_]+)\s*:\s*(.+)$/i` **linha a linha**,
e toda linha de continuacao cai em silencio. Medido agora sobre o bloco
`### tarefa: decidir se m2_ec_fast...` de `propostas.md` de T-085: `objetivo` 81 de 219
chars entregues (37%), `morte` 85 de 433 (20%), `porque` 84 de 491 (17%). E `OP-138`
(**aberta**, `papel_alvo: revisor-critico`), e T-088 e o terceiro caso medido, depois de
T-058 nela e de T-056 em `OP-142` — esta encerrada como duplicata de `OP-138`, nao como
consertada. **Nao abri oportunidade nova**: seria a quarta medicao do mesmo eixo, e abrir
duplicata e o custo que `OP-294` registrou contra si mesma.

**Objetivo integral.** Medir, nos dois fontes congelados, se ambos subtraem `mu*pi(X)` e sob
que teto de `p`, para decidir se `:40` e `:67` de `resultados_m2_ec_2026-05-16.md` descrevem
duas implementacoes reais do mesmo detrend ou se uma das duas linhas erra o nome do programa.

**Criterio de morte integral, tres clausulas** — pre-registrado na proposta, antes de
qualquer leitura dos fontes:

1. morre se **apenas um** dos dois fontes contiver subtracao de drift, o que torna a questao
   um erro de nome e nao uma duplicacao de papel;
2. morre tambem se os dois tetos `MAX_P` forem **iguais**, o que remove a hipotese de serem
   runs de escalas diferentes;
3. morre ainda se qualquer um dos dois fontes **nao compilar o suficiente** para que a rotina
   de detrend seja localizavel por leitura, caso em que a pergunta precisa de execucao e nao
   de leitura.

Se uma clausula disparar, ela e o resultado — nao e falha. Registre qual disparou e com que
medida.

### O que esta congelado, e por que estes arquivos

Os dois objetos da tarefa, na copia `brain/`:

- `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` — 13.159 B,
  `sha256 4a367ad3`;
- `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp` — 12.713 B,
  `sha256 f2c17abe`.

Ambos sao C++ completo com `main()` e so incluem cabecalho de biblioteca padrao
(`cstdio`, `cstdint`, `cmath`, `vector`, `algorithm`, `chrono`) — medido por
`grep -n '#include'` nos dois. Nenhum le arquivo de dados externo. Isto e o que a clausula 3
pergunta, e e por isso que a tarefa cabe em leitura: nada fora destes dois arquivos e preciso
para localizar a rotina de detrend.

**Existe uma segunda copia viva de cada um, byte a byte identica.**
`legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_fast.cpp` da o mesmo
`4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e` e
`legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_detrended.cpp` o mesmo
`f2c17abe7cdf0489186c98458b391ccde1f970adceb74e0b0ea7d6e8d376f210`, medido com `sha256sum`
sobre os quatro arquivos. Congelei a copia `brain/` porque o documento que a tarefa arbitra
(`resultados_m2_ec_2026-05-16.md`) e o de `brain/`. **A escolha nao muda resposta nenhuma**:
os bytes sao os mesmos. Registro para que voce nao gaste rodada decidindo qual copia vale.

O documento que a tarefa arbitra, e o vizinho que da a outra escala:

- `resultados_m2_ec_2026-05-16.md` — 3.038 B — as linhas `:40`, `:47` e `:67` sao o objeto;
- `resultados_m2_ec_2026-05-14.md` — o `"26s, 664K primos"` de `:54`.

### O que ja foi medido nestes mesmos arquivos — leia antes de remedir

Isto esta aqui por `OP-027`: em T-032 o executor concluiu que um artefato nao existia
enquanto a entrega que o localizava estava no repositorio ha dois dias. Seis documentos ja
mediram os fontes ou o documento desta tarefa, e os seis estao congelados em `arquivos/`:

- `research/tarefas/T-061/outbox/resultado.md` — **ja leu `m2_ec_detrended.cpp` linha a
  linha**, por script, para tipo aritmetico. A secao 3.2 registra `L98`,
  `const int MAX_P = 10000000;`, e o mapa de `mulmod` / `powmod` / `modinv` / `sqrt_mod` /
  `padd` / `find_point`. O `MAX_P` de `:98` que a proposta manda reconferir **ja foi medido
  ali por execucao**. Reconfira, como a proposta pede — mas reconferir e barato quando se
  sabe onde olhar, e divergir de T-061 e achado, nao ruido;
- `research/tarefas/T-085/outbox/resultado.md` — a secao 5.1 que nomeou esta tarefa. Traz as
  7 linhas de `/detrend/i` do documento base e a atribuicao dupla que voce vai arbitrar;
- `research/oportunidades/OP-288-...md` — mede que `compute_ap` de
  `m2_ec_detrended.cpp:79-89` devolve `0` em cinco caminhos de falha, num codominio onde
  `a_p=0` tambem e o valor certo do primo inerte. Importa aqui porque o que entra na soma
  detrendada vem desse retorno;
- `research/oportunidades/OP-309-...md` e `OP-151-...md` — os dois achados abertos que esta
  tarefa fecha ou nao fecha;
- `research/revisoes/RC-T-061-...md` e `RC-T-085-...md` — os pareceres criticos das duas
  medicoes acima. Voce herda o que eles ja barraram.

### Portao de precedencia — resultado, e a cerca que ele impoe

Varri `REGISTRY.md` (285 linhas), `RETRACTIONS.md` (22) e `STATE.md` (71) por **constante e
termo exato**, com duas leituras independentes: lista de 12 grafias (`m2_ec_fast`,
`m2_ec_detrended`, `detrend`, `drift`, `mu`, `μ`, `θ_EC`, `theta_EC`, `0.894`, mais as tres
grafias LaTeX `\mu`, `\pi`, `\theta`) **e** regex de distancia
(`(μ|mu|\mu)[^A-Za-z0-9]{0,6}(π|pi|\pi)` e `(π|pi|\pi)\s*\(\s*X\s*\)`). A segunda leitura
existe porque `OP-074`, `OP-093` e `OP-253` mediram tres vezes o negativo falso de lista de
grafias. Contagens: 6/1/2 linhas por grafia, 1/0/0 por distancia, e **zero linhas alcancadas
so pela distancia** — aqui as duas leituras concordam, e o negativo nao e artefato da lista.

O que a varredura achou, e que voce precisa saber:

- `REGISTRY.md:101` — `C-013 | θ_EC(Σa_p/√p, detrend linear) = 0.894 | ⚠️ | Drift residual é
  logarítmico`. O simbolo e `⚠️`, **nao** `✅`: o valor que os dois programas disputam nunca
  foi claim confirmado;
- `RETRACTIONS.md`, linha `R-09` (17/mai/2026) — retrata *"Σa_p/√p é soma correta para M₂
  EC"*, com motivo *"Variância trivial O(X/ln X), não sinal GRH"*, evidencia `C-012` e
  `m2_generic_run.cpp`. **Os dois fontes desta tarefa computam exatamente essa soma.**
  `REGISTRY.md:110` (`C-108`, ✅) e o muro R-09 registrado como resultado negativo citavel;
- `REGISTRY.md:249` e `STATE.md:57` — *"M₂ EC: detrend logaritmico + escala 10¹⁰"* consta
  **RETRATADO** (`F-02`). Esse e o detrend **logaritmico** (`m2_ec_logdetrend*.cpp`), que nao
  e nenhum dos dois arquivos desta tarefa. Nao confunda os dois detrends;
- `OP-294` (aberta) mede que `REGISTRY.md:21-22` afirma `C-013` retratado enquanto `:101` o
  marca so com aviso, e que nenhuma linha de `RETRACTIONS.md` cita `C-013`. O proprio
  registro discorda de si sobre o estado de `C-013`.

**A cerca, e ela e a leitura conservadora do papel — a que nao promove.** A sua pergunta e
documental: *que rotina cada fonte implementa*. Ela sobrevive a R-09, porque ler o que um
programa faz nao depende de o programa medir o que dizia medir. Mas qualquer **numero** que
esses programas produzam — `0.894` inclusive — esta sob R-09 e sob a divergencia de `OP-294`.
Logo:

- **nao** conclua nada sobre o valor de `θ_EC`, sobre GRH, nem sobre a soma ser o estimador
  certo. Isso ja foi retratado e nao e sua pergunta;
- **nao** promova claim, e `C-013` em particular: a barra e outra, e quem a atravessa e o
  `revisor-integrador`;
- se a sua leitura tocar o estado de `C-013`, registre oportunidade e aponte `OP-294`, que ja
  esta aberta sobre isso.

### Modelo nulo — por que este bundle nao exige um

O papel `montador-contexto` §4 exige modelo nulo quando a tarefa propoe **estatistica
candidata**. Esta nao propoe: o objeto e a presenca ou ausencia de uma rotina em dois fontes
e o valor de duas constantes literais. Nao ha R² a inflar nem replica de mesma densidade que
possa reproduzir o efeito. O analogo honesto do controle, aqui, e a clausula 2 do criterio de
morte — dois `MAX_P` iguais matariam a hipotese das duas escalas —, e ela ja esta
pre-registrada. Registro a decisao para que a ausencia nao se leia como esquecimento.

### Fronteira desta tarefa

Voce decide **uma** coisa: se os dois fontes implementam subtracao de drift e sob que teto de
`p`, e o que isso diz sobre `:40` e `:67`. Nao remeca o cruzamento escala x quantidade de
T-085, nao rearbitre a lista de `:64-68` (isso e `OP-151`), e nao execute os binarios — a
pergunta e por leitura, e a clausula 3 e justamente o que voce dispara se leitura nao bastar.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto,
registre a lacuna sem pesquisar por conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
