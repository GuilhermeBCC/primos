---
id: bundle:1ff8781b-3c94-488b-9181-c80cf47cf6f4:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:1ff8781b-3c94-488b-9181-c80cf47cf6f4
---

# Instrucoes

Proposta pelo executor de T-066, confirmada por agente-1. Motivo declarado: T-066 A7.1 mediu que o documento que se declara "Documento base para o claim C-013" nao contem a string 0.894 em nenhuma das suas linhas (0 acertos na varredura), registra LINEAR=0.893 e elege LOG=0.547 como melhor resultado; sem execucao nao da para separar defeito de redacao de duas corridas diferentes, e T-066 nao roda programa por escopo CRITERIO DE MORTE: falha se os dois programas devolverem theta_EC linear identico ate a terceira casa decimal na mesma entrada, porque entao 0.894 e 0.893 sao a mesma medicao arredondada, a anomalia A7.1 de T-066 e ruido documental e nao ha o que registrar NAO promover claim e nao escrever em obsidian/.

### Montagem — o que foi congelado, e por que passa dos dois programas pedidos

O objetivo nomeia **dois** programas (`m2_ec_fast.cpp`, `m2_ec_logdetrend.cpp`) e **um** documento
(`resultados_m2_ec_logdetrend_2026-05-17.md`). Os tres estao aqui. Entraram outros **seis**, e cada
um por uma razao medida:

| entrou | por que, medido |
|---|---|
| `resultados_m2_ec_2026-05-14.md` | onde `0.894` aparece pela primeira vez: `:9` na tabela e `:56` no texto |
| `resultados_m2_ec_2026-05-16.md` | onde `0.894` e **atribuido a `m2_ec_fast`**: `:47` traz a linha `m2_ec_fast (Σa_p/√p, 50.8M) \| 1.10 \| 0.894 \| Linear (μ·π)` |
| `LOG_PESQUISA.md` | terceira ocorrencia de `0.894`, com a transicao `1.10 → 0.894` (`:36`) |
| `resultados_m2_ec_logdetrend_v2_2026-05-17.md` | **segundo documento do mesmo 17/mai**, com o mesmo `0.893`, e conclusao oposta a do base |
| `m2_ec_logdetrend_v3.cpp` | `:226` fixa `0.8934` em literal — a quarta casa decimal que decide a terceira |
| `F-02_curvas_elipticas.md` | portao de precedencia (ver abaixo) |
| `m2_ec_psiE.cpp` | `:288` imprime `θ_EC (Σa_p/√p, ANTIGO): 0.894 (era soma ERRADA!)` |

**Sem os dois primeiros o executor nao consegue responder a pergunta.** O documento base de 17/mai
**nao contem `0.894`** — medido, `grep -c "0.894"` sobre ele devolve `0`. O numero do REGISTRY vive
nos documentos de 14 e 16/mai, e e `:47` do de 16/mai que o atribui a `m2_ec_fast`. Congelar so o
documento base entregaria uma tarefa em que um dos dois lados da comparacao nao esta no bundle.

### Portao de precedencia — executado, e o que ele limita

Varredura por constante e termo exato, nao por tema. Termos: `C-013`, `θ_EC`, `theta_EC`,
`	heta_{EC}` (grafia LaTeX incluida por `OP-093`), `0.894`, `0.893`, `m2_ec_fast`,
`m2_ec_logdetrend`.

```
grep -nEi '<uniao acima>' legacy/brain/.research/RETRACTIONS.md   -> 0 acertos
```

**Esse zero e artefato da fonte, e nao licenca.** A retratacao de C-013 existe, fora do ledger:

- `F-02_curvas_elipticas.md:7` — `retracted: [C-012, C-013]`, com `r3_date: 2026-05-17`;
- `F-02_curvas_elipticas.md:30` — `~~[C-013]~~ "θ_EC = 0.894 mede GRH" — RETRATADO.` (no legado o alvo e wikilink de colchete duplo; aqui em colchete simples, porque `validar.js` resolve wikilink dentro de citacao verbatim — `OP-120`, mesma saida que `OP-136` usou)
- `REGISTRY.md:101` — ainda `⚠️`, sem `❌ R-NN`.

Isto ja esta na fila como **`OP-136`** (*"a retratacao de C-013 e afirmada em 4 lugares e registrada
em 0"*), aberta desde 16/ago, e nao e achado desta rodada. **Nao registre de novo** — foi tentado
nesta montagem e encerrado como duplicata (`OP-315`).

**O que `OP-136` estabelece e que governa o escopo desta tarefa:** `REGISTRY:101` e `F-02:30` afirmam
coisas de **tipo diferente**, e uma pode ser falsa com a outra de pe —

- `REGISTRY:101` — `θ_EC(Σa_p/√p, detrend linear) = 0.894` — afirma o **valor de uma medicao**;
- `F-02:30` — `"θ_EC = 0.894 mede GRH"` — afirma uma **interpretacao**.

O que F-02 retrata e a **interpretacao**. `T-087` pergunta pelo **valor** — se `0.894` e `0.893` sao
a mesma corrida arredondada — e essa pergunta sobrevive a retratacao. `OP-304`, que originou esta
tarefa, diz isso na letra: C-013 retratado torna a ambiguidade sobre qual numero foi medido *"mais
custosa, nao menos"*.

**A fronteira que voce nao atravessa:** medir se `0.894` e `0.893` sao a mesma corrida e o escopo.
Concluir qualquer coisa sobre C-013 **medir GRH**, sobre o claim voltar a valer, ou sobre a soma
`Σa_p/√p` ser a soma certa, **nao e**. `R-09` (em `RETRACTIONS.md`) ja retratou essa soma para C-012,
e `m2_ec_psiE.cpp:288` a chama de errada em tempo de execucao. Os dois estao congelados aqui para
que o limite seja legivel, nao para serem reabertos.

### Fatos de execucao, medidos nesta montagem

Nenhum experimento foi rodado — o montador nao executa. O que segue foi lido dos arquivos congelados
e de uma checagem de ambiente, e cada linha nomeia o comando:

- `which g++` -> existe (`.../WinLibs.POSIX.UCRT.../mingw64/bin/g++`). A compilacao e viavel nesta maquina;
- a linha de compilacao esta no cabecalho de cada programa: `m2_ec_fast.cpp:2` e
  `m2_ec_logdetrend.cpp:11`, ambas `g++ -O3 -march=native -std=c++17 -o <bin> <fonte> -lm`;
- **a entrada e constante de compilacao**: `MAX_P` em `m2_ec_fast.cpp:131` e `m2_ec_logdetrend.cpp:138`,
  ambas `1000000000LL` (10⁹). "Mesma entrada", no criterio de morte, e o mesmo `MAX_P` nos dois;
- **custo**: o cabecalho do documento base declara `2218s = 37 min` para a corrida de 10⁹. Duas
  corridas a 10⁹ sao ~75 min de CPU;
- **as duas saidas dao 4 casas decimais**, o que cobre a terceira que o criterio de morte exige:
  `m2_ec_fast.cpp:296` imprime `DETRENDED: α=%.4f → θ_EC=%.4f`; `m2_ec_logdetrend.cpp:291` imprime
  a linha `LINEAR (mu*pi)` com `%.4f`;
- `diff` entre os dois programas: **306 linhas** diferem. Nao sao variantes triviais um do outro.

**Uma escolha e sua, e o bundle nao a faz.** Baixar `MAX_P` torna as corridas viaveis em minutos e
**ainda responde** se os dois programas concordam na mesma entrada — mas os numeros deixam de ser
`0.894`/`0.893`, que sao valores de 10⁹. Rodar a 10⁹ reproduz os numeros historicos e custa ~75 min.
As duas rotas respondem perguntas diferentes; diga qual rodou e por que.

### Modelo nulo

Esta tarefa **nao propoe estatistica candidata** — ela confere se duas execucoes de programas
congelados devolvem o mesmo numero. Nao ha hipotese sobre estrutura aritmetica a ser reproduzida por
replica de mesma densidade, e por isso o bundle **nao exige** modelo nulo. Registrado explicitamente
para que a ausencia nao seja lida como omissao da montagem.

### Outbox

Permitida: `resultado.md` (obrigatoria) e, opcionais, `propostas.md`,
`codigo/compilar-e-medir.sh`, `tabelas/saida_m2_ec_fast.txt`, `tabelas/saida_m2_ec_logdetrend.txt`.
As duas ultimas existem para que a saida bruta de cada programa seja anexada verbatim: numero em
`resultado.md` sem a saida que o produziu e numero sem fonte.


Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
