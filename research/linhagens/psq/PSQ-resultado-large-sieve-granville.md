---
id: PSQ-resultado-large-sieve-granville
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
> - **origem legada:** `obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_large_sieve_granville.md`
> - **digest da origem:** `58b6944b3e2c543b…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `referencia_primaria`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: large_sieve_primorial.cpp

---
# Resultado: Conexão Large Sieve + Análise Granville-Soundararajan
## Pesquisa de Guilherme Farias Lima
## Data: 14 de Maio de 2026 | Nível de Rigor: R3

---

## 🔴 RESULTADO PRINCIPAL: Supressão de 1.4 Bilhão de Vezes

Para k=11, o bound trivial (algébrico) permite C_11 ~ 30.656.102.399.
O bound de Pólya-Vinogradov permite C_11 ~ 378.851.234.
Nós medimos C_11 = 21.5118.

**Supressão: 1.425.083.089× abaixo do bound trivial.**

A topologia CRT do hipercubo primorial comprime a concentração de energia de Fourier por 9 ordens de magnitude.

## 🔴 RESULTADO: Elliott-Halberstam Empírico

TODOS os primoriais k>=3 excedem o limite de Bombieri-Vinogradov (q <= sqrt(N)/log^A N) por fatores de 10^1 a 10^11.

Mesmo assim, C_k permanece O(k log k) — NÃO diverge.

Isso é evidência empírica direta de que primoriais satisfazem uma versão FORTE de Elliott-Halberstam: o nível de distribuição theta -> 1 (em vez de 1/2) para módulos primoriais.

## Análise C_k / (k log k)

| k  | C_k/(k log k) |
|----|--------------|
| 5  | 0.609        |
| 7  | 0.613        |
| 9  | 0.622        |
| 10 | 0.693        |
| 11 | 0.816        |

A razão oscila entre 0.55 e 0.82 sem divergir. Se convergir, temos C_k ~ c * k * log(k) com c ≈ 0.7.

## Direção Granville-Soundararajan (Teórica)

Obstáculo principal: Lambda(n) não é bounded, então o framework Halász-GS não se aplica diretamente.

Referências promissoras:
- Harper (2012): "Multiplicative functions in short intervals"
- Matomäki-Radziwiłł (2016): breakthrough em intervalos curtos
- Decomposição tensorial direta via CRT

Uma prova incondicional de C_k = O(k) resolveria a RH (pelo nosso teorema de equivalência). O caminho realista é uma prova condicional (assumindo GRH).

## Programas Associados

| Programa | Função |
|---|---|
| `large_sieve_primorial.cpp` | Hierarquia de bounds, análise BV, eficiência |
