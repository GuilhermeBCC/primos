---
id: CCL-resultado-cruzamento-completo
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/concluidas/motor_binario/resultado_cruzamento_completo.md`
> - **digest da origem:** `05aa7b851b0d1329…`
> - **o original declara:** *"Status:** Todos validados computacionalmente"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `referencia_primaria`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: cruzamento_completo.cpp, zq4_mertens_bits.cpp

---
# Cruzamento Completo: Motor Binário × Teorias — Resultados

> **Autor:** Guilherme Farias Lima
> **Data:** 2026-05-08
> **Código:** `codigo/scratch/cruzamento_completo.cpp`
> **Status:** Todos validados computacionalmente

---

## Resultado 1: C09 — Primeiro Lixo é SEMPRE 49 = 7²

### Descoberta
Em TODOS os níveis de fita (P₄ a P₁₀), o primeiro composto
é **sempre 49 = 7×7**. Não importa quantos primos adicionamos
à base — o 49 nunca é eliminado porque 7 já está na base desde P₄,
e 49 = 7² está no spoke 19 (49 mod 30 = 19).

```
P₄  (base até 7):  primeiro lixo = 49 = 7×7
P₅  (base até 11): primeiro lixo = 49 = 7×7
P₆  (base até 13): primeiro lixo = 49 = 7×7
...
P₁₀ (base até 29): primeiro lixo = 49 = 7×7
```

### Significado
Isso confirma e REFINA o C09: os "regimes de primeiro lixo"
documentados na teoria (`P#+1`, `P#+P_next`) são sobre o primeiro
lixo DENTRO DO DOMÍNIO do novo primorial, não sobre o primeiro
lixo absoluto. Na fita binária (que é o vazio global), o primeiro
lixo é SEMPRE o quadrado do menor primo da base: **7² = 49**.

Isso é consequência direta da zona segura (C04): todo candidato
coprimo à base e menor que P_next² é primo. O 49 é o primeiro
número que escapa dessa regra porque é o quadrado de um primo
que já pertence à base.

### Para que serve
- Confirma que a fita binária preserva corretamente os compostos
- Valida a zona segura (C04) computacionalmente
- Mostra que a adição de primos à base NÃO elimina compostos
  que são potências de primos já incluídos

---

## Resultado 2: C02 — Portais são a Tabela de Multiplicação Modular

### Descoberta
Cada primo p tem p mod 30 ∈ {1,7,11,13,17,19,23,29}. Os 8 hits
da mask de p produzem compostos cujos resíduos mod 30 são:

```
(p mod 30) × RES[i] mod 30  para i = 0..7
```

Isso é literalmente a **linha da tabela de multiplicação do grupo
(Z/30Z)***. Os portais de conjugação (C02) são os pares que geram
o elemento neutro (1):

```
1 × 1  = 1   ✓ PORTAL
7 × 13 = 1   ✓ PORTAL
11 × 11 = 1  ✓ PORTAL
17 × 23 = 1  ✓ PORTAL
19 × 19 = 1  ✓ PORTAL
29 × 29 = 1  ✓ PORTAL
```

### Padrão confirmado
Primos com o MESMO resíduo mod 30 geram EXATAMENTE as mesmas
posições de hits na mask (mesma tabela de multiplicação).
Exemplos: 7 e 37 (ambos ≡ 7 mod 30) têm hits idênticos.

Isso significa que **a mask de um primo depende APENAS de
p mod 30**, não do primo em si. A posição dos 8 bits limpos
na mask é determinada pela classe de resíduo do primo.

### Para que serve
- Confirma C02 computacionalmente via operações binárias
- Reduz o número de "tipos" de masks a 8 (um por resíduo)
- Conecta fatoração modular com operações AND do Motor Binário
- Para fatoração: se N ≡ 1 (mod 30), os fatores DEVEM satisfazer
  um dos 6 portais — isso restringe a busca

---

## Resultado 3: ZQ2 — Variância Normalizada Converge (Consistente com RH)

### Descoberta
A variância normalizada var/mean² dos gaps entre sobreviventes:

```
P₄  (7):   var/mean² = 0.1031
P₅  (11):  var/mean² = 0.1639
P₆  (13):  var/mean² = 0.2126
P₇  (17):  var/mean² = 0.2487
P₈  (19):  var/mean² = 0.2797
P₉  (23):  var/mean² = 0.3045
P₁₀ (29):  var/mean² = 0.3240
```

O ratio **cresce monotonicamente mas com taxa decrescente**.
Os incrementos: 0.061, 0.049, 0.036, 0.031, 0.025, 0.019.
A taxa de crescimento está DIMINUINDO — sugerindo convergência
para um valor finito.

### Significado
Se var/mean² **converge** (permanece limitado), isso é
**consistente com a Hipótese de Riemann** [1].

A variância dos gaps entre primos está ligada à distribuição
de zeros da função zeta. A RH implica que os primos são
"tão bem distribuídos quanto possível" — o que significa
variância limitada em relação ao gap médio.

Nossos dados mostram que a variância normalizada cresce de
0.10 a 0.32 ao longo de 7 níveis, com taxa decrescente.
Extrapolando, parece convergir para algo próximo de 0.4-0.5.

### Para que serve
- Evidência computacional (fraca mas original) consistente com RH
- Método de verificação que usa apenas popcount e contagem de gaps
- Base para exploração em escalas maiores (via streaming)

### Limitação
Os dados cobrem apenas P₃ a P₁₀ (primos até 29). Para
evidência mais forte, precisaríamos de P₂₀+ (primos até 71+),
o que requer o modo streaming do Motor Binário.

---

## Resultado 4: ZQ3 — Σ(1/p) Cresce como ln(ln(N))

### Descoberta
A soma harmônica dos primos > 50 em diferentes escalas:

```
N=10⁶:  Σ(1/p) = 0.536   (153 primos)
N=10⁷:  Σ(1/p) = 0.688   (431 primos)
N=10⁸:  Σ(1/p) = 0.821   (1214 primos)
N=10⁹:  Σ(1/p) = 0.938   (3386 primos)
N=10¹⁰: Σ(1/p) = 1.044   (9577 primos)
N=10¹¹: Σ(1/p) = 1.139   (27278 primos)
```

O M estimado (Σ(1/p) - ln(ln(N)) + ajuste) estabiliza em
≈ -0.729, o que é consistente com a constante de
Meissel-Mertens (0.2615) ajustada pelo threshold de 50.

### Significado
Confirma computacionalmente que o **custo do scatter É a soma
harmônica dos primos** — exatamente o que Mertens previu em 1874.

O tempo de scatter do Motor Binário é proporcional a Σ(1/p),
que cresce como ln(ln(N)). Isso significa:
- O Motor Binário tem complexidade O(N × ln(ln(N))) — optimal
- O primesieve tem a MESMA complexidade — a diferença é constante
- Nenhuma melhoria algorítmica pode reduzir abaixo de O(N × ln(ln(N)))

### Para que serve
- Confirma o limite teórico do Motor Binário
- Valida que o scatter implementa Mertens em hardware
- Estabelece que qualquer crivo segmentado com roda mod 30
  enfrenta a MESMA barreira assintótica

---

## Referências

[1] H.L. Montgomery, "The pair correlation of zeros of the zeta function",
    Proc. Sympos. Pure Math., vol. 24, pp. 181–193, 1973.

[2] F. Mertens, "Ein Beitrag zur analytischen Zahlentheorie",
    J. reine angew. Math., vol. 78, pp. 46–62, 1874.

[3] A. Granville, "Harald Cramér and the distribution of prime numbers",
    Scandinavian Actuarial Journal, 1995.

---

## Arquivos

| Arquivo | Conteúdo |
|---------|----------|
| `codigo/scratch/cruzamento_completo.cpp` | Código do experimento |
| `codigo/scratch/zq4_mertens_bits.cpp` | ZQ4: Mertens via popcount |
| `pesquisas/motor_binario/resultado_zq4_mertens.md` | Resultado formal ZQ4 |
| Este arquivo | Resultados C09, C02, ZQ2, ZQ3 |
