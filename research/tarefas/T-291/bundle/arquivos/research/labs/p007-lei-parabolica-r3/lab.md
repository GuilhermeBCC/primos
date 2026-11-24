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

### Atualização T-293 (2026-11-23): Perron fechado, Lema C no lugar de Fouvry–Iwaniec, leitura dos originais aberta; H1 segue hipótese

Nota datada, aplicada pelo `revisor-integrador` (`integrador-t293`) como entregue em `RES-T-293` (parecer `RC-T-293`, sem bloqueante, um achado maior de escopo e quatro menores, todos incorporados abaixo). Não altera o critério de encerramento nem as notas de `T-288`, `T-290` e `T-292`; **nenhum grau de certeza muda**.

`T-293` fechou por escrito dois dos pontos que `RES-T-292` §4.6 listava como esboçados ou citados, e **não cumpriu o terceiro**:

- **Perron fechado.** A separação de `D < mn ≤ 2D` por Perron truncado, com `T = D²`, `c = 1/ln x` e extremos meio-inteiros, está escrita por inteiro, com prova da fórmula truncada (Lema P1). Custo `2F ≈ 1,2·ln x` e erro `≪ x^(−1/2+ε)`; a cláusula 1 do critério de morte (erro `≫ x^(11/24)` em `D ≈ √x`) **não disparou**. O `revisor-critico` refez P1 linha a linha e com integração numérica própria (razão máxima `0,990` com `y` em `k = Y ± 1/2`: a cota é quase justa) (`RC-T-293`).
- **Contagem de Fouvry–Iwaniec substituída por prova direta, só para `α = β = 1`.** É o Lema C, que cobre o que a derivação usa e **não** é substituição geral do Lema 1 de Fouvry–Iwaniec. Forma `27·AB(1+ln 2S) + 48,9·ΔAB³`: a prova de `T-293` escreve `48,8`, e o crítico mediu que um passo da prova (`k ≠ 0`) exige `1,12·A` e não `1,1·A` para `A` não inteiro (`RC-T-293`, achado 3); o resultado `N ≪ AB log + ΔAB³` não muda. Testada por força bruta em 315 células com `A ≠ B` (executor) e em células próprias do crítico (maior razão `0,0473`, 0 violações), o que cobre o caso `H' ≠ M` que `RC-T-292` apontara.
- **Não cumprido: reler no original.** O objetivo da tarefa pedia reler no original Vaaler, a contagem de Fouvry–Iwaniec e o teste da segunda derivada de van der Corput. **Nenhum original foi lido**: Vaaler (Bull. AMS 1985) devolveu HTTP 403, e o `revisor-integrador` reproduziu o 403 em 2026-11-23 (`curl -s -o /dev/null -w "%{http_code}" -m 20` na URL de `ams.org` devolveu `403`; controle positivo, o mesmo comando em `arxiv.org/abs/2105.10844` devolveu `200`); Graham–Kolesnik é livro e não foi aberto; Fouvry–Iwaniec (J. Number Theory 1989) não tem texto aberto achado. A cláusula 2 do critério de morte diz "lido no original" e **não pode disparar sem leitura**: o `passou` não é conferência no original. Os enunciados de Vaaler e de van der Corput foram **lidos em fontes abertas que os citam** (Nowak arXiv 0809.3924; Ding arXiv 2211.10621, Lema 2.1; LWY Lema 2.3) `[LIDO — enunciado, fonte secundária]`, e as hipóteses foram conferidas contra as somas de `RES-T-292` §§4.2–4.3 e não são violadas.
- **Posição de `α` no teste da segunda derivada: consistente, não demonstrada.** O crítico abriu três PDFs abertos (arXiv 2211.10621, 1611.08044, 1203.5309): `α` é hipótese (`λ ≤ |f''| ≤ αλ`) e falta **um glifo imediatamente antes de `|I|`** nos três, onde `α` entra. Com `α ≤ 8,02` o uso vale nas duas posições, e nenhum expoente muda. A constante `λ₂` de `RES-T-292` §4.2 (ii) (`0,25`, contra `2/2,001³ ≈ 0,2496` com `B = 2,001D`) é o defeito de `OP-987`.
- **Estado, por pendência.** *Fechada:* separação por Perron; substituição da contagem de Fouvry–Iwaniec para `α = β = 1` (prova própria, conferida pelo crítico). *Continua aberta:* leitura de Vaaler e de van der Corput **no original** (`OP-985`, que agora cobre os três lemas); Ma–Wu (5.16) e a versão publicada de LWY não lidos (`OP-985`); a identidade de Vaughan e a classificação em tipos I e II continuam leitura. **H1\* segue hipótese**, sem promoção a claim; a Atualização T-292 continua valendo como escrita, e o critério (a) deste lab continua sem desfecho `resolvida` (a barra de `AGENTS.md` §2.5 não é substituída por esta nota).
- **Comandos.** O integrador reexecutou os cinco scripts da `outbox` (`node research/tarefas/T-293/outbox/codigo/<nome>.js`: `expoentes-t293`, `contagem-elementar`, `perron-numerico`, `perron-custo`, `lemas-numerico`; Node v26.7.0): saída sem nenhuma linha de diferença contra `tabelas/*.saida.txt` (`diff` após `tr -d '\r'`), e os `sha256` dos cinco códigos conferem com o evento 6. Numérico: apoio de tamanho pequeno, não prova.

### Atualização T-294 (2026-11-23): Vaaler e van der Corput lidos no original; H1 segue hipótese

Nota datada, aplicada pelo `revisor-integrador` como entregue em `RES-T-294`, com os ajustes de escopo de `RC-T-294` (achado maior 1 e menores 2 e 4; sem bloqueante). Não altera o critério de encerramento nem as notas anteriores; **o grau de certeza de H1 não sobe a claim**.

- **Leitura (AGENTS §2.11).** `T-294` leu, nas cópias que o dono forneceu (`research/labs/p007-lei-parabolica-r3/fontes-externas/`, `sha256` dos cinco arquivos conferido contra os sidecars), Vaaler, Bull. AMS 12 (1985): `[LIDO — p. 192 (Teorema 6, eq. (2.28)) e p. 206–212, incluindo a p. 209 (lida pelo crítico; o executor só a citou); as demais págs. não]`. De Graham–Kolesnik (1991), `[LIDO — págs. 6–9]`: convenção de §2.1, Teorema 2.1 (Kusmin–Landau) e Teorema 2.2 (van der Corput), ambos com prova, e os Lemas 2.3 e 2.4. O crítico releu por conta própria Vaaler p. 192/206/209/210 e G–K p. 6–8.
- **O que conferiu.** (i) O Teorema 18 de Vaaler **confere** com a forma usada em `RES-T-292` §§4.2–4.3 e `RES-T-293` §4.1 (majorante `k_N/(2N+2)`, `|c_h| ≤ 1/(2π|h|)`, dependência `D/H`); as três formas coincidem a `1,2e−15`, e há 0 violações em 154 049 pontos (executor) e em 240 000 (checagem independente do crítico). (ii) No Teorema 2.2 de G–K, `α` multiplica o primeiro termo: `α|I|λ^(1/2) + λ^(−1/2)`, lido no original (achado 2 de `RC-T-293` fechado).
- **Constante.** `C = 10` é **derivação do executor** a partir da prova da p. 8, refeita em papel pelo crítico, mais larga que a do livro, que escreve `≪`; a convenção do símbolo `≪` (capítulo 1 do livro) **não foi lida**. "Absoluta" vale por essa derivação, não por citação. A razão máxima medida é `1,197` em fase quadrática adversarial: **"constante 1" vale só nas fases reais** de `RES-T-293` §4.2 (razão `0,346`), não em geral.
- **Hipóteses.** O **texto de `RES-T-292` §4.2 não vale como escrito** em dois pontos; as **somas** não violam o teorema, e o critério de morte não disparou (julgado por `RC-T-294` pela letra de `tarefa.md`). (a) O Teorema 2.2 supõe `a, b` inteiros (§2.1, p. 6) e a soma do tipo I foi escrita em `(A/m, B/m]` com `A, B` meio-inteiros; `(⌊A/m⌋, ⌊B/m⌋]` soma **o mesmo conjunto de inteiros**, `λ` não piora e `α ≤ 8,05` para `D ≥ 1,9e4`. O tipo II **tem o mesmo defeito**: `RES-T-292` §4.3 usa `M, N` reais, e `N = 2^j` é premissa do executor, não do texto; vale o mesmo conserto `⌊·⌋` (`α ≈ 8,02` em `N = 1000`, `RES-T-294` §5.4). (b) `λ₂ = 0,25` de `RES-T-292` §4.2 (ii) não é cota inferior de `f''` com `B = 2,001D` (mínimo exato `0,249625`; `OP-987`); o teorema pede que **exista** `λ`, e `λ = 0,2496…` serve. Os expoentes `11/24` e `3/7` **não mudam** (`expoentes-t293.js` reexecutado: 107 `OK`, 0 `FALHA`). O defeito dos extremos tem `OP-991`.
- **O que continua faltando.** O Teorema A.6 de Graham–Kolesnik (apêndice) **não foi fornecido nem lido**: que a forma citada por outros artigos seja a de Vaaler é inferência. Fouvry–Iwaniec segue **substituído** pelo Lema C (`T-293`); Ma–Wu e o LWY publicado, **não lidos** (`OP-985`). A identidade de Vaughan e a classificação em tipos I e II são **leitura**; a conferência por enumeração é `T-295`. O pré-registro de `RES-T-294` só é verificável pelo cabeçalho dos scripts.
- **Comandos.** `node research/tarefas/T-294/outbox/codigo/vaaler-original.js` e `…/vdc-hipoteses.js`; `node research/tarefas/T-293/outbox/codigo/expoentes-t293.js`. Numérico: tamanho finito, apoio, não prova.
- **Estado.** H1\* continua **hipótese**. Pendência de leitura de Vaaler (Teorema 18) e de van der Corput (Teorema 2.2) **fechada**; o resto da lista acima segue aberto. O critério (a) deste lab continua sem desfecho `resolvida`, e a barra de `AGENTS.md` §2.5 não é substituída por esta nota.

### Atualização T-295 (2026-11-23): tarefa encerrada pelo critério de morte; identidade de Vaughan reproduzida; H1 segue hipótese

Nota datada, aplicada pelo `revisor-integrador` (`integrador-t295`). **Não altera nenhum grau de certeza das notas acima.** `T-295` falhou por critério de morte (leitura literal), **sem cadeia quebrada**, e o que a entrega trouxe fica na `outbox` como resultado de rigor R2, **não integrado**.

- **O que mediu.** `node research/tarefas/T-295/outbox/codigo/vaughan-faixas.js completo` (Node v26.7.0; o integrador reexecutou: `exit 3`, saída sem diferença contra `tabelas/` após `tr -d '\r'`) reproduz a identidade de Vaughan `A₁ + A₂ + A₃ = Λ` com `U = V = D^(1/3)` **exatamente** (vetores inteiros, `0` falhas) e em ponto flutuante com erro `3,553e−14 ≤ 1e−12`, em `1315` valores de `D` (grade, até `238329`) e `8561421` valores de `n ∈ (D, ⌊2,001D⌋]`. Esse é o conteúdo genuíno, e o parecer o confirma. Com `expoentes-cadeia.js` (frações exatas, saída idêntica), `11/24` e `3/7` seguem **dadas** as cotas de `RES-T-292`.
- **Por que falhou.** `tarefa.md` escreve o tipo II em `[D^(1/3)/2, 2D^(2/3)]`; essa é a faixa de rótulos de blocos de `RES-T-292` §4.3, e §4.1 delimita os elementos em `2,001·D^(2/3)`. Com a faixa da tarefa há `83` pares ativos fora (`n ∈ (2D, 2,001D]`); com a de §4.1, `0`. A causa é dupla: a constante `2` contra `2,001` **e** o domínio de `n`, que a tarefa não fixa (com `n ≤ 2D` o critério não dispara; `RC-T-295`, achado 3). O executor declarou o domínio no manifesto antes de medir. Julgado pela letra: critério não se muda depois do resultado, como em `T-292`.
- **O que segue sem comando (`RC-T-295`).** Que a classificação de §4.1 seja "confirmada" **não** está medido: o "`0` fora de §4.1" decorre das definições (`m³ > D` e `mk ≤ 2,001D` dão `k < 2,001·D^(2/3)`), e a enumeração não conta `|c(r)| ≤ log r`, o coeficiente `1` em `k` no tipo II de `A₂` nem `|β(e)| ≤ log e`. "Todos em `D = c³−1`" descreve a grade: com `D` contíguo há `5635` valores de `D` ativos fora de `c³−1` em `[2000, 300000]` [relato: `RC-T-295`, `act.js` do crítico no scratchpad dele; o integrador não reexecutou]. "O deslocamento é necessário" vale só dado `U = V = D^(1/3)`; a divisão `U = V = D^(1/6)` fica em `OP-992`. A comparação com a forma clássica por comando, o A.6, Ma–Wu e o LWY publicado seguem abertos (`OP-985`).
- **Estado.** H1\* continua **hipótese**; o passo "classificação em tipos I e II" de `RES-T-292` §4.6 **continua leitura** no que carrega peso para as cotas. O critério (a) deste lab continua sem desfecho `resolvida` (a barra de `AGENTS.md` §2.5 não é substituída por esta nota).

### Atualização T-296 (2026-11-23): cotas de coeficiente e rearranjo da decomposição de Vaughan conferidos por enumeração; critério de morte não disparou; H1 segue hipótese

Nota datada, aplicada pelo `revisor-integrador` (`integrador-t296`) como entregue em `RES-T-296`, com o parecer `RC-T-296` (`critico-t296`, severidade menor, sem bloqueante) já incorporado. Não altera o critério de encerramento nem as notas anteriores. **Estado de `T-296`: `passou`, no sentido de execução: o critério de morte pré-registrado não disparou.** **O grau de certeza de H1 não sobe a claim.**

- **O que mediu.** `node research/tarefas/T-296/outbox/codigo/vaughan-cotas.js pequeno` e `… grandes` (Node v26.7.0), com `U = V = D^(1/3)` (`b ≤ U` testado como `b³ ≤ D`), `n ∈ (D, ⌊2001D/1000⌋]`, em `D` = **todo inteiro** de `27` a `3000` e mais `10^4`, `10^5`, `123456`, `999999`, `10^6` (`6739839` valores de `n`, duas execuções). Definições copiadas de `RES-T-292` §4.1 no manifesto antes de medir; `c(r)` e `β(e)` calculados **pela definição**, sem reaproveitar o código de `T-295`. O integrador reexecutou `controles`, `pequeno` e `grandes`: `sha256` do código igual ao do evento 6, saídas sem diferença contra `tabelas/` após `tr -d '\r'`, salvo o campo `tempo=` de duas linhas de `grandes`.
- **(a)** `|c(r)| ≤ log r` para **todo** `r ≤ ⌊D^(2/3)⌋`: `0` violações; maior excesso `1,776e−15`; a cota é **justa**, com igualdade em `44330 + 980` pares `(D, r)`. A igualdade vale para `r` primo `≤ V` (e `p^j ≤ V`), **não** para primo com `V < r ≤ D^(2/3)`: nesses `c(r) = 0` (o crítico mediu `D = 1000`: `0` de `21` primos em `(10, 100]` com `c(r) ≠ 0`); a frase de `RES-T-296` §5 (i), "igualdade em `r` primo `≤ D^(2/3)`", está **errada** neste ponto e fica corrigida aqui (`RC-T-296` achado 1). **(b)** `|β(e)| ≤ log e` para todo `e ≤ ⌊2001D/1000⌋`: `0` violações. **(c)** `A₁ + A₂ + A₃ = Λ(n)` coeficiente a coeficiente em vetores inteiros de `log p`: `0` falhas em `6739839` valores de `n`. **(d)** pares ativos (coeficiente não nulo) de `A₃` com `b ∈ (U, B/V]` e `e ∈ (V, B/U]` e de `A₂` com `r ≤ D^(2/3)`: `0` fora; nenhum divisor `r > D^(2/3)` de `n` tem parcela `(b,c)`.
- **Controle positivo, e o que ele não cobre.** Sinal de `A₂` trocado, índice de `A₂` com `r < D^(2/3)/2`, limite de (a) por `0,5·log r`, limite de (b) por `0,5·log e` e faixa de `A₃` reduzida a `(U, B/(2V)]` **falham os cinco** em `D ∈ [27, 700]`; a faixa de `A₃` é atingida (`28` valores de `D` têm `b` na cota). Esses controles pegam erro de **valor** (sinal, índice, limite, faixa), **não** erro de **domínio**: o crítico mostrou que `B + 1` e `n` desde `D + 2` passam sem disparar, porque identidade e cotas valem para qualquer `U, V, B`; a fidelidade ao domínio repousa nas guardas `BigInt` de `limites()` e no confronto com `tarefa.md`, não nos controles (`RC-T-296` achado 2). O "float independente" de `RES-T-296` §1 e §3.2 usa o **mesmo crivo** do verificador: é uma **segunda camada**, não conferência independente (achado 3); a independência vem da reprodução do crítico, abaixo.
- **O que isso vale, e o que não vale.** (a), (b), (d) e o rearranjo (c) têm **prova de uma a cinco linhas** (desigualdade triangular contra `Σ_{c|r} Λ(c) = log r`; partição de `Σ_{bc|n} μ(b)Λ(c)` por `b ≤ U` e `c ≤ V`, com `Σ_{b|m} μ(b) = [m=1]`), do executor e **refeitas linha a linha pelo `revisor-critico` em `RC-T-296`, sem achado de mérito**; segundo o parecer, a enumeração foi reproduzida em outra implementação (crivo linear próprio, convolução aditiva) em `17` valores de `D`, incluindo `D = c³` e `D = c³ ± 1`, com `0` violações e erro máximo `5,7e−14`; **o integrador não reexecutou esse código do crítico**. A enumeração confere a **transcrição das definições para código** e a ausência de erro de corte; não acrescenta evidência analítica além das provas, como `RC-T-295` achados 1 e 2 já indicavam. Isso fecha o que `RC-T-295` achado 2 listava como não contado: `|c(r)| ≤ log r`, `|β(e)| ≤ log e` e o coeficiente `1` em `k` no tipo II de `A₂` (que é consequência de `c(r)` não depender de `k`).
- **O que continua sem comando ou sem leitura no original.** (i) A derivação do rearranjo **não foi comparada** com o texto de Vaughan (1980, fórmula (3)), **não lido**; só com a identidade de Möbius (o crítico recusou a oportunidade de abrir isso à parte; a atribuição fica como linha de andamento em `OP-985`, ato do planejador). (ii) As cotas de soma de `RES-T-292` §§4.2–4.3 (Vaaler, van der Corput, separação) e os expoentes `11/24` e `3/7` seguem **dadas as cotas**: `expoentes-cadeia.js` de `T-295` transcreve as fórmulas, não as refaz. (iii) Teorema A.6 de Graham–Kolesnik, Ma–Wu e o LWY publicado, não lidos (`OP-985`). (iv) A divisão `U = V = D^(1/6)` (`OP-992`). (v) A derivação inteira segue reconstrução de um agente. (vi) A enumeração é em `2974` valores contíguos de `D` mais cinco: para "todo `D`" valem só as provas.
- **Estado.** H1\* continua **hipótese**. O passo "cotas de coeficiente e rearranjo da decomposição" de `RES-T-292` §4.1 passa de "leitura minha, sem comando" a **comando mais prova curta revisada pelo crítico**; o resto da cadeia fica como acima. O critério (a) deste lab continua sem desfecho `resolvida` (a barra de `AGENTS.md` §2.5 não é substituída por esta nota).

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Extrapolação assintótica ancorada `C(theta,n) = C_infinito(theta) + a/ln(mn)`: **refutada numericamente** neste lab. A medição robusta de `C(1/2,N)` estabiliza em ~1,14 e **não** converge para 1,1049 entre `N=10^4` e `3.10^6` (erro 2,7-4,4%); a extrapolação é instável (1,115 com 6 escalas, 1,075 com as 3 maiores). Critério pré-registrado `< 0,5%`: **FALHOU**. Escalar para `10^8-10^9` não resolve — a convergência é logarítmica-lenta e o erro ficaria em ~2%.

- A parábola `C(theta) ~ 0,76 + 1,65.theta(1-theta)` como lei: dá `C(1/2) = 1,1725` contra o valor **exato** `1,1049` (`C-091`) — 6,1% de erro na única âncora exata, e os coeficientes `(A,B)` derivam com `n` (fits pré-assintóticos, verificado até `n = 1,2.10^6`). Serve como forma a testar, nunca como resultado.

- Lei linear homogênea `(k-1)C` para o multinomial: **REFUTADA** (desvios de até 11,3% em `k=5,6`) e retratada em `R-04`.

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->
