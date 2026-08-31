---
id: STV-refino-assinatura-12-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_12_v1_beta.md`
> - **digest da origem:** `f005234a65da01d1…`
> - **o original declara:** *"Status: Resultado experimental por orbitas. Nao promover para R3 antes de provas locais"* · *"Nivel de Rigor: R1/R2 beta."* · *"Status: `PASSOU`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R3`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: refino_assinatura_12.py

---
# Refino beta da assinatura (1,2)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental por orbitas. Nao promover para R3 antes de provas locais
ou auditoria independente das orbitas.

## Nivel de Rigor

R1/R2 beta.

## Resumo

Esta nota registra o refino da assinatura pendente `(1,2)` apos o mapa v8. O
objetivo era testar se dois fatores de diferenca, junto com um fator de vertice,
ja introduzem `u` ou `T5`.

Resultado principal:

```txt
18 masks
4 orbitas de S_3
4 orbitas lineares em p
zero T5
zero u
S_(1,2) = 30p - 138
```

## Hipotese

Se dois fatores de diferenca ainda estiverem abaixo do limiar de conectividade
que produz `T5`, entao a assinatura `(1,2)` deve decompor em formulas
elementares em `p`, sem `u` e sem `T5`.

## Predicao

Ao decompor os 18 masks por orbitas de `S_3` e ajustar contra
`p^3,p^2,p,1,up,u,T5`, esperamos:

- cobertura orbital de `18/18`;
- nenhum ajuste falho;
- nenhuma orbita com `T5`;
- registrar explicitamente se aparece `u`.

## Validacao Computacional

- Arquivo: `validacoes/refino_assinatura_12.py`
- Resultado: `resultados/refino_assinatura_12.txt`
- Primos: `41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`
- Status: `PASSOU`

Controles:

```txt
masks_total=18
masks_cobertos_por_orbitas=18
orbitas=4
classes={'linear_p': 4}
ajustes_falhos=[]
orbitas_com_u=[]
orbitas_com_T5=[]
```

## Orbitas

```txt
O01 tamanho=3 rep=193 nome=x*x-y*x-z
    masks=[193, 324, 400]
    formula=3p-21

O02 tamanho=3 rep=194 nome=x-1*x-y*x-z
    masks=[194, 328, 416]
    formula=3p-21

O03 tamanho=6 rep=196 nome=y*x-y*x-z
    masks=[196, 208, 321, 336, 385, 388]
    formula=12p-48

O04 tamanho=6 rep=200 nome=y-1*x-y*x-z
    masks=[200, 224, 322, 352, 386, 392]
    formula=12p-48
```

Agregado:

```txt
S_(1,2) = 30p - 138.
```

## Interpretacao

A assinatura `(1,2)` ficou ainda mais simples do que `(1,1)`: nao ha termo
quadratico, `u` ou `T5`. Isto apoia, de forma apenas experimental, que a presenca
de dois fatores de diferenca isolados ainda nao basta para produzir conteudo
quartico.

## Red Team

**Possivel contraexemplo:** uma das formulas lineares pode falhar fora dos 11
primos testados.

**Risco de artefato:** baixo para a particao orbital e medio para as formulas,
pois ainda sao ajustes finitos.

**Risco de promocao indevida:** alto se a nota for usada como prova. O status
correto e beta.

**Explicacao alternativa:** as quatro orbitas podem ser apenas novas instancias
dos mecanismos lineares `p-7` e `2p-8` ja vistos em blocos anteriores.

**Conclusao:** manter beta e provar O03/O04 primeiro, por serem as orbitas
maiores.

## Proximo Passo

Provar as orbitas O03/O04:

```txt
O03/O04 = 12p - 48
```

Predicao por representante:

```txt
rep 196 = rep 200 = 2p - 8.
```

Depois, provar O01/O02:

```txt
O01/O02 = 3p - 21
```
