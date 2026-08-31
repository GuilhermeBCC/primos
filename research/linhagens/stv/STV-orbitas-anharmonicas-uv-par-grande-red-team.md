---
id: STV-orbitas-anharmonicas-uv-par-grande-red-team
tipo_documento: avaliacao.red_team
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/red_team/orbitas_anharmonicas_uv_par_grande_red_team.md`
> - **digest da origem:** `7c093b41d01cffe9…`
> - **o original declara:** *"Status: Estrategia local por razao cruzada simples refutada."* · *"Nivel de Rigor: R1."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `refutado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Red Team das Classes Anharmonicas em `uv` para o Par Grande

## Autor

Guilherme Farias Lima

## Status

Estrategia local por razao cruzada simples refutada.

## Nivel de Rigor

R1.

## Hipotese Avaliada

As fibras da parametrizacao `u=y/x`, `v=z/x` poderiam cancelar quando agrupadas
pela classe anharmonica da razao cruzada:

```txt
lambda = cr(0,1;u,v) = u(1-v)/(v(1-u)).
```

A classe anharmonica considerada foi:

```txt
lambda, 1-lambda, 1/lambda, 1/(1-lambda),
lambda/(lambda-1), (lambda-1)/lambda.
```

## Resultado

O teste reduziu fortemente o numero de blocos, mas nao produziu cancelamento
local:

```txt
p= 13 classes=3 total=0 nonzero_classes=3 max_abs_class=960
p= 17 classes=3 total=0 nonzero_classes=3 max_abs_class=2112
p= 29 classes=5 total=0 nonzero_classes=5 max_abs_class=1920
p= 37 classes=7 total=0 nonzero_classes=5 max_abs_class=4800
```

## Interpretacao

A classe anharmonica simples organiza a soma melhor que orbitas `S_3` em
`(u,v)`, mas nao explica o cancelamento. Em particular, o total global zera
apenas apos somar varias classes anharmonicas.

## Risco de Artefato

Baixo para a conclusao negativa:

- a parametrizacao `uv` foi validada contra a soma afim direta;
- a razao cruzada usada evita denominadores nulos no dominio testado;
- as somas por classe recompõem o total global zero.

Risco remanescente: a razao cruzada correta pode envolver os pontos originais
`0,1,x,y,z`, nao apenas `0,1,u,v`.

## Conclusao

Pivotar. A prova do par residual grande nao deve buscar cancelamento local por
classe anharmonica simples de `cr(0,1;u,v)`.

Proximo teste recomendado: trocar a ordem da soma e estudar os 15 nucleos em
`x` separadamente, procurando somas de Legendre parametrizadas por `(u,v)` ou
identidades de soma dupla.

