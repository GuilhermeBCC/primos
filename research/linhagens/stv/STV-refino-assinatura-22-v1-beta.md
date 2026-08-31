---
id: STV-refino-assinatura-22-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_22_v1_beta.md`
> - **digest da origem:** `b4ea1854bfad75ec…`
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: refino_assinatura_22.py, auditoria_orbitas_22_quadraticas.py, auditoria_orbitas_22_12p48.py, auditoria_orbitas_22_lineares_finais.py, auditoria_agregada_22.py

---
# Refino da assinatura (2,2) no saldo v5

## Autor

Guilherme Farias Lima

## Status

Resultado experimental / nota beta.

## Nivel de Rigor

R1. O resultado e um diagnostico por ajuste exato em 11 primos; ainda nao e
prova formal das formulas orbitais.

## Resumo

Depois do mapa complementar v5, a assinatura `(2,2)` e o maior bloco pendente,
com `45` masks. O refino por orbitas de `S_3` separa esses masks em 9 orbitas,
todas ajustadas sem termo `T5`.

O agregado experimental da assinatura e:

```txt
S_(2,2) = -6p^2 + 105p - 369.
```

## Hipotese Central

Se a assinatura `(2,2)` pertence ao setor de bordas degeneradas com dois fatores
de diferenca, entao suas orbitas devem ser explicadas por somas elementares,
sem termo `T5`. O teste adicional e verificar se o termo quadratico fica
concentrado em poucas orbitas pequenas.

## Resultado do Refino

```txt
O01 rep=195 tamanho=3 formula=9p-27 [R3 em prova_orbitas_22_lineares_finais_v1.md]
O02 rep=197 tamanho=6 formula=12p-48 [R3 em prova_orbitas_22_12p48_v1.md]
O03 rep=198 tamanho=6 formula=6p-42 [R3 em prova_orbitas_22_lineares_finais_v1.md]
O04 rep=201 tamanho=6 formula=6p-42 [R3 em prova_orbitas_22_lineares_finais_v1.md]
O05 rep=202 tamanho=6 formula=12p-48 [R3 em prova_orbitas_22_12p48_v1.md]
O06 rep=204 tamanho=6 formula=6p-42 [R3 em prova_orbitas_22_lineares_finais_v1.md]
O07 rep=212 tamanho=3 formula=-3p^2+21p-36 [R3 em prova_orbitas_22_quadraticas_v1.md]
O08 rep=216 tamanho=6 formula=12p-48 [R3 em prova_orbitas_22_12p48_v1.md]
O09 rep=232 tamanho=3 formula=-3p^2+21p-36 [R3 em prova_orbitas_22_quadraticas_v1.md]
```

Somando:

```txt
S_(2,2) = -6p^2 + 105p - 369.
```

## Validacao Computacional

- Arquivo: `validacoes/refino_assinatura_22.py`
- Resultado: `resultados/refino_assinatura_22.txt`
- Entrada: primos `p == 1 mod 4` em `[41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]`
- Status: `PASSOU`

Controles reportados:

```txt
masks_total=45
masks_cobertos_por_orbitas=45
orbitas=9
classes={'linear_p': 7, 'quadratica': 2}
ajustes_falhos=[]
orbitas_com_T5=[]
```

## Red Team

**Possivel contraexemplo:** o ajuste finito pode coincidir nos 11 primos
testados. Provas locais ainda sao obrigatorias.

**Risco de artefato:** baixo para a contabilidade orbital; medio para as
formulas, especialmente as orbitas quadraticas O07/O09.

**Explicacao alternativa:** o termo quadratico pode vir apenas da contagem do
complemento de uma diagonal proibida, sem fenomeno aritmetico novo.

**Conclusao:** manter como R1/R2 beta. Nao promover ate provar as orbitas.

## Limitacoes

1. Ainda nao ha prova formal das 9 formulas orbitais.
2. O termo quadratico esta concentrado em O07 e O09.
3. Nao ha termo `u` nem `T5` no ajuste, mas isso ainda depende de validacao
   por prova local.

## Proximos Testes

1. Provar O07/O09, representantes `212` e `232`, formula orbital
   `-3p^2+21p-36`.
2. Provar as tres orbitas `12p-48`: O02/O05/O08.
3. Provar as tres orbitas `6p-42`: O03/O04/O06.
4. Provar O01 com `9p-27`.
5. Consolidar o bloco `(2,2)` em prova agregada R3.

## Atualizacao 2026-07-22

O07 e O09 foram promovidas a R3 em
`teorias/prova_orbitas_22_quadraticas_v1.md`, com auditoria
`validacoes/auditoria_orbitas_22_quadraticas.py`. Os representantes `212` e
`232` valem `-(p-3)(p-4)`, e cada orbita de tamanho 3 vale:

```txt
-3p^2 + 21p - 36.
```

O02, O05 e O08 foram promovidas a R3 em
`teorias/prova_orbitas_22_12p48_v1.md`, com auditoria
`validacoes/auditoria_orbitas_22_12p48.py`. Os representantes `197`, `202` e
`216` valem `2p-8`, e cada orbita de tamanho 6 vale:

```txt
12p - 48.
```

O01, O03, O04 e O06 foram promovidas a R3 em
`teorias/prova_orbitas_22_lineares_finais_v1.md`, com auditoria
`validacoes/auditoria_orbitas_22_lineares_finais.py`. O representante `195`
vale `3p-9`, produzindo a orbita pequena `9p-27`; os representantes
`198/201/204` valem `p-7`, produzindo orbitas `6p-42`.

Com as 9 orbitas fechadas, o bloco `(2,2)` foi consolidado em R3 em
`teorias/prova_agregada_22_v1.md`, com auditoria
`validacoes/auditoria_agregada_22.py`. A soma agregada validada e:

```txt
S_(2,2) = -6p^2 + 105p - 369.
```
