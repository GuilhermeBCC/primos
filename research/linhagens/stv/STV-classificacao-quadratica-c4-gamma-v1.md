---
id: STV-classificacao-quadratica-c4-gamma-v1
tipo_documento: formal.derivacao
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/classificacao_quadratica_c4_gamma_v1.md`
> - **digest da origem:** `78370d056f4380ca…`
> - **o original declara:** *"Status: Classificacao combinatoria local."* · *"Nivel de Rigor: R1/R2 computacional."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_classificacao_quadratica_c4_gamma.py

---
# Classificacao Quadratica de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Classificacao combinatoria local.

## Nivel de Rigor

R1/R2 computacional.

## Objetivo

Classificar os `binom(14,2)=91` termos quadraticos da expansao:

```txt
M4(p)=24*2^14*c_4(Gamma_e)
     = sum_{D4} prod_f (1+chi(f)).
```

A classificacao usa apenas o tipo de incidencia entre fatores. Nao usa
regressao, `W_3`, `3F2`, orbitas `X_k` ou newforms.

## Fatores

No dominio ordenado:

```txt
D4 = {(x1,x2,x3,x4) : xi notin {0,1}, xi != xj}.
```

ha 14 fatores:

```txt
A_i^0 = x_i
A_i^1 = x_i - 1
E_ij  = x_i - x_j, 1 <= i < j <= 4.
```

## Simetria Usada

A classificacao usa:

1. permutacoes dos quatro vertices `S4`;
2. troca global dos pontos ancorados `0 <-> 1`.

Sob `0 <-> 1`, os fatores `A_i^0` e `A_i^1` sao trocados. Como o escopo e
`p == 1 mod 4`, sinais em fatores internos nao alteram `chi`.

## Orbitas Quadraticas Encontradas

A auditoria encontra 7 classes de pares:

```txt
Q1: anchor_same_vertex        A_1^0 A_1^1
Q2: anchor_distinct_same_side A_1^0 A_2^0   ou A_1^1 A_2^1
Q3: anchor_distinct_cross     A_1^0 A_2^1   ou A_1^1 A_2^0
Q4: anchor_edge_incident      A_1^0 E_12
Q5: anchor_edge_disjoint      A_1^0 E_23
Q6: edge_edge_adjacent        E_12 E_13
Q7: edge_edge_disjoint        E_12 E_34
```

As multiplicidades sao:

```txt
Q1: 4
Q2: 12
Q3: 12
Q4: 24
Q5: 24
Q6: 12
Q7: 3
total: 91
```

## Hipotese

Se a classificacao por incidencia esta correta, entao:

1. as 7 classes particionam os 91 pares;
2. todos os representantes de uma mesma classe tem a mesma soma em `D4`;
3. a soma direta por classe em primos pequenos e reproduzivel.

## Predicao

Ao enumerar diretamente `D4` para primos pequenos, cada classe deve ter valor
constante dentro da classe. A auditoria deve imprimir os valores por classe,
sem ajustar formula fechada.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_classificacao_quadratica_c4_gamma.py`
- Resultado: `resultados/auditoria_classificacao_quadratica_c4_gamma.txt`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** a troca `0 <-> 1` poderia ser aplicada
indevidamente a apenas um vertice; a auditoria usa apenas troca global.

**Risco de artefato:** medio se a classificacao por incidencia for confundida
com formula fechada dos valores.

**Metrica mede o avanco real?** Sim para particionar termos quadraticos; nao
para `W_3`.

**Explicacao alternativa:** algumas classes podem ter valores iguais em primos
pequenos por coincidencia; isso nao funde classes sem prova adicional.

**Conclusao:** usar as 7 classes como roteiro para derivacoes formais futuras.

## Limitacoes

1. Nao deriva formulas fechadas para as 7 classes.
2. Nao valida `W_3`.
3. Nao mapeia para `X_k`.
4. Nao classifica termos de grau maior que 2.

## Proximo Passo

Derivar formulas para `Q1`, `Q2`, `Q3` por somas de fibras em
`F_p \ {0,1}` antes de atacar classes envolvendo arestas internas.
