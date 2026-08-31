---
id: STV-refino-orbitas-triangulo-bordas-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_triangulo_bordas_v1_beta.md`
> - **digest da origem:** `0775e97b8c7be439…`
> - **o original declara:** *"Status: Mapa diagnostico por orbitas `S_3`. Nao e prova."* · *"Nivel de Rigor: R1."* · *"Status: `PASSOU`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: refino_orbitas_triangulo_bordas.py, auditoria_orbitas_unitarias_triangulo_bordas.py, auditoria_orbitas_menos12_menos6u_triangulo_bordas.py, auditoria_orbitas_polinomiais_triangulo_bordas.py, auditoria_agregada_triangulo_bordas.py

---
# Refino beta das orbitas triangulo de diferencas com bordas

## Autor

Guilherme Farias Lima

## Status

Mapa diagnostico por orbitas `S_3`. Nao e prova.

## Nivel de Rigor

R1.

## Hipotese

A classe `triangulo_de_diferencas_com_bordas`, definida por assinaturas
`(v,3)` com `v <= 3`, deve se decompor em poucas orbitas `S_3`, sem coeficiente
`T5`.

## Predicao

O refino deve cobrir exatamente 42 masks:

```txt
(0,3): 1
(1,3): 6
(2,3): 15
(3,3): 20
```

e ajustar cada orbita na base `[p^3,p^2,p,1,u*p,u,T5]` com coeficiente `T5`
igual a zero.

## Validacao Computacional

- Arquivo: `validacoes/refino_orbitas_triangulo_bordas.py`
- Resultado: `resultados/refino_orbitas_triangulo_bordas.txt`
- Status: `PASSOU`

Resumo:

```txt
orbitas: 13
masks_total: 42
ajustes_falhos: []
orbitas_com_T5: []
```

Orbitas encontradas:

```txt
O01 tamanho 1, rep 448, formula 1=-6
O02 tamanho 3, rep 449, formula p=6, 1=-24
O03 tamanho 3, rep 450, formula p=6, 1=-24
O04 tamanho 3, rep 451, formula p=6, 1=-24
O05 tamanho 3, rep 453, formula 1=-12, u=-6
O06 tamanho 6, rep 454, formula p=6, 1=-42
O07 tamanho 6, rep 455, formula p=6, 1=-42
O08 tamanho 3, rep 458, formula 1=-12, u=-6
O09 tamanho 6, rep 459, formula p=6, 1=-42
O10 tamanho 1, rep 469, formula u*p=2, u=-8
O11 tamanho 3, rep 470, formula 1=-12, u=-6
O12 tamanho 3, rep 474, formula 1=-12, u=-6
O13 tamanho 1, rep 490, formula u*p=2, u=-8
```

## Criterio de Sucesso

- Cobrir 42 masks.
- Nenhum ajuste falho.
- Nenhuma orbita com coeficiente `T5`.

## Criterio de Fracasso

Rebaixar ou pivotar se houver ajuste falho, coeficiente `T5` ou divergencia da
soma por assinatura registrada em `mapa_maquinas_complemento_512.txt`.

## Proximo Passo

Provar primeiro as orbitas unitarias:

```txt
O01 rep 448: -6
O10 rep 469: 2u(p-4)
O13 rep 490: 2u(p-4)
```

`O10/O13` parecem ser transladadas da mask completa `511` com tres fatores de
vertice escolhidos de um lado; devem reutilizar a prova de cross-ratio da mask
`511`.

Atualizacao 2026-07-20: as orbitas unitarias O01/O10/O13 foram promovidas a R3
em `teorias/prova_orbitas_unitarias_triangulo_bordas_v1.md`, com auditoria em
`validacoes/auditoria_orbitas_unitarias_triangulo_bordas.py` e resultado
`resultados/auditoria_orbitas_unitarias_triangulo_bordas.txt`.

Atualizacao 2026-07-21: as quatro orbitas `-12-6u` O05/O08/O11/O12 foram
promovidas a R3 em
`teorias/prova_orbitas_menos12_menos6u_triangulo_bordas_v1.md`, com auditoria
em `validacoes/auditoria_orbitas_menos12_menos6u_triangulo_bordas.py` e
resultado `resultados/auditoria_orbitas_menos12_menos6u_triangulo_bordas.txt`.

Atualizacao 2026-07-21: as seis orbitas polinomiais restantes O02/O03/O04 e
O06/O07/O09 foram promovidas a R3 em
`teorias/prova_orbitas_polinomiais_triangulo_bordas_v1.md`, com auditoria em
`validacoes/auditoria_orbitas_polinomiais_triangulo_bordas.py` e resultado
`resultados/auditoria_orbitas_polinomiais_triangulo_bordas.txt`.

Com isso, as 13 orbitas desta classe estao cobertas por provas R3 locais. O
proximo passo e consolidar a classe completa em uma prova agregada e atualizar
o mapa complementar dos 512 masks.

Atualizacao 2026-07-21: a soma agregada das 13 orbitas foi promovida a R3 em
`teorias/prova_agregada_triangulo_bordas_v1.md`, com auditoria em
`validacoes/auditoria_agregada_triangulo_bordas.py` e resultado
`resultados/auditoria_agregada_triangulo_bordas.txt`. A formula agregada e:

```txt
S_triangulo_bordas = 36p - 252 + 4u(p-10).
```
