---
id: STV-prova-composicao-j-2u-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/prova_composicao_j_2u_v1.md`
> - **digest da origem:** `97d33199d6d6a8e3…`
> - **o original declara:** *"Status: Composicao de elos R3 auditados isoladamente, com lema de paridade interno novo."* · *"Nivel de Rigor: R3"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `proposicao_demonstrada`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R3`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** demonstração com marcador de conclusão, mas SEM auditoria independente registrada nesta camada; rodar/conferir o(s) artefato(s) citado(s) no corpo: validacao_composicao_j_2u_end_to_end.py, 3.c

---
# Prova por Composicao de `J(p) = 2u`

## Autor

Guilherme Farias Lima

## Status

Composicao de elos R3 auditados isoladamente, com lema de paridade interno novo.
Promovido a R3 como identidade global.

## Nivel de Rigor

R3

## Enunciado

Seja `p == 1 mod 4`, `chi` o caractere quadratico de `F_p` (`chi(0)=0`),
`p = a^2 + b^2` com `a` impar, `b` par, e `u = a^2 - b^2`. Entao:

```txt
J(p) = sum_{x,y in F_p} chi(x(x-1)y(y-1)(x-y)) = 2u.
```

Observacao de convencao: `chi(x(x-1)y(y-1)) = chi(x(1-x)y(1-y))` porque os
sinais trocados aparecem em numero par e `chi(-1)=1` para `p == 1 mod 4`;
portanto `J(p) = J_ordered` das notas Selberg.

## Cadeia de elos, todos R3

Seja `rho` um caractere quartico com `rho^2 = chi` e `Jrho = J(rho,rho)`.

| # | Elo | Prova R3 | Auditoria |
| --- | --- | --- | --- |
| 1 | `J_ordered = 2 Se_split = 2 Re(Se_full)` | `teorias/prova_split_irred_selberg_j_v1.md` | `teorias/auditoria_split_irred_selberg_j_v1.md`; 21 primos, ponto a ponto |
| 2 | `Se_full = sum_{A,B} chi(AB) rho^-1((B-A-1)^2-4A)` | `teorias/prova_selberg_total_para_AB_v1.md` | exaustiva em todos os `p^2` pares, 14 primos |
| 3 | `(A,B) <-> (D,u')` e reducao por fibras de discriminante | `teorias/prova_fibras_discriminante_AB_v1.md` | exaustiva, 13 primos |
| 4 | `N_D -> Se` por 2-isogenia com singulares `D=0,1` separados | `teorias/prova_ND_para_identidade_transformada_v1.md` | por fibra `D`, 13 primos |
| 5 | `Se = -1 + B(-1)U` termo a termo em `lambda` | `teorias/prova_identidade_transformada_para_U_v1.md` | por fibra `lambda`, 15 primos |
| 6 | `U = p^2 3F2(chi,chi,epsilon;epsilon,B|1) = B(-1)(J(B,B)^2+1)` | `teorias/prova_3f2_sublema_U_v2.md` | `teorias/auditoria_independente_definicao_3_10_U_v1.md`; anel ciclotomico, 8 primos |

Composicao dos elos 2-6 (com `B = rho^-1` na notacao das notas 5-6):

```txt
Se_full = J(rho^-1,rho^-1)^2 = conjugado(Jrho^2).
```

Com o elo 1:

```txt
J(p) = 2 Re(Se_full) = 2 Re(conjugado(Jrho^2)) = 2 Re(Jrho^2).
```

## Lema de paridade (interno, novo)

**Enunciado.** `Jrho = A + Bi` com `A` impar e `B` par. Consequentemente
`|A| = a`, `|B| = b` e `Re(Jrho^2) = A^2 - B^2 = a^2 - b^2 = u`.

**Prova.** Na soma `Jrho = sum_x rho(x)rho(1-x)`, os termos `x=0,1` anulam.
A involucao `x -> 1-x` de `F_p \ {0,1}` preserva cada termo
(`rho(x)rho(1-x)` e simetrico) e tem unico ponto fixo `x = 1/2`. Logo:

```txt
Jrho = 2S + rho(1/4),   S em Z[i].
```

O termo do ponto fixo e:

```txt
rho(1/4) = rho(4)^-1 = rho(2^2)^-1 = chi(2)^-1 = chi(2) = +-1.
```

Portanto `Jrho == +-1 (mod 2 Z[i])`, ou seja `A` impar e `B` par. Como
`A^2 + B^2 = |Jrho|^2 = p` e a representacao de `p` como soma de dois
quadrados com parte impar e unica a menos de sinais, `|A| = a` e `|B| = b`.
O sinal de `A` e de `B` nao afeta `A^2 - B^2`. QED.

Este lema elimina a dependencia externa que a nota beta
`teorias/prova_formal_beta_j_2u_v1.md` registrava para o valor de `J(p)`:
a congruencia mais fina `A == -1 mod 4` (Gauss/Katre-Rajwade) **nao e
necessaria** para `J = 2u`; ela so importa para normalizacoes com sinal.

## Conclusao

```txt
J(p) = 2 Re(Jrho^2) = 2(A^2 - B^2) = 2u.
```

## Validacao ponta a ponta

Arquivo: `validacoes/validacao_composicao_j_2u_end_to_end.py`
Resultado: `resultados/validacao_composicao_j_2u_end_to_end.txt`

`PASSOU` para todos os 44 primos `p == 1 mod 4` com `p < 500`, checando:
contagem direta de `J(p)`, igualdade com `2 Re(Jrho^2)`, igualdade com `2u`,
paridade `A` impar/`B` par, e o mecanismo do lema (`rho(1/4) = chi(2)` e
`Jrho - chi(2)` divisivel por 2 em `Z[i]`).

## Red Team

- **A composicao poderia esconder incompatibilidade de convencoes entre
  elos?** Cada elo foi auditado com a mesma convencao (`chi(0)=rho(0)=0`,
  `rho^2=chi`), e a validacao ponta a ponta compara a contagem direta de
  `J(p)` com o valor fechado `2u`, o que detectaria qualquer descasamento
  de normalizacao acumulado.
- **A escolha de `rho` vs `rho^-1` importa?** Nao: troca `Se_full` pelo
  conjugado e fixa `Re`; verificado no check F da auditoria do elo 1.
- **O lema de paridade depende de literatura?** Nao; a prova acima e
  autocontida (emparelhamento + unicidade de dois quadrados). A unicidade da
  representacao por dois quadrados e classica e elementar (Fermat/Euler).

## Limitacoes

- Escopo `p == 1 mod 4` (intrinseco: existencia de `rho`).
- A congruencia `A == -1 mod 4` segue validada computacionalmente (44 primos)
  mas ancorada apenas parcialmente em transcricao seletiva de Katre-Rajwade
  1987; ela nao e usada nesta prova.
- Precedencia (rodada 2026-07-18, ver `referencias/PRECEDENCIA_C5_T5.md`):
  o VALOR `2Re(J(chi4,chi4)^2) = 2x^2-2y^2` e conhecido (Katre-Rajwade 1987,
  Props 1 & 2, via Dawsey-McCarthy 2020 Lemma 3.5(2)), e `2u = alpha(p)` e o
  p-esimo coeficiente da newform CM de peso 3 `eta(4z)^6` (LMFDB 16.3.c.a).
  A ponte soma-dupla `J_ordered = 2Re(Jrho^2)` provavelmente e lema interno
  de Evans-Pulham-Sheehan 1981 (fonte primaria ainda nao obtida). Portanto:
  tratar `J=2u` como resultado conhecido; a contribuicao interna desta nota e
  a ROTA de prova (Selberg quadratica + split/irredutivel + lema de paridade
  por ponto fixo), reutilizavel em `c_6/W_3`.

## Papel na frente

`J = 2u` era a identidade auxiliar pendente das orbitas corretivas de
`c_3(Gamma)` (`teorias/prova_beta_orbitas_corretivas_c3_gamma.md`). Com ela
fechada em R3, o proximo gargalo da rota `c_5/T_5 -> c_6/W_3` volta a ser:

1. fechar simbolicamente as demais identidades das orbitas corretivas;
2. os gates de `teorias/preparacao_c6_w3_bloqueada.md` para `c_6/W_3`.

## Referencias Internas

- `teorias/prova_formal_beta_j_2u_v1.md` (versao beta condicional, superada)
- `teorias/prova_split_irred_selberg_j_v1.md`
- `teorias/prova_selberg_total_para_AB_v1.md`
- `teorias/prova_fibras_discriminante_AB_v1.md`
- `teorias/prova_ND_para_identidade_transformada_v1.md`
- `teorias/prova_identidade_transformada_para_U_v1.md`
- `teorias/prova_3f2_sublema_U_v2.md`
- `teorias/auditoria_independente_definicao_3_10_U_v1.md`
- `validacoes/validacao_composicao_j_2u_end_to_end.py`
- `resultados/validacao_composicao_j_2u_end_to_end.txt`
