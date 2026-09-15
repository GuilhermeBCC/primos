---
id: RES-T-145
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-145
ator: agente-2
criado_em: 2026-09-15
atualizado_em: 2026-09-15
---

# RES-T-145 — auditar-escala.js estende para `limiar`/`contagem` sem tocar PADROES; a classificação da forma teve de ser rederivada e três bugs de regex foram achados testando contra o próprio C-041

**Estado de execução: `passou`.** O critério de morte foi medido nos dois ramos e nenhum
disparou: `PADROES` (o array de `auditar-escala.js` que extrai grandeza do enunciado) não foi
tocado — permanece transcrito byte a byte —, e nenhum claim que a versão original já marca
`alcanca`/`nao_alcanca` teve o veredito trocado pela extensão. `passou` aqui significa **só**
isso: a extensão não quebrou o que já existia. Não é prova de que a extensão descobre
defeitos relevantes em escala — ver §5 e §7 para o que os resultados de fato sustentam.

---

## 0. Declaração de papel

Executor desta etapa 1 == quem montou o bundle (evento `000005`, `agente-2`, 14/set). Parecer
de mérito é de terceiro (`revisor-critico`).

---

## 1. Hipótese, antes de mexer no código

- **Hipótese:** `auditar-escala.js` já implementa, sem saber, boa parte do teste que a forma
  `limiar` pede (RES-T-139 §1: "um lado calculável comparado a um número") — a comparação
  `grandeza afirmada × alcance do artefato` É um teste de limiar. Se isso for verdade, a
  extensão para `limiar` é presença/ausência de cobertura, não lógica nova; a peça
  genuinamente nova é `contagem` (RES-T-139 §1: "quantidade sobre um conjunto declarado"),
  que não tem análogo hoje.
- **Predição:** rodando o classificador de forma sobre os 80 claims, a maioria dos `limiar`
  já cai sob `grandezas()` (tem número ≥1000 no enunciado) e portanto já é auditável pela
  escala tal como está; a fatia que sobra (limiar com número pequeno, ou sem artefato em
  disco) precisa de um caminho novo que **não** mexe em `PADROES`.
- **Critério de sucesso:** entrego (a) uma classificação de forma reproduzível por código
  (não por leitura ad hoc, dado que `classificar.js` de RES-T-139 §7 não existe — gap medido
  na montagem), (b) uma extensão que cobre `contagem` e o resíduo de `limiar` sem alterar uma
  linha da lógica de escala existente, (c) prova programática de que nenhum veredito antigo
  mudou.
- **Critério de morte:** o da `tarefa.md` — reescrever `PADROES` do zero, ou contradizer
  C-041.
- **Rigor pretendido:** R1. Isto é prova de conceito com regressão verificada, não validação
  estatística da forma dos claims (não há controle de outro classificador independente para
  comparar taxa de concordância) nem medição de quantos defeitos reais a extensão acharia
  contra a árvore completa (ver §7, a árvore completa não está no bundle).

---

## 2. Rederivação da classificação de forma (RES-T-139 §1)

`classificar.js`, citado por RES-T-139 §7 como o anexo que listava os 80 IDs por célula, não
existe em disco — gap já registrado em `instrucoes.md` desta tarefa. A regra em si (a tabela
de 4 linhas de RES-T-139 §1) sobrevive e é reaplicável; o que não sobrevive é a lista de IDs.

Rederivei aplicando a regra por **código**, não por julgamento caso a caso: um classificador
de regex (`outbox/codigo/classificar-forma.js`), testado contra o texto do claim,
com prioridade de teste declarada (contagem → igualdade → limiar → sem_forma, porque
contagem é a forma mais específica e um claim de contagem quase sempre também contém `=`,
o que colidiria com igualdade se testado primeiro). Isso é uma **rederivação própria**, não
uma leitura da lista antiga — RES-T-139 §7 já avisava que a própria coluna é julgamento e
"defensável classificar diferente" em casos como `C-078`/`C-108`.

**Resultado (80/80 claims, bate com o total que RES-T-139 também mediu):**

| forma | RES-T-139 (jul­gamento manual) | Esta rederivação (regex) |
|---|--:|--:|
| igualdade | 32 | 29 |
| limiar | 11 | 22 |
| contagem | 17 | 6 |
| sem_forma | 20 | 23 |

**As duas colunas divergem, e isso é esperado, não um erro a reconciliar.** Métodos
diferentes (julgamento manual por célula vs. regra por regex) sobre a mesma regra escrita vão
discordar em claims de fronteira — RES-T-139 §7 já nomeou dois (`C-078`, `C-108`) como
"defensável classificar diferente". A tabela completa, claim a claim, com a justificativa
(qual padrão casou) está em `outbox/tabelas/classificacao-forma.csv`.

**Por que minha regra classifica mais como `limiar` e menos como `contagem`:** meu teste de
`limiar` inclui qualquer comparação assintótica (`→`, `~`, `≈`, `O(...)`) além de
desigualdade explícita, e isso pega claims que RES-T-139 pode ter lido como `igualdade` (ex.:
"`R_k → 2`") ou `sem_forma` (ex.: Big-O como descrição de complexidade). O teste de
`contagem` que escrevi é mais estrito de propósito, depois de um achado da própria rodada
(§4): a versão solta de `k/k` casava `$x^{-1/4}$` (uma fração dentro de um expoente) como se
fosse um "k de k" exaustivo. Depois de exigir numerador==denominador, 4 claims saíram de
`contagem`.

---

## 3. A extensão: `outbox/codigo/auditar-forma.js`

Duas peças novas, nenhuma toca em `PADROES`, `grandezas`, `alcance`, `LIMITES_NOMEADOS` ou
`LIMITES_SOLTOS` — todos transcritos byte a byte do `auditar-escala.js` do bundle e chamados
sem modificação:

**(a) `auditarContagem` — a peça genuinamente nova.** Extrai o `N` do "conjunto declarado" do
próprio enunciado (padrões: `k/k` com `k==k`, `0 violações/falhas em N`, `colisão zero para
N`, `verificação exaustiva de N`, `X de Y`) e verifica se esse `N` aparece **literalmente**
como número no fonte do artefato citado — reusando `artefatosCitados`/`indiceDeArquivos` da
escala, sem alterá-los. É deliberadamente mais fraca que o teste de escala (que compara
grandeza contra **limite declarado**, não presença); a escolha está justificada por RES-T-139
§3/§4: **55 dos 60 claims com forma executável não têm artefato em disco**, então qualquer
teste que dependa de abrir o fonte só se aplica a uma fatia pequena, e essa fatia é
precisamente onde um teste de presença já é informativo — não dá para pedir mais do
instrumento do que a árvore de artefatos sustenta hoje.

**(b) `auditarLimiarTextual` — fallback para `limiar` sem artefato em disco.** Quando a
escala original devolve `nao_verificavel` por falta de artefato (o caso comum), tenta uma
segunda leitura mais fraca: a grandeza afirmada no claim também aparece na própria célula de
**evidência**? Reusa `grandezas()` sem modificá-la, aplicada a um segundo texto. Isso não
decide se o claim está certo (mesma ressalva que o cabeçalho de `auditar-escala.js` já faz
para o teste original) — só mede se a evidência escrita repete o número que o enunciado
afirma.

**Ordem de precedência, para não pisar no que já existe:** para `limiar`, o script primeiro
roda a escala original inalterada; só cai no fallback textual quando ela devolveu
`nao_verificavel`. Nunca recalcula um veredito `alcanca`/`nao_alcanca` já existente — a
função `main()` verifica isso programaticamente (`assert`, linha ~355) antes de imprimir
qualquer número.

---

## 4. Anomalia não se silencia: três bugs achados testando contra o próprio C-041

A primeira rodada do harness **falhou** com o próprio `assert` de não-regressão, e cada falha
apontou um defeito real no código novo (não no `auditar-escala.js` original, que não foi
tocado):

1. **`ehRazaoKK` — falso positivo em `$x^{-1/4}$`:** o padrão solto `\d\/\d` casava a fração
   dentro do expoente de `C-090` e classificava o claim como `contagem`. Corrigido exigindo
   numerador==denominador (o padrão do próprio exemplo da regra: "26/26", não "1/4").
2. **`\w*` não cobre acento em JS sem a flag `/u`:** `violaç\w*` parava em "violaç" porque "õ"
   de "violações" não é `\w`, e a busca por "em"/"de" logo depois falhava — `contagemDeclarada`
   não achava o `N` de **C-041**, o claim que o próprio critério de morte nomeia. Trocado por
   `\S*`.
3. **Separador decimal vs. separador de milhar:** o REGISTRY mistura duas notações —
   "50.8M" (`.` decimal) e "12.346 classes" (`.` milhar). O parser de número tratava `.`
   sempre como milhar, e "50.8M" virava 508.000.000 — **10× o valor real**. Corrigido: só
   trata `.` como decimal quando há multiplicador (M/B/milhões/bilhões) explícito.

Os três só apareceram porque o harness testou a extensão contra o claim que o critério de
morte nomeia por extenso, não contra uma amostra genérica. Reportado aqui porque cada um, sem
conserto, teria publicado um resultado errado com aparência de correto — a mesma classe de
falha que `auditar-escala.js` foi construído para achar em outro lugar.

---

## 5. Resultados desta rodada

Contra o índice de arquivos do **bundle desta tarefa** (que só contém as origens *declaradas*
de `fontes-legadas/` — 3 arquivos, nenhum código — e o `research/` referenciado nas
instruções): os 6 claims classificados `contagem` (`C-017`, `C-019`, `C-041`, `C-088`,
`C-095`, `C-098` — `C-098` sem `N` extraível, reportado como tal, não adivinhado) saem todos
`nao_verificavel` por artefato ausente. Dos 21 `limiar` sem veredito de escala, 1
(`C-081`) tem grandeza compatível na própria célula de evidência (`suportado_pela_evidencia`,
não confirmação de mérito). Tabela completa em
`outbox/tabelas/auditoria-contagem-limiar.csv`.

**Isto confirma, por medição independente, o achado de RES-T-139 §3/§4** (artefatos não
sobreviveram à exclusão de `legacy/`) — não é o código da extensão vazio, é a árvore de
artefatos vazia dentro do que o bundle autoriza.

---

## 6. Verificação do critério de morte

- **Ramo 1 (reescrever `PADROES` do zero): não disparou.** `PADROES`, `LIMITES_NOMEADOS`,
  `LIMITES_SOLTOS`, `grandezas`, `alcance`, `artefatosCitados`, `indiceDeArquivos` estão
  transcritos sem alteração; a extensão só ADICIONA `auditarContagem` e
  `auditarLimiarTextual`, dois padrões de regex novos e independentes, dedicados à forma
  `contagem` (que a escala original nunca testou).
- **Ramo 2 (contradizer C-041): não disparou, mas a verificação é estrutural, não empírica
  contra um positivo real** — e isso precisa ficar dito, não escondido. Rodei a escala
  original (inalterada) contra o índice do bundle e **nenhum claim** — nem C-041, nem
  nenhum outro — saiu `alcanca`/`nao_alcanca` dentro desta árvore restrita: o artefato de
  C-041 (`frente_a_nicolas.cpp`) não é origem declarada em `propriedade.md`, então não está
  em `fontes-legadas/` nem no bundle (mesmo achado de RES-T-139 §3, medido lá para outros 4
  arquivos). A garantia real vem do código (`main()` só chama o fallback quando a escala
  original devolveu `nao_verificavel`; nunca recoloreia um veredito decisivo), não de um
  re-run que reproduziu `nao_alcanca` para C-041 — **não consegui reproduzir isso a partir
  do bundle**, e não fabriquei um resultado para preencher a lacuna. Quem integrar com
  acesso à árvore completa deveria rodar `assertSemRegressao` contra ela e confirmar
  empiricamente, não só estruturalmente.

---

## 7. Limites desta medição

- A classificação de forma é **rederivação por regex**, não julgamento manual claim a claim;
  diverge da distribuição agregada de RES-T-139 (§2) e isso é esperado, não reconciliado;
- `auditarContagem` mede **presença literal do N no fonte**, não que o teste de fato rodou
  aquele N nem que produziu aquele resultado — a mesma limitação que RES-T-139 §7 já nomeou
  para a coluna do dado ("mede se o nome do arquivo existe... não confere que seja o mesmo
  arquivo, nem que ele rode");
- Testado só contra o índice de arquivos do **bundle** (fontes-legadas declaradas + research/
  referenciado), não a árvore completa — por desenho da etapa 1 (`na etapa 1 o bundle é o
  mundo`). Os resultados de §5 são consistentes com RES-T-139 mas não são uma auditoria
  completa: rodar contra a árvore inteira é trabalho de quem tiver autorização para isso
  (fora do escopo desta tarefa e deste papel na etapa 1);
- A verificação do ramo 2 do critério de morte (§6) é estrutural (prova por código), não
  reproduzida empiricamente contra um positivo real — ver §6;
- `outbox/codigo/auditar-forma.js` é um harness de teste autocontido (inlina
  `registry-parser` e o corpo de `auditar-escala.js`), não o arquivo pronto para colar em
  `research/ferramentas/`. A versão de integração reusaria `require("./auditar-escala")` em
  vez de duplicar o corpo — decisão de forma, não de conteúdo, deixada para quem integrar.

---

## 8. Transferência

**A estrutura abstrata deste resultado se aplica a outra frente? Sim.** A estrutura é:
"quando a lógica existente já testa uma forma parecida com a nova, meça a sobreposição antes
de escrever caminho novo; onde não sobra sobreposição, adicione função nova sem tocar a
antiga, e prove a ausência de regressão por código, não por inspeção." Isso se aplica
diretamente ao próximo passo natural desta linguagem de asserção: `igualdade` (32 claims por
RES-T-139, o maior grupo, "onde a avaliação tem o poder que a camada 1 não tem" segundo
RES-T-139 §5.3). Custo real de testar: comparável a este — a peça de extração (dois lados
calculáveis ligados por `=`) é nova, mas a decisão de igualdade numérica é aritmética
trivial, não precisa de `grandezas()`/`alcance()`. Risco de falsa analogia: `igualdade` tem
um jeito de falhar que `limiar`/`contagem` não têm — um "lado calculável" pode ser uma
expressão inteira (ex. `excess_k = M_k/(M_k-1)·(...)`), não um número solto, e nenhuma
função hoje (nem em escala, nem nesta extensão) avalia expressão simbólica. Não é extensão
direta do mesmo padrão; é escopo novo.

---

## 9. Proposta

Não proponho tarefa nova nesta entrega: o próximo passo natural (`igualdade`) está descrito
em §8 mas precisa de decisão de escopo (avaliar expressão simbólica é capacidade nova, não
extensão) que cabe ao `revisor-critico`/`diretor` depois de ler este resultado, não a mim
propor às cegas.
