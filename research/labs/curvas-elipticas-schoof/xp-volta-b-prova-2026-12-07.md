---
id: research.labs.curvas-elipticas-schoof.xp-volta-b-prova-2026-12-07
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# Volta B: o polinômio característico de `X_p` devolve `p` (prova condicional e decodificador explícito)

Rascunho, sem parecer (`AGENTS.md` §2.5). Continua [[research/labs/curvas-elipticas-schoof/xp-ida-e-volta-2026-12-07.md]]
§3. Ideia e pedido do Guilherme (chat, 2026-12-07: *"Sim, provar"*).

**Estado epistêmico:** a prova depende de três fatos publicados (§1). Eles agora têm fonte secundária lida; a fonte
primária, Gross 1987, continua **não lida**. As consequências que a prova usa foram **conferidas numericamente** contra
os grafos (§3). Até a leitura de Gross, isto é proposição com fonte secundária, sem parecer integrador.

## 1. Fatos usados

Fonte primária: Gross 1987, *Heights and special values of L-series*, §1. `[NÃO LIDO]`. Fontes secundárias que a
reproduzem: Goren–Love, *Supersingular elliptic curves, quaternion algebras and applications to cryptography*, §3.2.2
(math.mcgill.ca/goren/PAPERSpublic/RISAT.pdf), e Hatcher, *Heights and L-series*, Can. J. Math. 42 (1990), §§1–2.
- **F1.** `M` (multiplicidades das raízes de `Φ_2`) é a matriz de Brandt `B(2)`: `B(m)_ik` conta os subgrupos `C` de
  ordem `m` de `E_i` com `E_i/C ≅ E_k`. `[LIDO — Goren–Love §3.2.2, eq. (3.2) e a frase "B(ℓ) is the adjacency matrix
  of the directed graph", conferido nesta sessão por sed no texto extraído]`. A linha é a saída: `M = B(2)`, não a
  transposta.
- **F2.** Relação de Hecke: `B(2)² = B(4) + 2·B(1)`, com `B(1) = I` (pois `p ∤ 2`). `[LIDO — Goren–Love §3.2.2,
  B(ℓ^{a+1}) = B(ℓ)B(ℓ^a) − ℓ·B(ℓ^{a−1}); relato: revisor crítico, que leu a imagem da p. 16 porque a extração de texto
  perde o ℓ]`.
- **F3.** Fórmula de traço: `tr B(m) = Σ_{s ∈ Z, s² ≤ 4m} H_p(4m − s²)`, onde `H_p(0) = (p−1)/24` e, para `N > 0`,
  `H_p(N) = Σ_O (h(O)/w(O))·c_p(O)`. A soma corre sobre as ordens imaginárias quadráticas `O` cujo discriminante divide
  `−N` com quociente quadrado, `w(O) = |O^×|/2`, e `c_p(O) = (1 − (d_O/p))/2` quando `p ∤ d_O`.
  - A forma `Tr B(n) = Σ_{s²≤4n} H_p(4n−s²)` está em `[LIDO — Goren–Love (3.3), que cita Gross Prop. 1.9; conferido
    nesta sessão]`.
  - A normalização de `H_p` (`u(−4)=2`, `u(−3)=3`, `H_p(0)=(p−1)/24`; 0 se `p` decompõe, peso cheio se inerte) está em
    `[LIDO — Hatcher 1990 §§1–2, Prop. 2.2; relato: revisor crítico; a extração tem ruído, o caso usado é legível]`.

## 2. Proposição e prova

Notação: `c_D = (1 − (D/p))/2 ∈ {0, 1}` para `p ∤ D`. A **Proposição** vale para todo primo `p ≥ 11` (então
`p ∤ 2·3·5·7` e todo `c_D` usado vale 0 ou 1). Sejam `n` o número de vértices de `X_p`, `t_1 = tr M` e
`t_2 = tr M²`. Defina `u = t_2 − 3n`. Então `u` é inteiro e:

```
c_4 = u mod 2
c_8 = (t_1 − c_4) mod 2
c_7 = (t_1 − c_4 − c_8) / 2
c_3 = ((u − c_4)/2 − c_7) mod 2
p   = 12n + 1 − 8·c_3 − 6·c_4
```

**Corolário.** `p ↦` polinômio característico de `X_p` é injetivo nos primos `p ≥ 5`, salvo a classe `{5, 7, 13}`.
Esses três têm `n = 1` e o mesmo `X_p` (um vértice, três laços).

**Prova.**
1. **`n`** (F3 com `m = 1`, `s ∈ {0, ±1, ±2}`): `n = tr B(1) = H_p(4) + 2H_p(3) + 2H_p(0)`.
   - `H_p(4) = c_4·h(−4)/w(−4) = c_4/2`.
   - `H_p(3) = c_3·h(−3)/w(−3) = c_3/3`.
   - Logo `n = (p−1)/12 + (2/3)c_3 + (1/2)c_4`. Isto coincide com `n = ⌊p/12⌋ + {0,1,1,2}`, conferida nos 667 grafos de
     `experimentos/saidas/xp-ida-e-volta-p5000.txt` (linhas 1–2), o que serve de controle de F3.
2. **`t_1`** (F1, F3 com `m = 2`, `s ∈ {0, ±1, ±2}`): `t_1 = H_p(8) + 2H_p(7) + 2H_p(4) = c_8 + 2c_7 + c_4`.
   As ordens são as de discriminante −8, −7 e −4, todas com `h = 1`.
3. **`t_2`** (F1, F2: `t_2 = tr B(4) + 2n`; F3 com `m = 4`, `s ∈ {0, ±1, ±2, ±3, ±4}`):
   - `s = 0`: `H_p(16) = c_4·(h(−16)/w(−16) + h(−4)/w(−4)) = c_4·(1 + 1/2)`. Para `p ∤ 2`, o símbolo de −16 é o de −4.
   - `s = ±1`: `H_p(15) = c_15·h(−15) = 2c_15`, cada um.
   - `s = ±2`: `H_p(12) = c_3·(h(−12)/w(−12) + h(−3)/w(−3)) = c_3·(1 + 1/3)`, cada um.
   - `s = ±3`: `H_p(7) = c_7`, cada um.
   - `s = ±4`: `H_p(0) = (p−1)/24`, cada um.
   - Total: `t_2 = 2n + (p−1)/12 + (3/2)c_4 + 4c_15 + (8/3)c_3 + 2c_7`.
4. **Álgebra.** Pelo passo 1, `(p−1)/12 − n = −(2/3)c_3 − (1/2)c_4`. Substituindo no passo 3:
   `u = t_2 − 3n = c_4 + 2c_3 + 2c_7 + 4c_15`, inteiro.
   - Como `c_D ∈ {0,1}`, vale `u ≡ c_4 (mod 2)`.
   - Do passo 2, `t_1 − c_4 = 2c_7 + c_8`, então `c_8 ≡ t_1 − c_4 (mod 2)` e `c_7 = (t_1 − c_4 − c_8)/2`.
   - Então `(u − c_4)/2 − c_7 = c_3 + 2c_15`, e `c_3` é a paridade disso.
   - Com `c_3` e `c_4`, o passo 1 dá `p = 12n + 1 − 8c_3 − 6c_4`. ∎
5. **Corolário.** O polinômio característico fixa `n` e os traços `t_k` (identidades de Newton), logo fixa `p` para
   `p ≥ 11`.
   - Para `p ∈ {5, 7}`: pela fórmula de `n` (conferida em 667 grafos), `n = 1`, e os únicos primos com `n = 1` são 5, 7
     e 13.
   - Todo primo `p ≥ 11` diferente de 13 tem `n ≥ 2`. Para `p ≥ 17`, `n ≥ (p−1)/12 ≥ 4/3`, e `n` é inteiro; para
     `p = 11`, `n = 2`. Para `n = 1` o polinômio é `x − 3`, o mesmo para os três.

## 3. Conferência numérica das consequências de F1–F3

`node research/labs/curvas-elipticas-schoof/experimentos/xp-volta-b-decodificador.js 3000 1000000`, saída em
`experimentos/saidas/xp-volta-b-p3000.txt`:
- em 426 grafos medidos (`11 ≤ p ≤ 3000`), as fórmulas de `n`, `t_1` e `t_2` dos passos 1–3 têm **0 falhas**;
- o decodificador aplicado aos `(n, t_1, t_2)` **medidos** devolve `p` com **0 falhas**;
- aplicado aos valores das fórmulas, em 78 494 primos `11 ≤ p ≤ 10⁶`, **0 falhas** (confere o código, não a matemática);
- `p = 5` e `p = 7` têm `n = 1, t_1 = 3, t_2 = 9` e decodificam como 13, como o corolário prevê.

A conferência numérica sustenta F1–F3 **nos casos `m = 1, 2, 4` usados**. [relato: revisor crítico] Os 426 primos
medidos realizam os 32 padrões possíveis de `(c_3, c_4, c_7, c_8, c_15)`, então todos os ramos do decodificador foram
exercitados. Ele também testou os 32 vetores e achou 0 colisões em `(u, t_1)`. Os scripts dele estão no scratchpad, não
no repositório.

## 3b. Parecer crítico (2026-12-07, subagente revisor, `model: sonnet`)

[relato: revisor crítico] Veredito **não bloqueante**: falhou em refutar a proposição. Refez à mão as somas de `m = 1, 2,
4`, as ordens por discriminante e os números de classe, sem achar erro. Os achados de rito foram aplicados nesta versão:
marcadores de leitura de F1–F3, ponteiro do 667 e a justificativa de `n ≥ 2`.

## 3c. Revisor-integrador (2026-12-07, subagente `model: sonnet`, ator `revisor-integrador-2026-12-07`)

[relato: revisor-integrador] **Não está em ponto de decisão.** Nenhuma das cinco decisões foi emitida e nada foi escrito
no repositório. A ferramenta do papel (`tarefas.js transition`) exige tarefa, e esta linha não tem tarefa, bundle nem
parecer crítico formal. A classificação é **exploração, R1/R2**: não vai à superfície canônica (papel §4–§5).

- **Conferido por ele com comando:** os `sha256` das três saídas batem com os sidecars; o decodificador reproduz a
  saída arquivada (`… 600 100000`); os números da nota aparecem literalmente nas saídas citadas.
- **Falhas formais apontadas:** não há tarefa `T-NNN` nem bundle; os pareceres críticos existem só como relato (§3b),
  sem `avaliacao.revisao_critica` em `research/revisoes/`; os scripts dos 32 padrões e das 0 colisões estão só no
  scratchpad.
- **Portão vermelho, alheio a esta entrega:** `research/labs/clique-maximo-espacos/triagem-gerador-op1063-2026-12-07.md`
  (3 wikilinks e falta de `.log.md`), conferido nesta sessão por `npm run research:preflight`.

**Caminho para `accept_delivery`:** tarefa com bundle, cientista → crítico com RC formal por `revisao-critica.js` →
integrador; os scripts do crítico versionados ou os dois achados rebaixados a não verificados; o preflight verde.

## 3d. Rito formal fechado: T-323 (2026-12-08)

A entrega foi refeita como tarefa: [[research/tarefas/T-323/outbox/resultado.md]]. Cientista `sub-cient-ac`, crítico
`sub-crit-ad` (parecer [[research/revisoes/RC-T-323-resultado-sustenta-a-proposicao-condicional-defeitos-so-de-r.md]],
severidade `menor`) e integrador `sub-integ-ae`, três atores distintos. Estado `concluida`, conferido nesta sessão por
`grep estado_operacional` e `tarefas.js verify` (9 eventos). A proposição continua **condicional a F1–F3** e em R2;
Gross 1987 segue não lido (OP-1073). Os dois achados que só existiam no scratchpad agora são regeneráveis em
`research/tarefas/T-323/outbox/codigo/enumerar-32-vetores.js`. Esta nota continua rascunho de lab: a entrega com rito é a da T-323.

## 4. Pendências

- Ler Gross 1987 §1 no original. Hoje F1–F3 têm só fonte secundária lida.
- Parecer do `revisor-integrador` (§2.5, condição 4): falta.
- Precedência conferida em 2026-12-07: [[research/labs/curvas-elipticas-schoof/fronteira.md]] §7.
  - Publicado: a fórmula de traço (Gross, via Ghantous Teorema 2.4) e o critério de laços (Ghantous Teorema 3.1 e
    Exemplo 3, que é o caso `t_1 = 0`).
  - Não achado nas partes lidas de Ghantous, Arpin et al. e Codogni–Lido: o decodificador e o corolário de injetividade.
  - A originalidade é decisão do dono (§2.12), e este texto não a afirma.
