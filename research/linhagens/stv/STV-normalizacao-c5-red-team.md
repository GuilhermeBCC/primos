---
id: STV-normalizacao-c5-red-team
tipo_documento: avaliacao.red_team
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/red_team/normalizacao_c5_red_team.md`
> - **digest da origem:** `1c4dc4f84bf36056…`
> - **o original declara:** *"Status: red team executado em validacao computacional."* · *"Nivel de rigor: R1."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: red_team_normalizacao_c5.py

---
# Red Team - Normalizacao de K5

Autor intelectual da frente: Guilherme Farias Lima.

Status: red team executado em validacao computacional.

Nivel de rigor: R1.

## Hipotese avaliada

A normalizacao correta entre `K_5(P_p)` e `c_3(Gamma)` e:

```txt
K_5(P_p) = p(p-1)c_3(Gamma)/40.
```

onde `Gamma` e a vizinhanca comum de uma aresta fixa, tomada como `{0,1}`.

## Formula alternativa testada

O README do lab registra:

```txt
K_5(P_p) = p(p-1)c_3(Gamma)/20.
```

Essa formula foi tratada como hipotese alternativa a tentar salvar por notacao orientada ou contagem diferente.

## Argumento combinatorio

O grafo de Paley `P_p`, para `p == 1 mod 4`, tem:

```txt
|E(P_p)| = p(p-1)/4
```

arestas.

Fixe uma aresta `e`. Por transitividade em arestas, o numero de 5-cliques contendo `e` e constante. Se `Gamma_e` e a vizinhanca comum dos dois extremos de `e`, entao cada 5-clique contendo `e` corresponde a um triangulo em `Gamma_e`. Logo:

```txt
incidencias(aresta, 5-clique) = |E(P_p)| c_3(Gamma).
```

Cada 5-clique tem:

```txt
binom(5,2) = 10
```

arestas. Portanto:

```txt
10 K_5(P_p) = (p(p-1)/4)c_3(Gamma)
```

e:

```txt
K_5(P_p) = p(p-1)c_3(Gamma)/40.
```

## Validacao Computacional

- Script: `validacoes/red_team_normalizacao_c5.py`
- Resultado: `resultados/red_team_normalizacao_c5.txt`

O teste faz:

1. checagem de uniformidade de `c_3(Gamma_e)` em todas as arestas para primos pequenos;
2. comparacao de `/40` e `/20` contra contagem direta de `K_5` quando viavel;
3. comparacao de `/40` e `/20` em primos adicionais por incidencia.

## Resultado

O fator `/40` passou.

O fator `/20` falha sempre que `c_3(Gamma)>0`, porque produz exatamente o dobro de `K_5`.

## Conclusao

Manter:

```txt
K_5(P_p) = p(p-1)c_3(Gamma)/40.
```

Tratar `/20` como erro de normalizacao no contexto atual, salvo se uma futura notacao definir `c_3(Gamma)` como metade da contagem aqui usada ou usar cliques/arestas orientadas de forma explicita.

## Limites

- Red team valida normalizacao combinatoria, nao originalidade da formula `T_5`.
- Carlitz 1956 ainda precisa OCR/leitura.
- README nao foi alterado por regra de protecao.
