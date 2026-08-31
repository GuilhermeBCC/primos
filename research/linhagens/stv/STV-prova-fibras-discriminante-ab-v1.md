---
id: STV-prova-fibras-discriminante-ab-v1
tipo_documento: formal.prova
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/prova_fibras_discriminante_AB_v1.md`
> - **digest da origem:** `f03ac55118f18267…`
> - **o original declara:** *"Status: Proposicao demonstrada"* · *"Nivel de Rigor: R3"* · *"Status: zero colisoes, zero falhas da inversa e zero divergencias de peso."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `afirmacao_condicional`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R3`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_fibras_discriminante_AB.py

---
# Parametrizacao das fibras de discriminante

## Autor

Guilherme Farias Lima

## Status

Proposicao demonstrada

## Nivel de Rigor

R3

## Enunciado

Para `p` impar, a mudanca

```txt
u=B-A-1,
D=u^2-4A
```

e uma bijecao de `F_p^2`. Alem disso,

```txt
chi(AB)=chi((u^2-D)((u+2)^2-D)).
```

Consequentemente,

```txt
sum_{A,B} chi(AB)R((B-A-1)^2-4A)
=sum_D R(D)N_D,
```

para qualquer funcao `R`, onde

```txt
N_D=sum_u chi((u^2-D)((u+2)^2-D)).
```

## Prova

As formulas inversas sao

```txt
A=(u^2-D)/4,
B=A+1+u=((u+2)^2-D)/4.
```

Como `4` e invertivel, elas mostram simultaneamente injetividade e sobrejetividade.

O produto satisfaz

```txt
AB=((u^2-D)((u+2)^2-D))/16.
```

Como `16=4^2` e quadrado nao nulo,

```txt
chi(AB)=chi((u^2-D)((u+2)^2-D)).
```

Agrupar a soma pela coordenada `D` fornece a formula das fibras.

## Validacao Independente

- Arquivo: `validacoes/auditoria_fibras_discriminante_AB.py`
- Resultado: `resultados/auditoria_fibras_discriminante_AB.txt`
- Escalas: 13 primos de 13 a 113.
- Cobertura: todos os `p^2` pares em cada campo.
- Status: zero colisoes, zero falhas da inversa e zero divergencias de peso.

## Escopo e Limitacoes

A proposicao fecha apenas a passagem da soma dupla em `(A,B)` para as fibras `N_D`. A derivacao anterior dessa soma dupla a partir da Selberg total deve ser auditada separadamente.

## Referencias Internas

- `teorias/auditoria_fibras_discriminante_AB_v1.md`
- `teorias/prova_ND_para_identidade_transformada_v1.md`
- `validacoes/auditoria_fibras_discriminante_AB.py`
- `resultados/auditoria_fibras_discriminante_AB.txt`
