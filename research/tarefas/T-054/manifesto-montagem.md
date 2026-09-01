---
id: montagem:T-054:df514b32-1a55-44fc-86b1-0728c028e1c6
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-17
atualizado_em: 2026-08-17
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-054
papel: agente-cientifico
tarefa_sha256: 2a10a77b94bd091ec763d3045a31092dc1fc2ffa1e32f65d17ac5b005caa8431
outbox: [resultado.md]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-054

## Instrucoes

Oportunidade de origem: `research/oportunidades/OP-119-rota-22-prova-lim-omega-c-2n-n-pi-n-3-2-mas-o-item-7-do-prop.md`
(`OP-119`), criada e aceita pelo planejador em 2026-08-16. Papel do executor: `agente-cientifico`.
Tarefa criada por ordem direta do dono (a fila estava em 13 vivas para teto 12 — excedente
declarado).

### 1. Objetivo unico e verificavel

Decidir, contra as fontes congeladas em `bundle/arquivos/`, **qual valor a evidencia disponivel
sustenta para `lim Omega(C(2n,n))/pi(n)`**, e **redigir o texto exato da correcao** que o
`revisor-integrador` aplicaria — sem aplica-la.

O objeto da medicao e o **valor** da constante e a **procedencia** dele. Nao e o claim `C-093`
inteiro, nao e a identidade exata da secao 3.1 da Rota 22 (que ninguem contesta), e nao e o
estado 🟡 de `C-093`.

O que o repositorio declara hoje, e **nao sao dois documentos, sao sete** — este e o primeiro
achado desta montagem, e ele contradiz a busca de duplicata da propria `OP-119`, que reportou
apenas `REGISTRY` linha 208 e `P-012` item 7:

| fonte congelada | o que diz sobre a MESMA grandeza |
|---|---|
| `22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md` secoes 2, 3.2 e 4 | `3/2`, com `Q.E.D.` |
| `24_Rota_Fatoracao_Central_Kummer_Preprint.md` secao 4.7, linha 197 | `2 ln 2 ~ 1.386294`, com `Q.E.D.` |
| `paper_kummercarries.tex` linha 395 (e a tabela de rigor, linha 47) | `2 ln 2 ~ 1.386294` |
| `propostas_arquivadas/P-012_.../PROPOSTA.md` item 7, linha 62 | `2 ln 2 . pi(n)` |
| `obsidian/brain/REGISTRY.md` linha 208 (auditoria P-012) | `7 ~ 2.ln2.pi(n)` |
| `00_Hub_Pesquisa.md` linha 33 (o indice que aponta para a Rota 22) | `a escala 2 ln 2 . pi(n)` |
| `05_Roadmap_Completo_Pesquisa.md` linha 101 (sub-rota 5.7) | `~ 2 ln 2 . pi(n)` |

Seis contra um, no mesmo lab. O `3/2` aparece em **um** documento do repositorio inteiro, e
esse documento e a Rota 22. **Isto nao decide nada por contagem** — contagem de documentos nao
e evidencia, e `P-018` secao 2.3 ja registrou essa regra neste projeto. Decide o que a tarefa
tem de explicar: se a divergencia e "erro numerico do item 7" (leitura de `OP-119`) ou
"documento intermediario superado pelo proprio preprint sucessor" (leitura que as sete linhas
acima permitem e que ninguem escreveu ainda). **A escolha e sua, e o bundle sustenta as duas.**

### 2. Escopo — o que esta autorizado

- ler as fontes congeladas em `bundle/arquivos/` e citar delas **verbatim**, com caminho e linha;
- **regenerar a medicao** rodando o programa nomeado na secao 12 — e a **unica** leitura fora do
  bundle que esta autorizada, e ela e nominal e limitada aquele arquivo;
- recomputar a aritmetica das duas derivacoes concorrentes e dizer se conferem: a soma
  `sum_{k>=1} ( 2/(2k+1) - 1/(k+1) ) = 2 ln 2 - 1` de `paper_kummercarries.tex` linha 412, e a
  particao por `m = piso(n/p)` de `MED-C093` secao 5. Sao a mesma soma escrita de dois modos, ou
  nao sao?
- ler o script que a Rota 22 secao 4 nomeia como sua validacao computacional
  (`18_kummer_central_valuation_sum.py`, congelado no bundle) e declarar **qual modelo ele de
  fato implementa**, citando a linha;
- **contradizer a secao 6 deste briefing** sempre que a fonte congelada disser outra coisa;
- redigir, como **texto proposto** dentro de `outbox/resultado.md`, a correcao da linha 208 do
  `REGISTRY` e a nota da Rota 22;
- escrever `outbox/resultado.md` e, se houver decisao a pedir, `outbox/propostas.md`.

### 3. O que NAO esta autorizado

- **escrever em `obsidian/`.** A anotacao da Rota 22 e a correcao da linha 208 do `REGISTRY` sao
  ato de superficie canonica: a barra e `AGENTS.md` secao 2.5 e quem a atravessa e o
  `revisor-integrador`. Voce **redige o texto**; nao o aplica. Registro historico datado se anota
  com nota, nao se reescreve (`AGENTS.md` secao 2.4);
- **promover, retratar ou reclassificar claim.** Nao mude o estado 🟡 de `C-093`, nao promova
  para R3, nao abra `R-14`. Se a sua conclusao for que cabe retratacao, **escreva que cabe** e
  pare ali;
- **afirmar originalidade.** Ausencia de precedente nao prova originalidade — ver secao 7. Se a
  varredura de literatura nao for conclusiva, a resposta correta e "nao decidido, e eis o que
  faltou", nao "candidato a original";
- **reabrir a medicao.** `MED-C093-omega-central-2ln2.md` esta congelada no bundle e e
  regeneravel em 2,2 s. Rode-a para **conferir**, nao para refazer com outro metodo;
- **estender para as Rotas 16 a 21 antes de fechar a 22.** E o terceiro item, e so depois dos
  dois primeiros. As seis estao no bundle para que voce nao precise sair dele quando chegar la;
- ler o repositorio fora do bundle (excecao unica: secao 12), ou escrever fora da `outbox/`. Se
  faltar fonte, isso e lacuna de montagem: registre e pare, nao procure.

### 4. Entradas — o que esta no bundle e para que serve

| arquivo congelado | serve para |
|---|---|
| `22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md` | **o documento em disputa.** Secao 3.2 regiao 2 e onde mora o `1/2` nao testado; secao 4 e a declaracao de validacao computacional |
| `24_Rota_Fatoracao_Central_Kummer_Preprint.md` | **o preprint sucessor.** Secao 4.7 (linhas 188-203) enuncia a MESMA grandeza com `2 ln 2` e uma demonstracao por intervalos `p in (n/(k+1), 2n/(2k+1)]` |
| `paper_kummercarries.tex` | a fonte LaTeX do Artigo 2. Linha 395 e o limite; linha 412 e a **soma telescopica** que da `2 ln 2 - 1`; linha 47 e a tabela de rigor |
| `experiments/18_kummer_central_valuation_sum.py` | **o script que a Rota 22 secao 4 nomeia como sua validacao.** Leia a linha 55 antes de aceitar a secao 4 |
| `00_Hub_Pesquisa.md` | o indice do lab. Linha 33 descreve a Rota 22 com o valor `2 ln 2`, divergindo do documento que ela linka |
| `05_Roadmap_Completo_Pesquisa.md` | a sub-rota 5.7, linha 101, tambem com `2 ln 2` |
| `propostas_arquivadas/P-012_.../PROPOSTA.md` | **o item 7 como escrito**, linha 62; e o Red Team que afirma anotacoes de rigor no LaTeX |
| `obsidian/brain/REGISTRY.md` | linha 208, `C-093`, a superficie canonica a corrigir. Estado 🟡 e a auditoria de atribuicao da P-012 |
| `research/evidencias/externas/MED-C093-omega-central-2ln2.md` | **a medicao**, com metodo, tabelas e a derivacao de `2 ln 2 - 1` |
| `research/oportunidades/OP-119-...md` | a oportunidade de origem, com o criterio de morte e a busca de duplicata que a secao 1 corrige |
| `16_` a `21_Rota_...Kummer.md` (seis arquivos) | as Rotas 16 a 21, para o **terceiro item** — a checagem de heranca da hipotese de uniformidade |
| `obsidian/brain/.research/RETRACTIONS.md` | o ledger de retratacoes. Ver secao 7: `R-08` e adjacencia, nao precedente |
| `obsidian/brain/.research/STATE.md` | entidade-nucleo |

`24_Rota`, `paper_kummercarries.tex`, `18_kummer_central_valuation_sum.py`, `00_Hub_Pesquisa.md`,
`05_Roadmap` e as seis Rotas 16-21 entraram **a mao**. O cruzamento automatico do registro nao
alcanca nenhum deles — alcancou so `MED-C093` e `OP-119`. Estao aqui por licao de `OP-027`: em
`T-032` o bundle omitiu a entrega que localizava o artefato e o executor concluiu que ele nao
existia.

### 5. Saidas

- **`outbox/resultado.md`** (obrigatoria) — o registro da medicao e o texto proposto da correcao;
- **`outbox/propostas.md`** (opcional) — se houver decisao a pedir ao dono, use o canal proprio
  (`propor.js`), nao paragrafo dentro do resultado. Em `T-033` tres propostas foram escritas
  dentro do `resultado.md`, a porta `PROPOSTAS_PENDENTES` nunca disparou, e as propostas viraram
  texto que ninguem era obrigado a decidir.

### 6. O que o montador mediu no repositorio, e que voce NAO pode refazer

Varrer o projeto inteiro e ato do montador (`montador-contexto` secao 1). Entao eu varri, e o que
segue e **medicao minha**, com o metodo exposto para voce julgar o quanto ela vale. **Nao e
verdade conferida por voce, e nenhum criterio de aceitacao abaixo te obriga a repeti-la** — foi
criterio que obrigava a repetir um negativo mal fundado que fez nascer `OP-082`.

**Universo.** Varredura por script `node` proprio (decodificacao explicita, nao `grep`), sobre
`obsidian/` e `research/` inteiros, `node_modules` e `.git` excluidos: **8.621 arquivos**
visitados; 395 pulados por extensao binaria; **7.915 lidos como UTF-8** e **261 como UTF-16**
(BOM `ff fe`), que `grep` trata como binarios e pula em silencio — o defeito de `OP-098`. **50
arquivos nao decodificaram** em nenhuma das tres codificacoes e ficaram de fora; e limite
conhecido, nao cobertura.

**Padrao `3/2` para esta grandeza** (`= 3/2`, `= \frac{3}{2}`, `1.5 \pi`, `1,5 pi`, `1.5 \cdot`,
`teorico de 1,5`, `limite de 1,5`, `escala de 1,5`), fora de `research/tarefas/`: **14
ocorrencias**. Delas, **3 sao a Rota 22** (linhas 18, 30, 64), 7 sao a propria `MED-C093` e a
`OP-119` citando a Rota 22, 1 e `OP-121` citando `OP-119`, e **3 sao outro objeto** —
`comparacao_harmonicas.js:116` (`limite = 3/2` da serie geometrica de `p=3`) e duas linhas de
`obj_5_fisica_termodinamica`. **Nenhuma outra fonte do projeto afirma `3/2` para
`Omega(C(2n,n))`.**

**Padrao `2 ln 2`** (`2 ln 2`, `2\ln 2`, `2ln2`, `2·ln2`, `1.386294`, `1,3863`, `0.386294`,
`0.6137`), em todas as grafias que o corpus usa, por licao de `OP-074` e `OP-093` — lista de
termos numa grafia so produz negativo que e propriedade da lista: **107 ocorrencias fora de
`research/tarefas/`**. As sete de conteudo estao na tabela da secao 1. As demais sao ruido
numerico de CSV de outros labs (`ap_D7_10M.csv`, `ckpt_*.json`) e um uso **diferente** da mesma
constante em `08_super_chebyshev_bounds.py` linhas 98-104, onde `2 ln 2 - 1` aparece como a
constante classica de Chebyshev em `theta(2n) - theta(n) ~ ln C(2n,n) - (2 ln 2 - 1) n`. **Esse
uso e de outro teorema e nao decide este** — registro para que a coincidencia numerica nao seja
lida como confirmacao, e porque ela e material para a pergunta de precedencia da secao 7.

**O script de validacao da Rota 22 implementa o modelo `2 ln 2`, nao o `3/2`.** A Rota 22 secao 4
afirma que `18_kummer_central_valuation_sum.py` submeteu a lei a "teste empirico rigoroso" e que
"a razao empirica converge estavelmente para o limite teorico de 1,5". Lendo o arquivo congelado:
linha 55 define `c1 = 2 - 2 * math.log(2)`, com o comentario `Full Theory based on interval
analysis (2 ln 2 - 1 for large primes)`; as tres curvas plotadas (linhas 93-95) sao
`interval theory`, `2 ln 2 . pi(n) . (1 - 1/ln n)` e `2 ln 2 . pi(n)`. **Nao ha nenhum modelo
`1.5` no arquivo.** Se a minha leitura estiver errada, o arquivo esta no bundle: contradiga-me e
diga onde.

**O CSV que esse script gera para de existir muito antes da escala em disputa.**
`outputs/csv/kummer_central_valuation_sum.csv` vai de `n = 2` a `n = 20.000` (1.023.344 B, acima
do teto de bundle sozinho — ficou de fora, ver secao 11). Nao ha coluna de modelo `3/2` nele. Na
ultima linha, `V_obs = 2878` e `Err_theory = 0,012`.

**A tabela de rigor do preprint nao carrega o rotulo que a P-012 pediu.** `P-012` (Red Team) diz
que as fontes LaTeX foram compiladas "com anotacoes de rigor de confianca (`[Teorema conhecido]`,
`[Teorema demonstrado]`, ...)", e a linha 208 do `REGISTRY` manda "Citar `[Teorema conhecido]` no
preprint". Contei no arquivo congelado: `paper_kummercarries.tex` tem **0** ocorrencias de
`Teorema conhecido` e **19** de `Teorema demonstrado`; `24_Rota_...Preprint.md` tem **0** e
**11**. A tabela de rigor da linha 47 do `.tex` classifica `Valoracao Central` como
`Teorema demonstrado`. **A acao pendente da auditoria nunca foi aplicada.** Isto e material para
a sua pergunta de originalidade, e nao a responde.

**As Rotas 16 a 21 nao carregam a hipotese de uniformidade de residuos.** Busquei `uniforme`,
`uniformemente`, `uniformidade`, `equidistrib` e `probabilidade e de` nas seis: **zero
ocorrencias**. As tres ocorrencias de `independentes` (Rota 17 linha 82, Rota 18 linha 71, Rota
20 linha 61) sao sobre **escolhas de digitos em contagem combinatoria exata**, nao sobre
distribuicao de residuos de primos. As seis estao no bundle para voce conferir isso — **e a
minha varredura foi por termo, nao por leitura integral dos seis documentos**, que e exatamente
a diferenca que o terceiro item da tarefa pede.

**O que a varredura NAO cobre, e e limite conhecido:**

1. **literatura externa.** Eu varri o repositorio. `Omega(C(2n,n))` e grandeza classica e a
   pergunta de precedencia da secao 7 e sobre publicacao fora daqui — nada que eu possa varrer
   responde isso;
2. **os 50 arquivos que nao decodificaram** e os 395 binarios pulados, entre eles
   `paper_kummercarries.pdf` (2,1 MB) — o PDF compilado do Artigo 2. Se o PDF divergir do `.tex`,
   eu nao veria;
3. **grafia nao prevista.** Se algum documento escrevesse o limite como, digamos,
   `\tfrac{3}{2}\pi` ou por extenso, o padrao o perderia. Os dois padroes cobrem as grafias
   presentes no corpus, nao todas as possiveis.

### 7. Portao de precedencia

**Tema nao toca claim retratado, e toca claim NAO confirmado.** `montador-contexto` secao 2 tem
tres saidas. Aplicadas:

- **claim retratado:** varri `RETRACTIONS.md` inteiro — 2.593 B, 21 linhas, **lido integralmente**,
  entao o negativo abaixo e sobre o arquivo todo e nao sobre uma janela. Termos, em unicode, ASCII
  e LaTeX, por licao de `OP-074` e `OP-093`: `C-093`, `Kummer`, `carries`, `valoracao`,
  `valoracoes`, `binomial`, `central`, `Omega`, `\Omega`, `2 ln 2`, `2\ln 2`, `2ln2`, `1.3863`,
  `1.386294`, `3/2`, `\frac{3}{2}`, `1.5`, `pi(n)`, `\pi(n)`, `P-012`, `Rota 22`, `Legendre`,
  `s_p`, `digitos`. **Nenhuma retratacao toca esta grandeza.** Nao ha linha morta sendo
  ressuscitada aqui;
- **claim confirmado:** `C-093` esta **🟡**, nao ✅ (`REGISTRY` linha 208). Nao e claim
  confirmado, logo a tarefa nao vira "validacao numerica de `C-093`";
- **tema nao aparece:** nao e o caso — aparece nas sete fontes da secao 1. **Registro que olhei**,
  e o resultado nao autoriza afirmar originalidade de nada.

**Duas adjacencias, registradas para que voce NAO as cruze:**

1. **`RETRACTIONS.md` linha 11 (`R-08`)** retrata `disp_min = 1-6/pi^2 = 0.3921` por
   `Drift ln(x) + confirmation bias`, citando `dispersao_v2.cpp` e `C-034`. O numero `0,3921` e
   **identico, ate a quarta casa, a fracao medida** em `MED-C093` secao 4 (`0,3921` em `n = 10^5`;
   `0,392` estavel por quatro decadas). E outro objeto — dispersao de gaps, nao residuos de primos
   — e outro script e outra data, entao **nao e o mesmo fato e nao vale como evidencia sobre esta
   tarefa**. Registro por duas razoes: para que a coincidencia nao seja lida como confirmacao, e
   porque o **motivo** da retratacao (`drift ln(x) + confirmation bias`, isto e, um plato numerico
   lido como limite) e o mesmo genero de risco que a secao 9 nomeia;
2. **`R-04`** carrega `beta=1.38`, que **nao** tem relacao com `1,3863`.

**Limite conservador, e ele decide o que voce pode escrever.** Em divergencia entre fontes sobre
o que ja foi validado, prevalece a leitura que **nao promove**. Aqui isso significa: a medicao
pode derrubar o `3/2`, mas **nao pode promover o `2 ln 2` a achado original** — para isso faltaria
a varredura de literatura, que nao esta neste bundle e que eu declaro ausente na secao 6, limite
1. `OP-106` fez essa virada em `C-081` a partir de uma citacao nomeada (Graham-Ringrose); sem uma
citacao nomeada aqui, a resposta honesta e "nao decidido".

### 8. Modelo nulo

**Nao se aplica, e a ausencia e deliberada.** `montador-contexto` secao 4 exige modelo nulo quando
a tarefa propoe **estatistica candidata**. Esta nao propoe: a medicao e aritmetica exata
(identidade de Legendre, sem ponto flutuante no caminho principal) com cross-check por mecanismo
independente (carries de Kummer). Nao ha `R^2` a reproduzir por replica de mesma densidade.

**O que faz o papel do modelo nulo aqui ja esta no programa e voce deve exigi-lo:** os **dois
caminhos** (Legendre e carries) sao comparados linha a linha e a divergencia aborta com `rc=1`.
Se durante a execucao a tarefa virar ajuste estatistico, ela saiu do escopo montado — registre e
pare.

**Correção anexada em 2026-08-31 (`OP-149`/`RC-T-054`, achado 1, `maior`):** o parágrafo acima
mischaracteriza o cross-check. Os dois caminhos (Legendre e carries de Kummer) não são
mecanismos independentes — são a **mesma identidade de base** computada por dois trechos de
código: `RC-T-054` testou 45 pares `(base composta, n)` e obteve 0 falhas, e o `.c` os computa
no mesmo laço sobre o mesmo crivo. `if (om != om2)` só pode disparar por bug de implementação,
nunca por erro de modelo, crivo ou fronteira de região. O nome correto é **checagem de
implementação**, não **modelo nulo** — "zero divergências em 6 degraus" é tautologia
matemática, não evidência estatística contra uma hipótese rival. O peso probatório da entrega
recai sobre o ground truth de `π(n)` (§1.3 do `resultado.md`), que é medição real.

### 9. Criterio de morte — pre-registrado, nao negociavel depois de ver o resultado

Vem de `OP-119` e esta no `tarefa.md`. Repetido aqui porque e vinculante, com o que o bundle
acrescenta a cada ramo:

1. **a medicao nao regenerar** — `Omega/pi(n)` fora de 1,29-1,32 em `n = 10^8`, ou os dois
   caminhos divergirem. O bundle nao pode pre-decidir isto: **eu nao rodei o programa**, porque
   executar experimento e o que `montador-contexto` secao 6 me proibe. Conferi apenas que a
   cadeia de compilacao existe: `gcc --version` responde `gcc.exe (MinGW-W64 ... r7) 15.2.0`;
2. **a fracao subir na direcao de 0,5** ao estender a escada. **Atencao ao que a medicao de fato
   mostra:** 0,3690 / 0,3881 / 0,3921 / 0,3930 / 0,3928 / 0,3923 de `10^3` a `10^8`. Ela **nao**
   sobe para 0,5 — mas tambem **nao desce visivelmente** para `2 ln 2 - 1 = 0,386294` nas quatro
   ultimas decadas: fica em ~0,392. `MED-C093` secao 5 atribui a diferenca a correcao logaritmica.
   Esse ramo do criterio nao dispara, e a folga entre 0,392 e 0,3863 e **exatamente o tipo de
   plato** que `R-08` retratou por `drift ln(x)`. Diga o que voce acha que ela e;
3. **uma leitura da Rota 22 em que o `1/2` da secao 3.2 regiao 2 nao seja usado.** Conferido no
   arquivo congelado: a Rota 22 usa o `1/2` uma vez so, e a aritmetica da secao 3.2 fecha `1,5`
   com ele. Mas a secao 1 deste briefing abre um ramo que `OP-119` nao previu — **a Rota 24 tem
   outra derivacao da mesma grandeza, com intervalos e sem hipotese de uniformidade**. Se voce
   concluir que a Rota 22 e versao superada e nao documento errado, isso **nao** e o ramo 3, e
   muda o texto da correcao, nao a sua existencia;
4. **a busca de precedencia mostrar que o item 7 nunca afirmou `2 ln 2`.** Conferido: afirmou, em
   `P-012` linha 62 e `REGISTRY` linha 208, e mais quatro documentos. Este ramo esta fechado
   contra a hipotese que ele levantava.

**Tentativas antes de pivotar: uma.** A regeneracao decide ou nao decide na primeira execucao (2,2
s). A varredura do repositorio ja foi feita (secao 6) e voce nao pode refaze-la. Se a leitura das
fontes congeladas nao decidir, **isso e a resposta** — registre a indecisao e o porque; fechar por
ai e cumprir a tarefa, nao deixar de cumpri-la.

### 10. Criterios de aceitacao

1. a entrega **regenera** a medicao pelo comando da secao 12, publica a saida CSV das colunas
   `razao`, `modelo_2ln2`, `modelo_3_2` e `frac_meia` em `n = 10^8`, e declara o `sha256` do
   arquivo `.c` que ela de fato compilou (ver secao 12: ele **nao** esta congelado no bundle) —
   ou declara que nao conseguiu rodar e por que;
2. a entrega cita **verbatim**, com caminho e linha, pelo menos as sete fontes da secao 1, e diz
   sobre **qual objeto** cada uma fala;
3. a entrega declara **qual modelo `18_kummer_central_valuation_sum.py` implementa**, citando a
   linha do arquivo congelado, e diz se a secao 4 da Rota 22 e sustentada por ele;
4. a entrega **responde explicitamente** se o item 7 sobrevive como candidato a originalidade ou
   vira teorema conhecido — e se a resposta for "nao decidido", diz **o que faltou** para decidir.
   Entrega que corrige o numero e nao responde isso esta incompleta (criterio adicional do
   planejador);
5. a entrega redige o **texto exato** da correcao da linha 208 do `REGISTRY` e da nota da Rota 22,
   em forma que o `revisor-integrador` possa aplicar sem reescrever, e marca que e proposta;
6. a entrega diz **por qual ramo do criterio de morte** fechou — 1, 2, 3 ou 4 — ou declara que
   nenhum fechou;
7. a entrega **avalia** a varredura da secao 6 em vez de repeti-la: diga se o metodo sustenta os
   negativos que reporta, quais dos tres limites declarados mais pesam, e o que faltaria medir.
   **Discordar do montador aqui e resposta valida e nao reprova a entrega**;
8. a entrega declara o que mediu, o que nao mediu, e o limite do que afirma — inclusive que nao
   promove, nao retrata e nao classifica;
9. nenhuma escrita fora de `outbox/`.

O criterio 7 e a forma que `OP-082` deixou: pedir **medicao e julgamento**, nunca concordancia.

### 11. Exclusoes desta montagem, e por que

- **`research/migracao/propriedade.md` foi removido do plano automatico, e nao em silencio.**
  Entrou por Wikilink de `MAPEAMENTO-LEGADO.md` e mede **181.935 B** — sozinho, 18,2% do teto de
  1.000.000 B. E a rota dupla que `OP-103` mede, e **confirmo `OP-103` como viva na ferramenta de
  hoje**. O teto **nao** foi o motivo: o bundle fecha bem abaixo dele com ou sem o arquivo. O
  motivo e relevancia — voce nao decide propriedade de entidade nenhuma nesta tarefa, e a
  resolucao ja esta feita e provada em `prova-contexto.md`;
- **`outputs/csv/kummer_central_valuation_sum.csv` (1.023.344 B) fica de fora por tamanho.**
  Sozinho ele estoura o teto. O que voce precisaria dele esta medido na secao 6: escala maxima
  `n = 20.000`, sem coluna de modelo `3/2`, `Err_theory = 0,012` na ultima linha. **Se precisar
  contar linhas ou reajustar sobre esse CSV, nao conte** — declare que o bundle nao o entregou;
- **`paper_kummercarries.pdf` (2.168.581 B) fica de fora**: binario, acima do teto, e
  `montar-contexto.js` recusa nao-UTF-8 com `INVALID_TEXT`. O `.tex` que o gera **esta** no
  bundle. Se `.tex` e PDF divergirem, o bundle nao te permite ver — declarado na secao 6, limite 2;
- **`obsidian/labs_archive/.../23_Rota_...Squarefree_Kummer.md` e os demais scripts de
  `experiments/` ficam de fora**: sao os itens 1-6 e o claim `C-094`, outros objetos. O item 7 e o
  unico em disputa;
- **`C-093` nao tem linha propria na tabela de arquivos**: e entidade legada nao registrada em
  `propriedade.md`, e o enunciado autoritativo dela ja entra pelo `REGISTRY`, que e entidade-nucleo.
  A ausencia de linha e resolucao, nao esquecimento (`OP-025`);
- **as linhagens `research/linhagens/prp/PRP-...p-012-...md` ficam de fora**: fase `validada` em
  `propriedade.md`, lado autoritativo e `obsidian/`, e o original **esta** no bundle. Incluir os
  dois lados seria dual-write.

### 12. Nota de montagem — o programa da medicao NAO esta congelado, e isso e defeito conhecido

`research/evidencias/omega-central-binomial.c` **nao pode entrar no bundle**, e a causa esta
medida e registrada: e `OP-141`. O metadado das ferramentas e evidencias em codigo deste projeto
vive em comentario `// research-meta`; `parseMarkdownFile` devolve `null` para o arquivo;
`researchFrameworkSource` entao nao casa o ID; e como o caminho e `research/` e nao `obsidian/`, a
rota de entidade legada tambem nao se aplica. Rodei a checagem: `parseMarkdownFile` do `.c`
devolve `null`, contra `MED-C093-omega-central-2ln2` e `OP-119`, que resolvem normalmente.
**Confirmo `OP-141` como viva na ferramenta de hoje.**

Listar o arquivo na tabela de Arquivos produziria uma referencia nao resolvida que o `build`
ignora, e o bundle sairia dizendo `OK` sem o arquivo — que e precisamente o que `OP-141` denuncia.
Entao eu **nao** o listei, e em vez disso:

**Excecao nominal, e ela e a unica.** Voce esta autorizado a ler, compilar e executar
**exatamente** este arquivo, no caminho vivo do repositorio:

    gcc -O2 -o omega_central research/evidencias/omega-central-binomial.c -lm
    ./omega_central 100000000

Nada mais fora do bundle. **O arquivo nao esta congelado, entao a integridade dele e sua de
conferir:** no momento desta montagem ele mede **3.553 B** e
`sha256 = e42398207225fd7bccc5e53dc2396dbf11ce19e6a6a4212bb77766e09e83938f`. Compare antes de
rodar e **publique o `sha256` que voce encontrou** (criterio de aceitacao 1). Se divergir, o
arquivo mudou depois da montagem: isso e candidato a oportunidade, nao conserto seu.

**Ordem de montagem, por `OP-101`.** A transicao para `montando_contexto` foi feita **antes** do
`build`, porque `build` congela `tarefa.md` e toda transicao reescreve `atualizado_em` dentro
dele: montar antes produz um bundle que a porta `BUNDLE_NOT_READY` recusa com a mensagem
`Hash da tarefa diverge`, que se le como corrupcao e nao como ordem errada.

**Fonte legada viva, por `OP-113`.** As fontes de `obsidian/` mudam por rotina no repositorio
antigo, e um autocommit entre `plan` e `build` ja derrubou a montagem inteira de `T-044`. Os
`sha256` desta tabela foram tomados nesta janela; se o `build` recusar com `HASH_MISMATCH`, o
conserto e refazer o plano sobre os bytes atuais, nao suspeitar de corrupcao. O que voce recebe e
um **retrato de 2026-08-17**, nao um invariante: para afirmar algo sobre o estado *atual* do
`REGISTRY`, marque como retrato datado.

**Oportunidades roteadas para esta ordem que eu apliquei:** `OP-074` e `OP-093` (varredura por
constante em todas as grafias, unicode/ASCII/LaTeX — secoes 6 e 7), `OP-082` (criterio de
aceitacao pede julgamento da varredura, nao repeticao — criterio 7), `OP-098` (decodificacao
explicita de UTF-16; 261 arquivos que `grep` teria pulado), `OP-101` (ordem transicao-antes-de-
build), `OP-103` (rota dupla de `propriedade.md`, confirmada viva — secao 11), `OP-113`
(fonte legada viva entre `plan` e `build`), `OP-120` (nenhum Wikilink dentro de citacao verbatim
neste manifesto), `OP-141` (esta secao). **Nao alcancam esta ordem:** `OP-094`, `OP-116`,
`OP-117`, `OP-124`, `OP-127`, `OP-133`, `OP-137` (outras tarefas e outros artefatos) e `OP-107`
(lab Paley). **`OP-106` nao e do meu papel mas e do seu:** ela e o precedente do movimento
"candidato a original vira teorema conhecido por citacao nomeada", e a secao 7 explica por que
aqui a citacao nomeada ainda nao existe.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | obsidian/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | obsidian/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | obsidian/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| LEG-ROTA-22-SOMA-VALORACOES-CENTRAIS | obsidian/labs_archive/relacao_primo_quadrado_avancado/22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md | 3d5d09b5584915707e705a2f64f144d461cabd6d40f0d4a3adc99798dbf378b6 | o documento em disputa: secao 3.2 regiao 2 e o 1/2 nao testado; secao 4 e a validacao declarada |
| LEG-ROTA-24-FATORACAO-CENTRAL-PREPRINT | obsidian/labs_archive/relacao_primo_quadrado_avancado/24_Rota_Fatoracao_Central_Kummer_Preprint.md | 00d9e54b204f4c174485232a493e6a0de21ecd0324ca512e49e04acf26f49d13 | o preprint sucessor: secao 4.7 enuncia a mesma grandeza com 2 ln 2 e outra demonstracao |
| LEG-PAPER-KUMMERCARRIES-TEX | obsidian/labs_archive/relacao_primo_quadrado_avancado/paper_kummercarries.tex | 73230c90e7a0b50d0a652b549ce022805ae3e3e80fe05cbbc9078e74bb7cf9ac | fonte LaTeX do Artigo 2: linha 395 o limite, linha 412 a soma telescopica, linha 47 a tabela de rigor |
| LEG-EXP-18-KUMMER-CENTRAL-VALUATION-SUM | obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/18_kummer_central_valuation_sum.py | 4341d046db95041bf5d8dd58091ce137421671ac21113a08cdaed7c22f1a974c | o script que a Rota 22 secao 4 nomeia como validacao; linha 55 diz qual modelo ele implementa |
| LEG-HUB-PESQUISA-RPQA | obsidian/labs_archive/relacao_primo_quadrado_avancado/00_Hub_Pesquisa.md | b4c145dd83a6b6805b6fe461a86870ff3a51e2cba76d9d3a4d8cedad50f1fb36 | o indice do lab: linha 33 descreve a Rota 22 com o valor 2 ln 2 |
| LEG-ROADMAP-COMPLETO-RPQA | obsidian/labs_archive/relacao_primo_quadrado_avancado/05_Roadmap_Completo_Pesquisa.md | 69a453c18e6f78bf57e75bb66ccacdb68a43072b13145648cf9c59bc4add2d56 | sub-rota 5.7, linha 101, tambem com 2 ln 2 |
| LEG-ROTA-16-CARRY-UNICO | obsidian/labs_archive/relacao_primo_quadrado_avancado/16_Rota_Teorema_Carry_Unico_Kummer.md | 8486a8ced337d107a5029f00a019a301d1ea4e95e1b18fc77775bc8e47f7869c | terceiro item: heranca da hipotese de uniformidade |
| LEG-ROTA-17-CARRIES-GERAL | obsidian/labs_archive/relacao_primo_quadrado_avancado/17_Rota_Teorema_Geral_Carries_Kummer.md | f4f63f5651fef7e4a479374470e573ad05a12c51cf7ea72214be06890244f317 | terceiro item: heranca da hipotese de uniformidade |
| LEG-ROTA-18-CARRY-LINHA | obsidian/labs_archive/relacao_primo_quadrado_avancado/18_Rota_Teorema_Carry_Linha_Kummer.md | 662439cc0cac8f16ba59c79a8a91c3ad6646abe715a1013ddbbed8aa8c2074ca | terceiro item: heranca da hipotese de uniformidade |
| LEG-ROTA-19-SOMA-VALORACOES-LINHA | obsidian/labs_archive/relacao_primo_quadrado_avancado/19_Rota_Teorema_Soma_Valoracoes_Kummer.md | f18ae10fdb45d40ef6ce7f4f581aa30930b81c1ae79aa2db5b444aca5fcf33b0 | terceiro item: heranca da hipotese de uniformidade |
| LEG-ROTA-20-VALORACAO-ACUMULADA | obsidian/labs_archive/relacao_primo_quadrado_avancado/20_Rota_Teorema_Valoracao_Acumulada_Kummer.md | d5fa7cc47d12a1a02f4168fb5a8458ff6ffdf05a06b67a6e33938ea1891da0ed | terceiro item: heranca da hipotese de uniformidade |
| LEG-ROTA-21-ESCALA-ASINTOTICA | obsidian/labs_archive/relacao_primo_quadrado_avancado/21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md | a47dc92d2317ce8ce3ea3a5d1ea09b1465d7f5740afc3d3007ab8e9965fea749 | terceiro item: heranca da hipotese de uniformidade |
| PRP-PROPOSTAS-ARQUIVADAS-P-012-KUMMER-CARRIES-FATORACAO-BIPARTIDA-PROPOSTA | obsidian/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md | 3c27edfa8cd1d5ed4cb628a2b12d5ce7a27aee0e461b3e533927dbe93434e13b | o item 7 como escrito (linha 62) e o Red Team que afirma anotacoes de rigor no LaTeX |
| MED-C093-omega-central-2ln2 | research/evidencias/externas/MED-C093-omega-central-2ln2.md | 410aa05a5bf83503032eaa080e4abf0ae4b959fcbabad54df0ea2704f81e5013 | a medicao: metodo, escada ate 10^8, e a derivacao de 2 ln 2 - 1 |
| OP-119 | research/oportunidades/OP-119-rota-22-prova-lim-omega-c-2n-n-pi-n-3-2-mas-o-item-7-do-prop.md | 0f8c7750d9d44726bd4e3466e7a3a933da908f8f979ff682e34033a2526d8a85 | a oportunidade de origem, com criterio de morte e a busca de duplicata que a secao 1 corrige |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | b274433a52faf0287502589110bd62195d53d41f9213a58994ff5616600b31e6 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 23f69c66722dd48d5975bbafaa75b65d025ebcdee570c502ff45e44519853734 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | e4a3bcc33b141fed052591eee9fa92c9c51e83b395a6568c05db92837581d9f4 | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | e2d66730edf54ef9185202e6aa46b9d3a3ffc1d22dd5f70ba75e28917caea0f1 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | bda68d6995a32d8af2aef074bed80ca0511d4bb70dbaf75500b43624fa8f1f46 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 4f9f9dfd6a6da2c085c98371cd6ff4dcaabbe09b7d75030c6ec4df9cc62eaf49 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |

## Exclusoes

| caminho | motivo |
|---|---|
| C-093 | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via obsidian/brain/REGISTRY.md (entidade-nucleo) |
| research/migracao/propriedade.md | removido do plano automatico: 181.935 B (18,2% do teto) por rota dupla (OP-103 confirmada viva); irrelevante para esta medicao. O teto NAO foi o motivo - ver Instrucoes secao 11 |
| research/evidencias/omega-central-binomial.c | nao congelavel: metadado em comentario // research-meta, parseMarkdownFile devolve null, caminho fora de obsidian/. OP-141 confirmada viva. Excecao nominal de execucao concedida na secao 12, com sha256 e42398207225fd7bccc5e53dc2396dbf11ce19e6a6a4212bb77766e09e83938f para o executor conferir |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/outputs/csv/kummer_central_valuation_sum.csv | 1.023.344 B: sozinho estoura o teto de 1.000.000 B. Escala maxima n=20.000, sem coluna de modelo 3/2; o que dele importa esta medido na secao 6 |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/paper_kummercarries.pdf | 2.168.581 B, binario; montar-contexto.js recusa nao-UTF-8 (INVALID_TEXT). O .tex que o gera esta no bundle; divergencia entre os dois e limite declarado na secao 6 |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/23_Rota_Teorema_Densidade_Nula_Squarefree_Kummer.md | outro objeto (C-094); o item em disputa e o 7 |
| research/linhagens/prp/PRP-propostas-arquivadas-p-012-kummer-carries-fatoracao-bipartida-proposta.md | fase validada em propriedade.md; lado autoritativo e obsidian/. O original esta no bundle; incluir os dois seria dual-write |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/evidencias/externas/MED-C093-omega-central-2ln2.md | C-093 | alvo_entidade | Medição — `Ω(C(2n,n))/π(n)` até `n = 10⁸`: a metade assintótica da Rota 22 é falsa |
| research/oportunidades/OP-119-rota-22-prova-lim-omega-c-2n-n-pi-n-3-2-mas-o-item-7-do-prop.md | C-093 | titulo | OP-119 — Rota 22 prova lim Omega(C(2n,n))/pi(n) = 3/2 mas o item 7 do proprio C-093 diz 2  |
