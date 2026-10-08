---
id: bundle:772c174b-0895-46d8-9c04-e43b301a37ca:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:772c174b-0895-46d8-9c04-e43b301a37ca
---

# Instrucoes

Proposta pelo executor de sato-tate-vertical-cliques, confirmada por agente-6. Motivo declarado: T-223 falhou pelo criterio de morte (ajuste_t223.csv: postoAug = postoA + 1 em d = 0..5, excesso 115..90) e OP-867/OP-869 ja esgotaram os geradores de uma variavel e os polinomios em (u, T5); o passo 5 do Teste minimo futuro de preparacao_c6_w3_bloqueada.md pede formas modulares depois de separar os termos conhecidos. Os tres geradores sao fixados pelo diretor para impedir escolha depois de medir. Entradas por caminho: research/tarefas/T-223/outbox/ (codigo/t223.js, codigo/ajuste.js sha256 b0883776..., tabelas/contagens_t223.csv), research/tarefas/T-222/outbox/tabelas/c4cpp_primos.csv e c4cpp_compostos.csv, OP-867, OP-869, RC-T-223. NAO fazer: W3, 3F2 ou 20.3.d.a (tecnica descartada no lab.md); gerador fora dos tres; gate mod (p-5); promover claim; escrever em fontes-legadas/. Se G2/G3 nao forem os coeficientes que o diretor supos (identificacao com 4F3 nao lida), testar a definicao por produto eta assim mesmo e declarar. Atencao a OP-868: conferir que toda linha do manifesto de montagem entrou no bundle (nenhum '|' na finalidade). Se falhar, o proximo diretor nao propoe outro gerador (ver plano acima nesta decisao). CRITERIO DE MORTE: c4(Gamma_p) continua NAO FECHA em todo d <= 5 com cada um dos tres geradores sozinho e com os tres juntos, nos 120 primos (fonte: tabela de ajuste gerada pelo codigo da tarefa, linhas c4 por gerador e d); ou todo FECHA obtido tambem vale em todo q composto avaliavel (identidade formal vazia) NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `agente-5`, 2026-10-08, etapa 0)

Ajuste exato novo sobre contagens ja medidas, com tres geradores fixados pelo diretor antes de
qualquer dado (`tarefa.md`). A hipotese de fundo e de Guilherme Farias Lima
(`preparacao_c6_w3_bloqueada.md`, "Hipotese futura" e passo 5 do "Teste minimo futuro").
Declaracao de independencia: `agente-5` foi o diretor que PROPOS estes tres geradores (decisao
de continuidade em `research/labs/sato-tate-vertical-cliques/outbox/propostas.md`, confirmada por
`agente-6`) e agora monta e executa. Nao julga a entrega. A escolha dos geradores e anterior a
qualquer medicao deles; esta montagem nao acrescenta nem troca gerador.

Entradas: `contagens_t223.csv` de T-223 (`p, u, S, c3G, c4G, T5, M3` dos 120 primos
`p = 1 mod 4`, `5 <= p <= 1601`; T-223 `falhou`, terminal, artefato imutavel) e `gate_m3.csv` de
T-223 (170 `q` compostos com contagens e representacoes). Conferencia: `c4cpp_primos.csv`,
`c4cpp_compostos.csv`, `gate_contagens.csv` e `c4_gamma.csv` de T-222 (`concluida`). O executor
pode reutilizar funcoes de `t223.js` (congelado) para `a_x`, `T5`, `u` e contagens, desde que o
ground truth da secao 4 seja reimpresso pelo programa novo. Os tres geradores sao computados so
por esta tarefa.

Edicao autorizada: somente `research/tarefas/T-224/outbox/`. Obrigatorias: `resultado.md` e
`como-regenerar.md`. Opcionais: `codigo/*.js`, `codigo/*.cpp`, `tabelas/*.csv`, `tabelas/*.txt`,
`propostas.md`.

**Propriedade.** `STV-N-001` e `STV-STATUS-GLOBAL-POS-512` em fase `preparada`: congeladas pela
origem legada; copias em `research/linhagens/stv/` em Exclusoes (dual-write), como em T-222/T-223.

### 2. OS TRES GERADORES (pre-registro; nao se trocam depois de ver resultado)

Herdado sem mudanca (N-001 itens 10-12; RES-T-222 secao 3; RES-T-223 secao 3): `chi` = Legendre
mod `p`; `a_x = -sum_{t in F_p} chi(t(t-1)(t-x))`; `T5(p) = sum_{x=2}^{p-1} chi(x) a_x^2 + (p-3)`;
`u_p = A^2 - B^2`, `p = A^2 + B^2`, `A` impar, `B` par.

- **G1 = B2(p) = sum_{x in F_p} sum_{y in F_p} chi(x(x-1)y(y-1)(x-y)) a_x a_y** (inteiro; parcelas
  com `x` ou `y` em `{0,1}` ou `x = y` sao nulas). Rota 1: tabela `a_x` em `O(p^2)`, soma dupla em
  `O(p^2)`, BigInt na soma. Rota 2 (conferencia): definicao pura em `O(p^4)`, sem tabela, nos 10
  primos `p <= 89`. No gate: mesma formula em `Z/qZ` com Jacobi (`chi = 0` se `gcd > 1`).
  Origem: `T-223/outbox/propostas.md`, item 2 ("somas de duas variaveis com dois vertices de grau
  3"). Que B2 seja um termo da expansao de `24*2^14*c4` e argumento de quem propos, nao verificado.
- **G2 = b2(p)**, coeficiente de `q^p` em `eta(2z)^4 eta(4z)^4 = q prod_{m>=1} (1-q^{2m})^4 (1-q^{4m})^4`.
- **G3 = b3(p)**, coeficiente de `q^p` em `eta(2z)^12 = q prod_{m>=1} (1-q^{2m})^12`.
  G2 e G3: serie ate `q^1601` em BigInt. Rota 1: produto direto dos fatores truncados. Rota 2:
  `prod (1-x^m)` pelo teorema dos numeros pentagonais, depois potencias e substituicao `x = q^2`,
  `q^4`. As duas rotas iguais em todo `n <= 1601`. No gate, o coeficiente em `q` composto.

**Identificacao de G2, G3 [registrada antes de medir].** O diretor supos (memoria, `[NAO LIDO]`)
que G2 se liga a `4F3(1)` (Ahlgren-Ono) e G3 a um quintuplo de Ahlgren. Unica fonte local: a lista
de referencias de Dawsey-McCarthy 2020 (congelada), `[LIDO - so os titulos das refs. 1 e 2,
l.2357-2360; corpo dos dois trabalhos nao lido, sem rede]`: o titulo da ref. 1 fala em "twelfth
power of the eta function" sem dizer o argumento; o da ref. 2 nao nomeia forma. A identificacao
fica NAO VERIFICADA e nao e usada: testa-se a definicao por produto eta, como `tarefa.md` manda.
Nenhum rotulo LMFDB e citado como fato.

**Conferencias impressas antes de qualquer ajuste** (falhou: nenhum resultado com aquele gerador vale):
(I1) herdadas de T-223 para `a_x`: Hasse `a_x^2 <= 4p`, `a_x = 2 mod 4`, `T5` recalculado = coluna
`T5` em 120/120; (I2) B2 rota 1 = rota 2 nos 10 primos `p <= 89`; (I3) G2, G3 rota 1 = rota 2 em
todo `n <= 1601`, coeficientes de indice par nulos; (I4) primeiros coeficientes, contados a mao pelo
montador (conta do montador, o programa mede): `b2(1), b2(3), b2(5) = 1, -4, -2` e
`b3(1), b3(3), b3(5) = 1, -12, 54`; (I5) teste de autoforma de Hecke, informativo: `b(mn) = b(m)b(n)`
para `m, n` impares coprimos com `mn <= 1601`, `b(p^2) = b(p)^2 - p^{k-1}` (`k = 4` para G2,
`k = 6` para G3) para `p` primo impar com `p^2 <= 1601`, e `b(p)^2 <= 4 p^{k-1}`. Se (I5) falhar,
nao invalida o teste: declare que o produto eta nao se comporta como autoforma e siga com a
definicao.

### 3. HIPOTESE, PREDICAO, VEREDITO, CONTROLES (pre-registro)

- **Modulos:** para cada `G` em `{G1, G2, G3}`, `N_d(G)` = span racional de `p^i * g`, `i = 0..d`,
  `g in {1, u, u^2, T5, G}` (5(d+1) parametros, excesso 115..90); e `N_d(todos)` com
  `g in {1, u, u^2, T5, G1, G2, G3}` (7(d+1) parametros, excesso 113..78). `d = 0..5`. 120 equacoes.
- **Hipotese testada:** `c4(Gamma_p)` pertence a algum desses quatro modulos para algum `d <= 5`.
- **P0 (antes de ajustar y):** posto de `B_d` (sem gerador; esperado `4(d+1)`, `p0_posto.csv`) e de
  cada `A_d`; publicar acrescimo e nucleo. Se o acrescimo for menor que o numero de colunas novas,
  declarar quais `p^i * G` caem no span antes de olhar `y`.
- **Predicao do executor, escrita agora:** (a) cada gerador independente (acrescimo `d+1`; o
  conjunto, `3(d+1)`); (b) `c4` NAO FECHA nos quatro modulos em todo `d`. Predicao nao e criterio.
- **Veredito:** eliminacao exata em racionais (BigInt; `ajuste.js` congelado ou equivalente com o
  autoteste dele impresso). FECHA sse `posto(A) = posto([A|y])` e excesso `>= 10`; NAO FECHA sse
  `posto([A|y]) > posto(A)`; consistente com excesso `< 10`: INDETERMINADO. Publicar
  `equacoes - posto`. Nenhum limiar de residuo.
- **Sensibilidade (nao muda veredito):** os mesmos ajustes so com `p >= 101` (109 primos).
- **Controle positivo 1 (ajustador):** `y = c3(Gamma_p)` em cada modulo: esperado FECHA a partir de
  `d = 3` com os coeficientes de `S_512/3072` e coeficientes dos geradores nulos (se independentes).
  Falhou: nenhum veredito sobre `c4` vale.
- **Controle positivo 2 (plantado, um por gerador):** `y = p*G - 5u + T5` em `N_d(G)`, e
  `y = G1 + G2 + G3 + p*u` em `N_d(todos)`: esperado FECHA em todo `d >= 1` com esses coeficientes.
  Falhou: o pipeline daquele gerador esta errado e nenhum veredito com ele vale.
- **Controle nulo 1:** `c4` embaralhado entre primos, 20 seeds (`mulberry32(s)`, `s = 1..20`), em
  cada modulo e `d`. Qualquer seed que FECHE anula o FECHA daquele modulo e `d`.
- **Controle nulo 2:** coluna(s) do gerador embaralhada(s) entre primos, 20 seeds, `y = c4`
  verdadeiro (seeds `1001..1020` para G1, `2001..2020` para G2, `3001..3020` para G3,
  `4001..4020` para o conjunto, cada coluna com permutacao propria derivada da seed). Qualquer seed
  que FECHE anula o FECHA daquele modulo e `d`.
- **Gate em q composto:** toda forma que FECHAR (c4 e os controles positivos) e avaliada nos 170 `q`
  compostos de `gate_m3.csv` (contagens de T-223, conferidas contra `gate_contagens.csv` e
  `c4cpp_compostos.csv`), com `G(q)` computado aqui. "Vale em q" se alguma representacao
  `q = A^2 + B^2` (`A` impar, `B` par, `A, B >= 0`) reproduz o valor; sem representacao: "nao
  avaliavel". Forma que vale em TODO `q` avaliavel (>= 5) e identidade formal vazia.
- **Criterio de morte (o de `tarefa.md`, sem reescrita):** NAO FECHA em todo `d <= 5` com cada
  gerador sozinho e com os tres juntos; ou todo FECHA obtido vale em todo `q` composto avaliavel.
  Se disparar, a entrega declara `falhou` como estado de execucao e isso e resultado, nao erro.
- **Se algum FECHA sobreviver ao gate e aos nulos:** declarar como resultado experimental R2 numa
  amostra; nao promover; o passo seguinte (validacao em primos acima de 1601) e proposta, nao
  execucao desta tarefa.
- **Rigor pretendido:** R2.

### 4. GROUND TRUTH (impresso pelo programa antes de qualquer ajuste)

(G1) contagem de primos `p = 1 mod 4` em `[5,1601]` = 120, lista igual a `contagens_t223.csv`;
(G2) `S, c3G, c4G, T5` de `contagens_t223.csv` = `c4cpp_primos.csv` em 120/120, e `u` recalculado =
coluna `u` em 120/120; (G3) `3072*c3(Gamma_p) = S_512` com `u`, `T5` em 120/120 (STATUS; forma
impressa em RES-T-223 secao 6); (G4) `c4(Gamma_97) = 70` e `c4 = 0` para `p < 97`. O que cada ancora
exercita (OP-447): G1-G4 exercitam `c3`, `c4`, `u`, `T5`; NENHUMA exercita B2, b2 ou b3. Os
geradores sao ancorados so por (I1)-(I5) e pelo controle positivo 2.

### 5. PORTAO DE PRECEDENCIA, PROIBICOES, TEMPO

Portao (papel 0.2) nao se aplica: a tarefa nao afirma novidade; mede pertencimento a um modulo.
Nenhuma afirmacao de ausencia de precedente sai daqui. Literatura e LMFDB nao sao lidas (sem rede).
NAO: `W3`, `3F2`, `20.3.d.a` (tecnica descartada no `lab.md`); gerador fora dos tres; gate
`mod (p-5)`; nada de `exploratorio_c6/`, `STV-dossie-c6.md`, `DOSSIE_C6.md`; formula de `c6`;
promover claim; escrever em `fontes-legadas/`, `research/evidencias/`, REGISTRY. Nao usar
`grep -i -F` juntos. Execucoes longas em background com log no scratchpad. Tempo de parede
informativo, com `%CPU` se publicado (OP-440). Claim token: `pasta/lease/lease.md`, unica leitura
operacional fora do bundle.

## Equivalencias de caminhos legados

- `obsidian/brain/.research/RETRACTIONS.md` -> `fontes-legadas/brain/.research/RETRACTIONS.md` (sha256 `662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d`)
- `obsidian/labs/sato_tate_vertical_cliques/DOSSIE_C6.md` -> `fontes-legadas/labs/sato_tate_vertical_cliques/DOSSIE_C6.md` (sha256 `6700f1b4bd9442429000d9d1b4a3760d090ee5f3ba18324379cb64267d00312f`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
