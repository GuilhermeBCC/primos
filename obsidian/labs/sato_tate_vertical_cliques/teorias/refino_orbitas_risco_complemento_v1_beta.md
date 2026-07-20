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
