---
id: LAB-P007-LEI-PARABOLICA-R3
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem_legada: legacy/labs/p007_lei_parabolica_r3/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-11-23
---

# LAB-P007-LEI-PARABOLICA-R3 — p007_lei_parabolica_r3

## Objeto


Formulado pelo diretor (agente-1) em 2026-08-14, a partir de `obsidian/labs/p007_lei_parabolica_r3/README.md` (que absorveu a proposta `P-007` e se declara sede única da linha) e `LOG_PESQUISA.md`, congelados no bundle de `T-034`:

**`C_infinito(theta)`**, a constante de ruído de Kummer do binomial geral `binom(mn, rn)` com `theta = r/m`, definida por `ln(bloco ruidoso) = soma_{p<=sqrt(mn)} v_p . ln p ~ C(theta) sqrt(mn)` — existe **forma fechada** de `C_infinito(theta)`, derivada da estatística de carries, que reproduza **exatamente** a âncora `C_infinito(1/2) = 1/2 + eta(1/2) = 1,1048986` (`C-091`) e sobreviva a teste fora da amostra com `r > 1`?

A rota numérica para responder isso está **fechada**: é resultado do próprio lab, não hipótese.

## O que este lab NÃO é


- Não é a rota numérica de extrapolação — **refutada aqui** (passo 1);
- Não é a medição de `C_k` do multinomial k-central — objeto de `LAB-GENERALIZACAO-RUIDO-CENTRAL`, que consome `C(theta)` daqui pela decomposição telescópica. **Sobreposição registrada** e não resolvida por este diretor (ver `research/tarefas/T-034/outbox/propostas.md`);
- Não é a densidade `K`-free multidimensional (`LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES`);
- Não é curadoria nem redação: o legado é explícito em que a linha está travada em **trabalho analítico**, e nenhuma quantidade de ciclo de curadoria a destrava.

## Herança

Lab legado em `legacy/labs/p007_lei_parabolica_r3/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento


Formulado pelo diretor (agente-1) em 2026-08-14. Encerra quando:
(a) a forma fechada de `C_infinito(theta)` existir e passar no teste fora da amostra com `r > 1` (`theta = 2/5` via `binom(5n,2n)`, `theta = 3/7`) — desfecho `resolvida`, e só então há R3;
(b) se demonstrar que a estatística de carries não produz forma fechada para `theta` geral — desfecho `abandonada`, com o obstáculo escrito.
Gate obrigatório por construção (§44): a palavra "lei" sugere fórmula fechada sobre quantidade aritmética, e **toda** candidata tem de ser avaliada FORA do domínio antes de qualquer promoção — erro semântico é invisível a controle estatístico (`LT-003`, já custou um R3 retratado ao lab `STV`).

## Resultado intermediário (T-288, OP-981, 2026-11-23)

Nota datada, aplicada pelo `revisor-integrador` como entregue em `RES-T-288` (parecer `RC-T-288`,
sem bloqueante). Não altera o critério de encerramento acima.

`T-288` levou pela barra a hipótese de `OP-981` (nota `forma-fechada-ruido-2026-11-23.md`). Estado em `RES-T-288`: o critério (a) **não está cumprido**, porque a forma é **condicional** a uma hipótese explícita H1.

- **Provado** (Teorema A de `RES-T-288`, seção 3): para todo `i ≥ 2` fixo, `Σ_{p≤N^(1/i)} ln p · g(N/p^i) = c_i N^(1/i) + o(N^(1/i))`, com `c_i = −ζ(1/i)(Σ_j θ_j^(1/i) − 1)`; só usa o teorema dos números primos e a fórmula de Mellin de ζ. Em `i = 2` é o termo `−ζ(1/2)(Σ√θ_j − 1)`. A soma das parcelas `i ≥ 3` é `O(N^(1/3) ln N)`. Leitura linha a linha pelo `revisor-critico` (`RC-T-288`), sem comando para a prova em si.
- **Provado** (Proposição B, seção 4.2): a média sobre `n` da parcela `i = 1`, `(1/X) Σ_{X≤n<2X} S_1(mn)/√(mn)`, tende a `(k−1)/2`.
- **Hipótese H1** (aberta): `S_1(N)/√N → (k−1)/2` para cada `N`. Suficiente: `Σ_{p≤√N} ln p · ψ(aN/p) = o(√N)` para `a ∈ {θ_j, 1}` (soma exponencial sobre primos em `p ≤ √N`). Profundidade: [LIDO — Apêndice A integral de Du–Lagarias, arXiv 2006.15439] trata a faixa complementar `m > √n` (Granville–Ramaré, Teorema 9', só pelo enunciado citado ali; Ma–Wu, Proposição 3.1, não lido); o resto do corpo foi só varrido por palavra-chave. Isso não estabelece que a literatura não cobre este lado.
- **Numérico** (código independente, `RES-T-288` seção 6): 18 casos, `N` de `1e8` a `7,9e15`; com a previsão corrigida (limite mais parcelas `i ≥ 3`, estas heurísticas), `|C/pred − 1| ≤ 0,29 %` em `N ≥ 1e13` e `≤ 0,05 %` em `N ≈ 7,9e15`. O limiar de 0,3 % é **descritivo**, não pré-registrado: `RES-T-288` o apresenta como pré-registro gravado no cabeçalho do código, mas `ls -l --time-style=full-iso` dá ao código mtime 16:37:23 e à saída 16:28:40, e `git log` só o mostra a partir do commit `e492d781` (16:40:32); a ordem em relação à primeira medição não é verificável (`RC-T-288`, achado 1), e 0,29 % cai a 0,01 ponto do limiar. Isso apoia a forma; não prova H1.
- **Precedência:** a constante não foi achada publicada, em oito consultas de buscador e um corpo lido parcialmente. **Não** é negativo (`RES-T-288` seção 5); `T-291` continua a busca.

A forma continua hipótese do Guilherme Farias Lima até H1 passar pela barra. Próximos passos abertos: `T-289` (H1 em média quadrática), `T-290` (H1 pontual), `T-291` (precedência).

### Atualização T-290 (2026-11-23): H1 por citação, condicional

Nota datada, aplicada pelo `revisor-integrador` como entregue em `RES-T-290` (parecer `RC-T-290`, sem bloqueante, um achado maior e quatro menores, todos incorporados abaixo). Não altera o critério de encerramento nem o texto de `T-288` acima.

`T-290` cobre H1\* (`Σ_{p≤√N} ln p · ψ(aN/p) = o(√N)`, `a ∈ {θ_j, 1}`) **por citação**, e a cobertura é **condicional à Proposição 4.1 de Liu–Wu–Yang (arXiv 2105.10844 v1)**: eq. (4.3), `Σ_{d∼D} Λ(d) ψ(x/(d+δ)) ≪ (x²D⁷)^(1/12) x^ε` para `x^(6/13) ≤ D ≤ x^(2/3)`, aqui com `δ = 0`, mais a cota de Chebyshev para `d ≤ 2x^(6/13)`. Resulta `Σ_{p≤√N} ln p · ψ(aN/p) = O(N^(6/13+ε))`; o **expoente final é 6/13** (os blocos não triviais dão `11/24`, menor que `6/13`, e não decidem o expoente). Com o Teorema A de `RES-T-288`, `C(N) → (k−1)/2 − ζ(1/2)(Σ_j √θ_j − 1)`, com erro do passo 1 `O(N^(−1/26+ε))`.

- **Grau de certeza.** A forma fechada vale incondicionalmente **se** a Proposição 4.1 de LWY estiver certa. Isso não é prova do Guilherme nem verificada por quem a usou: é preprint v1 (a página arXiv consultada pelo `revisor-critico` em 2026-11-23 lista só v1, sem referência de periódico), o termo tipo I é delegado a Ma–Wu eq. (5.16), **não lido** por executor nem crítico, e a Proposição 3.1 e o Lema 2.1 de LWY não foram refereados. Por isso H1 **segue como hipótese até a verificação**; o que mudou é que ela passou a ter uma fonte nomeada. A verificação independente é a `T-292`.
- **Profundidade.** [LIDO — §§3–5 de LWY, enunciado e prova; Ma–Wu (5.16) NÃO LIDO]. O `revisor-critico` refez à mão o termo tipo I (resulta `(x³D²)^(1/9)`, o terceiro termo de (4.2)) e o tipo II no caso crítico `M = N = x^(1/4)` (`x^(11/24)`): sem defeito achado, mas é reconstrução e não leitura de (5.16). A álgebra dos expoentes reproduz por `node research/tarefas/T-290/outbox/codigo/expoentes-prop41.js` (saída igual à guardada, conferida pelo integrador).
- **Numérico.** Conferência numérica **compatível** com a cota (`RES-T-290` §6): `rms R(x)` com razão `0,929`–`1,086` ao modelo de somas independentes em `x` de `1e8` a `8e15`, expoente `−0,230` [relato: `RES-T-290` §6.1, saída de `h1star-pontual.js`, reproduzida pelo `revisor-critico` em `RC-T-290`; o integrador não a reexecutou, rodou só `expoentes-prop41.js` e `derivados.js`]. Não discrimina entre a tese e rivais de mesma ordem (efeito de borda `p ≈ √x`), e o teorema só exige `≤ −1/26`; é apoio, não prova.
- **Anomalia de 4,11σ** (`h1star-adversarial.js`, `K = 10`, `X = 1e10`): explicada por medida do `revisor-critico` (`RC-T-290`): o máximo de 6000 valores consecutivos de `c` está dentro da janela de 60 e é o extremo de uma cauda (esperados `0,26` eventos a `4,09σ`) [relato: medida do `revisor-critico` em `RC-T-290`, script no scratchpad dele, não reexecutada pelo integrador]; o efeito de borda `p ≈ √x` foi medido e não a explica. Não ameaça a tese.
- **Critério (a) deste lab.** Continua **não cumprido** para efeito de desfecho: depende da citação, e a barra de `AGENTS.md` §2.5 não promove nada por este lab. `T-289` (média quadrática) deixa de ser o único caminho para H1, mas segue com mérito como prova independente da citação (`OP-984`). Precedência da constante: `T-291`.

### Atualização T-292 (2026-11-23): tarefa encerrada pelo critério de morte; H1 segue condicional

Nota datada, aplicada pelo `revisor-integrador` (`integrador-t292`). **Não altera nenhum grau de certeza da Atualização T-290 acima.** `T-292` foi contratada para ler Ma–Wu (5.16) no corpo e refazer a prova; o corpo não pôde ser obtido (paywall), a cláusula 2 do critério de morte disparou como escrita, e a tarefa **falhou por critério de morte**, sem integrar o que a entrega trouxe além do contrato. O vão está em `OP-985`. Fica então desatualizada a frase da Atualização T-290 de que a verificação "fica com `T-292`": a verificação de Ma–Wu (5.16) **não foi feita**.

- **O que existe, sem integração.** A `outbox` de `T-292` contém uma prova própria, escrita por `cientista-t292`, da cota `Σ_{p≤C√x} ln p · ψ(x/p) ≪ x^(11/24+ε)` sem a Prop. 4.1 de LWY nem Ma–Wu (5.16); o `revisor-critico` a refez linha a linha em expoentes e não achou erro (`RC-T-292`, sem bloqueante). É **resultado excedente, fora do contrato original**, de rigor R2, e **não entra** nesta nota como evidência.
- **Condicionantes que o parecer deixou.** A prova depende do Lema 1 de Fouvry–Iwaniec, citado e não lido na fonte, e o caso `H' ≠ M` da contagem não foi testado; a separação por Perron (§4.6) é tratável, mas está só esboçada. O fechamento dos passos citados e esboçados é `T-293`. Até lá, H1\* segue **hipótese**, e a forma segue condicional como escrito acima.
- **Discordância com LWY v1.** O termo impresso em (4.7) difere do que se obtém por substituição, e não afeta a faixa `D ≤ √x`; a forma correta de (3.2) com a normalização exata não foi lida (`RC-T-292`, achado 6).
- **Numérico.** O apoio de `contagem-lema21` vale só para a constante; a convergência a `c` oscila em torno dele para `δ = 0,05` (`RC-T-292`, achado 5).

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Extrapolação assintótica ancorada `C(theta,n) = C_infinito(theta) + a/ln(mn)`: **refutada numericamente** neste lab. A medição robusta de `C(1/2,N)` estabiliza em ~1,14 e **não** converge para 1,1049 entre `N=10^4` e `3.10^6` (erro 2,7-4,4%); a extrapolação é instável (1,115 com 6 escalas, 1,075 com as 3 maiores). Critério pré-registrado `< 0,5%`: **FALHOU**. Escalar para `10^8-10^9` não resolve — a convergência é logarítmica-lenta e o erro ficaria em ~2%.

- A parábola `C(theta) ~ 0,76 + 1,65.theta(1-theta)` como lei: dá `C(1/2) = 1,1725` contra o valor **exato** `1,1049` (`C-091`) — 6,1% de erro na única âncora exata, e os coeficientes `(A,B)` derivam com `n` (fits pré-assintóticos, verificado até `n = 1,2.10^6`). Serve como forma a testar, nunca como resultado.

- Lei linear homogênea `(k-1)C` para o multinomial: **REFUTADA** (desvios de até 11,3% em `k=5,6`) e retratada em `R-04`.

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->
