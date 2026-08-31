---
id: STV-refino-assinatura-32-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_32_v1_beta.md`
> - **digest da origem:** `d396c5157d8f8fd0…`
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: refino_assinatura_32.py, auditoria_orbitas_32_menos24_menos12u.py, auditoria_orbitas_32_6p42.py, auditoria_orbitas_32_pequenas.py, auditoria_agregada_32.py

---
# Refino da assinatura (3,2) no saldo v4

## Autor

Guilherme Farias Lima

## Status

Resultado experimental / nota beta.

## Nivel de Rigor

R1. O resultado e um diagnostico por ajuste exato em 11 primos; ainda nao e
prova formal das formulas orbitais.

## Resumo

Depois do mapa complementar v4, a assinatura `(3,2)` e o maior bloco pendente,
com `60` masks. O refino por orbitas de `S_3` separa esses masks em 12 orbitas,
todas ajustadas sem termo `T5`.

O agregado experimental da assinatura e:

```txt
S_(3,2) = 60p - 396 - 24u.
```

## Hipotese Central

Se a assinatura `(3,2)` pertence ao setor de somas internas curtas e bordas,
entao suas orbitas devem ter formulas em `p` e `u`, sem termo `T5` e sem termo
quadratico em `p`.

## Resultado do Refino

```txt
O01 rep=199 tamanho=6 formula=6p-42 [R3 em prova_orbitas_32_6p42_v1.md]
O02 rep=203 tamanho=6 formula=6p-42 [R3 em prova_orbitas_32_6p42_v1.md]
O03 rep=205 tamanho=6 formula=-24-12u [R3 em prova_orbitas_32_menos24_menos12u_v1.md]
O04 rep=206 tamanho=6 formula=-24-12u [R3 em prova_orbitas_32_menos24_menos12u_v1.md]
O05 rep=213 tamanho=3 formula=3p-21 [R3 em prova_orbitas_32_pequenas_v1.md]
O06 rep=214 tamanho=3 formula=9p-27 [R3 em prova_orbitas_32_pequenas_v1.md]
O07 rep=217 tamanho=6 formula=6p-42 [R3 em prova_orbitas_32_6p42_v1.md]
O08 rep=218 tamanho=6 formula=6p-42 [R3 em prova_orbitas_32_6p42_v1.md]
O09 rep=220 tamanho=6 formula=6p-42 [R3 em prova_orbitas_32_6p42_v1.md]
O10 rep=233 tamanho=3 formula=9p-27 [R3 em prova_orbitas_32_pequenas_v1.md]
O11 rep=234 tamanho=3 formula=3p-21 [R3 em prova_orbitas_32_pequenas_v1.md]
O12 rep=236 tamanho=6 formula=6p-42 [R3 em prova_orbitas_32_6p42_v1.md]
```

Somando:

```txt
S_(3,2) = 60p - 396 - 24u.
```

## Validacao Computacional

- Arquivo: `validacoes/refino_assinatura_32.py`
- Resultado: `resultados/refino_assinatura_32.txt`
- Entrada: primos `p == 1 mod 4` em `[41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149]`
- Status: `PASSOU`

Controles reportados:

```txt
masks_total=60
masks_cobertos_por_orbitas=60
orbitas=12
classes={'linear_p': 10, 'linear_com_u': 2}
ajustes_falhos=[]
orbitas_com_T5=[]
```

## Red Team

**Possivel contraexemplo:** o ajuste finito pode coincidir nos 11 primos
testados. Provas locais ainda sao obrigatorias.

**Risco de artefato:** baixo para a contabilidade orbital; medio para as
formulas ate que sejam provadas por decomposicao interna.

**Explicacao alternativa:** a assinatura pode ser inteiramente explicada por
somas elementares ja usadas no bloco `(4,1)`, sem estrutura nova.

**Conclusao:** manter como R1/R2 beta. Nao promover ate provar as orbitas.

## Limitações

1. Ainda nao ha prova formal das 12 formulas orbitais.
2. O termo `u` esta concentrado nas orbitas O03 e O04.
3. As orbitas O06/O10 com `9p-27` nao apareceram no bloco `(4,1)` e merecem
   atencao separada.

## Proximos Testes

1. Provar O03/O04 com formula `-24-12u`, representantes `205` e `206`.
2. Provar as seis orbitas `6p-42`: O01/O02/O07/O08/O09/O12.
3. Provar as duas orbitas `3p-21`: O05/O11.
4. Provar as duas orbitas `9p-27`: O06/O10.

## Atualizacao 2026-07-21

O03 e O04 foram promovidas a R3 em
`teorias/prova_orbitas_32_menos24_menos12u_v1.md`, com auditoria
`validacoes/auditoria_orbitas_32_menos24_menos12u.py`. Os representantes
`205/206` decompõem em duas componentes `-2` e uma componente `-2u`; cada
representante vale `-4-2u`, e cada orbita vale `-24-12u`.

O01, O02, O07, O08, O09 e O12 foram promovidas a R3 em
`teorias/prova_orbitas_32_6p42_v1.md`, com auditoria
`validacoes/auditoria_orbitas_32_6p42.py`. Cada representante vale `p-7`; cada
orbita de tamanho 6 vale `6p-42`.

O05, O06, O10 e O11 foram promovidas a R3 em
`teorias/prova_orbitas_32_pequenas_v1.md`, com auditoria
`validacoes/auditoria_orbitas_32_pequenas.py`. Os representantes `213/234`
valem `p-7`, produzindo orbitas pequenas `3p-21`; os representantes `214/233`
valem `3p-9`, produzindo orbitas pequenas `9p-27`.

Com as 12 orbitas fechadas, o bloco `(3,2)` foi consolidado em R3 em
`teorias/prova_agregada_32_v1.md`, com auditoria
`validacoes/auditoria_agregada_32.py`. A soma agregada validada e:

```txt
S_(3,2) = 60p - 396 - 24u.
```
