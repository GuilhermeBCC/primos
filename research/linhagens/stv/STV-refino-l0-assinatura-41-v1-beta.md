---
id: STV-refino-l0-assinatura-41-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/refino_l0_assinatura_41_v1_beta.md`
> - **digest da origem:** `86bef74cbbdfb228…`
> - **o original declara:** *"Status: Resultado experimental / nota beta."* · *"Nivel de Rigor: R1. O resultado e um diagnostico por ajuste exato em 11 primos; ainda nao e"* · *"Status: `PASSOU`"*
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: refino_l0_assinatura_41.py, auditoria_orbita_41_o01.py, auditoria_orbitas_41_menos24_menos12u.py, auditoria_orbitas_41_lineares.py

---
# Refino L0 da assinatura (4,1) no saldo v3

## Autor

Guilherme Farias Lima

## Status

Resultado experimental / nota beta.

## Nivel de Rigor

R1. O resultado e um diagnostico por ajuste exato em 11 primos; ainda nao e
prova formal das formulas orbitais.

## Resumo

Depois do mapa complementar v3, a assinatura `(4,1)` permanece inteira no saldo
com `45` masks. O refino por orbitas de `S_3` em `x,y,z` separa esses masks em
9 orbitas, todas ajustadas sem termo `T5`.

O agregado experimental da assinatura e:

```txt
S_(4,1) = 6up + 30p - 60u - 246.
```

## Hipotese Central

Se a maquina L0 identificada nos blocos `(2,1)/(3,1)` tambem governa a
assinatura `(4,1)`, entao as 45 masks devem decompor em poucas orbitas `S_3`
com formulas em `p`, `u` e `up`, sem componente `T5`.

## Predicao

Ao somar cada orbita no dominio restrito `D`, esperamos observar ajustes exatos
na base:

```txt
p^3, p^2, p, 1, up, u, T5
```

com coeficiente de `T5` igual a zero.

## Resultado do Refino

```txt
O01 rep=79  tamanho=3  formula=6up-24u  [R3 em prova_orbita_41_o01_v1.md]
O02 rep=87  tamanho=6  formula=6p-42  [R3 em prova_orbitas_41_lineares_v1.md]
O03 rep=91  tamanho=6  formula=-24-12u  [R3 em prova_orbitas_41_menos24_menos12u_v1.md]
O04 rep=103 tamanho=6  formula=-24-12u  [R3 em prova_orbitas_41_menos24_menos12u_v1.md]
O05 rep=107 tamanho=6  formula=6p-42  [R3 em prova_orbitas_41_lineares_v1.md]
O06 rep=115 tamanho=6  formula=-24-12u  [R3 em prova_orbitas_41_menos24_menos12u_v1.md]
O07 rep=117 tamanho=3  formula=6p-24  [R3 em prova_orbitas_41_lineares_v1.md]
O08 rep=118 tamanho=6  formula=6p-42  [R3 em prova_orbitas_41_lineares_v1.md]
O09 rep=122 tamanho=3  formula=6p-24  [R3 em prova_orbitas_41_lineares_v1.md]
```

Somando:

```txt
S_(4,1) = 6up + 30p - 60u - 246.
```

## Validacao Computacional

- Arquivo: `validacoes/refino_l0_assinatura_41.py`
- Resultado: `resultados/refino_l0_assinatura_41.txt`
- Entrada: primos `p == 1 mod 4` em `[41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]`
- Status: `PASSOU`

Controles reportados:

```txt
masks_total=45
masks_cobertos_por_orbitas=45
orbitas=9
classes={'linear_com_up': 1, 'linear_p': 5, 'linear_com_u': 3}
ajustes_falhos=[]
orbitas_com_T5=[]
```

## Red Team

**Possivel contraexemplo:** o ajuste finito pode estar coincidindo para a lista
de 11 primos. A prova local ainda e obrigatoria.

**Risco de artefato:** baixo para a contabilidade orbital, porque as 45 masks
sao enumeradas diretamente por assinatura. Medio para as formulas, pois foram
obtidas por interpolacao contra invariantes conhecidos.

**Explicacao alternativa:** as orbitas podem ser consequencia de identidades
elementares de borda e nao de uma maquina L0 nova.

**Conclusao:** manter como R1/R2 beta. Nao promover ate provar pelo menos os
subblocos `6up-24u`, `-24-12u`, `6p-42` e `6p-24`.

## Limitações

1. Nao ha prova formal das nove formulas orbitais.
2. O termo `6up-24u = 6u(p-4)` aparece em uma unica orbita de tamanho 3 e deve
   ser tratado como alvo prioritario de prova.
3. A classificacao nao testa ainda se as orbitas lineares reciclam exatamente
   as mesmas decomposicoes usadas no bloco L0 `(2,1)/(3,1)`.

## Proximos Testes

1. Provar O01, representante `79=x(x-1)y(y-1)(x-y)`, com fator livre em `z`
   e soma quartica em duas variaveis, visando `6u(p-4)`.
2. Provar as tres orbitas `-24-12u`: O03, O04 e O06.
3. Provar as tres orbitas `6p-42`: O02, O05 e O08.
4. Provar as duas orbitas `6p-24`: O07 e O09.

## Atualizacao 2026-07-21

O01 foi promovida a R3 em `teorias/prova_orbita_41_o01_v1.md`, com auditoria
`validacoes/auditoria_orbita_41_o01.py`. A prova mostra que cada representante
e uma copia de `J(p)=2u` multiplicada pela fibra livre `p-4`.

O03, O04 e O06 foram promovidas a R3 em
`teorias/prova_orbitas_41_menos24_menos12u_v1.md`, com auditoria
`validacoes/auditoria_orbitas_41_menos24_menos12u.py`. Cada representante
decompoe em componentes `[-2,-2,-2u]`, logo vale `-4-2u`; cada orbita de
tamanho 6 vale `-24-12u`.

O02, O05, O07, O08 e O09 foram promovidas a R3 em
`teorias/prova_orbitas_41_lineares_v1.md`, com auditoria
`validacoes/auditoria_orbitas_41_lineares.py`. O bloco completo `(4,1)` foi
consolidado em `teorias/prova_agregada_41_v1.md`, com formula
`6up+30p-60u-246`.
