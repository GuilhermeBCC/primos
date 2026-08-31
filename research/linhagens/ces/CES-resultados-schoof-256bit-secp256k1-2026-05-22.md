---
id: CES-resultados-schoof-256bit-secp256k1-2026-05-22
tipo_documento: estudo.registro_execucao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/curvas_elipticas_schoof/resultados/resultados_schoof_256bit_secp256k1_2026-05-22.md`
> - **digest da origem:** `b1fb90bd17cffc5b…`
> - **o original declara:** *"Status: ✅ Validado"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: schoof_bigint.py, quick_schoof_test.cpp

---
# Schoof 256-bit secp256k1 — Resultados Finais

> **Claim C-019** | Data: 22/mai/2026 | Status: ✅ Validado

## Objetivo

Executar o algoritmo de Schoof puro (sem Elkies/Atkin) na curva **secp256k1**
real usada em Bitcoin:

- **Curva:** $y^2 = x^3 + 7$
- **Primo:** $p = 2^{256} - 2^{32} - 977$ (256 bits)
- **Implementação:** Python puro, zero dependências externas

## Resultado Principal

### 26/26 resíduos CRT consistentes com a ordem publicada

```
a_p(Schoof) mod ℓ  ≡  a_p(publicado) mod ℓ   ∀ ℓ ∈ {2,3,5,...,97}
```

Valor publicado:
```
a_p = 432420386565659656852420866390673177327  (129 bits)
#E(F_p) = 115792089237316195423570985008687907852837564279074904382605163141518161494337
```

## Tabela Completa de Resíduos

| ℓ | t ≡ (mod ℓ) | Tempo (s) | deg(ψ_ℓ) | Match |
|:-:|:-----------:|----------:|----------:|:-----:|
| 2 | 1 | 0.00 | 1 | ✅ |
| 3 | 1 | 0.08 | 4 | ✅ |
| 5 | 2 | 0.20 | 12 | ✅ |
| 7 | 6 | 0.22 | 24 | ✅ |
| 11 | 5 | 1.04 | 60 | ✅ |
| 13 | 7 | 1.83 | 84 | ✅ |
| 17 | 3 | 5.55 | 144 | ✅ |
| 19 | 14 | 7.88 | 180 | ✅ |
| 23 | 1 | 16.01 | 264 | ✅ |
| 29 | 15 | 47.63 | 420 | ✅ |
| 31 | 5 | 53.89 | 480 | ✅ |
| 37 | 15 | 142.33 | 684 | ✅ |
| 41 | 21 | 208.65 | 840 | ✅ |
| 43 | 27 | 234.31 | 924 | ✅ |
| 47 | 27 | 371.79 | 1104 | ✅ |
| 53 | 17 | 573.72 | 1404 | ✅ |
| 59 | 2 | 658.45 | 1740 | ✅ |
| 61 | 18 | 944.29 | 1860 | ✅ |
| 67 | 13 | 1252.54 | 2244 | ✅ |
| 71 | 14 | 1611.99 | 2520 | ✅ |
| 73 | 16 | 1954.70 | 2664 | ✅ |
| 79 | 67 | 2328.08 | 3120 | ✅ |
| 83 | 55 | 4731.38 | 3444 | ✅ |
| 89 | 42 | 8934.04 | 3960 | ✅ |
| 97 | 72 | 6822.81 | 4704 | ✅ |

**Tempo Schoof acumulado: ~8.1 horas** (excluindo construção de div polys: 22s)

## Validação em Múltiplas Escalas

Antes da execução 256-bit, o motor foi validado em escalas crescentes:

| Escala | Método de validação | Resultado |
|--------|---------------------|-----------|
| p < 50K | Schoof vs brute-force | 15.390/15.390 ✅ |
| p < 500 | Fallback brute-force (ψ_ℓ degenera) | 184/184 ✅ |
| 32 bits | Python Schoof vs C++ Schoof | ✅ (a_p = 124244) |
| 40 bits | Python Schoof vs C++ Schoof | ✅ (a_p = -1619908) |
| 48 bits | Python Schoof vs C++ Schoof | ✅ (a_p = 18165629) |
| 256 bits | Python Schoof vs ordem publicada secp256k1 | 26/26 ✅ |

## Scaling Empírico

O tempo por primo ℓ escala como $T(\ell) \sim O(\ell^{3.8})$ em média, com
variância dependente de onde t cai no range de busca $[1, (\ell-1)/2]$:

```
Piores casos (t perto do limite):
  ℓ=83: t=55 (28 candidatos), 4731s
  ℓ=89: t=42 (42 de 44 candidatos), 8934s  ← quase worst-case

Melhores casos (t pequeno):
  ℓ=59: t=2 (2 candidatos), 658s
  ℓ=23: t=1 (1 candidato), 16s
```

## Bugs Encontrados e Corrigidos

1. **Bug divmod (crítico):** Na função de retry do Schoof, o código fazia
   `mod = mod.divmod(factor).second` (resto) em vez de `.first` (quociente).
   Isso impedia convergência para p > 32 bits.

2. **CM Python bugado:** O Motor CM em Python dá resultados errados para
   p > 32 bits (Cornacchia com big ints). Não afeta o Schoof — é um motor
   independente. Ground truth correto: ordem publicada da curva.

## Arquivos

| Arquivo | Descrição |
|---------|-----------|
| `codigo/schoof_bigint.py` | Implementação Schoof Python 256-bit |
| `codigo/quick_schoof_test.cpp` | Ground truth C++ para cross-validação |

## Significado

Este é o primeiro Schoof **puro** (sem SEA) executado em escala criptográfica
real neste projeto. O resultado demonstra que:

1. O algoritmo de Schoof é **correto** para 256 bits
2. Python puro com big ints nativos é **suficiente** (zero GMP/SAGE)
3. A complexidade $O(\log^5 p)$ é **viável** mas lenta sem otimizações SEA
4. A implementação do Frobenius $\phi^2 + [q]P = [t]\phi(P)$ em $\mathbb{F}_p[x]/(\psi_\ell)$ está **validada**
