---
id: STV-refino-orbitas-risco-complemento-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/refino_orbitas_risco_complemento_v1_beta.md`
> - **digest da origem:** `9f5ade38d95c5483…`
> - **o original declara:** *"Status: Mapa diagnostico por orbitas `S_3` executado. Nao e prova."* · *"Nivel de Rigor: R1."* · *"Status: `PASSOU`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** corpo cita 7 artefatos distintos — provável documento de índice/agregação, não claim único; releitura por seção é necessária antes de classificar sub-afirmações

---
# Refino beta das orbitas de maior risco no complemento

## Autor

Guilherme Farias Lima

## Status

Mapa diagnostico por orbitas `S_3` executado. Nao e prova.

## Nivel de Rigor

R1.

## Hipotese

As 52 masks de maior risco no complemento das 512 masks,

```txt
(4,2): 45 masks
(5,3): 6 masks
(6,3): 1 mask
```

devem se decompor em poucas orbitas `S_3`, com formulas exatas na base
`[p^3,p^2,p,1,u*p,u,T5]` e coeficiente `T5` zero.

## Predicao

O refino por orbita deve apontar representantes concretos para as proximas
provas e confirmar que o momento quadratico `T5` nao reaparece dentro dessas
classes de maior risco.

## Validacao Computacional

- Arquivo: `validacoes/refino_orbitas_risco_complemento.py`
- Resultado: `resultados/refino_orbitas_risco_complemento.txt`
- Status: `PASSOU`

Resumo:

```txt
orbitas: 12
masks_total: 52
ajustes_falhos: []
orbitas_com_T5: []
```

Orbitas encontradas:

```txt
(4,2):
  O01 tamanho 6, rep 207, formula p=6, 1=-42
  O02 tamanho 3, rep 215, formula p=3, 1=-21
  O03 tamanho 6, rep 219, formula p=12, 1=-48
  O04 tamanho 6, rep 221, formula 1=-24, u=-12
  O05 tamanho 6, rep 222, formula p=6, 1=-42
  O06 tamanho 3, rep 235, formula p=3, 1=-21
  O07 tamanho 6, rep 237, formula p=6, 1=-42
  O08 tamanho 6, rep 238, formula 1=-24, u=-12
  O09 tamanho 3, rep 252, formula p=9, 1=-27

(5,3):
  O10 tamanho 3, rep 479, formula 1=-12, u=-6
  O11 tamanho 3, rep 495, formula 1=-12, u=-6

(6,3):
  O12 tamanho 1, rep 511, formula u*p=2, u=-8
```

Atualizacao 2026-07-20: a orbita O12/mask `511` foi promovida a R3 em
`teorias/prova_mask511_completa_v1.md`, com auditoria em
`validacoes/auditoria_mask511_completa.py` e resultado
`resultados/auditoria_mask511_completa.txt`.

Atualizacao 2026-07-20: as orbitas O10/O11, reps `479` e `495`, foram
promovidas a R3 em `teorias/prova_orbitas_5_3_479_495_v1.md`, com auditoria em
`validacoes/auditoria_orbitas_5_3_479_495.py` e resultado
`resultados/auditoria_orbitas_5_3_479_495.txt`.

Nota de dominio: os valores deste refino sao somas no dominio restrito `D`,
isto e, todos os nove fatores nao nulos. Para rep `479`, a soma completa vale
`-2-2u`; a borda nao selecionada `z=1` vale `2`, e por isso a soma restrita
vale `-4-2u`.

Atualizacao 2026-07-20: o bloco `p-7` das orbitas `(4,2)` O01, O02, O05, O06
e O07 foi promovido a R3 em `teorias/prova_orbitas_4_2_bloco_p7_v1.md`, com
auditoria em `validacoes/auditoria_orbitas_4_2_bloco_p7.py` e resultado
`resultados/auditoria_orbitas_4_2_bloco_p7.txt`.

Atualizacao 2026-07-20: as orbitas polinomiais restantes O03 e O09 foram
promovidas a R3 em `teorias/prova_orbitas_4_2_polinomiais_restantes_v1.md`,
com auditoria em `validacoes/auditoria_orbitas_4_2_polinomiais_restantes.py` e
resultado `resultados/auditoria_orbitas_4_2_polinomiais_restantes.txt`.

Atualizacao 2026-07-20: as orbitas O04/O08 com termo `u` foram promovidas a
R3 em `teorias/prova_orbitas_4_2_u_restantes_v1.md`, com auditoria em
`validacoes/auditoria_orbitas_4_2_u_restantes.py` e resultado
`resultados/auditoria_orbitas_4_2_u_restantes.txt`. Com isso, todas as 9
orbitas `(4,2)` de maior risco estao cobertas por provas R3.

Atualizacao 2026-07-20: as 12 orbitas de maior risco foram consolidadas em R3
em `teorias/prova_agregada_12_orbitas_risco_v1.md`, com auditoria em
`validacoes/auditoria_agregada_12_orbitas_risco.py` e resultado
`resultados/auditoria_agregada_12_orbitas_risco.txt`. A soma agregada das 52
masks e `45p-315+2up-44u`.

## Criterio de Sucesso

- Cobrir exatamente 52 masks.
- Nenhuma orbita com ajuste falho.
- Nenhuma orbita com coeficiente `T5` diferente de zero.

## Criterio de Fracasso

Refutar ou rebaixar a hipotese se alguma orbita:

1. nao ajustar na base usada;
2. apresentar coeficiente `T5`;
3. revelar cancelamento por assinatura que desaparece ao separar por orbita.

## Proximo Passo

Escolher primeiro a orbita unica `(6,3)` como teste formal de menor
cardinalidade, pois sua formula esperada e:

```txt
sum_D chi(produto dos 9 fatores) = 2u*p - 8u = 2u(p-4).
```

Essa orbita e um bom alvo porque tem uma unica mask e deve revelar se o fator
`p-4` vem de uma fibra livre sobre o Jacobsthal `J=2u`.
