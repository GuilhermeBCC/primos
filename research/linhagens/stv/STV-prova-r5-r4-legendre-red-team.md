---
id: STV-prova-r5-r4-legendre-red-team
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/red_team/prova_r5_r4_legendre_red_team.md`
> - **digest da origem:** `1cab8239b12b072e…`
> - **o original declara:** *"Status: Red team computacional passou. Revisao formal consolidada ainda pendente."* · *"Nivel de Rigor: R2 beta, com evidência forte para consolidacao."* · *"Status: `PASSOU_COMO_RED_TEAM`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: red_team_prova_r5_r4_legendre.py; o original qualifica isso — "*"Status: Red team computacional passou. Revisao formal consolidada ainda pendente."* · *"" — não tratar como confirmação limpa

---
# Red Team: Prova Candidata de `R5=(p-4)R4` via Legendre

## Autor

Guilherme Farias Lima

## Status

Red team computacional passou. Revisao formal consolidada ainda pendente.

## Nivel de Rigor

R2 beta, com evidência forte para consolidacao.

## Hipotese Avaliada

A prova candidata:

```txt
teorias/prova_r5_r4_via_legendre_lambda_v1_beta.md
```

pretende demonstrar:

```txt
R5=(p-4)R4
```

por parametrizacao de razao cruzada, reducao a kernel quartico, tracos
Legendre e cancelamento entre caso cubico e pontos excluidos.

## Pontos Auditados

1. Bijeção entre pares ordenados `(u,v)` e coordenadas `(lambda,u)`.
2. Exclusao correta de `u=t=lambda/(lambda-1)`.
3. Igualdade do peso `K_lambda(u)`.
4. Troca de ordem `u,w` e kernel quartico.
5. Parametro de Mobius `t=lambda/(lambda-1)`.
6. Fator de Mobius sem o falso fator extra `w(w-1)`.
7. Ponto omitido `y0=1-w`.
8. Soma dos pontos omitidos.
9. Cancelamento `C_excl=C_cub`.
10. Normalizacao direta `S4/S5` em escala pequena.

## Validacao Reprodutivel

- Arquivo: `validacoes/red_team_prova_r5_r4_legendre.py`
- Resultado: `resultados/red_team_prova_r5_r4_legendre.txt`
- Status: `PASSOU_COMO_RED_TEAM`

Escopo:

```txt
p <= 53 para lemas locais
p <= 37 para auditoria direta S4/S5
```

Saida:

```txt
p=13 falhas=0
p=17 falhas=0
p=29 falhas=0
p=37 falhas=0
p=41 falhas=0
p=53 falhas=0
```

## Achados

### Achado 1 - Bijeção `lambda,u`

Nenhuma falha encontrada. Para pares ordenados válidos:

```txt
lambda = u(1-v)/(v(1-u))
v = u/(lambda+(1-lambda)u)
```

recupera o par original, e a contagem bate com a parametrizacao por
`lambda != 0,1` e `u notin {0,1,t}`.

### Achado 2 - Peso `K_lambda`

Nenhuma falha encontrada. O peso direto:

```txt
chi(u*v*(u-1)*(v-1)*(u-v))
```

bateu com:

```txt
chi(lambda(1-lambda)u(u-1)/A(u)).
```

### Achado 3 - Mobius e Ponto Omitido

Nenhuma falha encontrada com o fator corrigido:

```txt
chi(beta*(w-r)).
```

O red team confirma que a formula sem ponto omitido ou com fator extra
`w(w-1)` nao deve ser usada.

### Achado 4 - Cancelamento Cubico/Excluidos

Nenhuma falha encontrada. O caso cubico nao zera; ele cancela a correcao dos
pontos excluidos `A(u)=0`.

### Achado 5 - Normalizacao Final

A auditoria direta `S4/S5` passou nos primos pequenos testados dentro deste red
team. A normalizacao ja tinha validacao propria ate escala maior.

## Conclusao

O red team computacional nao encontrou erro na prova candidata.

Conclusao operacional:

```txt
manter como R2 beta forte -> criar prova consolidada v1 -> auditar fechamento
```

Nao promover diretamente para R3 neste arquivo, porque a versao consolidada
ainda precisa remover ambiguidades de sinal, explicitar dominio de cada lema e
referenciar a auditoria final em um unico pacote.

## Proximo Passo

Criar:

```txt
teorias/prova_r5_r4_via_legendre_lambda_v1.md
```

com linguagem consolidada, citando este red team e a validacao associada.

