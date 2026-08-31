---
id: STV-refino-assinatura-51-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_51_v1_beta.md`
> - **digest da origem:** `0da2cb391b477b61…`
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: refino_assinatura_51.py

---
# Refino beta da assinatura (5,1)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental por orbitas. Nao promover para R3 antes de provas locais
ou auditoria independente das orbitas.

## Nivel de Rigor

R1/R2 beta.

## Resumo

Esta nota registra o refino da assinatura pendente `(5,1)` apos o mapa v9. O
objetivo era testar se `(5,1)` e complemento/translacao de `(1,2)` e se essa
relacao preserva a classe linear sem `u`.

Resultado principal:

```txt
18 masks
4 orbitas de S_3
2 orbitas linear_com_u
2 orbitas linear_p
zero T5
S_(5,1) = 12p - 108 - 12u
```

## Hipotese

Se `(5,1)` for apenas o complemento estrutural de `(1,2)` sem alterar a classe
da soma no dominio `D`, entao suas orbitas devem preservar formulas lineares em
`p`, sem `u` e sem `T5`.

## Predicao

Ao decompor os 18 masks por orbitas de `S_3` e ajustar contra
`p^3,p^2,p,1,up,u,T5`, esperamos:

- cobertura orbital de `18/18`;
- nenhum ajuste falho;
- nenhuma orbita com `T5`;
- verificar se os complementos das orbitas de `(1,2)` coincidem com as orbitas
  de `(5,1)`;
- registrar explicitamente se aparece `u`.

## Validacao Computacional

- Arquivo: `validacoes/refino_assinatura_51.py`
- Resultado: `resultados/refino_assinatura_51.txt`
- Primos: `41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`
- Status: `PASSOU`

Controles:

```txt
masks_total=18
masks_cobertos_por_orbitas=18
orbitas=4
classes={'linear_com_u': 2, 'linear_p': 2}
ajustes_falhos=[]
orbitas_com_u=[1, 2]
orbitas_com_T5=[]
complementos_12_em_51=[True, True, True, True]
```

## Comparacao com (1,2)

As quatro orbitas de `(5,1)` sao exatamente os complementos bitwise das quatro
orbitas de `(1,2)`:

```txt
(1,2) O01 [193, 324, 400] -> complemento [111, 187, 318]
(1,2) O02 [194, 328, 416] -> complemento [95, 183, 317]
(1,2) O03 [196, 208, 321, 336, 385, 388] -> complemento [123, 126, 175, 190, 303, 315]
(1,2) O04 [200, 224, 322, 352, 386, 392] -> complemento [119, 125, 159, 189, 287, 311]
```

Portanto a relacao estrutural por complemento existe. A classe da formula,
porem, nao e preservada: `(1,2)` era puramente linear em `p`, enquanto `(5,1)`
introduz termo em `u`.

## Orbitas

```txt
O01 tamanho=3 rep=95 nome=x*x-1*y*y-1*z*x-y
    masks=[95, 183, 317]
    formula=-12-6u

O02 tamanho=3 rep=111 nome=x*x-1*y*y-1*z-1*x-y
    masks=[111, 187, 318]
    formula=-12-6u

O03 tamanho=6 rep=119 nome=x*x-1*y*z*z-1*x-y
    masks=[119, 125, 159, 189, 287, 311]
    formula=6p-42

O04 tamanho=6 rep=123 nome=x*x-1*y-1*z*z-1*x-y
    masks=[123, 126, 175, 190, 303, 315]
    formula=6p-42
```

Agregado:

```txt
S_(5,1) = 12p - 108 - 12u.
```

## Interpretacao

O complemento bitwise de `(1,2)` preserva a particao orbital, mas nao preserva a
classe aritmetica das formulas. O excesso de fatores de vertice em `(5,1)`
parece criar bordas com conteudo Jacobsthal/quartico de ordem 4, capturado por
`u`, sem introduzir `T5`.

## Red Team

**Possivel contraexemplo:** uma das formulas pode falhar fora dos 11 primos
testados.

**Risco de artefato:** baixo para a particao orbital e para a comparacao de
complementos; medio para as formulas, pois ainda sao ajustes finitos.

**Risco de promocao indevida:** alto se a nota for usada como prova. O status
correto e beta.

**Explicacao alternativa:** as orbitas O01/O02 podem reciclar a identidade
`J=2u` ou uma borda ja vista em blocos corretivos, sem representar fenomeno novo.

**Conclusao:** manter beta e provar primeiro O01/O02, pois sao as orbitas que
introduzem `u`.

## Proximo Passo

Provar as orbitas O01/O02:

```txt
O01/O02 = -12 - 6u
```

Depois, provar O03/O04:

```txt
O03/O04 = 6p - 42
```
