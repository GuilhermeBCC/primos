# Lições transferíveis entre labs

**Leitura obrigatória do diretor a cada despertar.** Este arquivo existe porque
os labs não liam uns aos outros: o `IPR` resolveu, uma semana antes, exatamente
o problema de desenho que matou o `MER-P-004` — e nenhum dos dois soube.

Aqui ficam **restrições e métodos**, não ideias. Ideias vão para
`DIRECOES-TRANSVERSAIS.md`.

Formato conforme `AGENTS.md` §15 (Transferência Entre Frentes): toda lição
declara a **estrutura abstrata** — porque é ela que transfere, não o caso.
*Analogia não é prova; toda transferência gera hipótese testável.*

---

## Índice — 21 lições, agrupadas por armadilha

> **Acrescentado em 2026-08-05** (passe de consolidação do `IPR`). Este arquivo é
> **leitura obrigatória a cada despertar** e chegou a 1094 linhas: é o maior custo
> de contexto recorrente do loop inteiro, maior que qualquer arquivo de lab. O
> índice existe para que o diretor **localize** a lição relevante ao que vai
> despachar e leia o corpo dela, em vez de varrer o arquivo — ou, pior, de pular a
> leitura e reencenar o erro. **Nada foi removido nem reescrito.**
>
> **Verificação de duplicação feita neste passe, e o resultado é "não fundir":**
> `LT-011` × `LT-018` (a segunda declara explicitamente que é defeito de
> **rotulagem**, não do **estimador do centro**, e cita a primeira), `LT-002` ×
> `LT-016` (a segunda é a ressalva de execução da primeira, citada por nome no
> `IPR`), `LT-003` × `LT-019` (a segunda é um domínio específico, com custo próprio
> de outro lab) e `LT-001` × `LT-007` (evidência × contagem de graus de liberdade).
> Fundir qualquer par destes apagaria um custo real medido. A única fusão legítima
> já foi feita: `LT-004` → `LT-002`, em 03/ago.

| id | a regra em uma linha | origem |
|---|---|:--:|
| **Nulo, e o que conta como evidência contra ele** ||
| `LT-001` ⭐ | ajuste bom não é evidência — o teste é a nula | `MER` |
| `LT-002` ⭐ | condicione o nulo a tudo que ele consegue casar; meça o resíduo | `IPR` |
| `LT-011` ⭐ | razão contra a **média** de um nulo assimétrico está enviesada por construção | `IPR` |
| `LT-012` ⭐ | triagem: ponha o **ensemble** no lugar do objeto real e veja se ainda separa | `IPR` |
| `LT-013` ⭐ | célula de controle se **constrói**; recortar o domínio não a produz | `IPR` |
| `LT-015` ⭐ | variável nomeada como mecanismo tem de **ordenar** o efeito — dois extremos não a elegem | `IPR` |
| `LT-016` ⭐ | nulo que ganha **uma** restrição ganha várias — declare o que ela arrasta junto | `IPR` |
| **O objeto medido não é o objeto que você pensa medir** ||
| `LT-003` ⭐ | erro semântico é invisível a controle estatístico | `STV` |
| `LT-010` ⭐ | contraste medido numa ordem não se estende à seguinte — declare em que `k` mediu | `IPR` |
| `LT-018` ⭐ | limiar constante só é honesto se o **valor neutro** for constante | `SCH` |
| `LT-019` ⭐ | medida fora do **domínio** em que a cota é enunciada não é evidência sobre a cota | `CTB` |
| `LT-021` ⭐ | imprima a distribuição do **ingrediente**: regularidade em estrato degenerado é identidade | `STV` |
| **Pré-registro, asserção e o que o "PASSOU" cobre** ||
| `LT-005` | red team que falha é **resultado** — não reciclar a métrica | `STV` |
| `LT-007` ⭐ | ajuste saturado não é fórmula — conte features contra pontos | `STV` |
| `LT-014` ⭐ | `N/N PASS` cobre só o que entra na **asserção**; variável calculada e não testada vale zero | `STV` |
| `LT-017` ⭐ | o **orçamento de amostragem** é parâmetro livre do pré-registro — declare-o | `IPR` |
| **Higiene de execução, nomes e registro** ||
| `LT-006` | nome de métrica se confere **no código**, não na proposta | `MER` |
| `LT-008` ⭐ | precedência se busca também no `REGISTRY` interno, por **termo técnico exato** | `STV` |
| `LT-009` ⭐ | sem checkpoint por escala, timeout vira **zero** informação | `IPR` |
| `LT-020` ⭐ | `status: falhou` é um campo, não uma medida — **leia o disco** antes de acreditar | `IPR` |
| `LT-004` | *absorvida por `LT-002`* (03/ago) — cabeçalho mantido para não quebrar referências | — |

⭐ = lição que já custou uma retratação, uma proposta ou um ciclo inteiro a algum lab.

---

## LT-001. Ajuste bom não é evidência — o teste é a nula ⭐

**Origem:** `MER`, veredito de `MER-P-004` (2026-07-26).

**Estrutura abstrata:** um modelo pode ajustar quase perfeitamente **fora da
amostra**, em faixa nunca tocada, e ainda assim não dizer nada sobre o objeto —
se a relação que ele captura vale para qualquer objeto com a mesma estrutura de
primeira ordem.

**Custo real:** `R² = 0,965/0,967` na faixa limpa, out-of-sample, contra
`0,00044` do rival. Refutado porque a vantagem preditiva ficou no **percentil
45,9** das réplicas de paridade — abaixo da mediana. Consumiu 2 tentativas do
Artigo 6.3 e a única faixa limpa do lab.

**Frentes candidatas:** todas. Qualquer lab que reporte `R²`, correlação ou erro
preditivo como evidência.

**Teste mínimo:** a estatística poderia dar o mesmo valor numa réplica nula de
mesma estrutura de primeira ordem? Se sim ou "não sei", ela não está pronta.

---

## LT-002. Condicione o nulo a tudo que ele consegue casar; meça o resíduo ⭐

**Origem:** `IPR`, construção e encerramento da linha do déficit δ
(Exp04–Exp09; `N-008`, 2026-08-03), com fechamento independente no `SCH/N-001`.

**Estrutura abstrata:** é um **gerador de testes honestos** — a resposta direta
à LT-001. Ele pode revelar resíduo ou fechar a linha; "poder discriminante por
construção" não significa que o objeto real será separado.

> Escolha um nulo que absorva a estrutura de primeira ordem do objeto. Meça
> `real / ⟨nulo⟩` e calibre o valor neutro com null-como-real (`LT-012`). Se o
> real cair dentro da distribuição condicionada, isso é fechamento legítimo,
> não falha do teste.

**Correção incorporada no passe de 03/ago.** O exemplo original desta lição
citava o contraste baixo-`k` Paley–TCG como se o `δ` já discriminasse a causa.
A sequência posterior mostrou que o contraste dependia de `k` (`LT-010`), e a
`N-008` encerrou a própria linha: no alvo de mistura convergido, o booleano
`tcgDentroDaFaixa_k(F)` gerado por
`IPR/pesquisa/lab/scratch/B009-alvo-convergido.js` vale `true` para cada célula
`k=3,4,5`. O nulo condicionado mais forte devolveu o efeito. A lição que
sobrevive é o **método de decisão**, não a interpretação antiga do número.

**Estrutura antes registrada como `LT-004`, agora absorvida aqui:** nulo fraco
demais atribui ao objeto a primeira ordem que não preserva e pode até inverter
o sinal quando o nulo correto entra. Custo real: Exp01/Exp02 do IPR leram
"excesso" contra `G(n,p)`; Exp04, contra sequência de graus preservada, inverteu
a leitura. Fontes e números históricos permanecem no `IPR/LOG_PESQUISA.md`.

**Frentes candidatas e o que cada nulo deve absorver:**

| lab | o nulo absorve | resíduo mede |
|---|---|---|
| `MER` | `π(x)` **exato**, não só densidade | estrutura multiplicativa pura (ver `MER` D-005) |
| `STV` | regularidade de Paley (regular quasirandom) | o que sobreviver — se nada sobrevive, o contraste é quase definicional |
| qualquer | a estrutura de 1ª ordem óbvia | o que sobra |

**Risco de falsa analogia:** se o nulo absorver **demais**, a razão vira 1 por
construção e o teste perde poder. O nulo tem de casar o que é trivialmente
comum, não o que está em disputa.

**[+02/ago, `SCH` / `N-001` — a receita entregando pelo lado do FECHAMENTO, que é o desfecho
que ninguém celebra e é metade do valor dela.]** Até aqui a `LT-002` só tinha casos em que o
resíduo **existia** (o `δ` do `IPR`). O `SCH` rodou a receita inteira num único ciclo de
bootstrap e o resíduo deu **zero**, limpo: nulo que preserva a decomposição CM (classe
inerte/split, `a_p=0` nos inertes, vínculo de norma) e randomiza **só** a escolha aritmética
do `π` primário / `χ₆` devolve `ratio_real` dentro de `⟨ratio_null⟩ ± 2σ` em **7/7**
discriminantes, maior desvio `0.62σ`. Isso **encerrou a linha em um ciclo** em vez de gerar
três — é ganho, não fracasso. Duas notas de método, ambas reaproveitáveis:

- **o nulo declarou o que arrasta junto, e isso mudou o que era legítimo medir** (`LT-016`):
  preservar `|a_p|` fixa a paridade de `N_p` (densidade `0.667074` idêntica no real e no nulo)
  e **qualquer** estatística que dependa só de `a_p²` — medido, idêntico até 6 casas. Um teste
  com `q=2` sob esse nulo seria **vazio por construção**. Enumerar isso antes de ler o
  observável é o que separa "o nulo devolveu o efeito" de "o nulo era o efeito";
- **quando existe predição de zero parâmetro, ela vale mais que o nulo** — e as duas juntas
  fecham a porta. O `SCH` derivou `excesso₊ = q(3q−4)/(2(q−1)²)` e `excesso₋ = q(q+2)/(2(q²−1))`
  por contagem exata de classes de conjugação, conferiu **por enumeração exaustiva do grupo**
  em `q ∈ {5,7,11,13}` (concordância a `1e−12`), e bateu com o medido em **87/87** pares
  `(D,q)`. Nulo diz *"não sobra nada"*; predição de zero parâmetro diz *"e o que há é isto,
  exatamente"*. A segunda é falsificável de um jeito que a primeira não é.

**Onde isto se aplica já:** qualquer lab cuja estrutura tenha **teoria de grupos por trás**
(`STV` — imagem de Galois, órbitas; `IPR` — grafos vértice-transitivos). Se a contagem exata
é derivável, derive-a **antes** de rodar: ela é ao mesmo tempo o nulo mais forte possível e o
teste de sanidade do seu motor.

---

## LT-003. Erro semântico é invisível a controle estatístico ⭐

**Origem:** `STV`, retratação R-13 do `c₇` (2026-06-06, registrada 20/jul) —
origem do `AGENTS.md` §44.

**Estrutura abstrata:** quando o objeto medido **não é** o objeto que se pensa
estar medindo, os dados batem perfeitamente — não por ruído, mas porque a
identidade é real e vazia. **Nenhum controle de §27–§33 detecta isso**, porque
não há artefato estatístico: há erro de referência.

**Custo real:** declarado R3 com **erro absoluto zero em 35 primos, incluindo 5
predições cegas out-of-sample**, e redução LLL em inteiros exatos. A quantidade
medida era `T[0] = (p−2)(p−3)(p−4)(p−5)(p−6)`, não `c₅(Γ)`. Um R3 retratado e
~6 semanas perdidas porque o lab foi arquivado no mesmo período.

**Frentes candidatas:** qualquer uma que produza fórmula fechada alegando
conteúdo aritmético — `STV`, `p007_lei_parabolica_r3`, `generalizacao_ruido_central`.

**Teste mínimo:** avaliar a fórmula fora do domínio (`p` não-primo, negativo,
zero). Se continuar valendo, é identidade formal → R0.
**Vão conhecido:** fórmulas contendo ingrediente aritmético (`u`, `T₅`, Legendre)
não podem ser avaliadas fora do domínio — ver `DIRECOES-TRANSVERSAIS.md` T-001
para a generalização proposta.

**[+02/ago, `SCH` / `N-001` item 1 — a variante barata do mesmo defeito: o objeto errado
entra pelo RÓTULO, e a correção já estava no lab.]** O erro semântico nem sempre exige uma
fórmula sutil: basta uma tabela de constantes mal preenchida. Em
`codigo/conjectura_ressonador.js`, 3 das 8 curvas que produzem a manchete do lab estão
rotuladas com o discriminante errado — `−11` é na verdade **`−27`**, `−19` é **`−28`**, e
`−43` **não é curva CM nenhuma** (`+y` perdido ao converter `y²+y = x³−7370x+243528` para
forma curta). Nenhum controle estatístico pega isso, pelo motivo de sempre: os números estão
certos, só não são do objeto que o rótulo anuncia.

**O mecanismo novo, e é ele que transfere: correção órfã.** A correção **já existia dentro do
próprio lab** — `codigo/correcao_e_funcao_L.js`, linhas 6-17, abre com *"as curvas para disc
−11, −19, −43 estavam ERRADAS"* e dá a lista canônica. Alguém achou o erro, escreveu a
correção **num arquivo novo**, e o script que gera o número citado nunca foi tocado. O
conhecimento corretivo ficou órfão: existe, está certo, e não alcança o artefato que importa.
Isso é estruturalmente diferente de "ninguém sabia" e exige um teste diferente.

**Teste mínimo, e ele é de arqueologia, não de estatística:** antes de citar um número, abra
**o script que o produziu** e `grep` no resto do lab por correções/avisos que mencionem o
mesmo objeto (`ERRAD`, `corrig`, `deprecat`, `obsolet`, o nome da constante). Um lab com
histórico longo acumula correções que nunca foram propagadas — e a manchete costuma vir do
arquivo antigo, porque é o que ficou famoso.

**Custo real:** zero neste ciclo, porque a `N-001` refez tudo nas 7 curvas canônicas de classe
1 com `j` conferido contra os valores tabelados, antes de medir qualquer coisa. O custo **não
pago** é o que assusta: a manchete agregada "8 discriminantes" está no preprint do lab, e 3/8
dela são de objetos não declarados. Registrado como `OP-048`.

**Frentes candidatas:** todo lab com `codigo/` anterior à inscrição no loop — `SCH`, `STV`,
`MER`. Quanto mais antigo o script famoso, maior a chance de a correção morar noutro arquivo.

---

## LT-004. Absorvida por `LT-002` — ponte histórica

A estrutura abstrata, o custo do IPR/Exp04 e a pergunta *"aleatório preservando
o quê?"* foram fundidos em `LT-002` no passe de consolidação de 2026-08-03.
Este cabeçalho permanece para não quebrar referências históricas; não é uma
segunda regra.

---

## LT-005. Red team que falha é resultado — não reciclar a métrica

**Origem:** `STV`, anomalia mod 7 na camada `T₅`.

**Estrutura abstrata:** quando um red team mostra que um efeito não supera o
shuffle, a métrica fica **queimada como evidência positiva** para aquela
hipótese. Continuar usando-a por ser a que existe é confirmation bias com passo
extra.

**Consequência operacional no `STV`:** se a anomalia mod 7 seguir como
motivação, exige-se uma métrica **não-`T₅`** — está na fila do
`SCHEDULER_PESQUISA.md` como item 4.

**Frentes candidatas:** todas. Item obrigatório do "O que NÃO fazer" de cada lab.

---

## LT-006. Nome de métrica se confere no código, não na proposta

**Origem:** `MER`, defeitos D4/B4 de `MER-P-001` e `MER-P-002`.

**Estrutura abstrata:** critério pré-registrado que referencia uma métrica que
nenhum script emite é **inexequível** — o veredito nem roda. Duas propostas
foram penalizadas por isso.

**Custo real:** o revisor de `MER-P-002` teve de corrigir `erroFloatMaximo` para
`maxErroRelFloat` lendo o fonte de `pesquisa-oraculo-exato.js`.

**Teste mínimo:** antes de escrever qualquer bloco de critérios, `grep` no código
os nomes exatos emitidos. Vale para o diretor (ao propor) e para o revisor (ao
calibrar).

---

## LT-007. Ajuste saturado não é fórmula — conte features contra pontos ⭐

**Origem:** `STV`, dossiê de `c₆` (`sato_tate_vertical_cliques/DOSSIE_C6.md`).

**Estrutura abstrata:** um ajuste com **tantas features quanto pontos de dados**
tem resíduo ≈ 0 **por construção** — é álgebra linear, não evidência. Quaisquer
`n` vetores linearmente independentes geram `R^n`. A frase "ajuste perfeito,
confirmando que X é combinação linear de Y" é o que um sistema saturado *sempre*
diz; ele não pode dizer outra coisa.

**Custo real:** a "fórmula exata" de `W₃(p)` foi declarada **R3 confirmada por
cinco agentes de IA diferentes**. Ela é *perfect fit at **step 34*** de uma
seleção stepwise sobre 17 conjuntos ₃F₂ — contra um dataset de **34 primos**. O
relatório menciona `out-of-sample`, `holdout` e `cross-validation` **zero**
vezes. O lab vizinho já havia medido o desfecho: fits de 7 e 15 features
"exatos" em 10 primos explodiram para erro de teste **271.1 e 321.2** fora da
amostra.

**Teste mínimo, antes de olhar qualquer resíduo:**
`n_features` vs `n_pontos_de_treino`. Se a razão passar de ~1/4, o resíduo não
informa nada. Ajuste em ≤ ½ dos dados e **preveja o resto**.

**Frentes candidatas:** toda regressão, LLL, busca orbital, stepwise ou seleção
de features — `STV`/`exploratorio_c6`, `IPR` (β-model), `generalizacao_ruido_central`.

**Relação com as outras lições:** é a **terceira** classe de falso positivo do
projeto, distinta das duas já registradas —

| classe | pega por | não pega por |
|---|---|---|
| artefato estatístico (LT-001, LT-004) | nulas, shuffle/jitter | ajuste |
| erro semântico (LT-003) | auditoria de referência (§44) | nenhum controle estatístico |
| **saturação de ajuste (LT-007)** | **contagem de features vs pontos** | out-of-sample *se o holdout também for usado na seleção* |

**Risco de falsa analogia:** ajuste saturado ≠ erro semântico. No `c₇` o objeto
medido estava errado; aqui o objeto pode estar certo e a evidência é que é vazia.
São defeitos diferentes e exigem correções diferentes.

## LT-008. Busca de precedência só na literatura externa não basta — o REGISTRY interno é precedência também ⭐

**Origem:** `STV`, portão do brain de um ciclo do diretor (2026-07-27) — achado
registrado em `pesquisa/estado.md` do lab e `obsidian/brain/ROADMAP.md` `OP-034`.

**Estrutura abstrata:** "sem precedente localizado" quase sempre significa
"sem precedente **externo** localizado" — a busca bibliográfica olha para fora
do projeto, mas o projeto em si tem múltiplos labs e um acervo arquivado
(`labs_archive/`) que também produzem claims. Um resultado pode já estar
**confirmado dentro do próprio `REGISTRY`**, sob outro nome, outra notação,
outro lab — e nenhuma auditoria de literatura externa vai achar isso, porque
não é isso que ela procura.

**Custo real:** o lab `STV` tratou sua cadeia `S_512 → c₃(Γ) → K₅(P_p)` como
"🟡 beta, sem precedente" por ~2 meses (`S1-146`–`S1-227`, dezenas de itens de
fila: red teams, provas de incidência, buscas em Katre-Rajwade/Dickson/Carlitz).
A fórmula já era o claim **C-075**, confirmado ✅ havia 2 meses num lab
arquivado (`ramsey_paley_clique`) — mesmas constantes, mesma construção via
traço de Frobenius. O trabalho computacional do `STV` continua correto; só a
alegação de originalidade estava errada, porque a busca de precedência nunca
consultou o `REGISTRY.md` do próprio projeto, só literatura externa.

**Frentes candidatas:** qualquer lab que declare "sem precedente direto
localizado" (§17) sem ter feito `grep` explícito de seus objetos centrais
(fórmulas, constantes, nomes de variável) contra `REGISTRY.md` inteiro —
não só um tema pontual, mas os termos técnicos exatos (constantes numéricas,
nomes de função, estrutura algébrica).

**Teste mínimo:** antes de escrever "original" ou "sem precedente" em qualquer
proposta ou README, `grep` as constantes/termos técnicos exatos da fórmula
(não só o nome do conceito) contra `REGISTRY.md` completo — inclusive
fronteiras (`fronteiras/F-NN_*.md`) e não só `STATE.md`/`RETRACTIONS.md`.

**Risco de falsa analogia:** isto não é o mesmo defeito de LT-003 (erro
semântico — objeto medido errado) nem de LT-007 (ajuste saturado). Aqui os
dois objetos são **genuinamente o mesmo**, corretamente medidos nos dois
lados — o defeito é só não ter olhado para dentro do próprio projeto antes de
alegar ineditismo.

**[+01/ago — a mesma estrutura, agora pelo lado do ROADMAP, e ela morde no PRIMEIRO
briefing de um lab. Custo evitado: o slot de bootstrap inteiro do `SCH`.]** O portão do
brain do 1º ciclo do `SCH` achou que o "primeiro passo sugerido" herdado da inscrição
(`OP-029`) tinha **duas cláusulas** e que a primeira já estava entregue: o `REGISTRY.md`
marca `~~Hecke L-factorization~~ ✅ avançado` em `F-02`, e `C-106` (✅ 16/jul) a verifica
para secp256k1 (`p≤3000`, 221/221 inertes, 206/206 split), declarando-a **teorema
clássico**. Só o `ROADMAP` ainda a listava pendente. Executar a OP como escrita teria
gastado a exploração de bootstrap re-pesquisando claim CONFIRMADO (`AGENTS.md` §1).
**A generalização, e ela é operacional:** uma OP do `ROADMAP` é um enunciado composto e
**cada cláusula tem estado próprio** — conferir a OP "como um todo" contra o `REGISTRY`
devolve a resposta errada nos dois sentidos (`OP-018R`: ROADMAP à frente, promovia demais;
`OP-029`: ROADMAP atrás, mandava refazer). **Teste mínimo:** antes de converter uma OP em
briefing, quebre-a em cláusulas e busque **cada uma** no `REGISTRY`; a que já tem `C-NNN`
não se repete, e o que sobra é o briefing. Some a ressalva da `LT-014`: um `C-NNN` fecha a
cláusula **na faixa que ele assere**, não na faixa que o título sugere.

## LT-009. Sem checkpoint por escala, timeout vira zero informação ⭐

**Origem:** `IPR`, tarefa `T-001` do briefing `B-001` (timeout em 2026-07-27).

**Estrutura abstrata:** uma exploração varrida em escalas (n, q, faixas, seeds)
tem resultado **naturalmente incremental**, mas o código default guarda tudo em
memória e grava no fim. Nesse desenho, qualquer interrupção — timeout, kill,
crash na escala 9 de 12 — destrói também as 8 escalas que já estavam prontas e
corretas. A informação perdida não é a que faltava; é a que já existia.

Duas correções, ambas de custo desprezível:

1. **Gravar cada `(família, escala)` assim que ela termina**, em JSON de
   checkpoint no `scratch/`, antes de começar a próxima. Uma linha de código.
2. **Imprimir a estimativa de custo antes de cada escala** (número de operações
   previstas) e pular a escala que estourar o teto, registrando o motivo. É
   aritmética de uma linha, e é o que separa "a escala é cara" de "o programa
   travou".

Ordem de execução: **do barato para o caro**, sempre. Assim o teto de tempo
corta a cauda cara, não o corpo do resultado.

**Custo real:** `T-001` rodou >6h em `k=4` e entregou **zero artefato** — nem
nota, nem parcial. Consumiu 1 das 2 tentativas do Artigo 6.3 da linha e um
ciclo inteiro do lab. A causa raiz era um `O(q⁴)` herdado de código de `k=3`
(ver `IPR/LOG_PESQUISA.md`, "O que NÃO fazer" item 8), mas o **prejuízo total**
veio do desenho sem checkpoint: com ele, o mesmo timeout teria entregue as
escalas pequenas — que são justamente as que respondem "o efeito existe?".

**Frentes candidatas:** todas. Qualquer briefing que varra mais de ~3 escalas,
seeds ou faixas. O `MER` varre faixas de `x`; o `STV` varre primos `p`; o `IPR`
varre `n` e `q`. Nenhum dos três é imune.

**Teste mínimo, antes de despachar qualquer briefing de varredura:** *"se isto
for interrompido na metade, sobra alguma coisa em disco?"* Se a resposta for
não, o briefing está incompleto — e a correção custa uma frase.

**Risco de falsa analogia:** não confundir com economizar rigor. Checkpoint e
estimativa de custo cortam **escalas**, nunca o modelo nulo nem o número de
seeds — cortar o null destrói o poder discriminante que a LT-002 constrói.
Quando faltar orçamento, corte a cauda cara da varredura e **declare o corte**;
não afrouxe o controle.

## LT-010. Contraste medido numa ordem não se estende à ordem seguinte — declare em que k você mediu ⭐

**Origem:** `IPR`, nota `N-001` (B-002, 27/jul/2026) — extensão de k=3 para k=4
do déficit `δ_k = N_k/⟨N_k(null grau-preservado)⟩`.

**Estrutura abstrata:** uma estatística que compara objeto real contra nulo tende
a `1` quando o objeto é "aleatório o bastante" — mas a **velocidade** dessa
convergência depende da **ordem do observável** (tamanho da subestrutura contada,
grau do momento, comprimento da correlação), e piora rápido com ela. Um contraste
enorme medido na ordem mais baixa pode ser, em boa parte, o fato de que a ordem
mais baixa converge mais rápido — não de que o objeto seja especial.

Em números, do mesmo par de famílias, mesmo protocolo, mesma escala:

| ordem | `\|δ−1\|` do Paley em q=389 | contraste TCG-vs-Paley (q=53 vs n≈50–60) |
|---|---:|---:|
| k=3 | 3,08·10⁻⁵ | **436×** |
| k=4 | 5,56·10⁻³ (**180× maior**) | **4,6×** (÷95) |

O TCG mal se mexeu (o déficit até cresceu: `(1−δ₄)/(1−δ₃) ≈ 2,8`). Quem colapsou
o contraste foi o **denominador** — o Paley, que em k=3 dá `1,0000` e em k=4 não
dá. A frase "δ discrimina heterogeneidade aritmética, contraste de 436×" está
correta e continua valendo **em k=3**; enunciada sem o k, ela promete uma
assinatura que a ordem seguinte não entrega.

**Custo real:** nenhum ainda — pego na primeira extensão, um ciclo depois de o
contraste ter sido medido (`Exp09`, 436×) e **antes** de virar proposta,
preprint ou claim no `REGISTRY`. É o custo evitado que importa: o número 436×
já estava no `LOG_PESQUISA.md` do lab como "resultado mais forte para publicação
futura", sem qualificador de ordem.

**Frentes candidatas:**

| lab | ordem do observável | pergunta a fazer |
|---|---|---|
| `STV` | `c_k(P_p)` — a escada inteira, `c₃`…`c₆` | qualquer regularidade estabelecida em `c₃`/`c₄` foi verificada em `c₅`? A escada é o caso *paradigmático*: o observável **é** indexado pela ordem |
| `IPR` | `δ_k`, k=3,4,5 | é o caso de origem |
| `MER` | ordem do momento / da oscilação (`M₁`, `M₂`, segunda ordem) | um efeito visto na 1ª ordem sobrevive na 2ª, ou o nulo só era fácil de bater na 1ª? |

**Teste mínimo, e é barato:** antes de reportar qualquer contraste
real-vs-nulo como assinatura, **meça-o em uma ordem acima**. Se cair mais de uma
ordem de grandeza, o número original não é uma assinatura do objeto — é uma
propriedade conjunta de (objeto, ordem, escala), e **as três** entram no
enunciado.

**Risco de falsa analogia:** isto **não** diz que o contraste em k=3 estava
errado. Ele foi medido corretamente e reproduzido bit-exato. Também não é
LT-001 (ajuste sem nula) nem LT-007 (saturação): aqui a nula existe, é a certa, e
o poder discriminante é real — só é **específico da ordem**. E cuidado com a
direção da conclusão: `δ_k(Paley)` pode muito bem tender a 1 em toda ordem k
fixa quando `q → ∞` (quasialeatoriedade), e o colapso ser puro efeito de tamanho
finito. Nesse caso a lição continua valendo, com a moral trocada: o contraste
grande em k=3 e q pequeno estava medindo **taxa de convergência**, não estrutura.

**[+28/jul, evidência nova do mesmo lab — o contraste não só colapsa, ele
inverte.]** A `N-002` do `IPR` mediu a ordem seguinte (k=5) e o contraste
TCG-vs-Paley continua a série: **436× (k=3) → 4,6× (k=4) → 1,9× (k=5)**, e em
`q=101` ele **passa de 1**: `0,79×`, ou seja o déficit de K₅ do *Paley* fica
**maior** que o do TCG. A moral da lição fica mais forte, não mais fraca: um
contraste real-vs-nulo não só perde magnitude com a ordem — ele pode **trocar de
sinal de leitura**, e aí a frase "X discrimina Y" deixa de ser verdadeira mesmo
qualitativamente. Também mediu a razão consecutiva no TCG: `(1−δ₄)/(1−δ₃)` =
2,762–2,934 mas `(1−δ₅)/(1−δ₄)` = **1,795–1,901** — cada uma estável em `n`
(< 6,3 % nas 7 escalas) e **diferente da outra**, o que remove a única leitura que
dois pontos permitiam ("fator ~2,8 por nível"). *Custo real ainda zero: pego duas
ordens antes de virar proposta.*

## LT-011. Razão contra a MÉDIA de um nulo assimétrico está enviesada por construção ⭐

**Origem:** `IPR`, item 4 da nota `N-002` (28/jul/2026) — o único item da nota que
entregou um número que a própria nota se recusou a usar.

**Estrutura abstrata:** toda estatística da forma `θ = X_real / ⟨X_null⟩` supõe,
sem dizer, que **a média é um centro representativo do ensemble nulo**. Quando a
distribuição de `X_null` tem cauda pesada de um lado, a média se desloca para
aquele lado e `θ` se desloca para o outro — **mecanicamente, sem que nada tenha
acontecido com o objeto real**. O sinal medido passa a ser, em parte
indeterminada, a assimetria do nulo.

É um defeito do **estimador do centro**, não do nulo: o ensemble pode estar
perfeitamente correto, casar todas as invariantes exigidas pela LT-002, e ainda
assim produzir um `θ` enviesado. Nenhum dos controles do `AGENTS.md` §27 pega
isso — shuffle, jitter e binning testam se o *sinal* sobrevive, não se o
*denominador* é um centro honesto.

**Custo real:** `δ₄ = 0,904` e `δ₅ = 0,534` contra o ensemble circulante em
`q = 101`, com `σ/média ≈ 0,40` e assimetria **não medida**. A `N-002` §5.3
registrou a magnitude como *"suspeita de viés de assimetria"* e a excluiu da
leitura — ou seja, o item foi executado corretamente, entregou números corretos, e
**metade dele ficou inutilizável** por falta de três linhas de código.

**Frentes candidatas:** todas as que dividem por uma média de ensemble.

| lab | onde aparece | quando dói |
|---|---|---|
| `IPR` | `δ_k = N_k/⟨N_k(null)⟩` | ensembles esparsos ou de contagens raras (k alto, grafo pequeno) — é onde a cauda direita é pesada |
| `STV` | red teams contra shuffle, razões real/⟨shuffle⟩ | contagens de órbita/clique raras em `p` pequeno |
| `MER` | qualquer vantagem preditiva medida como razão contra réplicas | percentis já são a defesa certa — **manter percentil, não migrar para razão de médias** |

**Teste mínimo, e custa três linhas:** emitir, ao lado da média, a **mediana** e a
**assimetria amostral** das réplicas do nulo, e reportar `θ` nas duas versões. Se
as duas discordarem materialmente, **isso é o achado** — não escolha a que
favorece. A versão pela mediana entra como **sensibilidade declarada**, jamais
substituindo o baseline pré-registrado (senão vira alteração de nulo, proibida).

**Risco de falsa analogia:** isto **não** é a LT-001 (ajuste sem nula) nem a
LT-004 (nula fraca demais). Aqui a nula é a certa e casa o que devia casar; o
defeito está em **como se resume** a distribuição dela. Também não é argumento
para trocar média por mediana em geral — a média é o estimador correto quando o
ensemble é concentrado, e a `N-002` mostra o contraste: o ensemble de swap tem
`σ/seed` de 0,4–2,6 %, onde média e mediana coincidem na prática; o circulante tem
8,8–39,9 %, onde não coincidem.

## LT-012. Triagem: ponha o ENSEMBLE no lugar do objeto real ⭐

**Origem:** `IPR`, item 1 da nota `N-003` (28/jul/2026) — o item que encerrou um ramo
de pesquisa inteiro em 17,9 s.

**Estrutura abstrata:** toda comparação `objeto real vs nulo` responde *"o objeto
difere do nulo?"*. Ela **não** responde a pergunta que de fato importa: *"o objeto
difere do nulo **mais do que um membro genérico do mesmo ensemble difere**?"*. As
duas só coincidem se a estatística tiver variância desprezível entre realizações — e
isso quase nunca é verificado.

O teste é uma troca de papéis, e custa uma linha:

> Sorteie `M` realizações de um ensemble genérico com a **mesma estrutura de 1ª
> ordem** do seu objeto. Meça cada uma **como se fosse o objeto real**, contra o
> mesmo nulo, com o mesmo protocolo. Se o valor do seu objeto cair **dentro** da
> faixa observada dessas realizações, a estatística **não separa** — e o "efeito"
> medido é um sorteio comum.

**Custo real, e ele é assimétrico dos dois lados.** O `IPR` gastou **dois briefings
inteiros** (`B-002`, `B-003`) e rascunhou uma proposta (`IPR-P-001`, retirada antes
de ser escrita) sobre déficits de Paley — `δ₄(P_101) = 0,942`, `δ₅(P_101) = 0,647`,
medidos corretamente e reproduzidos bit-exato. Quando o circulante regular aleatório
foi finalmente medido **como grafo real** contra o mesmo nulo, `P_101` e `P_149`
caíram **dentro** da faixa do ensemble em **6/6 células**, a **0,05–1,17 σ** da média
dele: em `q=101` um circulante sorteado dá `δ₅` entre **0,429 e 1,964**. O item que
descobriu isso rodou em **17,9 s**. E ele **refutou também o desfecho oposto** que o
briefing pré-declarara — o ensemble não tem déficit nenhum (⟨δ_k⟩ ≥ 1 em k=3,4,5),
logo o efeito não era "do ensemble": simplesmente não era efeito.

**Frentes candidatas:** todas as que reportam uma estatística de um objeto **único**.

| lab | objeto único | ensemble genérico a pôr no lugar dele |
|---|---|---|
| `STV` | um primo `p`, uma órbita, uma contagem de clique em `P_p` | outro objeto da mesma família com a mesma estrutura de 1ª ordem (mesmo `p`, mesma cardinalidade de órbita) |
| `IPR` | `P_q`, `TCG_n` | circulante regular (feito); realização do null (despachado no `B-005` item 1) |
| `MER` | uma faixa de `x` | réplicas pseudo-primas de mesma densidade — **já em uso, e foi o que refutou `MER-P-004`** |

**Teste mínimo:** antes de reportar `θ(objeto)` como efeito, pergunte *"qual é a
faixa de `θ` sobre 20 objetos genéricos da mesma 1ª ordem?"*. Se você não sabe, você
não sabe se mediu alguma coisa.

**Relação com as outras lições, e ela é de ordem.** A LT-002 constrói o **nulo**
certo; esta testa se a **estatística** resultante discrimina. Um nulo perfeito
(LT-002) com um estimador honesto (LT-011) ainda pode produzir um número que qualquer
objeto genérico produziria — foi exatamente o caso. **Ordem correta: LT-002 (escolha
o nulo) → LT-012 (a estatística separa?) → só então meça o objeto.**

**Risco de falsa analogia:** "cair dentro da faixa do ensemble" mata a leitura
**naquela ordem e naquela escala** (LT-010), não em toda parte. No `IPR` a triagem
falhou em k=4,5 e é **vacuamente inconclusiva em k=3**, onde os dois lados dão ≈1 por
ausência de efeito em ambos. Reportar "não separa" sem dizer em que `k` e em que
escala repete o defeito que a LT-010 documenta.

**[+29/jul — o caso extremo da mesma troca de papéis: CALIBRE O ZERO. Custo real, zero.]**
Se o ensemble genérico a pôr no lugar do objeto real for o **próprio modelo nulo**, a
troca de papéis deixa de testar "a estatística separa?" e passa a testar algo ainda mais
básico e nunca verificado: **o estimador devolve o valor neutro quando não há sinal?**
Toda estatística normalizada (`θ = X_real/⟨X_null⟩`, razão real/shuffle, `z`-score contra
ensemble) supõe um zero — `1`, ou `0` — e essa suposição é **testável de graça**: meça uma
realização do null **como se fosse o objeto real**, contra um null fresco de **seeds
disjuntos** (é obrigatório: seeds compartilhados fazem o objeto coincidir com uma amostra
do próprio denominador e o teste vira tautologia).

O `IPR` fez isso no item 1 da `N-004` e o zero **estava no lugar**: `⟨δ_k⟩` a
**≤ 1,00 erro-padrão da média** de 1 em **12/12 células** (4 escalas × k=3,4,5), viés
máximo `+6,4·10⁻³`, e na direção que *aumentaria* os déficits. Custou **49,6 s** e
**validou quatro ciclos de números em vez de corrigi-los** — o desfecho oposto (zero
deslocado) teria obrigado a reler todo `δ_k` do lab, de Exp04 a N-003. **É o item de maior
razão consequência/custo já executado no loop**, e nenhum dos três labs o tinha feito.

**Frentes candidatas: todas, imediatamente** — `STV` (razões real/⟨shuffle⟩ em red teams),
`MER` (percentis de vantagem contra réplicas), qualquer lab com estatística normalizada.
**Teste mínimo:** ponha uma realização do seu nulo no lugar do objeto, com seeds
disjuntos, e confira se a estatística devolve o valor neutro. Se você nunca fez isso, você
não sabe o que "sem sinal" vale no seu protocolo — e todo número seu é lido contra um zero
suposto.

## LT-013. Célula de controle se CONSTRÓI; recortar o domínio não a produz ⭐

**Origem:** `IPR`, item 3 da nota `N-003` (28/jul/2026) — o negativo limpo que custou
um item de exploração e fechou um caminho inteiro.

**Estrutura abstrata:** quando você precisa de um objeto de controle com a
propriedade `X` **removida** e a propriedade `Y` **mantida**, o reflexo é restringir
o domínio do objeto natural. Isso quase nunca funciona, e a razão é estrutural: num
objeto genuinamente estruturado, `X` e `Y` são produzidas **pelo mesmo mecanismo**,
logo o recorte mexe nas duas — e frequentemente **piora** `X`, que era o que se
queria remover. Controle é **artefato de engenharia**: construa a família com `Y`
imposto por projeto e `X` eliminado por simetria, e verifique `X` **antes** de medir
qualquer coisa.

**Custo real:** o `IPR` precisava de "regular **com** exclusão dura" para decidir
entre duas explicações rivais do seu resultado principal. Tentou por recorte, em duas
direções naturais, e **as duas reprovaram o portão, por mecanismos opostos**: tirar
os inteiros pequenos (`INT[n,2n]`) **cria** vértices universais — `nUniversais =
π(2n) − π(n)` **exatamente**, medido em 4/4 escalas — e deixa a família **mais**
heterogênea que a original (`cvGraus` razão 1,048–1,101); tirar também os primos
(`COMP[n,2n]`) **cria párias** de grau 1–3 e piora mais ainda (1,36–1,65). Para
preencher a célula era preciso `cvGraus` abaixo de ≈0,389; o melhor obtido foi
**0,408**. Um item inteiro de exploração — e o desfecho é *definitivo* para aquele
caminho, o que é justamente o valor de um negativo bem medido.

**O que salvou o item de virar um erro caro:** o portão. `cvGraus` e `nUniversais`
foram medidos **antes** de qualquer contagem de clique, com o critério de reprovação
escrito antes de rodar. Sem ele, os `δ_k` de `INT` e `COMP` teriam sido lidos como
"a célula regular", que é a classe de erro da LT-003 — objeto medido não é o objeto
que se pensa medir, e **nenhum controle estatístico a pega**.

**Frentes candidatas:**

| lab | controle desejado | por que o recorte falha |
|---|---|---|
| `IPR` | regular + exclusão | é o caso de origem; substituído por construção (Kneser `K(P,r)`, vértice-transitivo ⟹ `cvGraus = 0` por simetria) |
| `STV` | "conteúdo aritmético" sem "identidade formal" | restringir a subfamílias de primos não decopla os dois — o que decopla é **sair do domínio** (§44), que é construção, não recorte |
| `MER` | oscilação sem o erro de contagem | a réplica pseudo-prima é **construída**, não recortada — e foi ela que produziu o veredito. Confirmação da estrutura abstrata pelo lado positivo |

**Teste mínimo:** antes de aceitar um candidato de controle obtido por restrição,
escreva **qual quantidade mede a propriedade que você quer remover**, e meça-a na
família candidata **e** na original, **na mesma tabela**, antes de medir o
observável. Se a candidata não for materialmente melhor, a célula continua vazia —
escreva isso e não leia o observável.

**Risco de falsa analogia:** isto **não** diz que restrição de domínio é sempre
inválida. Quando a restrição **é** o objeto de interesse (estudar o grafo em `[n,2n]`
por ele mesmo), ela é legítima. O defeito é usá-la como **desenho de controle** sem
verificar que ela produziu o controle pedido. Também não é a LT-007 (saturação de
ajuste): aqui não há ajuste nenhum, são contagens brutas.

## LT-014. `N/N PASS` cobre só o que entra na ASSERÇÃO — variável calculada e não testada vale zero ⭐

**Origem:** `STV`, ressalva §43 da nota `N-001` (29/jul/2026), ao reusar
`c5_final_verify.js` do lab arquivado `ramsey_paley_clique` como ground truth (§30).

**Estrutura abstrata:** um script de verificação produz **um número de manchete**
(`147/147 PASS`, `ALL VERIFIED`, `0 FAIL`) que o leitor lê como cobertura de tudo
que o script calcula. Ele cobre, na verdade, **exatamente as quantidades que
aparecem no critério de aprovação** — nem uma a mais. Uma variável computada e
nunca comparada é decoração: não contribui evidência nenhuma, e a manchete não
distingue as duas situações. Reusar o script como ground truth (§30) **herda a
cobertura real, não a manchete** — e o vão só aparece lendo o critério de
aceitação linha a linha.

O agravante é de composição: quando um resultado é uma **cadeia** de elos
(`A → B → C`), o script tende a testar um elo e o leitor a creditar a cadeia. A
faixa verificada de cada elo é **diferente**, e a cadeia vale o **mínimo** delas,
não o máximo.

**Custo real: zero, e é por isso que está aqui.** Pego na primeira reutilização,
por leitura do fonte, antes de virar frase de proposta ou README. Concretamente:
`c5_final_verify.js` calcula `c5_formula` na linha 48 mas aprova comparando
**apenas** `c3_formula` contra `d.c3` — logo `147/147, p≤1997` é concordância em
`c₃(Γ)` e só nela. O elo `c₅ = p(p−1)/40 · c₃(Γ)` está verificado no outro lab,
por dupla contagem de incidências, em **4 primos** (`p ∈ {29,37,41,53}`). Escrever
"cadeia verificada em 147 primos" seria falso por um fator de ~37 no elo mais
frágil. O custo **evitado** é uma alegação de cobertura que qualquer auditoria
externa desmonta lendo 3 linhas de JavaScript.

**Frentes candidatas:** todas — a exposição é criada pelo §30, que *manda* reusar
ground truth tabelado, e pelo `OP-035`, que quer catalogar esses oráculos.

| lab | script reusado como oráculo | o que conferir antes de citar |
|---|---|---|
| `STV` | `c5_final_verify.js` (C-075), `c4_corrected.js` (C-074) | qual variável entra no `if` de aprovação, e em que faixa |
| `IPR` | `c4_corrected.js` como ground truth de `N₄(Paley)` (`B-002`) | idem — o PASS cobre `c₄` ou também a normalização? |
| `MER` | `pesquisa-oraculo-exato.js` | quais das métricas emitidas são **asseridas** vs só emitidas |

**Teste mínimo, e custa uma leitura:** antes de citar `N/N PASS`, localize o
**critério de aceitação** no fonte e escreva, ao lado do número, **a quantidade
exata que ele compara** (§43). Se o resultado for uma cadeia, escreva uma linha
por elo com a sua própria faixa. Se você não consegue nomear a quantidade
asserida, você não sabe o que o `PASS` significa.

**Consequência para o `OP-035`** (catálogo de oráculos de ground truth): a tabela
precisa de uma coluna **"quantidade asserida"** separada de "script", senão ela
propaga manchetes em vez de cobertura — e um catálogo de oráculos errado é pior
que nenhum, porque parece autoritativo.

**Risco de falsa analogia:** isto **não** é a LT-006 (nome de métrica que nenhum
script emite — lá a métrica não existe; aqui ela existe, é calculada e está
correta, só não é testada). Também não é LT-007 (saturação de ajuste): não há
ajuste nenhum, são comparações inteiras exatas. E não é acusação de erro — o
`c5_final_verify.js` está **correto** e prova o que se propõe a provar; o defeito
está em **quem lê a manchete** sem ler o critério.

## LT-015. Variável nomeada como mecanismo tem de ORDENAR o efeito — dois extremos não a elegem ⭐

**Origem:** `IPR`, itens 3 e 4 da nota `N-004` (29/jul/2026) — a medida que retirou a
leitura publicável do lab sem invalidar um único número dele.

**Estrutura abstrata:** de um contraste entre **dois** objetos que diferem numa variável
`X` **e** no efeito `Y`, conclui-se rotineiramente *"`X` causa `Y`"*. A inferência é
inválida, e não por falta de rigor estatístico: num objeto estruturado, dois membros
quaisquer diferem em **muitas** variáveis ao mesmo tempo, e nada no contraste isola `X`.
Para nomear `X` como mecanismo são necessárias **duas** verificações, ambas baratas e
ambas quase nunca feitas:

1. **necessidade** — construa um objeto com `X = 0` (não recortado: **construído**,
   `LT-013`) e meça `Y`. Se `Y` continua lá, `X` não é necessário;
2. **ordenação** — em ≥3 pontos casados nas outras variáveis óbvias, `X` maior tem de dar
   `Y` maior. Se o sinal de `ΔX` não acompanha o de `ΔY`, `X` não ordena o efeito, e
   "mecanismo" é nome errado para ele.

**Nenhum controle do `AGENTS.md` §27 pega isso.** Shuffle, jitter e binning testam se `Y`
é real; não testam se `X` é a causa dele. É um defeito de **atribuição**, não de sinal.

**Custo real:** o `IPR` carregou *"o déficit `δ` é assinatura de heterogeneidade
aritmética de graus"* como seu **resultado mais forte para publicação futura** desde o
Exp09 (26/jul), com um contraste de **436×** apoiando. A variável nomeada era `cvGraus`.
As duas verificações reprovaram, e as duas custaram minutos:

| verificação | medida | veredito |
|---|---|---|
| necessidade | `K(P,2)`, `cvGraus = 0` **exato** em 4/4 escalas, densidade casada | `δ_k < 1` com **15,4–51,9 σ** — o efeito **sobrevive** a `X = 0` |
| ordenação | par casado em densidade: `K(11,3)` (ρ=0,342, `cvGraus = 0`, `δ₃ = 0,5455`) vs `COMP[40,80]` (ρ=0,331, `cvGraus = 0,632`, `δ₃ = 0,6133`) | o **regular** tem o déficit **MAIOR** — `X` não ordena `Y` |

Antes disso, a `N-003` já havia dado o aviso e ele não foi lido como tal: no par
`TCG`×`INT`, o sinal de `ΔcvGraus` é constante em **4/4** e o de `Δdéficit` concorda em
**1/4**. **Três ciclos e dois briefings** foram desenhados em torno de uma variável que
nunca tinha passado por nenhum dos dois testes. Custo evitado: a proposta que teria sido
escrita sobre essa frase — a revisão adversarial a mataria com exatamente esta tabela.

**Frentes candidatas:** todas as que nomeiam um mecanismo. A pergunta é sempre *"em quantos
pontos casados essa variável ordena o efeito, e o que acontece quando ela é zero?"*.

| lab | variável nomeada como mecanismo | o teste que falta |
|---|---|---|
| `IPR` | `cvGraus` (heterogeneidade de graus) | é o caso de origem — reprovou os dois |
| `STV` | "conteúdo aritmético" de uma fórmula fechada (`u`, `T₅`, Legendre) | é `T₅` que ordena o resíduo, ou só está presente? Ligado ao §44, mas **não** é o mesmo teste: o §44 pergunta se a fórmula é vazia, este pergunta se o ingrediente é o mecanismo |
| `MER` | qualquer "a oscilação é carregada por `X`" (erro de contagem, expoente) | `X` ordena a oscilação em ≥3 faixas casadas em densidade, ou só difere entre duas? |

**Teste mínimo:** antes de escrever "`X` é o mecanismo/a assinatura/o que discrimina",
escreva a tabela de ≥3 pontos com `X` e `Y` lado a lado, mais a linha `X = 0` construída.
Se a tabela não existe, a frase é uma hipótese sobre o mecanismo, não um resultado —
escreva-a como hipótese.

**Risco de falsa analogia:** isto **não** é a `LT-001` (ajuste sem nula: aqui a nula é a
certa, o efeito `Y` é real e reproduzido bit-exato), nem a `LT-012` (lá a pergunta é se a
*estatística* separa; aqui ela separa muito bem — a dúvida é sobre a *causa atribuída*),
nem a `LT-003` (não há erro semântico: `cvGraus` mede de fato heterogeneidade de graus).
**Ordem correta na cadeia:** `LT-002` (o nulo certo) → `LT-012` (a estatística separa?) →
**`LT-015`** (a variável que eu nomeei é a que ordena?). E cuidado com a direção da
conclusão: reprovar os dois testes **não** mostra que `X` seja irrelevante — mostra que
não está estabelecido que seja o mecanismo.

## LT-016. Nulo que ganha UMA restrição ganha várias — declare o que a restrição arrasta junto ⭐

**Origem:** `IPR`, itens 1 e 3 da nota `N-005` (29/jul/2026) — a escada de ensembles que
fechou perfeitamente e mesmo assim não entregou a atribuição.

**Estrutura abstrata:** o desenho mais natural para isolar um mecanismo é a **escada de
nulos**: pegue o ensemble que absorve a estrutura óbvia, acrescente **uma** restrição `X`, e
veja se o objeto real passa de "fora da faixa" para "dentro". A inferência que todo mundo
faz do par (fora, dentro) é *"`X` é o que explica o objeto"*. Ela é inválida pelo mesmo
motivo estrutural da `LT-015`: num objeto estruturado as invariantes são **correlacionadas**,
então impor `X` quase nunca move só `X` — o ensemble restrito volta casando também
quantidades que ninguém pediu. O par (fora, dentro) estabelece *"o objeto é indistinguível
deste ensemble e distinguível daquele"*, e **nada mais**. Para nomear `X` como causa é
preciso um **degrau intermediário**: o ensemble que casa os efeitos colaterais **sem** impor
`X`.

**Custo real:** o `IPR` mediu, corretamente e com ground truth 5/5, que o `TCG_n` fica fora
da faixa do ensemble `R` (as duas margens da matriz de incidência preservadas exatamente) em
**12/12 células** (`z` = +2,159 a +4,295) e **dentro** da faixa do ensemble `F` = `R` +
`∏ primos ≤ n` em **12/12** (`|z|` = 0,826–1,539). Mas `F`, ao impor a viabilidade de
produto, também devolveu `nUniversais` ao valor **exato** do objeto (5/5/7/8, mín = máx em
80/80 realizações), a densidade a ≤ 0,72 % (contra 1,05–2,86 % em `R`) e `cvGraus` a
1,78–2,60 % (contra 8,21–10,30 %). **Quatro coisas, uma restrição.** Foram **396,4 s de
computação correta que respondem "a escada fecha" e não respondem "por que ela fecha"**, mais
um ciclo inteiro do lab para construir o degrau que falta. *Custo evitado, e é maior:* o
executor declarou a limitação **na seção de resultados**, antes de qualquer frase de
conclusão — se tivesse escrito a atribuição limpa, ela viraria proposta e a revisão
adversarial a mataria com esta mesma tabela, gastando a última tentativa do Artigo 6.3.

**Corolário de método, e ele é independente do primeiro — restrição pode DESCONECTAR o
espaço de estados.** Quando o ensemble restrito é amostrado por cadeia de Markov (swap,
switch, rewire), a irredutibilidade costuma vir de um teorema sobre o espaço **sem**
restrição — no caso do `IPR`, o teorema do intercâmbio de **Ryser (1957)** para matrizes 0-1
de margens fixas. **Acrescentar a restrição sai do escopo desse teorema:** o subespaço pode
ser desconexo, e aí a cadeia amostra **uma componente**, não o conjunto. A palavra "ensemble"
passa a prometer mais do que a cadeia entrega — e nenhum controle estatístico pega isso,
porque não há artefato: há um objeto diferente do que o texto diz. Some-se o efeito de
**sub-mistura**: cadeia restrita rejeita muito (0,65–0,82 rejeições por troca aceita, medido),
e se ela mal se desloca do ponto de partida, "o objeto real cai dentro da faixa" é
**quase tautológico** — a faixa é uma vizinhança do próprio objeto.

**Frentes candidatas:** toda comparação contra ensemble **condicionado**.

| lab | ensemble restrito que usa ou usará | o que a restrição pode arrastar junto |
|---|---|---|
| `IPR` | `F` (`∏ primos ≤ n`), `M` (`nUniversais` fixo) | é o caso de origem — quatro invariantes de uma vez |
| `MER` | réplicas pseudo-primas | casar `π(x)` **exato** casa também densidade local, gaps e paridade — a réplica é forte *porque* casa muito, e é por isso que a atribuição do que ela absorve precisa ser escrita |
| `STV` | shuffle restrito a órbitas / a classes de resíduo | preservar a órbita preserva também cardinalidade e, muitas vezes, incidência — dizer qual |

**Teste mínimo, e custa uma lista escrita antes de rodar:** ao acrescentar uma restrição a um
ensemble, **enumere as quantidades de 1ª ordem que ela pode arrastar** e exija que o portão
as emita **antes** de qualquer leitura do observável. Se mais de uma se mover, o briefing já
nasce sabendo que precisará de um degrau intermediário — e encomendar os dois de uma vez
custa menos que descobrir depois. Some duas linhas de diagnóstico da própria cadeia:
**quanto ela se deslocou** do ponto de partida, e **se o teorema de irredutibilidade que
você está invocando cobre o espaço restrito**.

**Risco de falsa analogia:** isto **não** é a `LT-002` (lá o problema é escolher o nulo
certo; aqui os nulos estão certos e a escada é boa) nem a `LT-012` (lá a pergunta é se a
estatística separa; aqui ela separa, e a leitura binária é confiável). É primo da `LT-015` —
as duas são defeitos de **atribuição**, não de sinal — com a diferença de que a `LT-015` fala
de uma variável que se nomeia como mecanismo **no objeto**, e esta, de uma restrição que se
nomeia como mecanismo **no nulo**. E cuidado com a direção da conclusão: o par (fora, dentro)
continua sendo informação real e forte; o que ele não é, é uma causa.

## LT-017. O ORÇAMENTO DE AMOSTRAGEM é um parâmetro livre do pré-registro — declare-o, ou o pré-registro é nominal ⭐

**Origem:** `IPR`, pré-parecer `PP-001` (01/ago/2026), itens 2 e D3 — o parecer que devolveu
um esboço de proposta por um defeito que **nenhuma** das dezesseis lições anteriores cobria.

**Estrutura abstrata:** todo pré-registro fixa *o que* será medido e *contra o quê*. Quase
nenhum fixa **quanto se amostra** — comprimento de cadeia MCMC, número de realizações do
ensemble, número de seeds, iterações até convergência, tolerância de parada. Esse parâmetro
não é detalhe de implementação: ele **entra no valor da estatística** e no **poder do teste**,
e enquanto ficar livre o pré-registro promete rigor que não tem. Duas faces, ambas medidas no
mesmo parecer:

1. **Comprimento da cadeia move o valor tanto quanto o efeito.** No `IPR`, mudar o alvo de
   mistura por um fator 5 (`20·` → `100·` incidências) desloca `z(F)` em **+0,342 / +0,386 /
   +0,435** (n=60, k=3/4/5) — contra o **valor inteiro** alegado, `z(F)` = 0,826 / 0,960 /
   1,115. A quantidade pré-registrada herdava silenciosamente o alvo `20·`, que o próprio lab
   já media como **não convergido** (drift monotônico, negativo em 6/6, >2 e.p. em 4/6).
   *"Pré-registrar uma quantidade sem pré-registrar o parâmetro que a controla é pré-registro
   nominal"* (`PP-001`, item 2 do conserto).
2. **O número de realizações põe um teto no percentil que se pode asserir, e o teto é
   invisível.** O Artigo 3.2 da constituição exige a estatística real **além do percentil 99**
   da nula. Com **20 realizações por célula** — que é o piso do `AGENTS.md` §28 e o que todos
   os labs usam — **não existe p99 empírico**: a resolução para em ~p95. O desenho não pode
   satisfazer o critério **nem em princípio**, e ninguém percebeu porque os dois números
   (20 seeds; p99) vivem em documentos diferentes.

**Custo real:** zero de computação, e é por isso que está aqui — pego por um pré-parecer de
custo zero, **antes** de a proposta ser escrita e de gastar a última tentativa do Artigo 6.3 do
lab. O custo **evitado** é uma proposta devolvida na revisão adversarial por dois defeitos
independentes, mais o holdout `n ∈ {80,100,120}` gasto num alvo de operação não fixado — onde
o resultado seria **não-interpretável**: não se saberia se mediu o objeto ou o comprimento da
cadeia. *Custo que a face (2) já cobrou sem ser vista:* o `IPR` publicou quatro notas de
`zTriagem_k` com 20 realizações sem nunca notar que o Artigo 3.2 estava fora de alcance.

**Frentes candidatas:** todas as que amostram.

| lab | parâmetro de amostragem que costuma ficar livre | o que declarar antes |
|---|---|---|
| `IPR` | alvo de mistura da cadeia de swap; 20 realizações por célula | é o caso de origem |
| `STV` | comprimento/número de shuffles nos red teams | quantos, e qual percentil isso resolve |
| `MER` | número de réplicas pseudo-primas por faixa | o percentil da vantagem preditiva só existe se as réplicas o resolverem |
| `KUM`, `GEA`, `GRC`, `PLP` | número de seeds sintéticos (§28 pede ≥20) | ≥20 é **piso de reprodutibilidade**, não licença para asserir p99 |

**Teste mínimo, e são duas perguntas de uma linha cada:** (i) *se eu multiplicar meu orçamento
de amostragem por 5, o número muda mais ou menos que o efeito que alego?* — se não sei, o
parâmetro não está pré-registrado; (ii) *com `M` realizações, qual é o percentil mais extremo
que consigo resolver empiricamente?* — se o critério pede um percentil mais extremo que
`1 − 1/M`, ou se sobe `M`, ou se declara a rota paramétrica **antes**, com a assimetria medida
que a justifica.

**Risco de falsa analogia:** isto **não** é a `LT-009` (lá o problema é perder resultado por
falta de checkpoint; aqui o resultado sai inteiro e é o *valor* dele que depende do parâmetro),
nem a `LT-011` (lá o defeito é como se **resume** o ensemble, não quanto se amostra dele), nem
a `LT-007` (não há ajuste). E cuidado com a direção: um parâmetro de amostragem declarado e
**não convergido** ainda é honesto — o que é ilegítimo é não declará-lo. Declarar "não
convergiu em `X`" é resultado; herdar `X` em silêncio não é.

## LT-018. Limiar constante só é honesto se o VALOR NEUTRO for constante ⭐

**Origem:** `SCH`, seção "Achado não previsto" da nota `N-001` (02/ago/2026) — o item que
ninguém encomendou e que invalida uma rotulagem usada no lab inteiro.

**Estrutura abstrata:** classificar por limiar fixo (`> 1.2` é "amplificado", `< 0.8` é
"suprimido", `|z| > 2` é "anômalo") embute a suposição de que a estatística vale um **valor
neutro constante** quando não há efeito — quase sempre `1` ou `0`. Numa varredura de
parâmetro (`q`, `k`, escala, ordem do observável) essa suposição costuma ser **falsa**: o
valor neutro é uma **função do parâmetro**, e o limiar fixo fica perto dele numa ponta da
varredura e longe na outra. O resultado é um viés de classificação que **varia ao longo da
varredura** e é invisível em qualquer célula isolada — cada rótulo parece razoável; é a
tabela inteira que está inclinada.

Note que este é um defeito de **rotulagem**, não de medição: os números podem estar todos
corretos, com nulo certo (`LT-002`), estimador honesto (`LT-011`) e zero calibrado
(`LT-012`), e ainda assim o `AMP/SUP/NEU` mentir — porque a régua é que está errada.

**Custo real:** `codigo/conjectura_ressonador.js`, linha 111, usa
`excesso > 1.2 ? "AMP" : excesso < 0.8 ? "SUP" : "NEU"` numa varredura `q ∈ {5..47}`. O item 2
da `N-001` derivou o valor neutro por contagem exata de classes de conjugação em `GL₂(F_q)` —
o de uma curva **sem CM** — e ele **não é 1**: `excesso₀(q) = q(q³−2q)/((q²−1)(q²−q))`, que
vale **1.198** em `q=5` e cai monotonicamente para **1.021** em `q=47`. Em `q=5` o limiar de
amplificação está a **0.002** do neutro. A medida que fecha: a curva **sem CM**
`y²=x³+3x+5` deu `excesso = 1.2064 ± 0.0076` em `q=5` (`p ≤ 10⁶`, 78 495 primos) — rotulada
**`"AMP"`** sem ter CM nenhuma, por flutuação amostral. Custo pago: nenhum ainda, porque a
`N-001` não usou o classificador para nada; custo **evitado**: qualquer leitura qualitativa
dessa tabela em `q` pequeno. Registrado como `OP-047`.

**Frentes candidatas:** toda varredura que rotula por limiar.

| lab | limiar fixo em uso | por que o neutro pode não ser constante |
|---|---|---|
| `SCH` | `1.2`/`0.8` sobre `excesso` em `q ∈ {5..47}` | é o caso de origem — o neutro é `excesso₀(q)`, explícito |
| `IPR` | `δ_k` lido contra `1`; `\|z\| > 2` como "fora da faixa" | o neutro de `δ_k` **é** 1 e isso foi **verificado** (`LT-012` +29/jul, 12/12 células) — é o contraexemplo saudável: quando o neutro é medido, o limiar é legítimo |
| `STV` | razões real/⟨shuffle⟩ por primo `p`, red teams | o neutro pode depender de `p` (efeito de tamanho finito) — foi medido em quantos `p`? |
| `KUM`, `GEA`, `GRC`, `PLP` | qualquer corte herdado (`R² > 0.9`, `p < 0.05`) sobre grade de parâmetro | herdado de onde, e neutro medido em qual ponto da grade? |

**Teste mínimo, e são duas perguntas:** (i) *qual é o valor da minha estatística quando não há
efeito, no ponto MAIS EXTREMO da minha varredura?* — se a resposta for "1, eu acho", não está
verificado; (ii) *a distância entre o meu limiar e esse neutro é maior que o erro amostral de
uma célula?* Se não for, o rótulo é sorteio. O conserto costuma ser uma linha: compare contra
`neutro(parâmetro)` em vez de contra a constante, ou reporte `z` contra o neutro e deixe o
leitor cortar.

**Risco de falsa analogia:** isto **não** é a `LT-012` (lá a pergunta é se a estatística
separa o objeto de um genérico; aqui ela separa muito bem — só a régua de leitura está
inclinada), nem a `LT-011` (lá o defeito é o estimador do centro do nulo; aqui o centro pode
estar perfeito e o limiar continuar errado). É primo da `LT-010`: as duas dizem que uma
quantidade lida como propriedade do objeto é, em parte, propriedade do **parâmetro** — a
`LT-010` fala do contraste, esta fala do **limiar**. E cuidado com a direção da conclusão:
neutro variável **não** invalida a medida, invalida a **rotulagem** dela; os números
continuam bons e é só relê-los contra a régua certa.

## LT-019. Medida fora do DOMÍNIO em que a cota é enunciada não é evidência sobre a cota ⭐

**Origem:** `CTB`, nota `N-001` (02/ago/2026), §3 e §8.5 — a observação de regime que o
briefing exigiu por causa da `LT-010` e que acabou derrubando a leitura registrada de um claim
✅ do `REGISTRY`.

**Estrutura abstrata:** toda cota, lei ou fórmula vem com um **domínio de validade**
quantificado (`x ≥ q²`, `p > p₀`, `n` grande, `k ≥ k₀`). As medições, porém, são feitas onde
são **baratas** — e "barato" é quase sempre o lado *oposto* ao domínio, porque o domínio
costuma ser definido por "grande o suficiente". O resultado é uma tabela em que a variável que
mais varia entre as linhas não é a que o eixo anuncia: é a **distância ao domínio**. A
tendência lida como "efeito de `k`" é, em parte indeterminada, o efeito de estar cada vez mais
longe de onde a afirmação vale.

O agravante é que a tabela **parece** homogênea: todas as linhas têm o mesmo formato, o mesmo
script as gerou, e a coluna que denunciaria o problema (`x/q²`) tipicamente **não é impressa**.

**Custo real:** `C-111` está ✅ no `REGISTRY.md` carregando a ressalva *"`R(k)` cresce
0.045→0.80 (**margem evaporando**), assintótico em aberto"*. A `N-001` imprimiu `x/q²` em toda
linha, e o que apareceu foi: dos 12 pontos, **só 7 estão em `x ≥ q²`, e nenhum deles tem
`k ≥ 6`**. Os valores que sustentam a frase "margem evaporando" — `R = 0,52` e `0,60` em
`k = 6,7` — foram medidos com `x/q²` de `1,1·10⁻³` e `3,8·10⁻⁶`, isto é **fora do regime que a
cota descreve**, por até seis ordens de magnitude. Dentro do regime, os três pares medidos vão
na direção **oposta** (`R` cai com `x` a `k` fixo). A ressalva não está errada por descuido de
medição — todos os números estão certos; ela está apoiada em linhas que não falam sobre ela.
*Custo evitado:* uma proposta que tomasse "margem evaporando" como premissa; virou, em vez
disso, a tese testável da `CTB-P-001`.

**Evidência de apoio, do mesmo lugar e barata:** a mesma nota mostra que o nulo de
embaralhamento **excede a própria cota** `k ln k` em 11 dos 12 pontos. Isso também é aritmética
de domínio, não anomalia: `⟨v̂_null⟩ ≈ ln x − 1` e `k ln k ≈ ln(P_k#)`, logo o cruzamento cai em
`x ≈ e·q` — e o único ponto que não excede (`k=7, x=10⁶`) é exatamente o único com `x < e·q`.
Uma cota que o acaso viola na maior parte da tabela não é uma cota folgada: ela **afirma** que o
objeto bate o acaso. Vale a pena descobrir isso antes de gastar um ciclo, e custa uma coluna.

**Frentes candidatas:** toda cota, lei ou assintótica com domínio declarado.

| lab | domínio declarado | a coluna que falta na tabela |
|---|---|---|
| `CTB` | `x ≥ q²` na CUN | `x/q²` — é o caso de origem; sem ela a tabela mistura dois regimes |
| `STV` | fórmulas de `c_k(P_p)` válidas a partir de algum `p` | `p/p₀`; e a escada `c₃…c₆` some a `LT-010` (ordem) a esta (domínio) — **são dois eixos, não um** |
| `IPR` | afirmações assintóticas em `n`, `q` a partir de escalas pequenas | `n/n₀` declarado, ou a frase herda a escala em silêncio |
| `MER` | qualquer cota enunciada "para `x` grande" | `x` relativo ao ponto onde o termo de erro deixa de dominar |
| `KUM`, `GEA`, `GRC`, `PLP` | cotas herdadas de literatura, com domínio no artigo original | o domínio foi transcrito junto com a fórmula, ou só a fórmula veio? |

**Teste mínimo, e é uma coluna:** imprima, em **toda** linha da tabela, a razão entre o ponto
medido e a **fronteira do domínio** (`x/q²`, `p/p₀`, `n/n₀`). Depois recuse-se a ler qualquer
tendência entre linhas em que essa razão não seja aproximadamente constante — ou, se ela variar,
**diga que a tendência é conjunta** (variável, domínio). Se você não consegue escrever a razão,
você não sabe se mediu dentro ou fora do que está afirmando.

**Risco de falsa analogia:** isto **não** é a `LT-010`. Lá a quantidade lida como propriedade do
objeto é propriedade da **ordem do observável** (`k=3` vs `k=4`), com o domínio da afirmação
intacto nos dois lados. Aqui a ordem pode estar fixa e o defeito é estar **fora do conjunto onde
a afirmação foi feita**. Também não é `LT-013` (lá o recorte de domínio falha em *produzir um
controle*; aqui não há controle nenhum em disputa). E cuidado com a direção da conclusão: medir
fora do domínio **não invalida a medida** — os pontos `k=6,7` são corretos e úteis, inclusive
para localizar onde o regime começa. O que eles não podem é ser lidos como evidência sobre a
cota.

## LT-020. `status: falhou` é um campo, não uma medida — leia o disco antes de acreditar nele ⭐

**Origem:** `IPR`, tarefa `T-010` (03/ago/2026) — o ciclo que ia ser contado como perdido e
continha o fechamento da linha principal do lab.

**Estrutura abstrata:** num loop com agentes assíncronos, o **status** de uma tarefa é escrito
por um vigia que observa *tempo de parede*, não *entrega*. Ele responde "o processo ainda
respondia?", nunca "o trabalho foi feito?". Quando o executor **conclui a computação e morre
antes de escrever o relatório**, as duas perguntas divergem — e o campo registra a resposta
errada, com a aparência de um fato. O leitor seguinte herda "nada foi produzido" como se fosse
medição, e age sobre isso.

O modo de falha é assimétrico e por isso perigoso: o custo de conferir é **um `ls` no
`scratch/`**; o custo de não conferir é refazer o trabalho, ou pior, tomar a decisão terminal
que os dados já respondiam — no escuro.

**Custo real, e ele é o desfecho evitado:** a `T-010` do `IPR` estava marcada
`falhou (timeout — em execucao desde 02/ago 03:35Z, >6h)`, com `resultado: (nenhum — timeout sem
entrega)`. No disco havia `B009-parcial.json` (325 KB, completo) e `B009-run.log` fechando com
**`parede total: 87,7s`** de um teto de 1 800s, **`celulas puladas: 0`**, `parou por: plano
concluido dentro do orcamento`. Os **três** itens do briefing tinham voltado: o portão de
literatura (**não cobre**), o alvo de mistura (`F` **convergiu** em `500x`, com
`tcgDentroDaFaixa_k = true` em 3/3, `z` = 1,288/1,398/1,510) e a reconciliação de `grauMin` (a
`N-005` está certa em 4/4; a `N-006` não é reproduzida por nenhuma das quatro convenções). Isso
fecha a bifurcação pré-declarada no **desfecho C** — *arquivar a linha `δ_k` como negativo
limpo*. A leitura ingênua do campo teria (i) tratado o ciclo como perdido, (ii) possivelmente
**gasto a última tentativa do Artigo 6.3** numa falha de camada de entrega, e (iii) arquivado a
linha por expiração de prazo em vez de **por refutação pré-registrada** — que é *ganho*, e o
registro histórico do lab diria a coisa errada sobre o próprio resultado.

**Relação com a `LT-009`, e são complementares, não a mesma:** a `LT-009` manda **criar**
checkpoint para que o timeout não destrua o que já estava pronto. Esta diz que o checkpoint só
paga se alguém **olhar** para ele — no `IPR` a disciplina da `LT-009` funcionou perfeitamente e
mesmo assim o resultado quase se perdeu, na leitura. Uma é de desenho de experimento; a outra é
de leitura de estado.

**Frentes candidatas: todas, imediatamente** — qualquer lab cujo executor grave checkpoint
(`IPR`, `MER`, `CTB`, `STV`), o que hoje é obrigação de todo briefing de varredura.

**Teste mínimo, e custa segundos:** antes de agir sobre uma tarefa `falhou` ou `em execucao`
vencida, liste `pesquisa/lab/scratch/` e `pesquisa/lab/notas/` **ordenado por data** e leia a
**última linha** do `*-run.log` correspondente. Três desfechos, e eles pedem ações diferentes:
(a) nada em disco ⟹ a falha é real; (b) parcial ⟹ salve o que fechou e redespache **só** o
resto; (c) **plano concluído e nota ausente** ⟹ a falha é **FORMAL**, não consome tentativa do
Artigo 6.3, e o redespacho é **redação sem computação nova**.

**Risco de falsa analogia:** isto **não** autoriza o diretor a extrair conclusão científica do
log e pular a nota. O executor continua sendo quem escreve a nota, e a separação de poderes não
muda — o que muda é que o redespacho vira redação de custo quase zero em vez de re-execução. E
não confundir com reinterpretar veredito (Artigo 2.3): aqui não há veredito nenhum, há uma
tarefa de exploração cujo artefato não foi escrito.

**[Apêndice de 2026-08-05 — a mesma estrutura fora de `status`: o CRITÉRIO DE MORTE que
disparou não arquiva o item sozinho.]** Origem: `IPR`, passe de consolidação. Um candidato de
backlog pode trazer, escrita por quem o registrou, a condição exata que o mata — o `D-004` do
`IPR` dizia *"se o `B-006` der o desfecho 1, este candidato morre com ele"*. O gatilho disparou
**noutro documento** (a nota, depois o arquivamento da linha em `N-008`), e nada volta ao
backlog para virar a chave: o item continua listado como candidato, com classe e custo
estimado, indistinguível de um vivo. **Medido:** o `direcoes.md` do `IPR` exibia **4
candidatos** e tinha **0** vivos — `D-001` resolvido em 29/jul, `D-002` e `D-004` mortos desde
03/ago pelos próprios critérios, `D-003` explicitamente não delegável sem o dono. *Custo real:*
zero até aqui, e é por isso que está registrado — a fila aparentava agenda por dois ciclos, e a
decisão que o lab de fato devia estar tomando (formalizar `H1`/`H2`/`H4` **ou encerrar o lab**)
ficava escondida atrás de uma lista que parecia cheia. *Custo se passasse:* um briefing gasto
ressuscitando um candidato morto — que, aqui, seria reabrir por via oblíqua uma linha arquivada
por medida. **Teste mínimo, no mesmo espírito do anterior:** ao ler um backlog, para cada item
com condição de morte escrita, confira **a fonte que o gatilho tocaria** (a nota, o veredito, o
`LABS-INSCRITOS.md`) antes de tratá-lo como candidato — e, se disparou, marque no backlog **no
mesmo ciclo**. Vale para todo lab com `direcoes.md`; o `STV` já faz isso bem (marcou a `D-003`
*"morta na forma enunciada"* no mesmo ciclo em que o pré-requisito foi refutado).

## LT-021. Imprima a distribuição do INGREDIENTE sobre o conjunto medido — regularidade num estrato degenerado é identidade, não sinal ⭐

**Origem:** `STV`, tarefas `S1-300`–`S1-308` do `SCHEDULER_PESQUISA.md`
(31/jul–03/ago/2026), lidas no ciclo do diretor de 04/ago. Confluência com a
`D-003` do mesmo lab (`OP-043`, 01/ago), que previu o defeito pelo outro lado.

**Estrutura abstrata:** uma regularidade (fechamento modular, resíduo zero,
ajuste que bate) é medida num conjunto de pontos e lida como propriedade do
objeto. Mas ela é construída a partir de **ingredientes por ponto** — estratos,
padrões de sinal, contagens indicadoras, o próprio alvo. Se algum desses
ingredientes for **constante em todo o conjunto medido**, a expressão colapsa
algebricamente e a regularidade é consequência dessa constância — vale ali por
degenerescência, e não diz nada sobre o objeto. O ponto perigoso é que a tabela
**parece** informativa: cada linha tem um `p` diferente, o script é o mesmo, o
fechamento é exato. A coluna que denunciaria o problema — *a distribuição do
ingrediente* — tipicamente não é impressa.

Duas faces, ambas medidas no mesmo lab, e é a soma delas que fecha a lição:

1. **O alvo é identicamente zero no conjunto medido.** A derivação orbital
   inteira de `c₄(Γ_e)` (blocos `B2`…`B6`, graus 3–7) treina **e** faz holdout em
   `p ∈ {13,17,29,37,41,53}` — e os seis estão entre os 11 primos onde
   `c4_gamma_edge_01 = 0` em `resultados/tabela_bruta_c4_gamma_k6.csv` (38 linhas,
   `p` de 5 a 401). Como `validacoes/auditoria_prefixo_quintico_c4_gamma.py` define
   `m4 = SCALE_M4·c4` com `SCALE_M4 = 24·2¹⁴ = 393216`, o alvo agregado `M4` é
   **zero exatamente ali**. "Out-of-sample" existia (holdout `p=53`) e era vazio:
   o holdout estava dentro do mesmo estrato degenerado que o treino.
2. **O ingrediente que carregaria o conteúdo é constante.** O agregado
   `sum_{d≥1} e_d` fechava `≡ 0 (mod p−5)` em `p = 61,73,89` e isso foi lido como
   sinal modular. `validacoes/explicacao_soma_positiva_produto_sinais.py` (`S1-305`)
   imprimiu o par `(zeros, negs)` de cada padrão e achou **`zeros = 0` e `negs > 0`
   em todos**: logo `prod_i(1+s_i) − 1 = −1` ponto a ponto, a soma é `−|D4|` por
   álgebra, e a divisibilidade é de escala finita, não aritmética.

**Custo real, e é o maior desta lista desde a `LT-001`:** a rota `e7+e8` foi
estabelecida em `S1-298`/`S1-299` nos mesmos seis primos, **refutada na primeira
extensão genuína** — `p=61`, `S1-302`: `e7_res=40`, `e8_res=0`, `e7+e8_res=40 mod 56`
com `d4_ok=True` — e o contraexemplo **confirmado** pela contra-auditoria P0
`S1-303` (`direct_pattern_match=True`, `previous_csv_mismatches=[]`). `S1-304`
reproduziu a falha em `p=73` (`40 mod 68`) e `p=89` (`60 mod 84`). O agregado
sobrevivente caiu como tautologia em `S1-305`, e em `S1-306` o produto global
falhou no **primeiro primo não-degenerado**, `p=97` (`c4=70`, `N_all_positive=1680`,
resíduo `8 mod 92`). `S1-308` está `PIVOT`; `S1-309` reprovou cinco agrupamentos
em `29/29` linhas. **Nove tarefas** (`S1-300`–`S1-308`) para desmontar o que uma
coluna impressa na primeira teria decidido. Nada disso é erro de medição: todos
os números estão certos e foram reproduzidos.

**Frentes candidatas:** todas — a pergunta é sempre *"que quantidade é constante
em todas as minhas linhas sem que eu tenha reparado?"*.

| lab | ingrediente que pode estar constante/degenerado | a coluna que falta |
|---|---|---|
| `STV` | `c4_gamma_edge_01` no conjunto de treino; `(zeros, negs)` por padrão | é o caso de origem — as duas |
| `IPR` | famílias avaliadas só em escalas onde a contagem-alvo é rara ou nula | o valor do alvo por célula, antes da razão |
| `MER` | faixas de `x` onde o termo de erro domina o sinal | o alvo bruto por faixa, não só a razão/percentil |
| `CTB` | `x/q²` (a `LT-019` é a versão **domínio** deste mesmo defeito) | a razão ao limite do domínio, por linha |
| `SCH`, `KUM`, `GEA`, `GRC`, `PLP` | qualquer varredura cujo alvo seja zero/constante na parte barata da grade | histograma do alvo **antes** de ajustar |

**Teste mínimo, e é literalmente uma coluna:** antes de ajustar ou de ler
qualquer fechamento, imprima o **histograma do alvo** e o das quantidades
estratificadoras sobre o conjunto medido. Se o alvo for constante (em especial
zero) ou se um estratificador não variar, escreva isso ao lado do resultado e
**não** leia a regularidade como propriedade do objeto até medir um ponto fora
daquele estrato. Corolário barato: **um holdout só é out-of-sample se estiver
fora do estrato do treino** — sortear um ponto do mesmo estrato dá `PASSOU` de
graça.

**Relação com as outras lições, e é de ordem.** A `LT-007` conta *features vs
pontos*; aqui pode não haver ajuste nenhum (a face 2 é álgebra exata). A `LT-019`
é a versão **domínio**: lá se mede fora do conjunto onde a afirmação vale; aqui
se mede **dentro** de uma sub-região degenerada dele. A `LT-003` é erro de
referência (objeto medido ≠ objeto pretendido); aqui o objeto está certo e o
fechamento é real — só é implicado pela degenerescência do conjunto. E note o que
esta lição **resolve** que a `D-001` do `STV` deixou aberto: o gate do `AGENTS.md`
§44 avalia a fórmula em `p` **não-primo**, e não tem onde pisar quando ela contém
`u_p`/`T₅`, indefinidos fora do domínio. O teste de constância de estrato roda
**dentro** do domínio e pegou um caso que o §44 não alcançaria. Registrado como
`OP-052` — promovê-lo a §44.b é decisão do dono, não do diretor.

**Risco de falsa analogia:** constância **não** implica vacuidade. Um
estratificador pode ser legitimamente constante e a regularidade continuar
significativa; o que a lição obriga é a **declarar** a constância junto com o
resultado, não a descartá-lo. E cuidado com a direção da conclusão: os pontos
degenerados continuam corretos e úteis — inclusive para localizar onde o estrato
não-degenerado começa. O que eles não podem é ser lidos como evidência sobre o
regime geral.

---

## Como manter este arquivo

**Quem escreve:** o diretor, sempre que um ciclo produzir resultado — veredito,
devolução, refutação ou método que funcionou.

**Gatilho obrigatório (`AGENTS.md` §15):** ao registrar qualquer resultado, o
diretor responde por escrito:

> *"A estrutura abstrata deste resultado se aplica a algum outro lab inscrito?"*

Se sim, cria a entrada aqui com **estrutura abstrata**, **frentes candidatas** e
**risco de falsa analogia**. Se não, registra no diário que avaliou e por que não
transfere. **Não avaliar não é opção** — foi assim que o `MER` morreu por um
problema que o `IPR` já tinha resolvido.

**O que NÃO entra aqui:** resultado científico (fica no lab), ideia a testar
(vai para `DIRECOES-TRANSVERSAIS.md`), fato sobre um lab só sem estrutura
abstrata extraível.
