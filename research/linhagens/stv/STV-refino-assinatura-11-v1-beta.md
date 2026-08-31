---
id: STV-refino-assinatura-11-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/refino_assinatura_11_v1_beta.md`
> - **digest da origem:** `e6258b3447fb8a39…`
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: refino_assinatura_11.py

---
# Refino beta da assinatura (1,1)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental por orbitas. Nao promover para R3 antes de provas locais
ou auditoria independente das orbitas.

## Nivel de Rigor

R1/R2 beta.

## Resumo

Esta nota registra o refino da assinatura pendente `(1,1)` apos o mapa v7. O
objetivo era testar o menor caso misto com um fator de vertice e um fator de
diferenca.

Resultado principal:

```txt
18 masks
4 orbitas de S_3
2 orbitas quadraticas
2 orbitas lineares
zero T5
zero u
S_(1,1) = -12p^2 + 96p - 192
```

## Hipotese

Se um unico fator de diferenca ainda estiver abaixo do limiar de conectividade
que produz `T5`, entao a assinatura `(1,1)` deve decompor em formulas
polinomiais elementares em `p`, possivelmente com termo quadratico por borda
degenerada, mas sem `u` e sem `T5`.

## Predicao

Ao decompor os 18 masks por orbitas de `S_3` e ajustar contra
`p^3,p^2,p,1,up,u,T5`, esperamos:

- cobertura orbital de `18/18`;
- nenhum ajuste falho;
- nenhuma orbita com `T5`;
- formula agregada polinomial em `p`.

## Validacao Computacional

- Arquivo: `validacoes/refino_assinatura_11.py`
- Resultado: `resultados/refino_assinatura_11.txt`
- Primos: `41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`
- Status: `PASSOU`

Controles:

```txt
masks_total=18
masks_cobertos_por_orbitas=18
orbitas=4
classes={'quadratica': 2, 'linear_p': 2}
ajustes_falhos=[]
orbitas_com_T5=[]
```

## Orbitas

```txt
O01 tamanho=6 rep=65  nome=x*x-y
    masks=[65, 68, 129, 144, 260, 272]
    formula=-6p^2+42p-72

O02 tamanho=6 rep=66  nome=x-1*x-y
    masks=[66, 72, 130, 160, 264, 288]
    formula=-6p^2+42p-72

O03 tamanho=3 rep=80  nome=z*x-y
    masks=[80, 132, 257]
    formula=6p-24

O04 tamanho=3 rep=96  nome=z-1*x-y
    masks=[96, 136, 258]
    formula=6p-24
```

Agregado:

```txt
S_(1,1) = -12p^2 + 96p - 192.
```

## Interpretacao

A primeira assinatura mista `(1,1)` ainda nao carrega `T5` nem `u`. O termo
quadratico aparece nas duas orbitas maiores O01/O02, enquanto as orbitas O03/O04
sao lineares.

Isto apoia a regra de triagem:

```txt
um fator de diferenca isolado nao basta para introduzir T5.
```

Essa regra permanece hipotese operacional, nao teorema.

## Red Team

**Possivel contraexemplo:** uma das orbitas pode falhar fora dos 11 primos
testados.

**Risco de artefato:** baixo para a particao orbital e a soma direta por
Hadamard; medio para a formula fechada, pois ainda e ajuste finito.

**Risco de promocao indevida:** alto se a nota for usada como prova. O status
correto e beta.

**Explicacao alternativa:** o termo quadratico pode ser apenas efeito de
exclusoes `z in {0,1,x,y}` no dominio `D`, como ocorreu em orbitas quadraticas
anteriores.

**Conclusao:** manter beta e provar O01/O02 primeiro.

## Proximo Passo

Provar as orbitas quadraticas O01/O02:

```txt
O01/O02 = -6p^2 + 42p - 72
```

Predicao por representante:

```txt
rep 65 = rep 66 = -p^2 + 7p - 12.
```

Depois, provar O03/O04:

```txt
O03/O04 = 6p - 24
```
