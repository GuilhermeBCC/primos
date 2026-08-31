---
id: STV-fichamento-estado-da-arte
tipo_documento: sintese.revisao_narrativa
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_ESTADO_DA_ARTE.md`
> - **digest da origem:** `1aa7a48bd00570ef…`
> - **o original declara:** *"Status: fichamento incremental. Este arquivo registra literatura e precedentes; nao promove claims internos do lab."*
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
> - **verificação pendente:** documento de referência/compilação — agrega afirmações de terceiros; este rótulo não resume o conteúdo, cada sub-afirmação tem o próprio nível de verificação

---
# Fichamento do Estado da Arte - Sato-Tate Vertical & Cliques

Autor intelectual da frente: Guilherme Farias Lima.

Status: fichamento incremental. Este arquivo registra literatura e precedentes; nao promove claims internos do lab.

## Dawsey-McCarthy 2020

Referencia: Madeline Locus Dawsey, Dermot McCarthy, "Generalized Paley graphs and their complete subgraphs of orders three and four", arXiv:2006.14716.

Arquivo local: `referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.pdf`

Extracao textual auxiliar: `referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt`

Nivel de relevancia: P0 para `c_3/c_4`, P1 para residuos hiper-geometricos e modularidade.

### Escopo do artigo

O artigo estuda o numero de subgrafos completos de ordem 3 e 4 em grafos de Paley generalizados `G_k(q)`. Para `k=2`, recupera o grafo de Paley usual. O resultado principal expressa `K_4(G_k(q))` por funcoes hipergeometricas finitas `3F2`, e `K_3(G_k(q))` por somas de Jacobi.

Este artigo trata de `K_m(G)`, o numero de subgrafos completos de ordem `m`, nao do clique number maximo `omega(G)`, embora haja aplicacoes a numeros de Ramsey quando `K_m=0`.

### Definicoes e normalizacoes

- `F_q`: corpo finito com `q` elementos.
- `S_k`: subgrupo de `F_q^*` contendo os residuos de `k`-esima potencia.
- `G_k(q)`: grafo com vertices `F_q`, e aresta `ab` quando `a-b in S_k`.
- Condicao para grafo nao direcionado: se `q` e impar, `q == 1 mod 2k`; se `q` e par, `q == 1 mod k`.
- Para `k=2`, `G_2(q)` e o grafo de Paley usual.
- `K_m(G)`: numero de subgrafos completos de ordem `m` em `G`.
- Caracteres multiplicativos sao estendidos por `chi(0)=0`, inclusive o caracter trivial `epsilon`.
- `phi` denota o caracter quadratico.
- Soma de Jacobi: `J(A,B)=sum_{a in F_q} A(a)B(1-a)`.

### Resultado para `K_4`

Teorema 2.1: para `k >= 2`, sob as condicoes de congruencia,

```txt
K_4(G_k(q)) = q^3(q-1)/(24 k^6) * sum_{t in (Z/kZ)^5} 3F2(t | 1)_{q,k}.
```

Teorema 2.2: reorganiza a soma do Teorema 2.1 em termos de `R_k(q)`, `S_k(q)` e uma soma menor sobre `X_k`, ainda envolvendo `3F2`.

Uso no lab:

- Serve como precedente direto para representar contagens de 4-cliques por character sums e hipergeometria finita.
- A reducao por classes de equivalencia/orbitas e um caminho natural para comprimir termos em `c_6` e `W_3(p)`.

### Corolario Paley `k=2` para `K_4`

Corolario 2.3: se `q=p^r == 1 mod 4`, escrevendo `q=x^2+y^2` com `y` par, entao

```txt
K_4(G(q)) = q(q-1)((q-9)^2 - 4y^2)/(2^9 * 3).
```

Para `q=p` primo, isso coincide com a formula historica de Evans-Pulham-Sheehan.

Passagem modular associada:

Na prova, para `k=2`, o unico termo hipergeometrico restante e

```txt
q^2 * 3F2(phi, phi, phi; epsilon, epsilon | 1)_q
  = 2x^2 - 2y^2
  = 2q - 4y^2.
```

Na secao 8, para primo `p == 1 mod 4`, esse termo e relacionado ao coeficiente `alpha(p)` da forma

```txt
q * product_{m>=1} (1-q^{4m})^6,
```

com `alpha(p)=2x^2-2y^2=2p-4y^2`.

Uso no lab:

- Este e o primeiro modelo concreto de "termo combinatorio de Paley -> termo hiper-geometrico -> coeficiente modular".
- Ele tambem fornece controle para nao chamar `K_4` de descoberta interna: a formula `k=2` ja e conhecida.

### Resultado para `K_3`

Teorema 2.9: para `k >= 2`,

```txt
K_3(G_k(q)) = q(q-1)/(6k^3) * (R_k(q) + q - 3k + 1).
```

Corolario 2.10, caso Paley `k=2`:

```txt
K_3(G(q)) = q(q-1)(q-5)/(2^4 * 3)
          = q(q-1)(q-5)/48.
```

Checagem independente por parametros de grafo fortemente regular:

- Paley `G(q)` tem `q(q-1)/4` arestas.
- Cada aresta pertence a `(q-5)/4` triangulos.
- Logo `K_3 = (q(q-1)/4) * ((q-5)/4) / 3 = q(q-1)(q-5)/48`.

### Red team contra contexto interno

O README atual do lab registra uma formula base para `c_3(P_p)` com fator `(p-3)/48`. A literatura e a checagem por grafo fortemente regular indicam `(p-5)/48`.

Conclusao: tratar a formula `(p-3)/48` como fragilidade a corrigir futuramente, nao como claim confirmado. O README e protegido; nenhuma alteracao foi feita nesta sessao.

### Consequencias para o scheduler

- `S0-01`: concluido para Dawsey-McCarthy 2020 em nivel de fichamento inicial.
- `S0-03`: desbloqueado com formulas de `K_3` e `K_4` para validacao exata.
- `S0-04`: parcialmente desbloqueado para `K_4(P_p)` usando o Corolario 2.3.

### Limitacoes do fichamento

- A extracao textual do PDF perdeu parte da tipografia matematica; as formulas foram normalizadas manualmente a partir do contexto do artigo.
- Ainda falta fichar detalhes da relacao de equivalencia sobre `X_k` na Secao 6.
- Ainda falta localizar a fonte primaria Evans-Pulham-Sheehan para `K_4(G(p))`; Dawsey-McCarthy a cita e a generaliza.

## McCarthy-Springfield 2024

Referencia: Dermot McCarthy, Mason Springfield, "Orbits of finite field hypergeometric functions and complete subgraphs of generalized Paley graphs".

Arquivo local: `referencias/mccarthy_springfield_2024_hypergeometric_orbits_generalized_paley.pdf`

Extracao textual auxiliar: `referencias/mccarthy_springfield_2024_hypergeometric_orbits_generalized_paley.txt`

Nivel de relevancia: P0 para compressao de termos `3F2`; P1 para decomposicao futura de residuos tipo `W_3(p)`.

### Escopo do artigo

O artigo parte da formula de Dawsey-McCarthy para `K_4(G_k(q))` como soma de funcoes hipergeometricas finitas `3F2`. A contribuicao e ampliar a acao de grupo usada para identificar termos hipergeometricos iguais, reduzindo o numero de representantes de orbitas que precisam ser avaliados.

### Formula de partida

O artigo usa a formula:

```txt
K_4(G_k(q)) = q^3(q-1)/(24 k^6) * sum_{t in (Z/kZ)^5} 3F2(t | 1)_{q,k}.
```

Apos separar termos redutiveis, restam termos indexados por:

```txt
X_k = {(t1,t2,t3,t4,t5) in (Z/kZ)^5 :
       t1,t2,t3 != 0,
       t4,t5 arbitrary,
       t1+t2+t3 != t4+t5}.
```

Uso no lab:

- `X_k` e o espaco correto para procurar simetrias e redundancias dos termos `3F2`.
- Qualquer decomposicao interna de residuos que produza muitas somas `3F2` deve ser auditada contra essas orbitas antes de ser chamada nova.

### Grupo original `T_k`

Dawsey-McCarthy usavam transformacoes `T1,...,T7`, vindas de identidades de transformacao de `3F2( . | 1)`.

O grupo gerado:

```txt
T_k = <T1,...,T7>
```

tem ordem 24 e e isomorfo a `S4`. O valor de `3F2(t | 1)_{q,k}` e constante em cada orbita de `T_k`.

### Grupo ampliado `G_k`

McCarthy-Springfield adicionam a transformacao de permutacao de colunas:

```txt
T8(t1,t2,t3,t4,t5) = (t1,t3,t2,t5,t4).
```

Com isso:

```txt
G_k = <T_k, T8>
```

tem ordem 120 e e isomorfo a `S5`. O valor de `3F2(t | 1)_{q,k}` continua constante em cada orbita de `G_k`.

Conclusao operacional: para avaliar a soma residual sobre `X_k`, basta avaliar um representante por orbita de `G_k`, com multiplicidade da orbita.

### Reducao de orbitas

Tabela principal:

| k | |X_k| | orbitas antigas `T_k` | orbitas novas `G_k` | reducao |
| --- | ---: | ---: | ---: | ---: |
| 2 | 1 | 1 | 1 | 0% |
| 3 | 12 | 1 | 1 | 0% |
| 4 | 93 | 11 | 6 | 45% |
| 5 | 424 | 28 | 12 | 57% |
| 6 | 1425 | 92 | 33 | 64% |
| 7 | 3876 | 207 | 63 | 70% |
| 8 | 9037 | 466 | 131 | 72% |
| assintotico | - | - | - | ate 80% |

Uso no lab:

- Para `k=2`, a compressao nao altera o caso Paley basal.
- Para residuos internos com estrutura equivalente a `X_k` e `k >= 4`, a reducao pode evitar explosao combinatoria.
- A presenca de conjugado complexo na mesma orbita e apontada como pista para encontrar relacoes conjecturais com coeficientes de formas modulares.

### Formula para numero de orbitas

O artigo usa Burnside:

```txt
N_G(k) = (1/120) * sum_{T in G_k} |Fix(T)|.
```

Ele fornece expressao fechada por classes de congruencia de `k mod 12`. A formula completa e util para benchmarking da implementacao futura de orbitas.

### Red team e limites

- O artigo reduz termos ja conhecidos como iguais por transformacoes de `3F2`; ele nao prova por si so a ponte Paley-Legendre.
- Para `k=2`, a reducao nao traz nova compressao; logo nao explica a camada basal `K_3/K_4` alem do que Dawsey-McCarthy ja fornece.
- A conexao com formas modulares e descrita como fonte de novas relacoes conjecturais; no lab, qualquer match modular deve ser validado por normalizacao teorica ou reproducao independente.

### Consequencias para o scheduler

- `S0-02`: concluido em fichamento inicial.
- `S0-04`: permanece relevante, mas deve validar primeiro a expansao por caracteres em Paley antes de tentar orbitas `3F2`.
- `T6`: fica desbloqueada conceitualmente para implementar orbitas `G_k` quando houver uma lista interna de termos `3F2` para comprimir.

## KTVZ 2025, Conrad 2014 e Carlitz 1956

Ver tambem: `referencias/PRECEDENCIA_C5_T5.md`.

Resumo:

- Conrad 2014 e precedente elementar para expandir padroes de residuos quadraticos por produtos de indicadores `(1+eps*chi)/2`.
- KTVZ 2025 e precedente forte para interpretar padroes de residuos e cliques de Paley em termos de curvas, Jacobianas, K3 e tracos de Frobenius.
- Carlitz 1956 foi baixado como precedente historico potencial, mas ainda nao foi lido tecnicamente porque o PDF parece escaneado e a extracao textual falhou.

Conclusao: a filosofia geral da ponte e conhecida; a formula especifica `c_3(Gamma)/T_5` nao foi encontrada diretamente nesta rodada.
