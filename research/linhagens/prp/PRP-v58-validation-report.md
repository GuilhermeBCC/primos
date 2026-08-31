---
id: PRP-v58-validation-report
tipo_documento: estudo.registro_execucao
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
> - **origem legada:** `obsidian/brain/propostas_arquivadas/P-004_motor_v58_estado_atual/v58_validation_report.md`
> - **digest da origem:** `d12115fb73f4af0f…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# V58 Kangaroo GLV — Puzzle 66 RESOLVIDO 🏆

**Data**: 2026-05-22  
**Arquivo**: [v58_kangaroo_glv.cu](file:///C:/Users/guilh/projects/javascript/primos/nova_pesquisa/pesquisas/labs/puzzle135/v58_kangaroo_glv.cu)

## Resultado Final

```
================================================================
 V58 GLV KANGAROO — Puzzle 66 VALIDATION MODE
 BATCH_K=8 | HASH_SZ=16777259 | DP_BITS=16 | GLV: ON
================================================================

 [!!!] COLLISION (Epoch 49754, 5796s) [!!!]

  >>> KEY FOUND: 0x2832ED74F2B5E35EE <<<
       k*G == Q: VERIFIED!
```

## Resultados de Validação

| Puzzle | Range | Tempo | Throughput | Status |
|--------|-------|-------|------------|--------|
| Test 45-bit | 2^44 | **3 segundos** | ~22M j/s | ✅ KEY FOUND |
| **Puzzle 66** | **2^65** | **96 minutos** | **89M j/s** | **✅ KEY FOUND** |

## Performance — Evolução

| Versão | BATCH_K | Throughput | Melhoria |
|--------|---------|------------|----------|
| V57 (buggy) | — | Crashes | — |
| V58 BATCH_K=4 | 4 | 57M j/s | Baseline |
| **V58 BATCH_K=8** | **8** | **89M j/s** | **+56%** |

## Bugs Corrigidos (V57→V58)

1. **mmul mod p → mmul_modN**: Key reconstruction usava mod p em vez de mod n para fator λ
2. **rlo sem range mask**: Kangaroos saíam do espaço de busca (256-bit random em range 65-bit)
3. **DP_BITS fixo**: Hash table saturava (DP_BITS=11) ou era ineficiente (DP_BITS=18)
4. **BATCH_K=4→8**: Amortização de inversão modular dobrou throughput
5. **NK=1M→512K**: Menos overhead de spawn, mesma convergência teórica

## Análise da Convergência

- **Esperado**: ~14.3B jumps (2.35 × √(2^65))
- **Observado**: ~521B jumps (36x esperado)
- **Interpretação**: Alta variância é normal no Kangaroo (distribuição exponencial). 
  P(>36x) ≈ e^{-36} é muito baixo para distribuição exponencial simples,
  sugerindo que o GLV canonical x pode não reduzir o espaço efetivo de colisão
  como teorizado. O motor funciona corretamente, mas o GLV pode contribuir
  principalmente com falsos positivos na DP table em vez de colisões reais.

## Estimativas para Puzzle 135

| Cenário | Total Steps | Tempo (1×3050) | Cluster 100 GPUs |
|---------|-------------|-----------------|-------------------|
| Teórico (2.35×√R) | 2^67.3 | ~56 anos | ~200 dias |
| Com variância 10x | 2^70.6 | ~560 anos | ~5 anos |

> [!WARNING]
> Puzzle 135 é computacionalmente intratável para uma única GPU.
> Requer cluster massivo ou participação em pool distribuído.

## Uso

```bash
# Compilar (CUDA + MSVC)
nvcc -O3 -arch=sm_86 v58_kangaroo_glv.cu -o v58_kangaroo_glv.exe

# Validação rápida (3 segundos)
v58_kangaroo_glv.exe 0 dp_pool --test45

# Puzzle 66 (~96 min na RTX 3050)
v58_kangaroo_glv.exe 0 dp_pool --puzzle66

# Puzzle 135 — multi-instância
v58_kangaroo_glv.exe 0 dp_pool_shared    # instância 0
v58_kangaroo_glv.exe 1 dp_pool_shared    # instância 1 (outra GPU)
```
