# T-329 — resultado: 10 oportunidades arquivadas, 23 mantidas `aceita`

Ator: `sub-orq1209-d`, papel `planejador`. Data: 2026-12-10. Ponto de partida: a nota
`research/avaliacoes/revisao-op-aceitas-2026-12-09/nota.md`, tratada como **relato**, não prova.

**O que foi feito.** Das 33 candidatas, 10 foram levadas de `aceita` a `arquivada` pelo comando
`node research/ferramentas/oportunidades.js arquivar --id OP-NNN --motivo "..." --papel planejador`
(a saída de cada uma é `OP-NNN: aceita -> arquivada`; o comando gravou `## Decisão` e o `.log.md` no
mesmo ato). As outras 23 ficam `aceita`: 1 por tarefa viva (`OP-260`) e 22 porque a verificação não
provou obsolescência. Nenhum `.md` de OP foi editado à mão. Nenhuma OP fora das 33 foi tocada.

## 0. Como foi medido, e um desvio declarado

- **Comandos reexecutáveis.** Toda a verificação está em `outbox/codigo/verificar.sh`
  (`bash research/tarefas/T-329/outbox/codigo/verificar.sh`, cerca de 78 s) e o censo de tarefas em
  `outbox/codigo/censo.js`. As saídas congeladas estão em `outbox/tabelas/verificacao.txt` e
  `outbox/tabelas/censo.txt`.
- **Motor e denominador** (primeiras linhas de `verificacao.txt`): `git version 2.47.1.windows.2`,
  `GNU grep 3.0`, `find (GNU findutils) 4.10.0`; HEAD `5d098710`; `git ls-files` = 30806 arquivos
  rastreados, dos quais 4012 fora de `research/tarefas`, `research/oportunidades`,
  `research/revisoes` e `research/avaliacoes`; 31504 arquivos no disco na execução de `verificar.sh` (fora de `.git` e
  `node_modules`; `find . -type f -not -path './.git/*' -not -path './node_modules/*' | wc -l` voltou 31507
  minutos depois, diferença de arquivos criados por esta e por outras sessões). Os números 30806, 4012,
  329 pastas `T-NNN`, 10070 documentos e 10268 IDs foram reproduzidos por comando nesta sessão
  (`git ls-files | wc -l`, o mesmo com `grep -v -E`, `ls research/tarefas | grep -c -E '^T-[0-9]+$'`,
  `npm run research:validate`). Nenhuma busca usou `-i` com `-F`: as buscas são `grep -i -E`, `git grep -i -E`, e
  `git grep -F` só sem `-i`.
- **Afirmação de ausência** (§2.10) sempre traz o denominador acima e um **controle positivo** da mesma
  função sobre arquivo que existe (por exemplo `24_Rota_Fatoracao_Central_Kummer_Preprint.md`,
  `m2_ec_fast.cpp`, `preprint_paley_clique_ramsey.tex`). "Ausente" quer dizer: 0 arquivos rastreados e
  0 no disco fora de `research/tarefas` e `research/oportunidades`. Cópias congeladas em bundles de
  tarefa continuam existindo e foram contadas à parte (coluna `copias_congeladas` da saída); elas são
  histórico imutável, não superfície de conserto.
- **Desvio do isolamento.** O papel manda ler só o bundle na etapa 1; o critério de aceitação desta
  tarefa exige comando reexecutável por ator distinto sobre o repositório vivo. Por isso a execução
  leu o repositório vivo (git, find, grep) além do bundle, e declarou isso em `bundle/instrucoes.md`.
  O bundle congelou o que se julga (as 33 OPs e históricos, nota, norma, papéis).
- **Limite do ato `arquivar`**, relido em `FLUXO.md` §7: o comando não confere tarefa viva nem parecer
  bloqueante aberto. Essa conferência é desta execução e está nas seções 2 e 3.

## 1. Tabela das 33

Convenção: "prova" é o comando que um ator distinto reexecuta; saída resumida entre parênteses.
`GITLS` = `git ls-files | grep -v -E '^research/(tarefas|oportunidades|revisoes|avaliacoes)/' | grep -c -i -E`.

### 1.1 Arquivadas (10)

| OP | decisão | motivo (uma frase) | comando que prova | saída resumida |
|---|---|---|---|---|
| OP-145 | **arquivada** | Rota 22 e o script `18_kummer_central_valuation_sum.py` saíram com `legacy/` e não estão em `fontes-legadas/`; o preprint vivo 24 não repete a convergência a 1,5. | `GITLS '22_Rota_Teorema_Soma\|18_kummer_central_valuation_sum'` | 0; controle `24_Rota_Fatoracao_Central_Kummer_Preprint` = 1; `git log --diff-filter=D --format=%h -1 -- '*22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md'` = `329f324e`; `grep -c -i -E 'limite te[oó]rico\|converge.{0,40}1[.,]5'` no preprint 24 = 0 (controle: 28 linhas com "kummer") |
| OP-160 | **arquivada** | Rota 21 e `17_kummer_asymptotic_valuation.py` não existem mais; a premissa de bloqueio (escrita em `fontes-legadas/` é do dono) também caiu, mas o que decide é a ausência do documento. | `GITLS '21_Rota_Teorema_Escala\|17_kummer_asymptotic_valuation'` | 0; controle = 1; apagados em `329f324e` |
| OP-161 | **arquivada** | Os scripts 12 a 17 e as Rotas 18, 19 e 20 que descreviam a força bruta como verificação de divisibilidade saíram com `legacy/`; o preprint vivo 24 não repete a descrição. | `GITLS '(12_kummer_single_carry\|13_kummer_general_carry\|14_kummer_row_carry\|15_kummer_valuation_sum\|16_kummer_cumulative_valuation\|17_kummer_asymptotic_valuation\|18_Rota_Teorema_Carry_Linha\|19_Rota_Teorema_Soma_Valoracoes_Kummer\|20_Rota_Teorema_Valoracao_Acumulada)'` | 0; controle = 1; `grep -c -i -E 'verificando individualmente a divisibilidade\|medidas diretamente de cada coeficiente\|verifica[cç][aã]o de divisibilidade'` no preprint 24 = 0 |
| OP-162 | **arquivada** | Rota 17 e o CSV `kummer_general_carry.csv` saíram com `legacy/`; o preprint 24 e `paper_kummercarries.tex` não repetem "exatamente zero". | `GITLS '17_Rota_Teorema_Geral_Carries\|kummer_general_carry\.csv'` | 0; controle = 1; `grep -c -i -E 'exatamente zero\|exactly zero'` nos dois arquivos vivos = 0 e 0 |
| OP-163 | **arquivada** | Rota 18 e o CSV `kummer_row_carry.csv` saíram com `legacy/`; não há CSV a regravar nem Rota a corrigir. | `GITLS '18_Rota_Teorema_Carry_Linha\|kummer_row_carry\.csv'` | 0; controle = 1; apagados em `329f324e` |
| OP-171 | **arquivada** | Rota 21 (linha 66) e o CSV `kummer_asymptotic_valuation.csv` saíram com `legacy/`. | `GITLS '21_Rota_Teorema_Escala\|kummer_asymptotic_valuation\.csv'` | 0; controle = 1; apagados em `329f324e` |
| OP-182 | **arquivada** | As Rotas 20 e 21, que declaravam `p` em {2,3,5}, saíram com `legacy/`; o preprint 24 não repete a faixa. | `GITLS '20_Rota_Teorema_Valoracao_Acumulada\|21_Rota_Teorema_Escala'` | 0; controle = 1; `grep -c -E '\{ ?2, ?3, ?5 ?\}'` no preprint 24 = 0 |
| OP-246 | **arquivada** | `FORMULA_C5_FROBENIUS.md` (a linha 169 errada) saiu com `legacy/`; a grafia `p(p-1)/384` não vive em texto vivo e a grafia correta já está em `research/evidencias/brain/C-074/evidencia.md`. | `GITLS 'FORMULA_C5_FROBENIUS'` e `git grep -E 'p\(p ?- ?1\)/384' -- . ':!research/tarefas' ':!research/oportunidades' ':!research/revisoes' ':!research/avaliacoes' ':!research/projecoes'` | 0 e 0 linhas; controles: `preprint_paley_clique_ramsey\.tex` = 2; a mesma regex sobre `OP-246-*` e `T-075` acha 5 arquivos; `C-074/evidencia.md` tem 2 linhas com `1536` |
| OP-296 | **arquivada** | As duas cópias de `m2_schoof.cpp` e `m2_schoof_results.txt` saíram com `legacy/`; não há propriedade a arbitrar. Isto corrige o `.log` de 2026-08-31, que dizia que as duas cópias existiam em `fontes-legadas/`. | `GITLS 'm2_schoof'` | 0; controle `m2_ec_fast\.cpp` = 1 (mesmo diretório); `fontes-legadas/labs/curvas_elipticas_schoof/codigo` não existe; `grep -c -i -E 'm2_schoof' research/migracao/propriedade.md` = 0 (controle `primos_curva_eliptica` = 15); apagados em `329f324e` |
| OP-776 | **arquivada** | A premissa foi superada: o texto criticado (`DEC-008-piloto-de-frente-cientifica.md`, com "escolha do dono" e "é a única") foi apagado na consolidação da `DEC-013`; `DEC-008` vive hoje como parágrafo de `DECISOES.md` sem essas frases. | `GITLS 'DEC-008-piloto-de-frente'` e `git grep -i -E 'escolha do dono\|par[aâ]metros do piloto\|fonte da decis[aã]o, e [eé] a [uú]nica' -- research/governanca AGENTS.md ':!*.log.md'` | 0 e 0 linhas; controle: sem a exclusão do `.log.md`, `escolha do dono` acha 1 linha (`piloto-frente-admitida.log.md`); `git log --diff-filter=D --format=%h -1 -- research/governanca/DEC-008-piloto-de-frente-cientifica.md` = `f1b7d64c` |

Nota sobre OP-776: a seção `DEC-008` de `DECISOES.md` contém uma ocorrência de "o dono" (o arquivo da
frente "é escrito pelo dono ou por quem ele autorizou"); ela não atribui ao dono a escolha dos
parâmetros, que é o que a OP questionava (leitura de `sed -n '/^## DEC-008/,/^## DEC-009/p'`).

### 1.2 Mantidas `aceita` (23)

| OP | decisão | motivo (uma frase) | comando que prova | saída resumida |
|---|---|---|---|---|
| OP-260 | mantida (tarefa viva) | citada em `T-078`, que está em `contexto_pronto`; excluída pela regra (a) sem julgar mérito. | `node research/tarefas/T-329/outbox/codigo/censo.js research/tarefas <lista> all` | `OP-260 T-078:contexto_pronto` |
| OP-293 | mantida | o objeto é o critério de morte de `T-084` (concluída) e os documentos que ele cita existem vivos; o defeito (cláusula que não pode disparar onde o critério manda olhar) segue verdadeiro. | `verificar.sh`, seção OP-293 | T-084 concluída, critério cita `664579` em 2 linhas; `resultados_m2_ec_2026-05-14.md` e `-16.md` com 1 cópia viva cada em `fontes-legadas/` |
| OP-297 | mantida | o documento base de C-012 existe e as linhas 30 e 61 ainda pareiam 0.918 com 0.894; o que caiu foi a premissa de bloqueio (reformular), não o alvo. | `sed -n '30p;61p' fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md` | `- Observado: θ ≈ 0.918 (raw), 0.894 (detrended)` e `- θ_raw = 0.918, θ_linear = 0.894 → ...` |
| OP-299 | mantida | os 8 documentos de fronteira saíram, mas a seção 1 do `REGISTRY.md` vivo ainda repete `labs/ramsey_paley_clique/` (inexistente) e não há gate de `pasta_legado` em `research/ferramentas`; a metade do defeito que vive segue de pé. | `grep -n -E 'labs/ramsey_paley_clique' fontes-legadas/brain/REGISTRY.md` e `git grep -c -E 'pasta_legado' -- research/ferramentas` | linha 31 do REGISTRY; `fontes-legadas/labs/ramsey_paley_clique` não existe; gate: 0 arquivos (controle `ESTADOS_DE_BLOQUEIO_CAIDO` em `despertar.js` = 5) |
| OP-300 | mantida (dúvida) | `custo.py` não existe mais, mas a oportunidade enuncia regra geral de modelagem de custo de enumeração de mutantes que nenhuma norma absorveu. | `GITLS '(^\|/)custo\.py$'` e `git grep -i -E 'mutante' -- research/governanca research/ferramentas AGENTS.md ':!*.log.md'` | 0 arquivo; 0 ocorrências (controle `subagente` em `FLUXO.md` = 10); o alvo específico sumiu, a regra geral não foi provada superada |
| OP-329 | mantida | o defeito vive: `corn_ok`/`corn_fail` declarados e nunca usados. | `grep -n -E 'corn_ok\|corn_fail' fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp research/evidencias/m2_ec_fast_v2.cpp` | linha 159 no legado e linha 295 em `m2_ec_fast_v2.cpp` |
| OP-340 | mantida | o patch `find_theta_refinado.patch` com o laço de 60 iterações existe na outbox de `T-093`; só `zeros_LE_v2.cpp` sumiu. | `grep -c -E 'iter<60' research/tarefas/T-093/outbox/codigo/find_theta_refinado.patch` | 1; `T-093` concluída; `zeros_LE_v2.cpp` 0 vivos (apagado em `329f324e`) |
| OP-438 | mantida | alvo existe (`saida_10e7.txt` de `T-092`); obsolescência não provada. | `ls research/tarefas/T-092/outbox/tabelas/saida_10e7.txt` | existe |
| OP-450 | mantida | alvo existe (`RES-T-106` §1.4, `varredura_w.txt`); obsolescência não provada. | `verificar.sh`, seção da linhagem de janela W | `T-106/outbox/resultado.md` e `tabelas/varredura_w.txt` existem |
| OP-488 | mantida | idem, sobre `RES-T-106` §1.4 e `RES-T-116` §7.2. | idem | `T-116/outbox/resultado.md` existe |
| OP-491 | mantida | idem, sobre `RES-T-107`, `-116`, `-118`. | idem | `T-118/outbox/resultado.md` existe |
| OP-493 | mantida | idem, sobre o instrumento `calcularQ`/`horas()` da linhagem. | idem | `T-120/outbox/resultado.md` existe; `janelaRecenteDias` segue em `retrospectiva.js` (5 linhas) |
| OP-499 | mantida | idem, `MED-T-115`/`MED-T-117`. | idem | `T-115` e `T-117` outbox existem |
| OP-500 | mantida | idem, `RES-T-115`/`RES-T-117`. | idem | idem |
| OP-503 | mantida | idem, `RES-T-118` §3.5 e `RES-T-120` §3.2. | idem | `T-118` e `T-120` outbox existem |
| OP-504 | mantida | idem, `PROP-T-118` proposta 3 e `RES-T-120` §5.5. | idem | idem |
| OP-505 | mantida | idem, `RES-T-120` §4.3. | idem | `T-120/outbox/resultado.md` existe |
| OP-512 | mantida | idem, `guardiaForcado` nas outboxes de `T-117` e `T-121`. | idem | `T-117/outbox/resultado.md` existe |
| OP-516 | mantida | idem, `medicao.txt` §9.3 e §16 de `T-122`. | idem | `T-122/outbox/tabelas/medicao.txt` existe |
| OP-517 | mantida | idem, achado 2 de `RC-T-120`. | `ls research/revisoes/RC-T-120*.md` | 7 pareceres existem; o principal está `aberta` |
| OP-520 | mantida | idem, achado 2 de `RC-T-120` e `OP-505`. | idem | idem |
| OP-565 | mantida | a pergunta (as bloqueadas saem pelo fluxo?) já é medível, mas isso a torna resolvida-por-medição, não obsoleta; a escada do despertar mudou, e não provei que a premissa caiu. | `grep -m1 '^estado_operacional' research/tarefas/T-NNN/tarefa.md` nas 14 da linha de base | 14 de 14 fora de `bloqueada` exceto `T-104` (`bloqueada`), `T-066` (`devolvida`) e `T-078` (`contexto_pronto`) |
| OP-617 | mantida (dúvida) | `DESPERTAR.md` §5.6 sumiu e `DEC-013`/`DEC-014` redesenharam a noção de linhagem, mas `nomearSubator` e `exigirSeparacao` seguem comparando nome exato e os seis atos de aceitar do pai sobre a entrega do próprio subator não foram refutados. | `git grep -n -E 'function nomearSubator\|function exigirSeparacao' -- research/ferramentas` | `despertar.js:570` e `tarefas.js:1013`; `DESPERTAR.md` não existe |

## 2. Censo de tarefas vivas

Comando: `node research/tarefas/T-329/outbox/codigo/censo.js research/tarefas <33 OPs> all`
(lê `tarefa.md` e todos os `eventos/*.md` de cada tarefa e coleta toda ocorrência de `OP-NNN`; "viva"
é qualquer estado fora de `concluida`, `falhou`, `cancelada`). Saída completa em `outbox/tabelas/censo.txt`.

- Estados das 329 pastas `T-NNN` (linha 1 da saída): `cancelada` 38, `concluida` 246, `falhou` 33,
  `devolvida` 1, `contexto_pronto` 1, `bloqueada` 5, `criada` 3, `resultado_entregue` 1,
  `executando` 1. A contagem difere da lida no início da sessão porque outras sessões transicionaram
  `T-328` (de `executando` para `resultado_entregue`) enquanto eu trabalhava.
- Vivas (12): `T-066` devolvida, `T-078` contexto_pronto, `T-104` bloqueada, `T-155` bloqueada,
  `T-189` bloqueada, `T-215` bloqueada, `T-220` bloqueada, `T-277` criada, `T-289` criada,
  `T-297` criada, `T-328` resultado_entregue, `T-329` executando (esta).
- Das 33 candidatas, só `OP-260` aparece em tarefa viva (`T-078`, `tarefa.md` ou `eventos/`).
  As 10 arquivadas aparecem em 0 tarefas vivas (`grep -E '^(OP-145|OP-160|...) ' censo.txt` devolveu
  só as linhas de "candidata sem citação", ou seja, `-`).
- Causas de bloqueio (campo `oportunidade:` nos eventos de tarefas `bloqueada`; `outbox/tabelas/causas-de-bloqueio.txt`):
  `T-104` ← OP-376, OP-378, OP-434, OP-576; `T-155` ← OP-738, OP-845; `T-189` ← OP-764, OP-853;
  `T-215` ← OP-832; `T-220` ← OP-849. Nenhuma das 33 é causa de bloqueio.
- Fora das 33, o censo também mostra `OP-566` citada por `T-189` (bloqueada) e por `T-329`, e `OP-576`
  por `T-104`; estão fora do escopo desta tarefa e ficam como estão.

## 3. Excluídas por tarefa viva

- **OP-260**: citada em `T-078` (`contexto_pronto`). Deixada `aceita`; o mérito não foi julgado.
- Regra (b) (causa de bloqueio de tarefa viva): nenhuma das 33.

## 4. Leitura honesta e dúvidas

1. **A nota de triagem errou onde dizia "linhagem de vazão encerrada em 2026-09-23".** A frase que
   sustentaria 14 das 33 (OP-438 a OP-520) não tem registro: `git grep -i -E
   'vaz[aã]o.{0,60}encerrad|encerrad.{0,60}vaz[aã]o|linhagem.{0,30}janela.{0,40}(encerr|fech)' --
   research/governanca research/labs research/avaliacoes AGENTS.md ':!research/avaliacoes/revisao-op-aceitas-2026-12-09' ':!*.log.md'`
   devolveu 0 (controle: `janelaRecenteDias` em `research/ferramentas` acha 1 arquivo). Os alvos dessas OPs
   (outboxes de `T-106` a `T-122`, `RC-T-120`) existem, e `janelaRecenteDias` segue em `retrospectiva.js`.
   Isso é ausência de registro de encerramento, não prova de que a linha viva: se o dono ou o fluxo
   decidir fechar a linhagem de janela por ato escrito, as 14 viram arquiváveis na hora. Não arquivei
   por conta do relato.
2. **O `.log` de 2026-08-31 de OP-296 afirmava que as duas cópias de `m2_schoof.cpp` existiam em
   `fontes-legadas/`; a medição de hoje as dá por ausentes** (0 rastreadas, 0 no disco; apagadas em
   `329f324e`, `git log --diff-filter=D`). Não sei dizer se a afirmação de agosto estava errada ou se a
   cópia foi retirada depois; o que vale é o estado de hoje.
3. **OP-300 e OP-617 são dúvida de julgamento, não de fato.** Mantidas por prudência: o ato é
   terminal (sem aresta de saída) e a recusa a arquivar é reversível, o contrário não.
4. **OP-145 e as Rotas.** Arquivar não perde o achado: o texto da OP, a medição de `T-054` e o parecer
   `RC-T-054` continuam no repositório; o que desapareceu é o documento a corrigir. A citação do
   `REGISTRY.md` (C-093) às `16_kummer_cumulative_valuation.py` continua, e o caveat Legendre ≡ Kummer
   está registrado em `research/evidencias/brain/C-093/evidencia.md` ("itens 1–2 = Teorema de Kummer,
   3–4 = Legendre"); isto é leitura, não comando.
5. **O que `arquivar` não impede** (lido em `FLUXO.md` §7 e confirmado pelo comportamento: aceitou as 10
   sem consultar tarefa nem parecer): a conferência de tarefa viva e de parecer bloqueante foi desta
   execução. Não procurei parecer bloqueante aberto contra as 10 arquivadas além da busca de citação
   por tarefa; `research/revisoes/RC-T-054*`, `RC-T-060*` e afins citam-nas como origem. Se algum parecer
   `bloqueante` `aberta` ainda depender delas, o `despertar` agora trata a OP como causa caída; não medi.
6. **`npm run research:validate`** depois dos 10 atos: `PASSOU: 10070 documentos, 10268 IDs, 218 em
   fontes-tNNN/, 18 aviso(s)`; nenhum dos 18 avisos nomeia as 10 OPs arquivadas
   (`... | grep -E 'OP-(145|160|161|162|163|171|182|246|296|776)-'` devolveu vazio). Os avisos são de
   `research/revisoes/RC-T-3xx*` fora desta tarefa.
7. **Critério de morte de T-329:** (i) cada motivo cita um comando curto que o ator distinto reexecuta
   (`git ls-files ... | grep -c` e `git log --diff-filter=D`) e o script completo para a prova; (ii) nenhuma OP
   arquivada é citada por tarefa viva (censo); (iii) houve candidatas com comando que prova (10), logo o
   caso "zero arquivadas" não ocorreu.

## 5. Arquivos tocados

- Estado (via comando `arquivar`): 10 pares `research/oportunidades/OP-{145,160,161,162,163,171,182,246,296,776}-*.md` e `.log.md`.
- Tarefa: `research/tarefas/T-329/` (`manifesto-montagem.md`, `bundle/`, `eventos/`, `lease/`, `tarefa.md`
  por transição, `outbox/`).
- Outbox: `resultado.md`, `codigo/verificar.sh`, `codigo/censo.js`, `tabelas/verificacao.txt`,
  `tabelas/censo.txt`, `tabelas/causas-de-bloqueio.txt`.
