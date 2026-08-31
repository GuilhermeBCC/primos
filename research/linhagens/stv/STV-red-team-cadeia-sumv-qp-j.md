---
id: STV-red-team-cadeia-sumv-qp-j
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/red_team/red_team_cadeia_sumV_Qp_J.md`
> - **digest da origem:** `c7f26d78b7a10db6…`
> - **o original declara:** *"Status: Revisao critica beta."* · *"Nivel de Rigor: R1/R2-beta."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validacao_expansao_ortogonal_sumVA.py, validacao_Qp_superficie_legendre.py

---
# Red Team - Cadeia `sum_A V(A) -> Q(p) -> J(p) -> 2u`

## Autor

Guilherme Farias Lima

## Status

Revisao critica beta.

## Nivel de Rigor

R1/R2-beta.

## Hipotese Avaliada

A cadeia formal:

```txt
sum_A V(A) -> Q(p) -> -sum_v chi(v(v-1))a_v -> J(p) -> 2u
```

nao contem erro de sinal, dominio ou termo excepcional no trecho novo `sum_A V(A) -> Q(p) -> J(p)`.

## Escopo

Esta auditoria revisa apenas o trecho novo criado pela expansao ortogonal, reducao torica e identificacao por fibras de Legendre.

Ela nao prova independentemente a identidade final `J(p)=2u`; essa ancora continua dependendo da reducao quartica/Jacobsthal registrada em `teorias/prova_beta_j_2u.md` e das validacoes associadas.

## Cadeia Revisada

### 1. Expansao ortogonal

Definindo:

```txt
V(A)=p^-3 G(A^-1)^3 G(chi A)^3 A(-1),
```

a soma em todos os caracteres `A` impoe:

```txt
A((-y1y2y3)/(x1x2x3)) = 1
```

somente quando:

```txt
x1x2x3 = -y1y2y3.
```

Assim:

```txt
sum_A V(A)
= (p-1)/p^3
  sum_{x_i,y_i != 0, x1x2x3=-y1y2y3}
    chi(y1y2y3) psi(sum x_i + sum y_i).
```

**Resultado do red team:** passou. O sinal `-` vem de `A(-1)` e esta coerente com a validacao `validacoes/validacao_expansao_ortogonal_sumVA.py`.

### 2. Mudanca torica

Com:

```txt
y_i=-x_i t_i,
```

a restricao vira:

```txt
t1t2t3=1.
```

Como `p == 1 mod 4`, `chi(-1)=1`, entao:

```txt
chi(y1y2y3)=chi(x1x2x3).
```

Para cada `t`:

```txt
sum_{x != 0} chi(x) psi(x(1-t))
= 0, se t=1,
= chi(1-t)G(chi), se t != 1.
```

Logo:

```txt
sum_A V(A)
= (p-1)G(chi)^3/p^3 Q(p),
```

onde:

```txt
Q(p)=sum_{t1,t2 != 0, t3=(t1t2)^-1, t_i != 1}
       chi((1-t1)(1-t2)(1-t3)).
```

**Resultado do red team:** passou. O caso `t_i=1` nao foi descartado arbitrariamente; ele contribui zero pela soma de Gauss degenerada.

### 3. Extensao afim de `Q(p)`

Escrevendo `a=t1`, `b=t2`:

```txt
1-(ab)^-1 = (ab-1)/(ab).
```

Como `chi(z^-1)=chi(z)`:

```txt
chi((1-a)(1-b)(1-(ab)^-1))
= chi(a(1-a)b(1-b)(ab-1)).
```

Os pontos excluidos:

```txt
a=0, b=0, a=1, b=1, ab=1
```

viram zeros de:

```txt
a(1-a)b(1-b)(ab-1).
```

Portanto:

```txt
Q(p)=sum_{a,b in F_p} chi(a(1-a)b(1-b)(ab-1)).
```

**Resultado do red team:** passou. A extensao para `F_p^2` nao adiciona contribuicao espuria.

### 4. Identificacao das fibras

Fibrando em `a`:

```txt
Q(p)=sum_a chi(a(1-a)) sum_b chi(b(1-b)(ab-1)).
```

Para `a != 0`:

```txt
b(1-b)(ab-1) = -a b(b-1)(b-a^-1).
```

Como `chi(-1)=1`, e usando:

```txt
a_v = -sum_x chi(x(x-1)(x-v)),
```

obtemos:

```txt
sum_b chi(b(1-b)(ab-1)) = -chi(a)a_{a^-1}.
```

Entao:

```txt
Q(p)
= -sum_{a != 0} chi(a(1-a))chi(a)a_{a^-1}
= -sum_{a != 0} chi(1-a)a_{a^-1}.
```

Substituindo `v=a^-1`:

```txt
chi(1-a)=chi(1-v^-1)=chi((v-1)/v)=chi(v(v-1)).
```

Os termos `v=0` e `v=1` sao zero pelo fator `chi(v(v-1))`. Portanto:

```txt
Q(p)=-sum_v chi(v(v-1))a_v = J(p).
```

**Resultado do red team:** passou. O sinal negativo vem da definicao de `a_v` e nao deve ser removido.

## Perguntas Obrigatorias de Red Team

**Existe contraexemplo simples?**  
Nao encontrado nos primos testados. As validacoes exatas cobrem `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.

**O resultado pode ser artefato de implementacao?**  
Risco reduzido, porque `Q_tor`, `Q_aff`, `Q_fib`, `Q_trace` e `2u` foram calculados por caminhos separados em `validacoes/validacao_Qp_superficie_legendre.py`.

**A metrica mede o avanco real?**  
Sim, parcialmente. Ela mede coerencia exata da reparametrizacao. Nao mede originalidade historica nem substitui prova final de `J(p)=2u`.

**Existe explicacao mais simples?**  
Sim. A soma torica nao e um novo objeto: ela e uma reparametrizacao do momento linear torcido de Legendre `J(p)`.

**A conclusao esta mais forte que a evidencia?**  
Nao, desde que a conclusao seja limitada ao trecho `sum_A V(A) -> Q(p) -> J(p)`. Promover `J=2u` a teorema final ainda exige a prova quartica/Jacobsthal limpa.

## Fragilidades Restantes

1. A cadeia `sum_A V(A) -> Q(p) -> J(p)` fecha um ciclo interno, mas nao fornece nova prova independente de `J=2u`.
2. A etapa anterior que reduz `J` a `2u` ainda precisa ser redigida em forma formal completa com normalizacao de `J(rho,rho)`.
3. A normalizacao de `G(chi)` depende do caractere aditivo canonico; qualquer mudanca de `psi` exige repetir as validacoes.
4. O escopo continua sendo `p == 1 mod 4`.

## Conclusao

Conclusao: **manter beta / testar mais**.

O trecho novo passou no red team algébrico e computacional. Ele deve ser usado como prova beta da reparametrizacao:

```txt
sum_A V(A) -> Q(p) -> J(p).
```

Ainda nao promover para R3 enquanto a ancora:

```txt
J(p)=2u
```

nao estiver escrita como prova formal independente, com sinal de `u` auditado contra Katre-Rajwade/Parnami.

