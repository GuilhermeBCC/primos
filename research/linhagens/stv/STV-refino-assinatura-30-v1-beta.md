---
id: STV-refino-assinatura-30-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_30_v1_beta.md`
> - **digest da origem:** `9a2977d4f37b0729…`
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: refino_assinatura_30.py, auditoria_orbitas_30_12p48.py, auditoria_orbitas_30_pequenas.py, auditoria_agregada_30.py

---
# Refino da assinatura (3,0) no saldo v6

## Autor

Guilherme Farias Lima

## Status

Resultado experimental / nota beta.

## Nivel de Rigor

R1. O resultado e um diagnostico por ajuste exato em 11 primos; ainda nao e
prova formal das formulas orbitais.

## Resumo

Depois do mapa complementar v6, a assinatura `(3,0)` e o maior bloco pendente,
com `20` masks. O refino por orbitas de `S_3` separa esses masks em 6 orbitas,
todas ajustadas por formulas lineares em `p`, sem `u` e sem `T5`.

O agregado experimental da assinatura e:

```txt
S_(3,0) = 36p - 156.
```

## Hipotese Central

Se a assinatura `(3,0)` e um bloco de borda pura sem fatores de diferenca,
entao suas orbitas devem ser explicadas por produtos de somas univariadas e por
exclusoes simples do dominio `D`, sem termos `u`, `T5` ou `p^2`.

## Resultado do Refino

```txt
O01 rep=7  tamanho=6 formula=12p-48 [R3 em prova_orbitas_30_12p48_v1.md]
O02 rep=11 tamanho=6 formula=12p-48 [R3 em prova_orbitas_30_12p48_v1.md]
O03 rep=21 tamanho=1 formula=3p-9 [R3 em prova_orbitas_30_pequenas_v1.md]
O04 rep=22 tamanho=3 formula=3p-21 [R3 em prova_orbitas_30_pequenas_v1.md]
O05 rep=26 tamanho=3 formula=3p-21 [R3 em prova_orbitas_30_pequenas_v1.md]
O06 rep=42 tamanho=1 formula=3p-9 [R3 em prova_orbitas_30_pequenas_v1.md]
```

Somando:

```txt
S_(3,0) = 36p - 156.
```

## Validacao Computacional

- Arquivo: `validacoes/refino_assinatura_30.py`
- Resultado: `resultados/refino_assinatura_30.txt`
- Entrada: primos `p == 1 mod 4` em `[41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]`
- Status: `PASSOU`

Controles reportados:

```txt
masks_total=20
masks_cobertos_por_orbitas=20
orbitas=6
classes={'linear_p': 6}
ajustes_falhos=[]
orbitas_com_T5=[]
```

## Red Team

**Possivel contraexemplo:** o ajuste finito pode coincidir nos 11 primos
testados. Provas locais ainda sao obrigatorias.

**Risco de artefato:** baixo para a contabilidade orbital; medio para as
formulas ate derivacao por somas elementares.

**Explicacao alternativa:** as formulas podem ser apenas contagens de bordas no
dominio `D`, sem nova estrutura aritmetica.

**Conclusao:** manter como R1/R2 beta. Nao promover ate provar as orbitas.

## Limitacoes

1. Ainda nao ha prova formal das 6 formulas orbitais.
2. A ausencia de `u` e `T5` foi testada por ajuste finito, nao demonstrada.
3. O bloco parece simples, mas ainda exige controle explicito das exclusoes
   `0,1,x,y,z`.

## Proximos Testes

1. Provar O01/O02 com `12p-48`, representantes `7` e `11`.
2. Provar O03/O06 com `3p-9`, representantes `21` e `42`.
3. Provar O04/O05 com `3p-21`, representantes `22` e `26`.
4. Consolidar o bloco `(3,0)` em prova agregada R3.

## Atualizacao 2026-07-22

O01 e O02 foram promovidas a R3 em
`teorias/prova_orbitas_30_12p48_v1.md`, com auditoria
`validacoes/auditoria_orbitas_30_12p48.py`. Os representantes `7` e `11`
valem `2p-8`, e cada orbita de tamanho 6 vale:

```txt
12p - 48.
```

O03, O04, O05 e O06 foram promovidas a R3 em
`teorias/prova_orbitas_30_pequenas_v1.md`, com auditoria
`validacoes/auditoria_orbitas_30_pequenas.py`. Os representantes `21/42`
valem `3p-9`; os representantes `22/26` valem `p-7`, produzindo orbitas
`3p-21`.

Com as 6 orbitas fechadas, o bloco `(3,0)` foi consolidado em R3 em
`teorias/prova_agregada_30_v1.md`, com auditoria
`validacoes/auditoria_agregada_30.py`. A soma agregada validada e:

```txt
S_(3,0) = 36p - 156.
```
