---
id: SHD-algoritmo-sem-divisao
tipo_documento: evidencia.workflow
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
> - **origem legada:** `obsidian/brain/shared/teorias/algoritmo_sem_divisao.md`
> - **digest da origem:** `8b04d2fe6ebc6e0f…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `metodo`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: benchmark_sem_divisao_v2.js

---
# Algoritmo de Geração de Primos Sem Divisão

## Origem: Tabela 4 — Expansão Polinomial (DNA Primorial)

A Tabela 4 do projeto revela que todo número pode ser decomposto em coordenadas primoriais:

```
N = k₆ × 30030 + k₅ × 2310 + k₄ × 210 + k₃ × 30 + k₂ × 6 + k₁ × 2 + semente
```

Onde cada base (2, 6, 30, 210, 2310, 30030...) é um **primorial** — o produto dos primeiros primos consecutivos.

A observação crucial: **todo primo > 13 tem semente = 1** nessa decomposição, e é coprimo com todas as bases. Isso significa que os primos vivem exclusivamente nas "colunas limpas" da roda primorial.

---

## A Ideia Central

```
Primos = Candidatos da Roda − Lixo
Lixo   = Candidato × Candidato
```

Em palavras:
1. A roda primorial gera um **superconjunto** dos primos (candidatos)
2. Os compostos infiltrados (lixo) são **produtos de candidatos entre si**
3. Marcamos esses produtos por **multiplicação pura**
4. O que sobra = primos

**Nenhum número é testado por divisão.** Nenhum `N % p === 0`.

---

## Passo a Passo Detalhado

### Passo 0: Escolher as Raízes

Escolhemos os primeiros primos consecutivos como raízes da roda:

```
Raízes = [2, 3, 5, 7, 11, 13]
```

Essas raízes são **primas por definição** — não precisam ser testadas.

### Passo 1: Calcular o Primorial (a engrenagem mestra)

O primorial é o produto de todas as raízes:

```
P# = 2 × 3 × 5 × 7 × 11 × 13 = 30.030
```

Este número define o **tamanho do ciclo** da roda. Após 30.030 números, o padrão se repete identicamente.

### Passo 2: Encontrar os Offsets (as colunas limpas)

Dentre os números de 1 a 30.029, encontramos quais são **coprimos** com o primorial — ou seja, não divisíveis por 2, 3, 5, 7, 11 nem 13:

```javascript
const offsets = [];
for (let i = 1; i < 30030; i += 2) {        // pula pares (não divisíveis por 2)
    let coprimo = true;
    for (const r of [3, 5, 7, 11, 13]) {     // testa as outras raízes
        if (i % r === 0) { coprimo = false; break; }
    }
    if (coprimo) offsets.push(i);
}
// Resultado: 5.760 offsets (de 30.030 possíveis)
```

> **⚠️ NOTA:** Este é o **único lugar** onde o operador `%` aparece.
> É executado apenas 30.030 vezes (constante), não depende do limite,
> e é pré-computação — não faz parte do algoritmo de busca.

**O que isso significa:**
- De cada 30.030 números, apenas 5.760 são candidatos possíveis a primo
- Os outros 24.270 (80.8%) são **garantidamente compostos** — eliminados sem testar nenhum

Exemplo dos primeiros offsets:
```
[1, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, ...]
```

### Passo 3: Gerar Todos os Candidatos

Cada candidato tem a forma:

```
candidato = k × 30.030 + offset
```

Onde `k` é o número da "volta" e `offset` é uma das 5.760 colunas limpas.

```javascript
const candidatos = [];
for (let base = 0; base <= LIMITE; base += 30030) {    // soma, não divisão
    for (const offset of offsets) {
        const N = base + offset;                         // soma pura
        if (N <= 1) continue;
        if (N > LIMITE) break;
        candidatos.push(N);
    }
}
```

**Operações usadas:** apenas `+` (soma).

Para **100 milhões**:
- Voltas do odômetro: ~3.330
- Candidatos por volta: 5.760
- Total de candidatos: **~19,2 milhões** (vs 100 milhões na força bruta)

### Passo 4: O Crivo — Marcar Compostos por Multiplicação

Este é o coração do algoritmo. A lógica:

> Se `c` é primo e `d` é qualquer candidato ≥ `c`, então `c × d` é composto.

```javascript
const isComposite = new Uint8Array(LIMITE + 1);   // array de marcação
const sqrtLimite = Math.sqrt(LIMITE) | 0;

for (let i = 0; i < candidatos.length; i++) {
    const c = candidatos[i];
    if (c > sqrtLimite) break;                     // otimização: c² > LIMITE
    if (isComposite[c]) continue;                  // c já é composto, pular

    // c é primo (nenhum menor o marcou). Marcar seus produtos:
    for (let j = i; j < candidatos.length; j++) {
        const d = candidatos[j];
        const produto = c * d;                     // MULTIPLICAÇÃO PURA
        if (produto > LIMITE) break;
        isComposite[produto] = 1;                  // marca como composto
    }
}
```

**Operações usadas:** apenas `×` (multiplicação) e comparação.

**Por que funciona:**
- Se `c` não foi marcado por nenhum candidato menor, então `c` é primo
  (exatamente como no Crivo de Eratóstenes, mas no espaço da roda)
- O produto de dois coprimos com o primorial é automaticamente coprimo com o primorial,
  então `c × d` é garantidamente um candidato da roda — não "escapa" do crivo
- Começar de `j = i` (ou seja, `d ≥ c`) evita marcar o mesmo composto duas vezes

### Passo 5: Coletar os Primos

```javascript
const primos = [2, 3, 5, 7, 11, 13];              // raízes: primas por definição

for (const N of candidatos) {
    if (N <= 13) continue;                          // raízes já incluídas
    if (!isComposite[N]) {
        primos.push(N);                             // não marcado = primo
    }
}
```

**Operações usadas:** leitura de array e comparação.

---

## Exemplo Concreto: Roda Base 30 (raízes [2, 3, 5])

Para visualizar, usemos uma roda menor:

```
Primorial = 2 × 3 × 5 = 30
Offsets coprimos com 30: [1, 7, 11, 13, 17, 19, 23, 29]  → 8 colunas de 30
```

**Candidatos até 100:**

| k=0 | k=1 | k=2 | k=3 |
|-----|-----|-----|-----|
| ~~1~~ | 31 | 61 | 91 |
| 7 | 37 | 67 | 97 |
| 11 | 41 | 71 | |
| 13 | 43 | 73 | |
| 17 | 47 | 77 | |
| 19 | 49 | 79 | |
| 23 | 53 | 83 | |
| 29 | 59 | 89 | |

**Marcação por multiplicação** (c × d):
- `c = 7`: marca 7×7=**49**, 7×11=**77**, 7×13=**91** ✓
- `c = 11`: nada novo ≤ 100 (11×11=121 > 100)

**Resultado:** 49, 77, 91 marcados como compostos → todos os demais são primos ✓

---

## Por Que Não Usa Divisão?

| Operação tradicional | O que fazemos aqui |
|---|---|
| `N % p === 0` → "N é divisível por p?" | Nunca perguntamos isso |
| Testar cada N contra primos menores | Geramos os compostos diretamente por `c × d` |
| Divisão por tentativa: O(√N) por candidato | Marcação por multiplicação: visita cada composto uma vez |

A inversão conceitual:

```
Divisão:        Para cada N, perguntar "quem divide N?"
Multiplicação:  Para cada primo p, declarar "p × d é composto"
```

É a mesma lógica do Crivo de Eratóstenes, mas:
- Eratóstenes opera em números consecutivos (1, 2, 3, 4, 5, ...)
- Este crivo opera apenas nos **candidatos da roda** (~19% dos números)

---

## Complexidade

| Componente | Custo |
|---|---|
| Construção da roda | O(P#) = O(30.030) — constante |
| Geração de candidatos | O(N × φ(P#)/P#) ≈ O(0.192 × N) |
| Crivo por multiplicação | O(N / ln(ln(N))) — mesmo que Eratóstenes, mas no espaço comprimido |
| Memória | O(N) — array de marcação |

---

## Resultados do Benchmark (100 milhões)

```
Crivo Sem Divisão (Tabela 4):   0.622s    ← 15x mais rápido
Crivo de Eratóstenes:           0.924s
Força Bruta (divisão):          9.351s
```

Todos os **5.761.455 primos** foram gerados corretamente, validados um a um contra o gabarito.

---

## Arquivo de Implementação

[benchmark_sem_divisao_v2.js](./benchmark_sem_divisao_v2.js)
