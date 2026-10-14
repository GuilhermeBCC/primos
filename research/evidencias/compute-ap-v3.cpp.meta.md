---
id: research.evidencias.compute-ap-v3.sidecar
tipo_documento: evidencia.saida_bruta
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-10-13
atualizado_em: 2026-10-13
alvo: research/evidencias/compute-ap-v3.cpp
---

# `compute_ap_fast_v3` (T-246; proposta de T-239, sem OP própria)

Bytes idênticos a `research/tarefas/T-246/outbox/codigo/compute-ap-v3.cpp` (sha256
`e9426b30c76c8609fbff8bef3b081e903401b1325e478c748451b2efb3cc1c14`, conferido por `sha256sum` antes e
depois da cópia). Executor: `cientifico-T246-s1`; parecer: `RC-T-246` (`critico-T246-s1`, menor);
integração: `integrador-T246-s1`. Rigor **R2**: verificação computacional, sem prova formal; a
fórmula (Ireland-Rosen cap. 18) foi relatada de memória, marcador NÃO LIDO.

Resultado reproduzível (`research/tarefas/T-246/outbox/resultado.md` §3, `outbox/tabelas/teste-100000.txt`):
`a_p` de `y^2=x^3+7` igual à força bruta em 4783 primos `p = 1 mod 3`, `13 <= p <= 10^5`
(1609 no alvo `p < 30000`), 0 divergências. Regeneração: `g++ -O2 -std=c++17 -o teste
research/tarefas/T-246/outbox/codigo/teste-ap-v3.cpp` e `./teste 100000`.

## Domínio de validade (declarado pelo integrador a partir do parecer, não medido por ele)

- **Testado:** `13 <= p <= 10^5` pelo executor; o crítico reproduziu e amplificou (4704 fora da
  calibração; 1051 primos amostrados em `10^5..2·10^5`; D=3 e D=5 em `1001..20000`, 0 divergências).
  Fora disso, nada foi medido.
- **Overflow (leitura do código, `RC-T-246` achado 3, não medida):** `ez_norm` usa `i64` e `p^2` transborda
  para `p > ~3,0e9`. O código não tem guarda; não use acima disso nem acima do testado sem novo teste.
- **Laço do não-cubo** (`v3_raiz_w`) sem cota provada; observado `g <= 17` até `2·10^5`.
- **Curva:** só `y^2=x^3+D` com `p = 1 mod 3`; `D=7` calibrado (variante 1 de 4, em `p <= 1000`).
  `y^2=x^3+Dx` e outros `D` não testados.
- Tempo por chamada (~2e-06 s) é informativo, sem máquina isolada.

Histórico: `compute-ap-v3.cpp.meta.log.md`.

## Nota datada 2026-10-14 (T-260, `RC-T-260`): desempate v3 conferido em escala

`compute_ap_fast_v3` (sha256 do código inalterado: `e9426b30c76c8609fbff8bef3b081e903401b1325e478c748451b2efb3cc1c14`, `sha256sum research/evidencias/compute-ap-v3.cpp`) foi comparado à contagem direta O(p) em 2100 primos `p = 1 mod 3` em [4e5, 1e9] (2000 amostrados, seed 20261014, + 100 de borda): 2100/2100 iguais, 0 abstenções (`awk` sobre `research/tarefas/T-260/outbox/tabelas/resultados.tsv`, coluna `igual`; sha256 do tsv `8c876f23...`). Executor `cientifico-T260-s1`; parecer `RC-T-260` (`critico-T260-s1`, menor). Rigor **R2**, apoio numérico, não prova. Regeneração: `research/tarefas/T-260/outbox/codigo/teste-v3-escala.cpp` (sha256 `eeab483e...`), `g++ -O2 -std=c++17 -pthread -I research/evidencias`, `./teste resultados.tsv 8`.
Limites: só `D = 7`; só `p <= 1e9` (acima de ~3e9 `ez_norm` transborda; nada medido); o oráculo é a definição `a_p = -sum chi(x^3+7)`, e G2/G3 (Hasse, `(4p-a^2)/3` quadrado) são invariantes sob `a -> -a` e não testam o sinal; o maior `g` do laço `v3_raiz_w` não foi medido; a ordem pré-registro/execução vem de mtime e eventos locais, não de commit; transferência a `y^2=x^3+Dx` é hipótese não testada.
