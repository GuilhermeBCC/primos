---
id: STV-consolidacao-fechamento-512-masks-v1
tipo_documento: evidencia.dossie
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/consolidacao_fechamento_512_masks_v1.md`
> - **digest da origem:** `6c07362b0616166b…`
> - **o original declara:** *"Status: Consolidacao tecnica de resultado R3 local."* · *"Nivel de Rigor: R3 para a contabilidade dos 512 masks, condicionado a cadeia de provas locais"* · *"Status: `PASSOU`"*

---
# Consolidacao do fechamento dos 512 masks

## Autor

Guilherme Farias Lima

## Status

Consolidacao tecnica de resultado R3 local.

## Nivel de Rigor

R3 para a contabilidade dos 512 masks, condicionado a cadeia de provas locais
R3 listada neste documento. Esta consolidacao nao resolve precedencia historica
nem normalizacao final de `c_3(Gamma)`.

## Resultado Consolidado

A expansao em 512 masks no dominio restrito `D` esta fechada por blocos:

```txt
S_512(p) = p^3 - 54p^2 + 866p - 3579 + 12up - 228u + 15T5.
```

com `p=a^2+b^2`, `a` impar, `b` par, `u=a^2-b^2`.

Auditoria final:

- Teoria: `teorias/mapa_complemento_512_masks_final_v1.md`
- Validacao: `validacoes/auditoria_mapa_complemento_512_final.py`
- Resultado: `resultados/auditoria_mapa_complemento_512_final.txt`
- Status: `PASSOU`
- Controles: `total_masks=512`, `total_unique=512`, `unresolved_total=0`,
  `partition_ok=True`, soma por particao igual a soma Hadamard total.

## Arvore de Dependencias

| Bloco | Masks | Formula | Dependencia principal | Status |
| --- | ---: | --- | --- | --- |
| Central `T5` | 36 | `15T5 - 42u - 84` | `prova_ST5_36_monomios_v1.md` | R3 |
| Risco 52 | 52 | `45p - 315 + 2up - 44u` | `prova_agregada_12_orbitas_risco_v1.md` | R3 |
| Triangulo com bordas | 42 | `36p - 252 + 4u(p-10)` | `prova_agregada_triangulo_bordas_v1.md` | R3 |
| L0 `(2,1)/(3,1)` | 105 | `-6p^2 + 198p - 822` | `prova_agregada_l0_21_31_v1.md` | R3 |
| `(4,1)` | 45 | `6up + 30p - 60u - 246` | `prova_agregada_41_v1.md` | R3 |
| `(3,2)` | 60 | `60p - 396 - 24u` | `prova_agregada_32_v1.md` | R3 |
| `(2,2)` | 45 | `-6p^2 + 105p - 369` | `prova_agregada_22_v1.md` | R3 |
| `(3,0)` | 20 | `36p - 156` | `prova_agregada_30_v1.md` | R3 |
| `(1,1)` | 18 | `-12p^2 + 96p - 192` | `prova_agregada_11_v1.md` | R3 |
| `(1,2)` | 18 | `30p - 138` | `prova_agregada_12_v1.md` | R3 |
| `(5,1)` | 18 | `12p - 108 - 12u` | `prova_agregada_51_v1.md` | R3 |
| `(2,0)/(4,0)` | 30 | `-12p^2 + 114p - 282` | `prova_agregada_20_40_v1.md` | R3 |
| `(1,0)/(5,0)` | 12 | `-6p^2 + 48p - 114` | `prova_agregada_10_50_v1.md` | R3 |
| Saldo v12 | 11 | `p^3 - 12p^2 + 56p - 105 - 6u` | `prova_agregada_saldo_v12_v1.md` | R3 |

Soma dos blocos:

```txt
S_512 = p^3 - 54p^2 + 866p - 3579 + 12up - 228u + 15T5.
```

## Dependencias Aritmeticas Criticas

| Dependencia | Onde entra | Arquivo R3 | Risco |
| --- | --- | --- | --- |
| `J(p)=2u` | orbitas `-4-2u`, `-12-6u`, saldo final | `prova_composicao_j_2u_v1.md` | Alto: rebaixar blocos com `u` se retratada |
| Momentos lineares `a_v` | corretivos sem `T5` e blocos com `u` | `prova_momentos_lineares_av_v1.md` | Medio |
| Bloco `15T5` | coeficiente modular principal | `prova_monomios_t5_g1_g2_v1.md`, `prova_monomios_t5_g3_v1.md` | Medio |
| Contagens elementares no dominio `D` | blocos polinomiais | varias auditorias locais | Baixo |

## Separacao Por Tipo de Termo

| Tipo | Coeficiente final | Interpretacao atual | Risco |
| --- | --- | --- | --- |
| `T5` | `15T5` | conteudo Legendre/modular interno | Medio |
| `up` | `12up` | componente quartica com fator livre em `p` | Medio |
| `u` | `-228u` | soma de componentes Jacobsthal/Jacobi e bordas | Alto para precedencia |
| Polinomial | `p^3 -54p^2 +866p -3579` | contabilidade de dominio e bordas | Baixo |

## O Que Esta Fechado

1. A particao dos 512 masks no dominio restrito `D`.
2. A soma de cada bloco por prova local ou agregada.
3. A igualdade entre soma por particao e soma Hadamard total.
4. A formula final `S_512(p)` no escopo `p == 1 mod 4`.

## O Que Ainda Nao Esta Fechado

1. **Normalizacao para `c_3(Gamma)`:** ainda precisa red team separado para
   conferir fator combinatorio, orientacao, dominio e relacao com clique count.
2. **Precedencia historica:** a literatura primaria sobre numeros ciclotomicos,
   Jacobi/Jacobsthal e Paley precisa ser auditada com OCR/transcricao.
3. **Transferencia para `c_6/W_3`:** bloqueada ate passar pelos gates de
   tautologia, normalizacao e mapeamento exato de indices `X_k`.

## Red Team Consolidado

**Contraexemplo simples:** se o dominio `D` for trocado por soma completa sem
preservar fatores `chi(f)^2`, varios blocos com borda mudam de valor. O
fechamento vale para o dominio restrito.

**Artefato de ajuste:** mitigado; o resultado final usa auditoria por particao
e provas locais, nao apenas regressao.

**Benchmark injusto:** nao aplicavel como benchmark; a metrica e identidade de
somas finitas.

**Conclusao forte demais:** proibido afirmar originalidade ou formula final de
`c_3(Gamma)` sem red team de normalizacao e precedencia.

## Proximo Passo Obrigatorio

Executar red team de normalizacao:

```txt
S_512 -> expansao de indicadores -> c_3(Gamma)
```

checando:

1. fator `1/2^9` da expansao;
2. orientacao/ordenacao dos triplos;
3. exclusao de vertices diagonais e valores `0/1`;
4. diferenca entre numero de cliques e clique number;
5. compatibilidade com validacoes exatas pequenas de `c_3/c_4`.
