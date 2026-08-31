---
id: PSQ-resultado-ck-k11-estabilidade
tipo_documento: estudo.relatorio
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
> - **origem legada:** `obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_ck_k11_estabilidade.md`
> - **digest da origem:** `3ae0f925b268a3fe…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** corpo cita 6 artefatos distintos — provável documento de índice/agregação, não claim único; releitura por seção é necessária antes de classificar sub-afirmações

---
# Resultado Empírico: Uniformidade Tensorial $C_k$ — Extensão até $k=11$
## Pesquisa de Guilherme Farias Lima
## Data: 14 de Maio de 2026
## Malha de Teste: N = 50.000 | Domínios Primoriais até $P_{11}\# = 200.560.490.130$ | Nível de Rigor: R3

---

## 🔴 RESULTADO PRINCIPAL

### Definição Precisa

$$C_k = \frac{\max_{\chi \neq \chi_0} |S(\chi)|^2}{\text{avg}_{\chi \neq \chi_0} |S(\chi)|^2}$$

onde $S(\chi) = \sum_{n \le N} \Lambda(n)\chi(n)$ e $\chi_0$ (caractere trivial) é excluído de **ambos** numerador e denominador.

Peso: $\Lambda(n) = \log p$ se $n = p^a$ (função de von Mangoldt completa).

### Tabela Completa de $C_k$ (programa: `ck_k11_v2.cpp`)

| Grau $k$ | Primorial $P_k\#$ | Caracteres $\phi(q)$ | $C_k$ | $C_k / k$ |
|---|---|---|---|---|
| $k=2$ | 6 | 2 | 1.0000 | 0.500 |
| $k=3$ | 30 | 8 | **4.4874** | 1.496 |
| $k=4$ | 210 | 48 | **4.1670** | 1.042 |
| $k=5$ | 2.310 | 480 | **4.9028** | 0.981 |
| $k=6$ | 30.030 | 5.760 | **7.0942** | 1.182 |
| $k=7$ | 510.510 | 92.160 | **8.3469** | 1.192 |
| $k=8$ | 9.699.690 | 1.658.880 | **9.1747** | 1.147 |
| $k=9$ | 223.092.870 | 36.495.360 | **12.2940** | 1.366 |
| $k=10$ | 6.469.693.230 | 1.021.870.080 | **15.9557** | 1.596 |
| $k=11$ | 200.560.490.130 | 30.656.102.400 | **21.5118** | 1.956 |

**Tempo de execução para $k=11$:** 5.876 segundos (~98 minutos), 18.480 slices DFT 8D.

### Verificação: Consistência com dados originais

Os valores de $k=3..6$ coincidem **exatamente** (4 casas decimais) com o programa original `somas_caracteres_ck.cpp`, validando a implementação tensorial DFT com slicing.

---

## 🟢 RESULTADO SECUNDÁRIO: Teste de Estabilidade

### Pergunta: $C_k/k$ depende do tamanho da amostra $N$?

**Resposta: NÃO.** (programa: `ck_estabilidade_N.cpp`)

$C_k/k$ para cada $k$ permanece estável enquanto $N$ varia de 10.000 a 500.000 (fator 50×):

| $N$ | $k=3$ | $k=4$ | $k=5$ | $k=6$ | $k=7$ | $k=8$ | $k=9$ |
|-----|-------|-------|-------|-------|-------|-------|-------|
| 10.000 | 0.835 | 2.152 | 1.491 | 1.258 | 0.994 | 1.323 | 1.579 |
| 20.000 | 0.703 | 1.217 | 1.146 | 1.055 | 1.075 | 1.432 | 1.375 |
| 50.000 | 1.496 | 1.042 | 0.981 | 1.182 | 1.192 | 1.147 | 1.366 |
| 100.000 | 0.918 | 1.376 | 1.147 | 1.240 | 1.206 | 1.241 | 1.486 |
| 200.000 | 0.829 | 1.431 | 1.439 | 1.018 | 1.329 | 1.128 | 1.397 |
| 500.000 | 1.269 | 1.162 | 1.306 | 1.726 | 1.300 | 1.170 | 1.250 |

**Conclusão:** $C_k/k$ flutua entre ~0.7 e ~2.2 sem tendência de crescimento com $N$, confirmando que a concentração é propriedade **estrutural** do módulo primorial (topologia do hipercubo CRT), não artefato amostral.

---

## Conclusões Atualizadas

1. **Supressão de Ressonância Confirmada até $k=11$:** O espaço de 30,6 bilhões de caracteres de Dirichlet no primorial 11 gera uma concentração máxima de apenas 21,5× a média — quando um módulo primo genérico de tamanho similar permitiria concentrações de ~$10^{10}$×.

2. **Crescimento $\mathcal{O}(k \log k)$:** A tendência $C_k/k$ = {0.98, 1.18, 1.19, 1.15, 1.37, 1.60, 1.96} para $k=5..11$ é consistente com $C_k \sim k \log k$ (onde $\log k$ contribui o fator lentamente crescente).

3. **Independência de $N$:** O teste de estabilidade (fator 50× em $N$) confirma que $C_k$ é determinado pela **geometria do módulo**, não pelo comprimento da soma. Isso invalida a objeção de que o resultado seria sensível ao tamanho da amostra.

4. **Reprodutibilidade:** Todos os dados são reproduzíveis via `ck_k11_v2.cpp` (k=11) e `ck_estabilidade_N.cpp` (estabilidade) com o comando `g++ -O3 -march=native -o prog prog.cpp -lm`.

---

## Programas Associados

| Programa | Função | Localização |
|---|---|---|
| `somas_caracteres_ck.cpp` | Original ($k=3..6$, brute-force) | `pesquisas/teoria_rh/codigo/` |
| `ck_k11_v2.cpp` | DFT tensorial com slicing ($k=2..11$) | raiz `obsidian/brain/` |
| `ck_estabilidade_N.cpp` | Estabilidade $C_k/k$ vs $N$ ($k=3..9$) | raiz `obsidian/brain/` |

## Bug Corrigido

⚠️ A primeira versão (`ck_k10_tensorial.cpp` e `ck_k11_tensorial.cpp`) continha um bug metodológico: o caractere trivial $\chi_0$ era incluído no denominador (avg sobre todos os $\phi$ caracteres), o que gerava valores artificialmente baixos de $C_k$ para $k$ pequeno. A versão correta (`ck_k11_v2.cpp`) exclui $\chi_0$ de **ambos** max e avg, reproduzindo exatamente os dados originais.
