---
id: bundle:743a4829-7ee4-4630-89ef-67ba1f31da2a:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:743a4829-7ee4-4630-89ef-67ba1f31da2a
---

# Instrucoes

ORIGEM: ordem direta do dono em 2026-08-21 ("empurrar o carro-chefe"), sobre a perna verificavel de OP-107.
CONTEXTO QUE JUSTIFICA A PRIORIDADE: LAB-SATO-TATE-VERTICAL-CLIQUES e Tier 1 do projeto e nao recebe
tarefa de CIENCIA desde que existe na camada nova - as 12 tarefas ja ligadas a ele (T-001, T-016..T-020,
T-027..T-031, T-037..T-041, T-051) foram TODAS migracao/plataforma, que o proprio lab.md declara nao ser
pesquisa do objeto. Esta e a primeira que toca o objeto.

O QUE FAZER, na ordem:

1. CONTAGEM EXATA, implementacao propria. Construa P_p (vertices Z/p, u~v se u-v e residuo quadratico)
e conte c_k para k=3..6, para todo primo p = 1 mod 4 na faixa alcancada. Nao reuse numero de
exploratorio_c6/ nem do relatorio externo: eles sao R1-R2 COM RETRATACOES e o README do lab manda cita-los
como hipotese, nunca como valor. Contagem por bitset com recursao sobre vizinhanca comum de indice
crescente e suficiente; c_6 e o gargalo, entao C++ ou equivalente.

2. PORTAO DE INSTRUMENTO, antes de qualquer ajuste. c_3 tem forma fechada classica p(p-1)(p-5)/48.
Confira em TODOS os primos medidos. Ja conferido nesta sessao para p = 13, 17, 29, 37, 41 e 53 (bate nos
seis); reconfira, nao presuma. Se divergir em um so primo, e o ramo (a) do criterio de morte.

3. FAIXA. Minimo exigido: todo p = 1 mod 4 com p <= 200 (sao 21 primos) para k=3..6. Alvo: p <= 409
(39 primos), que e a faixa que o relatorio externo declara ter usado - ele diz 38, e a diferenca de um
e para reconciliar e nao para ignorar (p=5 tem c_3=0 e pode ser o excluido). DECLARE a faixa que voce de
fato alcancou e o custo, por k. Faixa menor que a declarada nao e defeito; faixa nao declarada e.

4. AJUSTE E CONTAGEM DE EQUACOES. Para cada k, normalize p = a^2 + b^2 com a impar e sinal fixado por
convencao DECLARADA ANTES de olhar o resultado (a = 1 mod 4 e a escolha usual; qualquer uma serve, desde
que escrita antes). Monte a base de monomios em (p, a) que voce vai testar e diga QUANTOS monomios sao
e QUANTAS equacoes voce tem: "22 em excesso" e "13 em excesso" so significam alguma coisa contra um
numero de monomios declarado. Reporte o sistema como sobredeterminado ou nao.

5. GATE DE TAUTOLOGIA - OBRIGATORIO, e vem ANTES de escrever qualquer conclusao. Toda formula candidata
que fechar tem de ser avaliada em p NAO-PRIMO. Se continuar valendo, e identidade polinomial vazia: nao
codifica simbolo de Legendre nem traco de Frobenius, e vai para o ramo (d). A ferramenta esta em
`legacy/labs/sato_tate_vertical_cliques/validacoes/detector_tautologia_polinomial.js` e roda com
`node <caminho> <arquivo.json>`; o cabecalho dela explica por que validacao out-of-sample NAO protege
contra este erro (a formula c7 de 2026-06-01 acertou 35 primos, incluindo 5 predicoes cegas, e era vazia).

ENTRADAS POR CAMINHO: `research/labs/sato-tate-vertical-cliques/lab.md` (objeto, o que o lab NAO e, e as
tecnicas ja descartadas - leia a secao inteira antes de comecar);
`research/oportunidades/OP-107-c6-do-lab-paley-reduzido-a-um-unico-lema-nomeado-momentos-to.md`;
`legacy/labs/sato_tate_vertical_cliques/teorias/preparacao_c6_w3_bloqueada.md` (por que c6/W3 esta
bloqueada; a linha 61 ja enuncia a hipotese de genero 2);
`legacy/brain/REGISTRY.md` linhas de C-074 (c_4 via somas de Jacobi) e C-075 (c_5 via Frobenius de curvas
de Legendre) - as duas formulas ja confirmadas, que sao o teste independente do seu ajuste;
`legacy/labs/sato_tate_vertical_cliques/validacoes/detector_tautologia_polinomial.js`.

PRECEDENCIA, e nao pule: Evans-Pulham-Sheehan 1981 ja tem K4 em grafo de Paley. K5+ segue aberto na
literatura. Esta tarefa NAO reivindica novidade sobre k=3 ou k=4 - ela os usa como ancora justamente
porque sao conhecidos. Ausencia de precedente nao prova originalidade (MANIFESTO principio 9).

O QUE NAO FAZER: nao promover claim e nao classificar; nao escrever em `legacy/` nem em
`research/linhagens/`; nao tocar em RC-T-050 nem em T-050; nao usar valor de `exploratorio_c6/` como
evidencia sem revalidar; nao reivindicar nada sobre c_6 ter ou nao ter forma fechada - o relatorio
externo declara `no_verified_path` RELATIVO AO CORPUS QUE ELE MESMO DECLAROU, e isso nao e evidencia de
inexistencia (a cautela de redacao de OP-107 e explicita nisto e vale aqui); nao escrever "falta so um
passo", que mede a forma da ignorancia e nao a direcao.

SAIDAS, tudo na propria outbox: `outbox/resultado.md` com a tabela de c_3..c_6 por primo, a faixa
alcancada, a convencao de sinal de `a` declarada antes do ajuste, a contagem monomios-vs-equacoes por k,
o veredito por ramo do criterio de morte, e a saida do gate de tautologia. Codigo e saida bruta em
`outbox/` tambem, para o negativo (ou o positivo) ser regeneravel por terceiro.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Notas da montagem — papel `montador-contexto`, ator `agente-3`, 2026-08-21

**Onde as coisas estao.** Toda fonte congelada esta sob `arquivos/`, com o caminho de origem
preservado. O `papel.md` da raiz do bundle e um ponteiro de uma linha; o documento integral do
seu papel esta em `arquivos/research/governanca/papeis/agente-cientifico.md` (defeito conhecido,
`OP-143`).

#### 1. Portao de precedencia — resultado, com os comandos

Varredura por constante e termo tecnico exato, nao por tema. Comandos, 2026-08-21:
`grep -n "C-074\|C-075\|C-076\|C-073" legacy/brain/REGISTRY.md`, e leitura integral de
`legacy/brain/.research/RETRACTIONS.md` (2.593 B, arquivo inteiro).

- **k=3 — forma fechada classica.** `c_3(P_p) = p(p-1)(p-5)/48` e conhecida. O passo 2 a usa
  como portao de instrumento, nao como achado.
- **k=4 — TOCA CLAIM CONFIRMADO.** `C-074`, `legacy/brain/REGISTRY.md` linha 123: *"Formula
  fechada c4(P_p) via Somas de Jacobi: polinomial em (p, u) onde p=a^2+b^2"*, marcado como
  confirmado, evidencia *"Evans+1981 reproduzido, c5_frobenius_verify.js, 147 primos"*. Pela
  secao 2 do papel do montador, **isto nao e descoberta**: para k=4 esta tarefa e **validacao
  numerica de `C-074`**, e o `resultado.md` tem de dize-lo com essas palavras.
- **k=5 — TOCA CLAIM CONFIRMADO.** `C-075`, linha 124: *"Formula fechada c5(P_p) via Frobenius
  de curvas de Legendre: c5=p(p-1)/40 . c3(Gamma), T5=Soma chi(x).a_x^2"*, confirmado, com
  *"147/147 primos (p<=1997), concordancia inteira exata"*. Para k=5 esta tarefa e **validacao
  numerica de `C-075`**. Nao reivindique novidade em k=3, k=4 nem k=5.
- **k=6 — nem confirmado nem retratado, e explicitamente BLOQUEADO.** Ver
  `arquivos/legacy/labs/sato_tate_vertical_cliques/teorias/preparacao_c6_w3_bloqueada.md`; o
  proprio documento manda ler `DOSSIE_C6.md` (tambem congelado) antes de usar qualquer numero
  dele, porque a *"formula exata"* de `W_3` via 3F2 / newform de peso 3 era sobreajuste (34
  features para 34 primos) e ja foi declarada confirmada por cinco agentes, todas erradas.
- **Retratacao alcancada: `R-13`**, ultima linha de `RETRACTIONS.md`. Ela retrata uma formula
  *"exata"* de `c_5(Gamma)/c_7` — objeto **diferente** do `c_k(P_p)` desta tarefa (orbitas de
  Gamma, lab c7). A linha desta tarefa portanto **nao nasce morta**. O que `R-13` impoe e o modo
  de falha a vigiar: identidade formal em Z[p], que vale para p composto, negativo e zero, e que
  5 predicoes cegas out-of-sample com erro zero **nao** pegaram.
- **Grafias efetivamente buscadas**, para que o negativo seja auditavel e nao artefato da lista
  (`OP-074`, `OP-093`): `C-074`, `C-075`, `c_4`, `c4`, `c_5`, `c5`, `c_6`, `c6`, `c_7`, `c7`, as
  formas com subscrito unicode `c4`/`c5`/`c6`/`c7` em U+2084..U+2087, e `Paley`, `P_p`,
  `Jacobi`, `ansatz`, `clique`, `K4`, `K5`, `K6`, `Evans`, `Frobenius`, `Legendre`.
  **Ausencia de precedente nao prova originalidade** (MANIFESTO principio 9).

- **Portao por FORMA, e nao so por simbolo** — exigido por `OP-247`, que vai congelada e e
  dirigida a este papel: a varredura por simbolo pode nao alcancar um parentesco que e
  algebrico. Aplicado aqui: `C-074` enuncia `c_4` como polinomio em `(p, u)` com
  `u = a^2 - b^2`, e o ansatz de `OP-107` pede polinomio em `(p, a)` com `p = a^2 + b^2`.
  Como `u = 2a^2 - p`, os dois enunciados vivem no **mesmo modulo**: polinomio em `(p, u)` e
  polinomio em `(p, a^2)`, que e um subconjunto de polinomio em `(p, a)`. Logo o ansatz
  **fechar em k=4 nao e informacao nova** — e `C-074` reescrito. O mesmo vale para k=3, que e
  polinomio em `p` sozinho. Isso reforca o que `RC-T-055` diz na secao 4 abaixo: as ancoras
  sao controle **negativo** por construcao algebrica, nao por sorte experimental. Se o seu
  ajuste em k=3 ou k=4 **nao** fechar, o ramo (a)/(b) e sobre a sua implementacao antes de ser
  sobre a cadeia de `OP-107`.

#### 2. CONFLITO 1 — duas grafias de `c_4(P_p)` no legado, e elas discordam numericamente

Conflito do lado das fontes, e ele decide o seu teste independente de k=4. `OP-240` vai
congelada com a medicao inteira. Resumo:

| fonte congelada | enunciado |
|---|---|
| `arquivos/legacy/artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex` (Teorema, Evans-Pulham-Sheehan 1981) | `c_4(P_p) = p(p-1)/1536 . [(p-9)^2 - 4b^2]` |
| `arquivos/legacy/labs_archive/ramsey_paley_clique/docs/FORMULA_C5_FROBENIUS.md` linha 169 (tabela "Formulas Anteriores") | `c_4 = p(p-1)/384 . [(p-5)(p-9) + 12u]` |

As duas usam a mesma convencao (`p = a^2+b^2`, `a` impar, `b` par, `u = a^2-b^2`), logo a
divergencia nao e de notacao. `OP-240` mede, por contagem direta de 4-cliques em 11 primos
(13..101): o preprint acerta **11/11**; a linha 169 acerta **0/11** e devolve valor **nao
inteiro** em 10 dos 11. Uma terceira grafia,
`arquivos/legacy/labs_archive/ramsey_paley_clique/src/c4_corrected.js`
(`c4 = p.[(p-1)(p^2-20p+81) + S4]/1536`), concorda com o preprint, e o comentario de cabecalho
dela registra a correcao que a linha 169 nunca recebeu.

**As tres grafias vao congeladas, e nenhuma foi editada.** Voce conta `c_4` por conta propria de
qualquer modo (passo 1): use a **sua** contagem como arbitro e reporte contra qual das tres ela
bate. Nao trate a linha 169 como enunciado de `C-074` sem antes conferi-la contra a sua
contagem. Regra de leitura conservadora da secao 2 do papel do montador: em divergencia,
prevalece a leitura que **nao** promove.

#### 3. CONFLITO 2 — o ramo (d) do seu criterio de morte nao tem ferramenta que o execute aqui

Registrado como achado de processo em `OP-346`. **Nada disto impede a execucao** — muda o que
voce tem de escrever voce mesmo. Tres medicoes:

**(a) A ferramenta que a tarefa nomeia nao faz o teste do ramo (d).** Comando:
`node legacy/labs/sato_tate_vertical_cliques/validacoes/detector_tautologia_polinomial.js`
(sem argumento, dataset padrao, 34 primos 97..461). O auto-teste passa nos tres casos de ground
truth (`O_256` grau 4 res 5.62e-16, `O_11` grau 3 res 3.37e-16, `T[0]` grau 5 res 1.67e-15) e a
saida classifica **colunas de um dataset** por um unico criterio, declarado no cabecalho do
arquivo linhas 17-20: *"Um campo e TAUTOLOGICO se um polinomio de grau <= 6 em p o reproduz com
residuo relativo < 1e-9"*. Isso responde *"esta coluna e polinomio em p?"*; o ramo (d) pergunta
*"esta formula candidata continua valendo fora dos primos?"*. Sao parentes, nao sao o mesmo.
Ja registrado antes de mim como `OP-004`, congelada neste bundle.

**(b) Existe sucessora, e a tarefa nao a nomeia.** `T-013` esta `concluida` e entregou
`arquivos/research/evidencias/detector-tautologia-v2.js`, que separa os regimes `DIRETO`
(campo com formula fechada declarada, avaliavel em composto, veredito **decisivo**) e
`INTERPOLADO` (campo so medido nos primos, veredito **nao** decisivo). A entrega esta congelada
em `arquivos/research/tarefas/T-013/outbox/resultado.md`, e ela mede que, no dataset real do
projeto, o detector legado imprime `PASSOU` nos cinco campos — *"que se le como liberacao"* —
enquanto a leitura honesta e **zero vereditos decisivos**. **Use a v2, e nao a legada, e cite as
duas.** A legada vai congelada porque a sua tarefa a nomeia, nao porque ela e a certa.

**(c) A v2 tambem nao decide os seus candidatos, e o motivo importa.** Em
`detector-tautologia-v2.js` linhas 87-91, a lista de formulas fechadas e um dicionario embutido
com tres entradas (`O_256`, `O_11`, `T[0]`), e nao ha entrada de linha de comando para uma
candidata; o comentario diz por que: *"A lista de formulas fechadas e DECLARADA, nao adivinhada:
adivinhar dominio foi justamente o que OP-004 proibe"*. Campo fora do dicionario sai
`regime: "INTERPOLADO"`, `decisivo: false`. Os seus `c_k/(p(p-1))` nao estao no dicionario.
Editar o dicionario e escrita fora da outbox e **nao esta autorizada**.

**O que isso significa para voce, concretamente:**

1. rode a **v2** sobre o seu dataset e reporte a saida como ela vier — `INTERPOLADO` nao e
   falha sua, e informacao sobre o que o instrumento sabe;
2. a avaliacao da candidata em `p` **nao-primo** e **codigo seu**, na outbox
   (`codigo-gate-tautologia.js`), com o resultado no `resultado.md`;
3. **declare o regime**, que e o padrao que `T-013` estabeleceu. Isto importa porque o ansatz e
   polinomio em `(p, a)` e `a` so esta definido por `p = a^2+b^2` para `p = 1 mod 4` **primo**.
   `DOSSIE_C6.md` (congelado) diz o mesmo de `u` e `T5`: o gate *"nao roda como escrito nesta
   classe de formula: u e T5 nao estao definidos em p nao-primo"*. Logo o ramo (d) e **decisivo
   apenas** para candidata que se reduza a polinomio em `p` sozinho; para candidata que use `a`
   de verdade, ou voce declara a extensao de dominio que usou, ou escreve que o ramo (d) saiu
   **nao-decisivo** ali. As duas saidas sao legitimas; o que nao e legitimo e um veredito sem
   regime.

Nota operacional: as duas ferramentas resolvem caminho relativo ao proprio diretorio; o dataset
padrao da legada nao existe dentro do bundle. Rode sempre a copia congelada com um JSON seu como
argumento. O JSON precisa de um campo `primes` (ou `p`, ou `primos`) e das demais colunas com o
mesmo comprimento.

Ainda sobre o gate, e vale um paragrafo porque e recorrente: `OP-286` mede tres entregas
seguidas desta linha em que o gate de tautologia **so foi rodado pelo critico, depois da
entrega**. Ele e gate de **entrega**. Rode-o antes de escrever a conclusao, como o passo 5 manda.

#### 4. Leitura que o bundle entrega, e que voce nao deve confundir com conclusao

`FORMULA_C5_FROBENIUS.md` (congelado) enuncia `c_5` com **tres** termos: um polinomio em `p`, um
termo gaussiano em `u`, e um **termo eliptico** `15.T_5`, com `T_5 = Soma_x chi(x).a_x^2 + (p-3)`
e `a_x` o traco de Frobenius de `E_x: Y^2 = z(z-1)(z-x)`. Se `T_5` nao for funcao polinomial de
`(p, a)`, um ansatz restrito a `(p, a)` **nao pode** fechar em k=5 — e a inconsistencia que
`OP-107` relata para k=5 seria previsivel a partir de `C-075`, e nao um achado sobre a
existencia de forma fechada.

Isto e **leitura de fontes congeladas, nao veredito**: o montador nao conclui, e a decisao e sua
depois de medir. O que ela muda no seu trabalho e uma coisa so: **nao leia "o ansatz falha em
k=5" como contradicao a `C-075`, nem como evidencia sobre `c_6`.**

`RC-T-055` vai congelada e e leitura obrigatoria antes de escrever o veredito. Ela mede que o
ansatz **fecha onde a resposta e conhecida e falha onde ela e desconhecida**, o que e controle
**negativo** (sanidade), nao o controle positivo que a definicao de *"falsificador executado"*
exige — a capacidade de produzir falha nunca foi demonstrada num caso em que a falha era a
resposta sabida. Sem isso, *"o ansatz e rigido demais"* e *"o lema e falso"* nao se separam. Se o
seu resultado for a inconsistencia em k=5/k=6, essa distincao e a diferenca entre um achado e um
excesso.

#### 5. Allowlist da outbox — enumeracao, nao curinga

O passo de SAIDAS da tarefa exige codigo e saida bruta na outbox, e a allowlist padrao do papel
so tem `resultado.md`. Ela foi **ampliada** aqui pelo front matter deste manifesto, que e o
mecanismo previsto (`OP-251`). A lista **nao aceita curinga**: nome fora dela e negado por
`validate-outbox`. Use exatamente estes nomes:

- obrigatoria: `resultado.md`;
- opcionais: `propostas.md`, `codigo-contagem.cpp`, `codigo-contagem.js`, `codigo-ajuste.js`,
  `codigo-gate-tautologia.js`, `dados-contagens.csv`, `dados-contagens.json`,
  `dados-ansatz.json`, `saida-bruta.txt`, `como-regenerar.md`.

Opcionais no sentido da **entrega** (nao barram a transicao), nao no sentido do **merito**: a
tarefa exige que o negativo ou o positivo seja regeneravel por terceiro, e entrega sem codigo
nem saida bruta nao atende isso. Se escrever em C++, entregue tambem `como-regenerar.md` com a
linha de compilacao exata. Se precisar de um nome que nao esta na lista, isto e lacuna da
montagem: registre-a no `resultado.md` em vez de escrever fora da lista.

#### 6. O que ficou de fora, e por que

- `legacy/labs/sato_tate_vertical_cliques/exploratorio_c6/` inteiro — a propria tarefa proibe
  reusar numero dali sem revalidar, e o README do lab manda cita-lo como hipotese, nunca como
  valor. O README vai congelado para voce conferir essa instrucao na fonte;
- `legacy/labs/sato_tate_vertical_cliques/LOG.md` (900.264 B) e `SCHEDULER_PESQUISA.md`
  (123.256 B) — diario e agenda, sem enunciado que esta tarefa precise, e juntos passam do teto
  de 1.000.000 B sozinhos;
- os artefatos externos que `OP-107` nomeia (`claim_c6.py`, `c6_report.json`, commits `cdd5790`
  e `5ae771b`, arvore `descobrir-algo-novo/`) — **nao existem neste repositorio**, e e por isso
  que so a perna do ansatz foi extraida para esta tarefa. Nao os procure.

Se algo necessario ficou de fora, devolva a tarefa: a devolucao e falha desta montagem, nao sua.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
