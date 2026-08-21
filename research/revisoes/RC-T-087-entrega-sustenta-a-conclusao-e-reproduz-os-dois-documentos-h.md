---
id: RC-T-087
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-087
severidade: menor
estado: aberta
origem: T-087 outbox/resultado.md
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# RC-T-087 — entrega sustenta a conclusao e reproduz os dois documentos historicos digito a digito; o mecanismo da secao 5 foi reconferido pelo revisor numa segunda escala e ficou mais forte; cai so a precisao de 4 citacoes arquivo:linha

## Contrato e execução

**Prometido.** Compilar `m2_ec_fast.cpp` e `m2_ec_logdetrend.cpp` congelados, medir
`theta_EC` do detrend LINEAR na mesma entrada, e decidir se `0.894` (`REGISTRY.md:101`) e
`0.893` (`resultados_m2_ec_logdetrend_2026-05-17.md:11`) sao arredondamento de uma corrida
so ou duas medicoes distintas.

**Medido.** Os dois programas foram compilados dos fontes congelados (sha256 conferido pelo
revisor: `4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e` e
`bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a`, identicos aos declarados
em `resultado.md` §2), rodados a 10^9, e devolveram `theta_lin = 0.8938` e `0.8934`. A
entrega confronta 9 quantidades contra os dois documentos historicos congelados, e todas
conferem.

**Lacuna: nenhuma no eixo do contrato.** A pergunta foi respondida por execucao e nao por
leitura, que era exatamente o que `T-066` nao podia fazer por escopo. O que a entrega nao
fez, ela declara que nao fez (§8, seis itens) e propoe como tarefa (`T-089`, `T-090`).

**Conferencia independente do revisor.** Recompilei os dois fontes congelados com a mesma
cadeia declarada (`g++ (MinGW-W64 x86_64-ucrt-posix-seh, r7) 15.2.0`, `-O3 -march=native
-std=c++17`), alterando so `MAX_P` (`m2_ec_fast.cpp:131`, `m2_ec_logdetrend.cpp:138`), e
rodei a **10^6** — escala que a entrega nao mediu:

| | fast @10^6 | logdetrend @10^6 |
|---|---|---|
| primos contados | `78498` | `78498` |
| `S2` | `10089.40` | `10089.40` |
| `theta` RAW | `1.1000` (CV `0.9442`) | `1.2000` (CV `0.6825`) |
| `theta` LINEAR | `0.9157` (CV `0.7591`) | `0.9149` (CV `0.7502`) |

O ground truth da §3 confere fora do instrumento da entrega: `78498 = pi(10^6)`, nos dois.

**Todas as citacoes `arquivo:linha` da entrega foram abertas uma a uma.** Conferem: `:131`,
`:138`, `:147`, `:157`, `:218`, `:225`, `:229`, `:244`, `:262`, `:272`, `:291`,
`m2_ec_logdetrend_v3.cpp:226`, `resultados_m2_ec_2026-05-14.md:8,9`,
`resultados_m2_ec_logdetrend_2026-05-17.md:10,11,12,13`,
`resultados_m2_ec_2026-05-16.md:41,47`, `LOG_PESQUISA.md:36`, `REGISTRY.md:101`. Quatro nao
conferem — Achado 1.

## Achados

### Achado 1 — `menor` — quatro citacoes `arquivo:linha` apontam para a linha errada

`resultado.md` §9 declara que todo valor da pagina vem de quatro origens e que a leitura de
arquivo congelado e "sempre com `arquivo:linha`". A auditoria dessa promessa acha quatro
desvios, todos no mesmo par de secoes:

| onde | a entrega cita | linha real | conteudo |
|---|---|---|---|
| §4.1 | `resultados_m2_ec_logdetrend_2026-05-17.md:56` | `:53` | `mu_linear = 0.12652340` |
| §4.1 | `:57` | `:54` | `Log fit: S2 ~ 166987.7708 * ln(X) + (-1788483.4390)  R²=0.376120` |
| §4.1 | `:58` | `:56` | `Total: 50847534 primos, S2_final = 6433402.87` |
| §4.2 | `m2_ec_fast.cpp:300`, descrita como a linha do quadro `θ_EC(det)` | `:301` | `:300` e a linha `θ_EC(raw)`, tambem `%.3f`; a `θ_EC(det)` e `:301` |

**Nao altera nenhuma conclusao**: os quatro valores estao no arquivo citado, com o conteudo
descrito, a 1–3 linhas de distancia, e eu os conferi todos. O que cai e a auditabilidade que
a §9 promete: quem repetir a conferencia a partir da linha citada le outra coisa e tem de
procurar.

**Menor conserto:** trocar `:56`, `:57`, `:58` por `:53`, `:54`, `:56` em §4.1, e `:300` por
`:301` em §4.2.

### Achado 2 — `menor` — "os dois valores RAW historicos" le como enumeracao do corpus, e o corpus tem um terceiro

`resultado.md` §5 escreve *"Os dois valores RAW historicos (`1.10` (...) e `1.200` (...))"*.
Dentro do escopo da tarefa — os dois programas que ela rodou — a frase e verdadeira, e o
mecanismo que ela sustenta e correto. Mas ela se le como enumeracao do corpus, e o corpus
carrega um terceiro `theta` RAW da **mesma soma** `S3 = Sigma a_p/sqrt(p)`: `0.918`, em
`resultados_m2_ec_2026-05-16.md:12`, escala `5.76M` primos ate `10^8`, produtor
`m2_ec_psiE.cpp`. Ele reaparece em `:30` e `:61` do mesmo documento, e `:61` o usa para
prever `theta_log ~ 0.5-0.6`.

Importa porque §4.2 e §5 citam esse documento duas vezes (`:41`, `:47`), e a proposta de
oportunidade que nasceu de §5 lista as passagens afetadas do legado — sem essa. **Ja
registrado:** `OP-297` (aberta em 2026-08-20 pelo revisor critico de `T-084`) mede o defeito
com precisao maior, incluindo que `m2_ec_psiE.cpp` sequer detrenda. Este achado nao o
substitui; aponta que a entrega passou ao lado dele com os dados na mao.

**Nao altera a conclusao** da §0 nem o mecanismo da §5, que valem sobre `m2_ec_fast.cpp` e
`m2_ec_logdetrend.cpp` e foram reconferidos por mim numa segunda escala.

**Menor conserto:** qualificar a frase — "os dois valores RAW historicos **destes dois
programas**" — e citar `OP-297` ao lado.

## Explicação rival

A explicacao mais barata que produziria `0.8938 != 0.8934` sem que houvesse duas medicoes
distintas: **os dois programas estimam o mesmo `alpha` e so caem em pontos vizinhos de
grades diferentes.** Sob ela a separacao seria quantizacao do minimizador, `0.894` e `0.893`
seriam a mesma medicao vista por duas reguas, e o criterio de morte teria disparado em
espirito.

Ela **nao sobrevive**, e a entrega ja a atacava — §4.3 mede a separacao em `~1,5` passo de
grade e conclui que a grade sozinha nao a explica. Reconstrui a conta e a estendi a uma
segunda escala:

| programa | passo da grade | `alpha` do minimo | separacao | em passos de grade |
|---|---|---|---|---|
| fast @10^9 | `0.8/2999 = 2,66756e-4` | `0,393798` (`t=2226`) | — | — |
| logdetrend @10^9 | `1.0/3999 = 2,50063e-4` | `0,393423` (`ti=2773`) | `3,75e-4` | `1,41` / `1,50` |
| fast @10^6 | idem | `0,415672` (`t=2308`) | — | — |
| logdetrend @10^6 | idem | `0,414929` (`ti=2859`) | `7,43e-4` | `2,79` / `2,97` |

Quantizacao pura limita a divergencia a menos de um passo. Medido, a separacao excede um
passo nas duas escalas e chega a **quase tres** em `10^6`. As funcoes-objetivo diferem de
fato — sao conjuntos de amostra diferentes (`994` x `1188` a `10^9`) — e os CV tambem
divergem (`0.6859` x `0.6770` a `10^9`; `0.7591` x `0.7502` a `10^6`). A rival esta excluida
por medicao, e nao por argumento.

Rival secundaria, para a §5: *"o `theta` RAW coincidir com o teto da grade e coincidencia"*.
Excluida com margem maior — ver "O que nao caiu".

## O que não caiu

**A resposta da §0.** Cada metade do par documental foi reproduzida pelo seu programa a
partir do fonte congelado, e as 9 linhas da tabela §4.1 conferem contra os documentos de
14/mai e 17/mai. `REGISTRY.md:101` atribui `0.894` corretamente, e a ausencia de `0.894` no
documento base de C-013 que `T-066` mediu (`A7.1`) e correta: reconferi por varredura do
arquivo congelado inteiro — **0 ocorrencias** de `0.894` em
`resultados_m2_ec_logdetrend_2026-05-17.md`. O numero nunca foi resultado desse programa.

**A anomalia da §5, e mais forte do que a entrega a deixou.** A entrega mostrou que `1.1000`
e `1.2000` sao o ultimo ponto da grade de cada programa a `10^9`. Rodando a `10^6` — onde
`S2 = 10089.40` contra `6433402.87`, e `78.498` primos contra `50.847.534`, ou seja **nenhum
dado em comum** — os dois devolvem `1.1000` e `1.2000` de novo, **bit-identicos nas quatro
casas impressas**. Uma estatistica que nao se move quando os dados mudam por inteiro nao esta
medindo os dados. E o mesmo cheiro que o gate de tautologia existe para pegar, so que do lado
da busca e nao da formula — e nao havia como a entrega saber: ela rodou uma escala so.

**O criterio de morte nao disparou.** A entrega devolveu ao revisor a escolha entre truncar e
arredondar (§6). Decido por **arredondamento**, e a razao esta dentro do proprio criterio,
nao no resultado: a clausula `porque` diz *"porque entao `0.894` e `0.893` sao a mesma
medicao **arredondada**"*, e sob truncamento nenhum dos dois valores seria `0.894` — a
leitura por truncamento contradiz o texto que a acompanha. Confere com o artefato:
`m2_ec_fast.cpp` imprime o quadro com `%.3f` (`:300`, `:301`) e produz literalmente `0.894`,
e eu reproduzi esse arredondamento a `10^6` (`0.9157` no corpo, `0.916` no quadro). Alem
disso, as duas consequencias que o criterio declara sao falsas contra o medido: `A7.1` nao e
ruido documental, e ha o que registrar. **Nao reinterpretei o criterio depois do resultado —
apliquei a clausula que ele ja trazia.**

**O rigor declarado cabe.** `R2` para uma escala e uma configuracao por programa e o teto da
tabela de evidencia, e a entrega nao o excede: §7 diz explicitamente que `passou` significa so
que a execucao satisfez o pre-registro, "nao e hipotese provada nem claim confirmado".

**Nenhuma afirmacao de ausencia sem lastro (pergunta 9).** Sao tres, todas sobre arquivo
congelado e nao sobre fonte externa, e conferi as tres no texto integral: `0.894` ausente do
documento de 17/mai (0 ocorrencias, varredura completa); `m2_ec_detrended.cpp` ausente do
bundle (`find` devolve vazio); "nenhuma discrepancia" em §4.1 (as 9 linhas conferidas uma a
uma). Nao vira achado.

**A fronteira foi respeitada.** Nada na entrega conclui sobre `C-013` medir GRH, sobre o claim
voltar a valer, ou sobre `Sigma a_p/sqrt(p)` ser a soma certa — e `C-013` esta retratado em
`REGISTRY.md:22` por `R-09`/`R-10`. Nenhum claim promovido, nada escrito em `obsidian/`,
outbox dentro da allowlist do bundle.

**O que eu nao consegui refutar e tambem nao consegui confirmar.** Nao reproduzi a corrida de
`10^9` (≈47 min por programa, e a entrega ja a anexa verbatim). Minha conferencia e de `10^6`
mais auditoria de citacao: ela sustenta o ground truth e o mecanismo, e nao substitui a
corrida de producao.

## Oportunidades

> `revisor-critico.md` §9 pede esta secao; o template de `revisao-critica.js` escreve
> "Menor conserto" no lugar dela (`OP-272`). As duas ficam aqui.

Confirmei as **quatro** propostas do executor (§12). Duas viraram tarefa, duas viraram
oportunidade:

- **`T-089`** — medir se `theta_EC` RAW tem minimo interior com a grade alargada. Aceita: tem
  criterio de morte, e desta pesquisa, e nasce da §5. Minha medicao a `10^6` a torna mais
  barata do que a proposta supoe — o teste decisivo roda em segundos nessa escala;
- **`T-090`** — isolar se a separacao de `4e-4` vem da grade ou da amostragem. Aceita:
  criterio de morte falseavel (`0.8938 ± 1e-4` com as duas trocas), nasce da §4.3;
- **`OP-318`** (`papel-alvo: montador-contexto`) — `theta_EC` RAW e teto de grade, nao minimo
  medido. Registrada com a minha segunda escala no corpo;
- **`OP-319`** (`papel-alvo: planejador`) — "identico ate a terceira casa decimal" nao diz se
  e truncamento ou arredondamento. Aceita mesmo tendo eu resolvido **esta** instancia sem
  arbitrio: o defeito de forma sobrevive a resolucao do caso, porque nada obriga o proximo
  criterio a trazer a clausula desambiguadora que este trazia.

**`propor.js confirmar` gravou `recusada` nas duas que eu aceitei** — `propostas.md:83,84`
diz "recusada 1" e "recusada 2" para o que virou `OP-318` e `OP-319`. E a terceira instancia
medida de `OP-150` / `OP-215`, agora com um caso em que o registro permanente contradiz o
parecer que o acompanha. Nao contornei a ferramenta: encaminhei as duas por
`oportunidades.js criar`, como a propria mensagem manda, e registro aqui que a decisao real
foi **aceitar**.

**Retratacao minha, no mesmo ato.** Criei `OP-320` sobre o `0.918` do Achado 2 e a retratei
minutos depois: e duplicata de `OP-297`, e a metade do enunciado que dizia `0.918` "sem
origem reproduzivel" e falsa — `OP-297` ja mediu a origem (`:12`, `S3` a `10^8` por
`m2_ec_psiE.cpp`). A causa esta registrada no proprio `OP-320` e no historico dele: rodei a
busca de duplicata **depois** de criar o arquivo, e nao antes.

Nao registro oportunidade nova sobre a allowlist da outbox ter impedido anexar as saidas do
ground truth de `10^6` (`resultado.md` §9): `OP-249` e `OP-251` ja cobrem essa familia, e a
justificativa da entrega e verdadeira — `bundle/outbox/MANIFESTO.md` nomeia exatamente duas
tabelas, por nome de arquivo.

## Menor conserto

O parecer e `menor` e **nao impede integracao**. Para zerar os dois achados basta editar
`outbox/resultado.md`:

1. §4.1 — trocar `:56`, `:57`, `:58` por `:53`, `:54`, `:56`; §4.2 — trocar
   `m2_ec_fast.cpp:300` por `:301`;
2. §5 — qualificar "os dois valores RAW historicos" para "**destes dois programas**", com
   remissao a `OP-297`.

Nenhum dos dois exige reexecutar nada.
