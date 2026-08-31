---
id: STV-prova-somas-duplas-kernel-x-red-team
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/red_team/prova_somas_duplas_kernel_x_red_team.md`
> - **digest da origem:** `ee7513cb85ab683b…`
> - **o original declara:** *"Status: Red team formal concluido."* · *"Nivel de Rigor: R3 local para as quatro somas duplas usadas no representante `kernel x`."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R3`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Red Team da Prova das Somas Duplas do Kernel `x`

## Autor

Guilherme Farias Lima

## Status

Red team formal concluido.

## Nivel de Rigor

R3 local para as quatro somas duplas usadas no representante `kernel x`.

## Hipotese Avaliada

Para `p == 1 mod 4`, `chi(0)=0`, e

```txt
a=chi(u), b=chi(v), c=chi(1-u), d=chi(1-v), e=chi(u-v),
```

com soma sobre `u,v notin {0,1}` e `u != v`, valem:

```txt
S0  = sum c d e       = 2
Su  = sum a c d e     = 2
Sv  = sum b c d e     = 2
Suv = sum a b c d e   = 2u_p
```

onde `u_p` e o invariante da representacao `p=a_p^2+b_p^2`,
`u_p=a_p^2-b_p^2`.

## Checagens Criticas

### 1. Pontos de borda no Lema 1

A soma completa

```txt
sum_v chi((1-v)(u-v))
```

tem discriminante nao nulo para `u != 1`, logo vale `-1`. Ao restringir
`v notin {0,1,u}`, o termo `v=0` contribui `chi(u)`; os termos `v=1` e `v=u`
zeram. Portanto a soma restrita e `-1-chi(u)`.

Conclusao: passou. A remocao de bordas esta correta.

### 2. Sinal em `v(1-v)(u-v)`

No caractere quadratico:

```txt
v(1-v)(u-v) = v(v-1)(v-u)
```

como polinomio, pois `(1-v)=-(v-1)` e `(u-v)=-(v-u)`. As duas trocas de sinal
cancelam mesmo antes de usar `chi(-1)=1`.

Conclusao: passou. Nao ha erro de sinal nessa passagem.

### 3. Convencao entre `Suv`, `Q(p)` e `J(p)`

Depois de estender por zeros nos pontos `v=0,1,u`,

```txt
Suv = sum_{u,v} chi(u(1-u)v(1-v)(u-v)).
```

Como os sinais em `x(x-1)y(y-1)(x-y)` e
`x(1-x)y(1-y)(x-y)` aparecem em numero par para os fatores `x,y`, esta e a
mesma soma global `J(p)` usada em `teorias/prova_composicao_j_2u_v1.md`.
Essa prova esta classificada como R3 e valida `J(p)=2u_p`.

Conclusao: passou. O elo correto e mais direto como `Suv=J(p)=2u_p`; a
notacao intermediaria `Q(p)` e compativel, mas nao precisa carregar a prova.

### 4. Dependencia do escopo `p == 1 mod 4`

A prova consolidada deve manter o escopo `p == 1 mod 4`, pois o invariante
`u_p` e a prova R3 de `J(p)=2u_p` foram formalizados nesse dominio.

Conclusao: passou com restricao explicita de dominio.

## Riscos Remanescentes

- Esta revisao prova apenas as quatro somas duplas do representante
  `kernel x`.
- Nao prova os outros sete nucleos residuais iguais a `A(p)`.
- Nao prova os seis nucleos zero.
- Nao prova o nucleo excepcional `-8A(p)`.
- A precedencia historica da forma exata do par grande ainda nao foi
  verificada na literatura externa; este red team e interno/formal.

## Conclusao

Promover localmente:

```txt
S0=Su=Sv=2, Suv=2u_p
```

e, por consequencia, o representante `kernel x` satisfaz:

```txt
A_x(p) = -6u_p - 12.
```

Nao promover ainda o fechamento completo do par residual grande `00bb+00ff`.
O proximo gargalo e provar as relacoes entre os 15 nucleos:

```txt
6 zero, 8 iguais a A_x, 1 excepcional igual a -8A_x.
```
