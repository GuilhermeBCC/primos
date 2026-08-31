---
id: STV-direcoes
tipo_documento: operacao.roadmap
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/pesquisa/direcoes.md`
> - **digest da origem:** `82aa5e981a755170…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** documento processual/de governança — não carrega afirmação científica testável; classificação aqui é só para consistência de schema

---
# Backlog de direcoes — STV

Mantido pelo diretor nos ciclos ociosos. **Nada aqui e briefing oficial nem
proposta.** Rascunho aqui NAO conta no teto de exploracao.

> ⚠️ **A agenda deste lab e do `../SCHEDULER_PESQUISA.md`, nao deste arquivo.**
> O diretor do loop nao inventa agenda para o `STV` (ver regra de convivencia em
> `pesquisa/estado.md`). O que entra aqui sao candidatos que ja correspondem a
> um item da "Fila atual" do scheduler, ou **ferramentas** que protegem o
> trabalho — nunca uma linha de pesquisa nova por conta propria.

> **Origem desta primeira leva (2026-07-26):** revisao externa feita a pedido do
> dono, a partir de `../README.md`, `../SCHEDULER_PESQUISA.md`, `../LOG_PESQUISA.md`
> e das listas de `red_team/`, `teorias/` e `referencias/`. Nenhum experimento
> rodado.

## Candidatos a briefing/proposta

### D-001. O gate de tautologia NAO RODA na classe de formula que mais importa aqui ⭐ ferramenta

**Classe: ferramenta/metodologia** (nao e hipotese cientifica; nao consome
exploracao). **Custo: baixo.** **Prioridade: alta** — protege todo o resto.

O `AGENTS.md` §44 manda avaliar a formula em `p` **nao-primo** e mata como
tautologica se ela continuar valendo. Isso funciona para polinomio puro — foi
assim que o `c₇` caiu.

**Mas a formula central viva deste lab nao pode ser avaliada assim:**

```
S_512(p) = p³ − 54p² + 866p − 3579 + 12u(p−19) + 15T₅
```

`u` vem de `p = a² + b²` e `T₅` e um momento de Frobenius: **nenhum dos dois
esta definido em `p` composto, negativo ou zero.** O gate, como escrito, nao tem
onde pisar exatamente na classe de formula onde o lab ja perdeu um R3.

**Proposta de generalizacao — randomizacao do ingrediente aritmetico.** E o
controle *shuffle* do §27 aplicado ao termo aritmetico em vez de aos dados:

1. substituir `u` por valor aleatorio com a **mesma distribuicao marginal**
   (`u` tem estatistica conhecida a partir de `p = a² + b²`), mantendo a parte
   polinomial intacta;
2. reajustar e medir a qualidade do ajuste;
3. repetir com `T₅` randomizado, e com ambos.

**Leitura:** se a formula continua ajustando bem com o ingrediente aritmetico
randomizado, entao **ele nao carrega conteudo** — a parte polinomial faz todo o
trabalho, e voce tem uma tautologia disfarcada de formula aritmetica. Se o
ajuste desaba, o ingrediente e essencial e a formula sobrevive ao gate.

**Por que isto e o buraco que o `c₇` explorou:** o `detector_tautologia_polinomial.js`
pega *polinomio puro*. Uma formula "polinomio + termo aritmetico decorativo"
passa nele e falha aqui. `S_512` contem `u` e `T₅` genuinamente aritmeticos —
espera-se que **passe** — mas hoje isso e expectativa, nao teste.

**Ligacao com a fila do scheduler:** itens 1 e 2 ("normalizacao global
`S_512 → c₃(Γ) → K₅(P_p)`" e "revisar se `S_512` pode ser promovido com menos
dependencias beta"). Este gate e pre-requisito honesto para qualquer promocao
de `S_512`.

**Reuso:** se funcionar, vira ferramenta de projeto — candidata a virar §44.b no
`AGENTS.md`, cobrindo formulas que nao podem ser avaliadas fora do dominio.

---

### D-002. `S_512` como primeira proposta pre-registrada do lab (`STV-P-001`)

**Classe provavel: D2** (aperta o status de um resultado ja existente).
**Custo: medio.** **Depende de D-001.**

O item mais maduro da fila do scheduler para virar pre-registro. `S_512` esta
validada computacionalmente e red-teamada, travada em "beta ate derivacao formal
publicavel". Uma proposta `STV-P-001` pre-registraria **exatamente o que faltaria
para promove-la**, com criterios escritos por revisor adversarial em contexto
limpo — que e o que o lab ainda nao tem para essa camada.

**Cautela obrigatoria, nao opcional:** por ser formula fechada sobre quantidade
aritmetica, cai direto no Artigo 3.4 (§44). A proposta **deve** declarar como a
formula se distingue de identidade formal e passar tanto pelo
`validacoes/detector_tautologia_polinomial.js` quanto pelo teste de D-001. Foi
essa exata classe de erro que custou o R3 do `c₇`, com **5 predicoes cegas
out-of-sample e erro zero**.

**Nao confundir com desbloqueio de `c₆`/`W₃`:** aquilo continua travado pelos
gates de `teorias/preparacao_c6_w3_bloqueada.md` e o diretor do loop nao pode
desbloquear.

### D-003. Os 27 primos que ja estao em disco e nunca entraram em nenhum ajuste ⭐

**Classe provavel: D3** (pode refutar a decomposicao inteira de `c₄(Γ_e)` num
teste unico). **Custo: baixo** — avaliacao polinomial sobre 38 linhas de CSV,
zero enumeracao orbital. **Bloqueado ate** o grau 7 fechar (`R_ge7 → 0`).
**Registrado em 2026-08-01, ciclo ocioso do diretor.**

**O achado, com as fontes (§43).** A trilha `S1-245`–`S1-296` do scheduler
decompoe `M4` (o numerador de `c₄(Γ_e)`) em blocos fechados `B2`…`B6` por grau,
ajustando cada orbita contra uma biblioteca fixa de familias baseline. Toda essa
derivacao — treino **e** holdout — usa os primos `p ∈ {13,17,29,37,41,53}`
(`teorias/diagnostico_setimas_tamanho48_c4_gamma_v1.md`, secao "Predicao"; mesmo
conjunto em `S1-265`, `S1-276`, `S1-278`, `S1-281`, `S1-283`, `S1-288`–`S1-292`).

Mas a tabela bruta tem mais do que isso. Em
`resultados/tabela_bruta_c4_gamma_k6.csv` (38 linhas de dados, `p` de 5 a 401),
a coluna `c4_gamma_edge_01` vale **0 em 11 primos** — `p ∈ {5, 13, 17, 29, 37,
41, 53, 61, 73, 89, 101}` — e e nao-nula nos outros **27** (`p=97` e o primeiro,
`c₄ = 70`). E `validacoes/auditoria_prefixo_quintico_c4_gamma.py` define
`m4 = SCALE_M4 * c4` com `SCALE_M4 = 24·2¹⁴ = 393216`, logo `M4 = 0` exatamente
onde `c₄ = 0`.

**Os seis primos de treino+holdout da derivacao orbital inteira estao todos
dentro do conjunto onde o alvo agregado e identicamente zero.** Os 27 primos onde
o objeto e nao-degenerado nunca entraram em nenhum ajuste nem em nenhum holdout
orbital — e ja estao em disco.

**O que isto NAO e, para nao superestimar.** Nao e defeito das auditorias de
prefixo: `S1-253`/`S1-261`/`S1-272` rodam sobre as 38 linhas
(`linhas=38` em `resultados/auditoria_prefixo_quintico_c4_gamma.txt`), entao o
residuo **agregado** ja e avaliado fora do regime degenerado. O vao e no nivel
**orbital**, onde as formulas de familia foram escolhidas. Tambem nao e alegacao
de erro: os valores por orbita sao nao-nulos mesmo quando a soma e zero, logo os
ajustes sao genuinamente restringidos. O ponto e de **cobertura**, nao de sinal.

**O teste, quando o grau 7 fechar.** Pre-registrar: o prefixo fechado
`P_total(p, u_p)` reproduz `M4 = 393216·c4_gamma_edge_01` **exatamente**, em
inteiros, nos 27 primos com `c₄ ≠ 0` (`p = 97…401`)? Nenhum deles participou da
escolha de familia de nenhuma orbita. E o unico teste disponivel hoje que separa
*"a decomposicao e uma identidade"* de *"a decomposicao e um ajuste em 6 pontos
onde o alvo e zero"* — e ele custa uma passada de aritmetica.

**Fraqueza que o diretor levanta contra a propria ideia** (pre-mortem, Passo 5.3):
o teste pode ser **vacuamente forte**. Se os blocos `B_k` forem identidades
algebricas derivadas termo a termo (e boa parte deles e: `S1-250`, `S1-260`,
`S1-271` fecham por soma de orbitas, nao por regressao), acertar em `p=97…401` e
consequencia da algebra, nao evidencia sobre `c₄(Γ_e)`. A proposta tem de separar,
orbita a orbita, **o que foi derivado** do **o que foi ajustado contra a
biblioteca baseline** — e so as ajustadas contam como teste. As `35`
`SEM_AJUSTE_BASELINE` do grau 7 (`S1-292`) sao o marcador honesto disso.

**Cautelas herdadas, todas aplicaveis:**
- **§44 / `LT-003`** — `P_total` contem `u_p`, ingrediente aritmetico: **nao** e
  avaliavel em `p` composto/negativo/zero. O gate de tautologia como escrito nao
  tem onde pisar; e exatamente o vao que a `D-001` deste arquivo propoe fechar.
  Foi essa classe de erro que custou o R3 do `c₇` (R-13).
- **`LT-007`** — contar features contra pontos **antes** de olhar residuo: 5
  primos de treino por familia, biblioteca de ~6 familias, ~100 orbitas por grau.
- **`LT-014`** — o `PASSOU` de cada auditoria cobre so a quantidade que entra na
  assercao; escrever uma linha por elo, com a faixa de cada um.
- **`OP-034`** — nao reabrir o que o scheduler ja fez; conferir a tabela de
  tarefas antes de qualquer despacho.

**Ligacao com a fila do scheduler:** hoje **nenhuma direta** — a "Fila atual
priorizada" esta nos itens do red team de `p=41` (`S1-296`, READY) e adia o
subtotal setimo. Pela regra de convivencia, o loop **nao pode** emitir briefing
sobre isto agora. O momento natural e quando o item 3 da fila (`"adiar subtotal
setimo ate explicar se a falha e artefato"`) fechar: ai o grau 7 tem subtotal e a
decomposicao esta completa. Ate la isto fica aqui, como backlog, sem consumir
nada. Registrado tambem em `obsidian/brain/ROADMAP.md` como `OP-043` — quem
decide se vale e o curador, nao o diretor.

**[+2026-08-04 — atualizacao de estado, §43: clarificacao, nao reescrita. O
pre-requisito desta `D-003` NAO chegou; ele foi refutado.]** O texto acima
condiciona o teste a `R_ge7 → 0`. Entre 01/ago e 04/ago o scheduler avancou de
`S1-296` para `S1-311` e o grau 7 **nao fechou**: `S1-298`/`S1-299` estabeleceram
`grau7+grau8 ≡ 0 (mod p−5)` nos mesmos seis primos `{13,17,29,37,41,53}`
(`validacoes/auditoria_cancelamento_grau7_grau8_multi_primos.py`), `S1-302`
**refutou** o fechamento uniforme na primeira extensao (`p=61`: `e7_res=40`,
`e8_res=0`, `e7+e8_res=40 mod 56`, `d4_ok=True`), `S1-303` (P0) **confirmou** o
contraexemplo (`direct_pattern_match=True`, `previous_csv_mismatches=[]`) e
`S1-304` reproduziu a falha em `p=73` (`40 mod 68`) e `p=89` (`60 mod 84`).
`S1-308` esta `PIVOT`, `S1-309` reprovou cinco agrupamentos em `29/29` linhas.

**Leitura conservadora, e ela e contra esta propria `D-003`:** o criterio de
morte (a) que o diretor escreveu em 01/ago — *"encerrada se o grau 7 nao
fechar"* — esta satisfeito ao pe da letra. A `D-003` **como enunciada** esta
morta; nao ha prefixo fechado `P_total` para avaliar nos 27 primos, porque a
decomposicao nao fechou.

**O que sobrevive, e ficou mais forte, nao mais fraco:**

- `p=61`, `73` e `89` sao **tambem degenerados** (`c4_gamma_edge_01 = 0`), logo a
  refutacao de `S1-302`–`S1-304` aconteceu **ainda dentro** do estrato onde o alvo
  e zero — nao e o teste que a `D-003` propunha, e sim mais evidencia de que a
  rota foi construida inteira dentro dele;
- o unico ponto nao-degenerado ja tocado, `p=97` (`c4=70`), **tambem reprovou**:
  `S1-306` mediu `2^14·N_all_positive − |D4|` com residuo `8 mod 92`
  (`N_all_positive=1680`), e o proprio scheduler concluiu *"produto global falha
  quando `c4>0`"*;
- `S1-307` fixou um gate novo — *"todo agregado candidato deve sobreviver a
  `p=61,73,89,97` e declarar dependencia de `|D4|`/`c4(Gamma_e)`"* — que e, sem
  cita-la, **o principio desta `D-003`**, alcancado de forma independente pelo
  lado do scheduler tres dias depois. Convergencia, nao coincidencia: e o sinal
  de que a observacao de cobertura estava certa.

**Consequencia pratica:** nao redespachar esta `D-003` na forma atual. Se a
decomposicao de `c4(Gamma_e)` for retomada por outra rota, o que se reaproveita e
o **criterio de cobertura** (nenhum ajuste pode ser lido sem tocar os primos com
`c4 ≠ 0`), nao o teste especifico. `OP-043` atualizada no `ROADMAP.md` com esta
evidencia; a estrutura abstrata foi promovida a `LT-021`.

## Observacoes de acompanhamento

- **2026-07-26** — lab inscrito no loop (`STV`) com regra de convivencia
  explicita: o `SCHEDULER_PESQUISA.md` manda na agenda, o loop manda no rito de
  promocao. Contadores comecam em zero (o historico de 178 validacoes, 7 red
  teams e 1 claim promovido e anterior ao protocolo). Nenhuma tarefa delegada.

- **2026-08-01** — **verificado antes de gastar, como o ciclo de 29/jul pediu.**
  A saida (b) recomendada em `estado.md` condicionava o proximo ciclo a conferir
  se `S1-248` continuava `READY`. **Nao continua: esta `DONE`**, e o scheduler
  avancou de `S1-248` para `S1-296` (48 tarefas entre 29/jul e 01/ago) — fechou
  os blocos `B3`, `B4`, `B5`, `B6` de `c₄(Γ_e)` e esta no diagnostico do grau 7,
  com uma anomalia aberta em `p=41` (residuo `24 mod 36` nas orbitas
  sem-baseline, `S1-295`). A condicao da saida (b) esta satisfeita ao pe da
  letra: **ciclo ocioso**, sem briefing, sem competir na agenda. A contribuicao
  deste ciclo e a `D-003` acima.

- **2026-08-04** — **verificado antes de gastar, de novo.** O ciclo de 01/ago
  condicionou o proximo a duas coisas: (i) reler a "Fila atual priorizada" do
  scheduler; (ii) se o subtotal setimo tivesse fechado, a `D-003` viraria
  candidata a briefing/pre-parecer; se nao, ocioso com throttle. **Verificado:
  nao fechou — foi refutado** (`S1-302`/`S1-303`/`S1-304`; detalhe no bloco de
  04/ago da `D-003`). O scheduler avancou de `S1-296` para `S1-311` (**15
  tarefas**) e esta em `S1-311` `READY` ("testar graus/caudas com gate completo
  apos falha por `negs` simples"), com `S1-308` marcada `PIVOT`. O throttle **nao**
  se aplica: a ultima contribuicao ociosa foi ha 3 dias e o estado mudou
  materialmente. **Logo: ciclo ocioso de novo, sem briefing.** As contribuicoes
  deste ciclo sao (a) o bloco de atualizacao da `D-003`, que a declara morta na
  forma enunciada e preserva o que sobrevive; (b) `LT-021` em
  `_governanca/LICOES-TRANSFERIVEIS.md`; (c) `OP-043` atualizada e `OP-052`
  registrada no `ROADMAP.md`; (d) o refresh do resumo de fila no `LOG_PESQUISA.md`,
  que estava em 29/jul e ja mandou um ciclo do loop para linha fechada uma vez.
  **Nao emiti briefing** e **nao rodei nada** — os itens 1 e 2 da fila do
  scheduler estao sendo executados pelo proprio lab, e os itens 3-5 sao os
  bloqueios de `c₆`/`W₃`.

- **Ressalva de linguagem (01/ago), §43 — clarificacao, nao reescrita.** A ultima
  frase da secao "Levantamentos bibliograficos" abaixo ainda manda formular como
  *"sem precedente direto localizado"*. Isso **deixou de valer para a cadeia
  `c₅`/`S_512`/`K₅`** desde 27/jul: ha precedente interno direto, o claim
  **C-075** (ver `LOG_PESQUISA.md` itens 6 e 9). O bloqueio de OCR das quatro
  fontes externas continua real; o que caiu foi a conclusao de originalidade que
  se tirava dele para aquela cadeia.

## Levantamentos bibliograficos

Bloqueio herdado do scheduler, ainda aberto: **quatro fontes primarias fortes
sem OCR pesquisavel** — Parnami–Agrawal–Rajwade 1982, Katre–Rajwade 1985 e 1987,
Carlitz 1956. Paginas PNG ja extraidas; falta OCR/transcricao seletiva. Enquanto
isso, a formulacao obrigatoria continua sendo *"formula do lab validada
computacionalmente e sem precedente direto localizado"* (§17).
