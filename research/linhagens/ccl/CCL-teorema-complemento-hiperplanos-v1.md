---
id: CCL-teorema-complemento-hiperplanos-v1
tipo_documento: formal.prova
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/teorema_complemento_hiperplanos_v1.md`
> - **digest da origem:** `2d4de369b7fddaac…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `afirmacao_condicional`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_complemento_cascata.py

---
# Teorema do Complemento da Uniao de Hiperplanos v1

> Pesquisa: Contadores Primoriais  
> Autoria da pesquisa: Guilherme Farias Lima  
> Data: 2026-05-10  
> Validacao computacional: `../codigos/validar_complemento_cascata.py`

---

## 1. Objetivo

Formalizar a frase:

> primos sao pontos do dominio primorial que escapam de todos os hiperplanos relevantes.

Essa e a conexao direta entre a geometria modular e a decisao de primalidade.

---

## 2. Notacao

Seja

$$
W=P_k\#.
$$

Considere um inteiro `N` com

$$
N=r+Wt,\qquad \gcd(r,W)=1.
$$

O conjunto de primos ja cristalizados na roda e

$$
\{p_1,\ldots,p_k\}.
$$

Para cada primo `q>p_k`, defina o hiperplano/ponteiro

$$
H_q=\{(r,t): t\equiv -rW^{-1}\pmod q\}.
$$

---

## 3. Teorema 5 -- Primos como Complemento

### Enunciado

Seja `N>1` e `W=P_k#`. Suponha que `N` nao e um dos primos da base e que

$$
\gcd(N,W)=1.
$$

Entao

$$
N \text{ e primo}
$$

se e somente se

$$
(r,t)\notin \bigcup_{\substack{q\ \text{primo}\\p_k<q\leq\sqrt N}} H_q.
$$

Em palavras: dentro dos spokes vivos da roda, um candidato e primo exatamente quando nenhum hiperplano associado a um primo ate `sqrt(N)` o atinge.

### Prova

Como `gcd(N,W)=1`, nenhum primo `p <= p_k` divide `N`.

Se `N` e composto, entao existe um divisor primo `q` de `N` tal que

$$
q\leq\sqrt N.
$$

Esse `q` nao pode estar entre os primos da base, pois esses foram excluidos por `gcd(N,W)=1`. Logo

$$
p_k<q\leq\sqrt N.
$$

Pelo Teorema da Rotacao,

$$
q\mid N
$$

se e somente se

$$
t\equiv -rW^{-1}\pmod q.
$$

Portanto `(r,t)` pertence a `H_q`, e assim pertence a uniao dos hiperplanos relevantes.

No sentido inverso, se `(r,t)` pertence a algum `H_q` com `p_k<q<=sqrt(N)`, entao o Teorema da Rotacao da

$$
q\mid N.
$$

Como `q<=sqrt(N)<N` para `N>1` composto nessa faixa de teste, `N` tem divisor proprio e nao e primo.

Assim, sobreviver a todos os hiperplanos relevantes equivale a ser primo. `□`

---

## 4. Observacoes de Borda

1. Se `N` e um primo da base, por exemplo `2,3,5` para `W=30`, ele deve ser tratado como caso-base.
2. Se `gcd(N,W)>1`, a morte ja ocorreu na roda cristalizada, antes do odometro.
3. A uniao e finita para cada `N`, pois basta testar `q<=sqrt(N)`.

---

## 5. Validacao Computacional

Comando:

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/validar_complemento_cascata.py
```

Casos testados:

| k | W | limite |
|---:|---:|---:|
| 1 | 2 | 5.000 |
| 2 | 6 | 20.000 |
| 3 | 30 | 100.000 |
| 4 | 210 | 100.000 |
| 5 | 2310 | 100.000 |

Resultado:

```text
VALIDACAO_COMPLEMENTO_CASCATA_OK
```

---

## 6. Leitura para a Pesquisa

Este teorema fecha a interpretacao geometrica:

- a roda remove os hiperplanos dos primos cristalizados `p<=p_k`;
- o odometro recebe os hiperplanos dos primos posteriores;
- os primos sao o complemento da uniao desses hiperplanos ate a raiz quadrada.

Isso conecta a linguagem visual dos contadores com a teoria classica: um inteiro composto possui fator primo ate `sqrt(N)`.
