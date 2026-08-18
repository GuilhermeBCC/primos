# Lab: Caminho B — Oráculo de Projeção ECDLP

> **Objetivo**: Investigar se as coordenadas afins (X, Y) de pontos orbitais Q_m = m·Q em secp256k1 vazam informação explorável sobre a chave privada k quando projetadas em espaços modulares de baixa dimensão.
> **Status**: 🔴 Encerrado (hipótese refutada)
> **Última atividade**: 20 Mai 2026

## Resumo

Hipótese testada: a projeção X_{m·Q} mod W (W = primorial ou primo pequeno) revelaria k mod W, reduzindo o espaço de busca do ECDLP. Onze baterias de testes estatísticos (histograma χ², Rayleigh/DFT espectral, autocorrelação, tripletas, entropia condicional, controle multi-chave) foram executadas em GPU sobre secp256k1 usando o Puzzle 45 como chave de teste.

## Arquivos principais

| Arquivo/Pasta | Descrição |
|---|---|
| `RESULTADOS_CAMINHO_B.md` | Relatório completo dos 27 testes/projeções e conclusões |
| `codigo/analise_oraculo.cu` | Teste 1 — histograma direto X mod W |
| `codigo/rayleigh_oraculo.cu` | Teste 2 — Rayleigh circular + DFT espectral |
| `codigo/projecoes_exoticas.cu` | Testes 3–5 — autocorrelação, f(X,Y), tripletas |
| `codigo/controle_xy.cu` | Teste 6 — controle multi-chave (8 chaves) |
| `codigo/extrapolar_xy.cu` | Teste 8 — extrapolação por decomposição em primos |

## Estado atual

Hipótese H₁ refutada. X e Y projetados individualmente são indistinguíveis de uniformes por todos os testes aplicados. O único viés encontrado, em (X·Y) mod W, foi confirmado como **estrutural** (propriedade da curva y²=x³+7 via resíduos quadráticos) e não depende da chave privada — correlação ≥0.995 entre 8 chaves diferentes testadas. Documento lista "próximos caminhos possíveis" (projeções de ordem 4+, domínio Jacobiano, Kangaroo distribuído) mas o caminho B em si é considerado esgotado.
