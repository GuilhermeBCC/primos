# O Paradoxo da Redundância: 5 Caminhos para Quebrá-lo

## O Problema
~42% das escritas do V8 são redundantes (bit já era 1). Mas testar antes de escrever custa MAIS que o OR cego. Como eliminar o trabalho sem introduzir branches?

---

## Caminho 1: State-Indexed Tile (Corrigir o V9)

O V9 falhou porque usou tiles com indexação confusa. A abordagem correta:

Para primos 19 e 23, existem apenas `19 × 23 = 437` **estados possíveis** de um segmento.
O estado é determinado por `(seg_start % 19, seg_start % 23)`.

Pre-computar 437 bitmaps de 32KB cada = **13.6 MB** (cabe na L3).

```c
int state = (seg_start % 19) * 23 + (seg_start % 23);
memcpy(bmp, tile_19_23[state], SEG_WORDS * 8);  // Substitui memset(0) + 2 tractors
```

**Custo:** 1 memcpy de 32KB da L3 (~3.8 μs).
**Economia:** Elimina 2 tractors = ~25.000 iterações (~6.2 μs).
**Ganho líquido:** ~2.4 μs/segmento × 3.4M segmentos = **~8 segundos** em 5T.

Extensível: adicionar tiles separados para 29 (29 estados × 32KB = 928KB no L2) e 31 (992KB), aplicados via OR. Economia total: **~14 segundos**.

---

## Caminho 2: Legendre Counting Hybrid

Ideia radical: NÃO crivar os primeiros K primos. Em vez disso, CONTAR a contribuição deles analiticamente via inclusão-exclusão.

Para K=3 primos {19, 23, 29} num segmento de tamanho L:
```
compostos_novos = ⌊L/19⌋ + ⌊L/23⌋ + ⌊L/29⌋ 
               - ⌊L/(19×23)⌋ - ⌊L/(19×29)⌋ - ⌊L/(23×29)⌋
               + ⌊L/(19×23×29)⌋
```
São 7 divisões inteiras → ~210 ciclos. Vs ~37.000 iterações de tractor.

**Problema:** Isso conta compostos, mas não os MARCA no bitmap.
**Solução:** Os tractors restantes (p > 29) não precisam saber o que 19/23/29 marcaram. Cada primo marca seus próprios múltiplos independentemente. No popcount final, fazemos:

```
primos_reais = popcount(~bmp_parcial) - compostos_legende_nao_marcados
```

O desafio: os compostos de Legendre que NÃO foram marcados por nenhum dos tractors restantes precisam ser subtraídos. Calcular esse overlap é complexo.

**Viabilidade:** ⚠️ Alta complexidade matemática. Requer prova de correção.

---

## Caminho 3: Fused Multi-Prime Tractor (Merge Iterator)

Em vez de 2 tractors separados para p=19 e p=23, criar UM iterador que percorre a UNIÃO dos múltiplos:

```c
uint64_t k19 = start_19, k23 = start_23;
while (k19 < limit || k23 < limit) {
    uint64_t k = (k19 <= k23) ? k19 : k23;  // CMOV branchless!
    bmp[k >> 6] |= (1ULL << (k & 63));
    k19 += (k19 <= k23) ? 19 : 0;  // CMOV
    k23 += (k23 <= k19) ? 23 : 0;  // CMOV
}
```

Cada composto é marcado EXATAMENTE uma vez. Zero redundância entre 19 e 23.
**Custo:** 3 CMOVs por composto vs 1 OR por composto (com 1/(19×23) ≈ 0.2% redundância entre eles especificamente).

**Problema:** A redundância entre 19 e 23 é apenas 0.2%! A maior redundância vem de MUITOS primos sobrepostos, não de pares. Fusionar K primos requer K-way merge = O(K) por composto.

**Viabilidade:** ❌ Overhead de merge supera a economia para K > 2.

---

## Caminho 4: Segmented Euler Linear Sieve

O Crivo de Euler garante que cada composto é marcado exatamente 1 vez pelo seu SPF (Smallest Prime Factor). Adaptar para segmentos:

Para cada primo p (do menor para o maior), marcar APENAS os compostos cujo SPF é p.
Um composto c = p × m tem SPF = p sse m não tem fatores menores que p.

```c
for each prime p:
    for k where SPF(S + k*BASE) == p:
        bmp[k >> 6] |= ...
```

**Problema:** Determinar se SPF(S + k*BASE) == p requer saber os fatores de (S + k*BASE), que é o próprio problema que estamos tentando resolver.

**Alternativa:** Processar primos do MAIOR para o menor. O último primo a marcar uma posição é o SPF. Usar XOR em vez de OR para "desfazer" marcações de primos maiores... mas isso não funciona para compostos com 3+ fatores.

**Viabilidade:** ❌ Circular. Euler linear requer memória O(N), incompatível com segmentação.

---

## Caminho 5: Compressão Temporal (Word-Level Skip)

Observação: quando um word (64 bits) do bitmap está totalmente preenchido (0xFFFFFFFFFFFFFFFF), TODOS os tractors que passam por ele estão fazendo trabalho redundante.

Ideia: manter um "bitmap de saturação" de 64 bits (1 bit por word = 64 words cobertos).
Antes de cada tractor escrever, checar se o word destino já está saturado:

```c
if (!(saturation_bmp & (1ULL << (k >> 12)))) {  // 1 bit por 64 words = 4096 bits
    bmp[k >> 6] |= (1ULL << (k & 63));
}
// Após cada escrita, checar saturação:
if (bmp[k >> 6] == 0xFFFFFFFFFFFFFFFFULL) {
    saturation_bmp |= (1ULL << (k >> 12));
}
```

**Custo:** 1 AND + 1 branch por iteração do tractor.
**Economia:** Pula words inteiros quando saturados (late-stage do segmento, quando muitos primos já passaram).

**Problema:** O branch de checagem da saturação custa ~1 ciclo quando predito corretamente (quase sempre, já que saturação é rara no início). Mas quando um word satura, TODOS os tractors futuros naquele word são evitados.

Para 42% de redundância, estimamos que ~5-10% dos words ficam completamente saturados durante o crivo. Economia: ~5% do tempo do crivo.

**Viabilidade:** ⚠️ Marginal. O branch adicional pode anular o ganho em cenários com poucos words saturados.
