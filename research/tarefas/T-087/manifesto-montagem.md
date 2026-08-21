---
id: montagem:T-087:58bb541f-8f24-45c0-b86c-fef6eb86f704
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-20
atualizado_em: 2026-08-20
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-087
papel: agente-cientifico
tarefa_sha256: 5d685e0ad442fff397ba9874ba6263664bfe46d8de1c8aa839fcb902a663b17c
outbox: [resultado.md]
outbox_opcional: [propostas.md, codigo/compilar-e-medir.sh, tabelas/saida_m2_ec_fast.txt, tabelas/saida_m2_ec_logdetrend.txt]
---

# Plano automático de contexto — T-087

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| PSQ-RESULTADOS-M2-EC-2026-05-14 | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md | 3bcd27e773f61a61513d76a78b0ad639e151c5a6ae16daa219c0739edc8fd9c8 | fonte cientifica autoritativa |
| PSQ-RESULTADOS-M2-EC-2026-05-16 | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | 26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae | fonte cientifica autoritativa |
| PSQ-RESULTADOS-M2-EC-LOGDETREND-2026-05-17 | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md | d0eaecbc0d3ef217b76c504c9edc4b7449298f9b0f2440013981a95a9eb2e3d3 | fonte cientifica autoritativa |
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
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 4e115eae6c177ec711ae809634e3706345c22d245834b12510ea4b912a909e1a | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| PSQ-CODIGO-M2-EC-FAST | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | programa A: o que os documentos de 14 e 16/mai atribuem o 0.894 |
| PSQ-CODIGO-M2-EC-LOGDETREND | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp | bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a | programa B: o que o documento base de 17/mai atribui o LINEAR=0.893 |
| PSQ-LOG-PESQUISA-PRIMOS-CURVA-ELIPTICA | legacy/brain/pesquisas/primos_curva_eliptica/LOG_PESQUISA.md | f65578820a015a75f5fdba9f9ae80ecea0630929b538ab2d914f0ef4e3372821 | terceira ocorrencia de 0.894 no legado, com a atribuicao 1.10 -> 0.894 |
| SRC-BRAIN-FRONTEIRA-F-02 | legacy/brain/fronteiras/F-02_curvas_elipticas.md | 9dc44baf573f0e3f93f9629ced987ba9234aee10eedcf5d12e99744df9d67ae7 | portao de precedencia: declara C-013 retratado, e retrata a INTERPRETACAO, nao o valor |
| PSQ-RESULTADOS-M2-EC-LOGDETREND-V2-2026-05-17 | legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md | a05e0051a470d48a2ed6c5e44b0b6802a0500fad8fe10caa23a03d6fe16eda1a | segundo documento do MESMO dia com o mesmo LIN=0.893 e conclusao oposta |
| PSQ-CODIGO-M2-EC-LOGDETREND-V3 | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend_v3.cpp | a3d8511fb9e76fd6969f5f96b91cb8299728dac93340821ba8ad3a602b53b4dd | linha 226 fixa 0.8934 em literal: a quarta casa que decide a terceira |
| PSQ-CODIGO-M2-EC-PSIE | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | b8b6ea9a7fea1113e893452096dfabfbfa4953be4da0093b7c819e30b45383ab | linha 288 imprime o 0.894 como ANTIGO e 'soma ERRADA': limite do que a tarefa pode concluir |

## Exclusoes

| caminho | motivo |
|---|---|

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
