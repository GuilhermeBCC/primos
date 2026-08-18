# Objetivo 2 — Verificação de Primalidade

> **Pergunta central:** É possível verificar se um número é primo usando apenas a estrutura do CRT e a decomposição primorial, sem testes probabilísticos?

---

## Status: ✅ ALCANÇADO — CRT+Bitmap O(1), 247× mais rápido que Det. MR-7

---

## Resultados Principais

### Benchmark de Performance

| Método | ns/teste | Speedup | Tipo | Correto? |
|--------|:--------:|:-------:|------|:--------:|
| **CRT+Bitmap (720B)** | **1.7 ns** | **247×** | Determinístico (crivo) | ✅ |
| **V12 Cayley Oracle** | **20.0 ns** | **20.5×** | Determinístico (crivo) | ✅ |
| BPSW (gold standard) | ~250 ns | ~1.6× | Probabilístico | ❌ Conjectura |
| Det. MR-7 (Sorenson) | 411 ns | 1.0× | Determinístico | ✅ Para n < 2⁶⁴ |

### Validação Extensiva

| Teste | Resultado |
|-------|-----------|
| 20 segmentos, 115.200 testes | **ZERO erros** |
| Validado contra trial division | Cada um dos 115.200 testes |
| Densidade segue PNT | ratio ≈ 1.0 |
| Segmentos de [30K, +P#) até [1000T, +P#) | Todos corretos |

### Limitações Honestas

- **Estritamente vinculado à memória**: pré-computação do bitmap exige espaço exponencial relativo à roda
- **Perfeito para segmentos de pesquisa ultradensa** — impraticável como teste universal para inteiros criptográficos
- Pré-computação CRT+Bitmap: **140 μs** por segmento de 30.030 candidatos
- Pré-computação V12 Cayley Oracle: **1.7s** para 7.8 bilhões de candidatos

---

## Pesquisas Conectadas (Atualizadas)

| Pesquisa | Contribuição |
|----------|-------------|
| **Relação Quadrado-Primo** | 6/π² como fundo squarefree; invisibilidade de ω e vazio a R_sq |
| **Domínios Primoriais Amplos** | Hierarquia Q210→Q2310→Q30030; cofactor quadrático ótimo em M2310 |
| **Coordenadas Primoriais** | Hiperplanos lineares mod q no espaço de coeficientes → compostos |
| **Teorias (C01-C04)** | DNA primorial, portais mod 30, zona segura, bootstrap |

---

## Estrutura de Pastas

```
obj_2_verificacao_primalidade/
├── README.md              ← este arquivo
├── codigos/
│   ├── crt_generator.c    ← Gerador via CRT — v1
│   ├── crt_generator_v2.c ← v2
│   ├── crt_generator_v3.c ← v3
│   ├── crt_primality.c    ← Teste de primalidade — v1
│   ├── crt_primality_extensive.c ← Testes extensivos (115K testes)
│   └── crt_primality_v2.c ← v2
└── analises/
    ├── predicao_spf_crt.md
    ├── caminho_C_predicao_spf.md
    └── algoritmo_geracao_linear_primos.md
```

## Conexões
- **concluidas/relacao_quadrado_primo/** → RESUMO.md (18 fatos, P3-P18)
- **concluidas/dominios_primoriais_amplos/** → RESUMO.md (30+ docs, 5 blocos)
- **obj_1:** CRT generator alimenta o Motor Primorial
- **obj_3:** Verificação rápida é essencial para fatoração
- **obj_6:** Distribuição de resíduos CRT conecta com RH
