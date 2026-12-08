---
id: RES-T-323
tipo_documento: operacao.resultado
estado_documental: rascunho
autoria: Guilherme Farias Lima
tarefa_id: T-323
criado_em: 2026-12-08
atualizado_em: 2026-12-08
---

# RES-T-323 — Volta B: `(n, tr M, tr M²)` do grafo supersingular de 2-isogenias `X_p` determina `p` (proposição condicional e decodificador explícito)

**Autoria.** A ideia, o decodificador e a prova de rascunho são de **Guilherme Farias Lima** (chat de 2026-12-03 e
2026-12-07, nota `xp-volta-b-prova-2026-12-07.md`, congelada no bundle). O agente `sub-cient-ac` refez a derivação,
conferiu F1–F3 em fonte, reexecutou e enumerou. Nada aqui promove claim, cria C-NNN nem afirma originalidade
(`AGENTS.md` §2.1, §2.5, §2.12).

**Estado de execução: `passou`** (critério de morte pré-registrado não disparou, itens 1–4 na §6). Rigor: **R2** — fatos
F1–F3 lidos em **fontes secundárias**; fonte primária (Gross 1987) **não aberta**. `passou` não é teorema nem claim.

## 1. Definições e fatos condicionantes

- `X_p`, `p ≥ 5` primo: grafo supersingular de 2-isogenias; `n = |V(X_p)|` = número de `j` supersingulares; `M` = matriz de
  adjacência (`M_ik` = multiplicidade da raiz `j_k` de `Φ_2(j_i, Y)`); `t₁ = tr M`, `t₂ = tr M²`.
- `c_D = (1 − (D/p))/2 ∈ {0,1}` para `p ∤ D` (Kronecker). Usa-se `D ∈ {−3,−4,−7,−8,−15}`, todos coprimos a `p ≥ 11`.
- **F1** `M = B(2)` (matriz de Brandt). `[LIDO — Goren–Love §3.2.2, p. 16 do PDF, eq. (3.2) e a frase "B(ℓ) is the adjacency
  matrix of the directed graph G(p,ℓ)"; página renderizada em imagem e conferida]`. Em (3.2), `B(n)_ij = #{f: E_i→E_j,
  deg f = n}/#Aut(E_j)` e é o número de subgrupos `H` de ordem `n` de `E_i` com `E_i/H ≅ E_j`. Nota: traços de `M` e de `Mᵀ`
  coincidem, então a orientação não afeta `t₁, t₂`.
- **F2** `B(ℓ^{a+1}) = B(ℓ)B(ℓ^a) − ℓ B(ℓ^{a−1})`, `ℓ ≠ p`, `a ≥ 1`; com `B(1) = I`: `B(2)² = B(4) + 2B(1)`.
  `[LIDO — Goren–Love §3.2.2, p. 16, imagem; e Ghantous Prop. 2.3(3), p. 6, imagem, "B(ℓ^k)=B(ℓ^{k−1})B(ℓ) − ℓB(ℓ^{k−2})"]`.
  A extração de texto perde o símbolo `ℓ`; o coeficiente foi lido na imagem.
- **F3** `tr B(m) = Σ_{s∈Z, s²≤4m} H_p(4m − s²)`.
  `[LIDO — Goren–Love eq. (3.3), que cita "[Gro, Proposition 1.9]"; LIDO — Ghantous Teorema 2.4, "Proposition 1.9 in [6]",
  enunciado para todo m ≥ 0]`.
  Normalização de `H_p`, `[LIDO — Ghantous Defs. 2.2 e 2.3, pp. 6–7, texto do PDF]`: `u(d) = #(O^×/Z^×)`, `u(−3)=3`, `u(−4)=2`,
  `u(d)=1` nos demais; `H(D) = Σ_{d f² = −D} h(d)/u(d)`; `H_p(D) = 0` se `p` decompõe em `O_{−D}`, `= H(D)` se inerte e não
  divide o condutor (ramificado: metade; `p` divide o condutor: `H(D/p²)`); `H_p(0) = (p−1)/24`.
  Para `p ≥ 11` e `D ≤ 16`, os casos ramificado e `p | condutor` não ocorrem (`p ∤ 2·3·5·7`), então `H_p(D) = c_{−D}·H(D)` com
  `c` do símbolo de qualquer discriminante de `D` (o de `−16` é o de `−4`, `−12` o de `−3`, pois `p` é ímpar).
- **Gross 1987**, *Heights and the special values of L-series*, Prop. 1.9: `[NÃO LIDO — fonte primária não aberta]`.
  Vão de literatura, registrado em `outbox/propostas.md` (oportunidade `registro`). Por isso o enunciado abaixo é **condicional**
  e **não é chamado teorema** (instrução da tarefa).

Critério de morte (3): a normalização lida (`u(−3)=3`, `u(−4)=2`, `H_p(0)=(p−1)/24`) é a usada na derivação. **Não disparou.**

## 2. Proposição (condicional a F1–F3)

Para todo primo `p ≥ 11`, sejam `n`, `t₁ = tr M`, `t₂ = tr M²` de `X_p`, e `u = t₂ − 3n`. Então:

```
c4 = u mod 2
c8 = (t1 − c4) mod 2
c7 = (t1 − c4 − c8)/2
c3 = ((u − c4)/2 − c7) mod 2
p  = 12n + 1 − 8·c3 − 6·c4
```

**Corolário (condicional).** O polinômio característico de `X_p` determina `p` entre os primos `p ≥ 5`, salvo a classe `{5,7,13}`,
que tem `n = 1` e o mesmo `X_p`.

## 3. Prova, passo a passo (refeita a partir de F3)

Notação: `A = (p−1)/12`. `H_p(0) = (p−1)/24`, logo `2H_p(0) = A`.

**Passo 1 — `n`** (F3, `m=1`, `s ∈ {0,±1,±2}`, `4−s² ∈ {4,3,0}`): `n = tr B(1) = H_p(4) + 2H_p(3) + 2H_p(0)`.
- `H_p(4)`: só `d = −4` (`f=1`); `h=1`, `u=2`; `H_p(4) = c4/2`.
- `H_p(3)`: só `d = −3`; `h=1`, `u=3`; `H_p(3) = c3/3`.
- `n = A + (2/3)c3 + (1/2)c4`. (1)
- Isto equivale a `12n = p − 1 + 8c3 + 6c4`, ou seja `p = 12n + 1 − 8c3 − 6c4` (a fórmula final do decodificador).

**Passo 2 — `t₁`** (F1; F3, `m=2`, `s ∈ {0,±1,±2}`, `8−s² ∈ {8,7,4}`): `t₁ = tr B(2) = H_p(8) + 2H_p(7) + 2H_p(4)`.
- `H_p(8)`: só `d=−8` (`−8/4` não é discriminante); `h=1, u=1`; `= c8`.
- `H_p(7)`: `d=−7`, `h=1`; `= c7`. `H_p(4) = c4/2`.
- `t₁ = c8 + 2c7 + c4`. (2)

**Passo 3 — `t₂`** (F1, F2: `M² = B(4) + 2I`, então `t₂ = tr B(4) + 2n`; F3, `m=4`, `s ∈ {0,…,±4}`, `16−s² ∈ {16,15,12,7,0}`):
- `s=0`: `H_p(16)`: `d=−16` (`f=1`, `h=1`, `u=1`) e `d=−4` (`f=2`, `h=1`, `u=2`): `= c4(1 + 1/2) = (3/2)c4`.
- `s=±1`: `H_p(15)`: `d=−15`, `h(−15)=2`; `= 2c15`; duas vezes: `4c15`.
- `s=±2`: `H_p(12)`: `d=−12` (`h=1,u=1`) e `d=−3` (`f=2`, `u=3`): `= c3(1 + 1/3)`; duas vezes: `(8/3)c3`.
- `s=±3`: `H_p(7) = c7`; duas vezes: `2c7`.
- `s=±4`: `H_p(0) = (p−1)/24`; duas vezes: `A`.
- `tr B(4) = A + (3/2)c4 + 4c15 + (8/3)c3 + 2c7` e `t₂ = 2n + A + (3/2)c4 + 4c15 + (8/3)c3 + 2c7`. (3)

**Passo 4 — álgebra.** De (1), `A − n = −(2/3)c3 − (1/2)c4`. De (3):
`u = t₂ − 3n = (A − n) + (3/2)c4 + 4c15 + (8/3)c3 + 2c7 = c4 + 2c3 + 2c7 + 4c15`. (4)
- `u` é inteiro e, como `c_D ∈ {0,1}`, `u ≡ c4 (mod 2)`: dá `c4`.
- De (2), `t₁ − c4 = c8 + 2c7`, logo `c8 ≡ t₁ − c4 (mod 2)` e `c7 = (t₁ − c4 − c8)/2`.
- De (4), `(u − c4)/2 − c7 = c3 + 2c15`; como `c3 ∈ {0,1}`, `c3` é a paridade.
- Com `c3, c4` e `n`, o Passo 1 dá `p`. ∎ (condicional a F1–F3)

**Passo 5 — corolário.** O polinômio característico (grau `n`) determina `n` e, por Newton (característica 0), as somas de
potências `t₁, t₂` quando `n ≥ 2`. Para `p ≥ 11, p ≠ 13`, a fórmula (1) dá `n ≥ A`, e `n ∈ Z`; `p ≥ 17` ⇒ `n ≥ 4/3`, logo `n ≥ 2`; `p = 11`: `c3 = c4 = 1`
(`11 ≡ 2 mod 3`, `11 ≡ 3 mod 4`) ⇒ `n = 5/6 + 2/3 + 1/2 = 2`. Para `p ∈ {5,7,13}` a fórmula `n = ⌊p/12⌋ + {0,1,1,2}` (para
`p ≡ 1,5,7,11 mod 12`; conferida em 667 grafos, §4) dá `n = 1`, e esses são os únicos primos com `n = 1`. Polinômio de `n = 1` é
`x − 3`, igual nos três. Os de `n ≥ 2` caem no decodificador. O caso `p ≥ 5` e `p ∈ {5,7}` não entra na Proposição (os `c_D` com `D` múltiplo de
`p` não valem 0/1), só no corolário via `n = 1`.

**O que a prova não fecha.** Para `p ∈ {5,7}` o Passo 1 não vale (`c_{−15}` e `c_{−7}` não são 0/1 quando `p` divide o discriminante, e a ramificação muda `H_p`).
Que `n = 1` para `p = 5` e `p = 7` vem **só da medição**: o decodificador imprime `n=1 t1=3 t2=9` para ambos (§4a) e a linha `n(p) = floor(p/12)+{0,1,1,2}: falhas 0`
da saída arquivada de `xp-ida-e-volta.js 5000` (667 grafos, transcrita no bundle) cobre `p = 5, 7`. Para `p = 13`, `n = 1` segue do Passo 1 (`A = 1`, `c3 = c4 = 0`). A parte do corolário sobre `{5,7}`
é, portanto, evidência numérica, não consequência de F1–F3.

## 4. Evidência regenerável

Ambiente: Node `v26.7.0`, Windows 11, 12 processadores lógicos, carga de CPU no momento ≈ 17 % e 13976864 KB livres
(`Get-CimInstance Win32_Processor` e `Win32_OperatingSystem`). Os scripts são de um processo só.

**(a) Reexecução do decodificador.** `xp-ida-e-volta.js` (sha256 `0bb1ac4c6a5a19864e6a8fa655cc87027a354becd728dfb69cda5e844f1b40e1`) é cópia **byte a byte** do original (confere com o manifesto do bundle). `xp-volta-b-decodificador.js` original tem sha256 `5e0ebed959099bac5a579e44ebee341851492df6bdd526ccfc7c9f525e0467f5`; a cópia da outbox (`1fea370e8cf14de055b8ea893c70dd0f14f23a176c85650e452021a8dcf8ef75`) difere **só** em mover o corpo para `principal()` e acrescentar `module.exports` e `require.main === module`, exigência do portão CODIGO_SEM_INTERFACE da transição (a primeira tentativa de entrega foi recusada por isso). A saída da cópia, depois do corte do tempo, é idêntica à saída arquivada (abaixo). `xp-colisoes-n-t1.js` não foi copiado: nenhum passo da tarefa o usa.

```
cd outbox/codigo && node xp-volta-b-decodificador.js 3000 1000000     (25.6 s de parede na última corrida; saída em tabelas/decodificador-p3000.txt)
```
Saída (sha256 de `tabelas/decodificador-p3000.txt` = `8f1298980d90e600a44c61f6a1d1fa1322a3837d29b327361524f654e2cbc69e`, bytes brutos, LF):
- 426 grafos medidos, `11 ≤ p ≤ 3000`: fórmula de `n`: **0 falhas**; de `t₁`: **0**; de `t₂`: **0**;
- decodificador nos valores medidos `(n, t₁, t₂)` devolve `p`: **0 falhas**;
- decodificador nos valores das fórmulas, `11 ≤ p ≤ 10⁶`: 78 494 primos, **0 falhas** (confere código, não matemática);
- `p=5` e `p=7`: `n=1, t₁=3, t₂=9`, decodificam como 13.
- Comparada à saída arquivada transcrita no bundle (`xp-volta-b-p3000.txt`, `sha256 9f194d79…`): **idênticas após remover o tempo** (`52.8 s` arquivado
  contra `25.6 s` agora; `diff` das duas com `sed 's/ ([0-9.]* s)//'` vazio). O `sha256` dos arquivos difere só por essa linha.
- Critérios de morte (1) e (2): **não dispararam** (0 falhas em 426 grafos, para `n`, `t₁`, `t₂` e para o decodificador).

Ground truth do próprio script de enumeração (§4b): `π(10⁶) = 78498` e `π(3000) = 430`, ambos conferem, e `78494 + 4 = 78498`
(os quatro primos < 11 são 2, 3, 5, 7), `430 − 4 = 426`.

**Aviso de ancoragem (papel §3, OP-447).** A conferência contra os grafos medidos exercita `n`, `tr M` e `tr M²` (as grandezas que o decodificador lê),
em `p ≤ 3000` e `m ∈ {1,2,4}`; não exercita `m` maior nem `p > 3000` para os grafos. O ramo `p ≤ 10⁶` confere o código contra as fórmulas, não contra grafos.

**(b) Enumeração dos 32 vetores** (`outbox/codigo/enumerar-32-vetores.js`, sha256 `311a4aafdb72c4d8bf7ab098e7627f5364cb677b84009404a244abf71947c510`; `principal()` sob require.main para o portao):

```
cd outbox/codigo && node enumerar-32-vetores.js 3000     (saída em tabelas/enumerar-32-p3000.txt, sha256 ed112fefaec6f587b7c146560d94054ecc28db223bbeef0081a6b5f014875c30, inclui a linha de tempo `time`)
```
- ground truth: `π(10⁶) = 78498` e `π(3000) = 430`, OK;
- 32 vetores `(c3,c4,c7,c8,c15) ∈ {0,1}⁵`, com `u = c4 + 2c3 + 2c7 + 4c15` e `t₁ = c8 + 2c7 + c4`: **32 pares `(u,t₁)` distintos, 0 colisões**
  (critério de morte (4): **não disparou**); `u ∈ [0,9]`, `t₁ ∈ [0,4]`;
- `decodificar(u,t₁)` devolve o vetor original nos 32: **0 falhas**;
- padrões medidos (Legendre por Euler) nos 426 primos `11 ≤ p ≤ 3000`: **32 de 32 padrões ocorrem**, 0 ausentes; contagem por padrão de 6
  (padrão todo-zero, menor `p = 1009`) a 17 (padrão `c8=c15=1`, os demais 0); soma das contagens `426 = 426` (controle). Isto confirma, **com comando e saída**, os dois
  achados que o crítico de 2026-12-07 deixara só no scratchpad.
- Observação: (u,t₁) injetivo é fato de aritmética sobre `{0,1}⁵`, ocorrência dos 32 é fato sobre primos até 3000; as duas
  independem uma da outra. Por Dirichlet, os cinco caracteres `(−3/·), (−4/·), (−7/·), (2/·), (5/·)` são independentes, então os 32 padrões
  ocorrem para infinitos primos (isto é argumento, não medição desta tarefa).

## 5. Pendências e transferência

- Ler Gross 1987 Prop. 1.9 no original (vão de literatura; proposta em `propostas.md`).
- A validade de F1–F3 está sustentada por leitura de duas fontes secundárias e por 426 grafos; o estado é "condicional".
- `p = 2, 3` fora do escopo; `p ∈ {5, 7}` e a classe `{5,7,13}` só pelo corolário.
- Precedência: não buscada nesta tarefa (a tarefa não afirma novidade). `fronteira.md` §7 do lab, congelada no bundle, registra a precedência de
  2026-12-07 (fórmula de traço publicada por Gross/Ghantous; decodificador e corolário "não achados nas partes lidas").
- **A estrutura abstrata se aplica a outra frente? `sim`, com custo e risco declarados.** Estrutura: traços de poucos `T_m` num operador de Hecke
  em nível `p`, mais uma fórmula de traço com termos de classe, determinam o primo por paridades de símbolos (decodificação de um vetor de
  bits). Candidatas: grafos de `ℓ`-isogenia para `ℓ = 3` (`B(3)`, `m=3`, `s²≤12`, discriminantes `−12, −11, −8, −3`...) e a injetividade em `p` do espectro. Custo de testar:
  mesmo script com `m ∈ {3, 9}`, minutos. Risco de falsa analogia: para `ℓ` maior aparecem discriminantes com `h > 1` e a injetividade em `(u,t₁)` pode falhar.
  Isto é hipótese de transferência, não resultado.

## 6. Resumo dos critérios de morte (pré-registrados)

| # | critério | resultado | comando |
|---|---|---|---|
| 1 | decodificador não devolve `p` em grafo medido `11 ≤ p ≤ 3000` | 0 falhas em 426 | `node xp-volta-b-decodificador.js 3000 1000000` |
| 2 | fórmula de `t₁` ou `t₂` diverge de `tr M`, `tr M²` | 0 falhas em 426 | idem |
| 3 | normalização lida muda a álgebra | não mudou: `u(−3)=3`, `u(−4)=2`, `H_p(0)=(p−1)/24` | leitura Goren–Love p. 16; Ghantous Defs. 2.2–2.3 |
| 4 | dois vetores com o mesmo `(u,t₁)` | 0 colisões em 32 | `node enumerar-32-vetores.js 3000` |
