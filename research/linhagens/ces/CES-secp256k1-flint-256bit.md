---
id: CES-secp256k1-flint-256bit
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
> - **origem legada:** `obsidian/labs/curvas_elipticas_schoof/resultados/secp256k1_flint_256bit.md`
> - **digest da origem:** `b36e93cd4f048482…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: schoof_flint.cpp, schoof_gmp.cpp, schoof_256.py, schoof.js

---
# Schoof Algorithm — secp256k1 Point Counting

## Resultado

| Campo | Valor |
|-------|-------|
| Curva | y² = x³ + 7 (secp256k1) |
| Primo | p = 2²⁵⁶ - 2³² - 977 |
| Bits | 256 |
| a_p | 432420386565659656852420866390673177327 |
| #E(F_p) | 115792089237316195423570985008687907852837564279074904382605163141518161494337 |
| Verificação | #E = n_secp256k1 ✅ |
| Motor | FLINT 3.4.0 (FFT polynomial arithmetic) |
| Tempo | **471.8s (7 min 52s)** |
| Primos ℓ | 27 (ℓ = 2, 3, 5, ..., 103) |
| Max deg(ψ) | 5304 |

## Resíduos CRT

```
ℓ=2:   t ≡ 1  (mod 2)
ℓ=3:   t ≡ 1  (mod 3)
ℓ=5:   t ≡ 2  (mod 5)
ℓ=7:   t ≡ 6  (mod 7)
ℓ=11:  t ≡ 5  (mod 11)
ℓ=13:  t ≡ 7  (mod 13)
ℓ=17:  t ≡ 3  (mod 17)
ℓ=19:  t ≡ 14 (mod 19)
ℓ=23:  t ≡ 1  (mod 23)
ℓ=29:  t ≡ 15 (mod 29)
ℓ=31:  t ≡ 5  (mod 31)
ℓ=37:  t ≡ 15 (mod 37)
ℓ=41:  t ≡ 21 (mod 41)
ℓ=43:  t ≡ 27 (mod 43)
ℓ=47:  t ≡ 27 (mod 47)
ℓ=53:  t ≡ 17 (mod 53)
ℓ=59:  t ≡ 2  (mod 59)
ℓ=61:  t ≡ 18 (mod 61)
ℓ=67:  t ≡ 13 (mod 67)
ℓ=71:  t ≡ 14 (mod 71)
ℓ=73:  t ≡ 16 (mod 73)
ℓ=79:  t ≡ 67 (mod 79)
ℓ=83:  t ≡ 55 (mod 83)
ℓ=89:  t ≡ 42 (mod 89)
ℓ=97:  t ≡ 72 (mod 97)
ℓ=101: t ≡ 80 (mod 101)
ℓ=103: t ≡ 24 (mod 103)
```

## Timing por ℓ

| ℓ | deg(ψ) | FLINT (s) | GMP naive (s) | Speedup |
|---|--------|-----------|---------------|---------|
| 3 | 4 | 0.003 | 0.005 | 2x |
| 5 | 12 | 0.025 | 0.023 | ~1x |
| 7 | 24 | 0.062 | 0.061 | ~1x |
| 11 | 60 | 0.244 | 0.302 | 1.2x |
| 13 | 84 | 0.436 | 0.564 | 1.3x |
| 17 | 144 | 0.745 | 1.509 | 2x |
| 19 | 180 | 0.890 | 2.286 | 2.6x |
| 23 | 264 | 1.027 | 4.583 | 4.5x |
| 29 | 420 | 2.531 | 13.548 | 5.4x |
| 31 | 480 | 1.723 | 15.402 | 8.9x |
| 37 | 684 | 3.895 | 36.406 | 9.3x |
| 41 | 840 | 5.410 | 59.114 | 10.9x |
| 43 | 924 | 5.867 | 67.466 | 11.5x |
| 47 | 1104 | 8.691 | 104.983 | 12.1x |
| 53 | 1404 | 10.435 | 164.224 | 15.7x |
| 59 | 1740 | 6.272 | 194.995 | 31.1x |
| 61 | 1860 | 14.795 | 298.702 | 20.2x |
| 67 | 2244 | 15.328 | 387.922 | 25.3x |
| 71 | 2520 | 18.588 | 499.625 | 26.9x |
| 73 | 2664 | 22.501 | 586.097 | 26.0x |
| 79 | 3120 | 16.731 | 699.507 | 41.8x |
| 83 | 3444 | 51.071 | ~850 est | ~17x |
| 89 | 3960 | 95.475 | ~1200 est | ~13x |
| 97 | 4704 | 69.671 | ~2500 est | ~36x |
| 101 | 5100 | 51.162 | — | — |
| 103 | 5304 | 67.747 | ~3600 est | ~53x |

## Evolução do Motor

| Versão | Linguagem | Poly Mul | Tempo 256-bit | Speedup |
|--------|-----------|----------|---------------|---------|
| v1 | JavaScript | O(n²) | ~12h+ est | — |
| v2 | Python | O(n²) | ~6 horas | 2x |
| v3 | C++ GMP | O(n²) | ~2.3 horas | 5x |
| **v4** | **C++ FLINT** | **O(n log n)** | **7m52s** | **46x** |

## Compilação

```bash
# Instalar FLINT
C:\msys64\usr\bin\pacman.exe -S --noconfirm mingw-w64-x86_64-flint

# Compilar
C:\msys64\mingw64\bin\g++ -O2 -o schoof_flint.exe schoof_flint.cpp -lflint -lgmp -lgmpxx

# Executar
$env:PATH = "C:\msys64\mingw64\bin;" + $env:PATH
.\schoof_flint.exe 0 7 115792089237316195423570985008687907853269984665640564039457584007908834671663
```

## Arquivos

- `codigo/schoof_flint.cpp` — Motor FLINT (principal)
- `codigo/schoof_gmp.cpp` — Motor GMP naive (referência)
- `codigo/schoof_256.py` — Motor Python (debug/prototipagem)
- `schoof.js` — Motor JavaScript original

## Data

2026-05-22 ~21:19 BRT
