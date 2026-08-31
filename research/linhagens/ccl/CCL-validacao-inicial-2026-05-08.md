---
id: CCL-validacao-inicial-2026-05-08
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/validacao_inicial_2026-05-08.md`
> - **digest da origem:** `d3160b08260934e6…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_taxonomia_dominios.py

---
# Validação Inicial — Domínios Primoriais Amplos

> Autoria da pesquisa: Guilherme Farias Lima.
> Script: `../codigos/validar_taxonomia_dominios.py`

---

## Objetivo

Validar a taxonomia inicial da nova frente de pesquisa:

- roda fixa;
- base primorial;
- elevação quadrática;
- domínios de potência;
- portais de produto.

---

## Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/validar_taxonomia_dominios.py
```

---

## Resultado esperado

O script deve encerrar com:

```text
Taxonomia inicial de dominios validada sem falhas.
```

Resultado observado em 2026-05-08:

```text
Taxonomia inicial de dominios validada sem falhas.
```

---

## O que a validação cobre

1. **Roda fixa:** $|U_M|=\varphi(M)$, blocos adjacentes preservam residues e units são fechados por produto.
2. **Base primorial:** cada residue antigo tem $p_{novo}-1$ filhos no próximo domínio.
3. **Elevação quadrática:** $p^2 \bmod M$ pertence ao domínio quadrático quando $\gcd(p,M)=1$.
4. **Projeção quadrática:** quadrados do domínio maior projetam para quadrados do domínio menor.
5. **Potências:** domínios $r^a \bmod M$ não expandem o conjunto de units.
6. **Produtos:** portais de produto existem e respeitam o target modular.

---

## Observação

Esta validação não prova que um domínio novo é útil. Ela apenas estabelece uma base computacional mínima para começar a medir previsibilidade e relações entre domínios próximos.

---

## Resumo numérico observado

### Roda fixa

| Domínio | $\varphi(M)$ | Densidade | Primeiros residues |
|---:|---:|---:|---|
| 30 | 8 | 0.2666666667 | 1, 7, 11, 13, 17, 19, 23, 29 |
| 210 | 48 | 0.2285714286 | 1, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47 |

### Lifting primorial

| Transição | $\varphi$ antigo | $\varphi$ novo | Filhos por residue antigo |
|---|---:|---:|---:|
| 6 -> 30 | 2 | 8 | 4 |
| 30 -> 210 | 8 | 48 | 6 |
| 210 -> 2310 | 48 | 480 | 10 |

### Elevação quadrática

| M | Units | Resíduos quadráticos | Histograma de fibras |
|---:|---:|---:|---|
| 30 | 8 | 2 | 2 fibras de tamanho 4 |
| 210 | 48 | 6 | 6 fibras de tamanho 8 |
| 2310 | 480 | 30 | 30 fibras de tamanho 16 |

### Domínios de potência

| M | a=2 | a=3 | a=4 | a=5 |
|---:|---:|---:|---:|---:|
| 30 | 2 | 8 | 1 | 8 |
| 210 | 6 | 16 | 3 | 48 |

### Portais de produto para target 1

| M | Pares não ordenados | Primeiros pares |
|---:|---:|---|
| 30 | 6 | (1,1), (7,13), (11,11), (17,23), (19,19), (29,29) |
| 210 | 28 | (1,1), (11,191), (13,97), (17,173), (19,199), (23,137), (29,29), (31,61), (37,193), (41,41), (43,127), (47,143) |

---

## Primeira leitura

- A roda fixa preserva exatamente a estrutura de residues em blocos adjacentes.
- A base primorial tem uma relação previsível de filhos por residue: $p_{novo}-1$.
- A elevação quadrática cria um domínio muito menor e com fibras uniformes nos três módulos testados.
- Potências diferentes de 2 criam domínios distintos; isso abre uma frente para estudar quais expoentes comprimem informação sem destruir previsibilidade.
- Portais de produto em M=210 já ampliam a estrutura vista em M=30.
