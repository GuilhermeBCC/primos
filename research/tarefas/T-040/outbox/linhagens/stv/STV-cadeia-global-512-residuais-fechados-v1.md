---
id: STV-cadeia-global-512-residuais-fechados-v1
tipo_documento: sintese.nota_tecnica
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/cadeia_global_512_residuais_fechados_v1.md`
> - **digest da origem:** `c253921fac446a43…`
> - **o original declara:** *"Status: Consolidacao tecnica validada por auditoria documental."* · *"Nivel de Rigor: R1 para integracao documental."*

---
# Cadeia Global do Mapa 512 com Residuais Fechados

## Autor

Guilherme Farias Lima

## Status

Consolidacao tecnica validada por auditoria documental.

## Nivel de Rigor

R1 para integracao documental.

As provas locais citadas mantem seus proprios niveis de rigor. Esta nota nao e
uma nova prova independente da formula `S_512`; ela reapresenta a cadeia atual
apos o fechamento dos dois pares residuais.

## Resumo

A cadeia global do mapa de complemento dos `512` masks agora pode ser descrita
por tres componentes centrais fechados:

```txt
classe vertical 01ef -> componente T5,
par residual pequeno 00b7+03ff -> 0,
par residual grande 00bb+00ff -> 0.
```

Com estes blocos, a auditoria final dos `512` masks permanece:

```txt
S_512(p)=p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p).
```

## Escopo

Esta cadeia vale no formalismo local do lab para:

```txt
p == 1 mod 4.
```

Aqui:

```txt
p=a^2+b^2, a impar, b par, u_p=a^2-b^2.
```

## Bloco 1: Classe Vertical `01ef`

A classe vertical foi reduzida a:

```txt
C_01ef = p(p-1)T5/512
```

na normalizacao externa usada pelo lab.

Dependencias:

```txt
teorias/prova_sublema_01ef_t5_v1.md
resultados/validacao_classe_vertical_01ef.txt
resultados/validacao_reducao_afim_01ef_t5.txt
resultados/auditoria_normalizacao_externa_01ef.txt
resultados/validacao_bordas_diagonais_01ef_t5.txt
```

Ponto critico: a prova `R_01ef=T5` usa simetrias da familia de Legendre,
diagonal e a soma quadratica `sum chi(v(1-v))=-1`.

## Bloco 2: Par Residual Pequeno

O par:

```txt
00b7 + 03ff
```

fecha por:

```txt
R5=(p-4)R4.
```

Na normalizacao afim:

```txt
24S4_all=p(p-1)R4,
120S5_all=p(p-1)R5,
```

e portanto:

```txt
(p-4)S4_all=5S5_all.
```

Logo:

```txt
00b7+03ff=0.
```

Dependencias:

```txt
teorias/prova_r5_r4_via_legendre_lambda_v1.md
resultados/auditoria_fechamento_r5_r4_par_residual.txt
```

Ponto critico: a prova usa parametro de razao cruzada `lambda`, reducao a
tracos Legendre e cancelamento explicito de pontos omitidos/caso cubico.

## Bloco 3: Par Residual Grande

O par:

```txt
00bb + 00ff
```

fecha apos a parametrizacao:

```txt
u=y/x, v=z/x.
```

A decomposicao em `15` nucleos internos em `x` fica:

```txt
6 nucleos zero,
8 nucleos iguais a A_x,
1 nucleo excepcional igual a -8A_x.
```

Como:

```txt
A_x=-6u_p-12,
```

a recomposicao e:

```txt
6*0 + 8A_x - 8A_x = 0.
```

Logo:

```txt
00bb+00ff=0.
```

Dependencias:

```txt
teorias/prova_fechamento_par_residual_grande_v1.md
resultados/auditoria_fechamento_par_residual_grande.txt
```

Ponto critico: o fechamento usa as provas locais dos seis nucleos zero, dos
oito nucleos comuns e do nucleo excepcional.

## Formula Global Mantida

A auditoria final dos `512` masks verifica:

```txt
covered_v12=501,
saldo_v12=11,
total_masks=512,
total_unique=512,
unresolved_total=0,
partition_ok=True.
```

Formula:

```txt
S_512(p)=p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p).
```

Dependencias:

```txt
teorias/mapa_complemento_512_masks_final_v1.md
validacoes/auditoria_mapa_complemento_512_final.py
resultados/auditoria_mapa_complemento_512_final.txt
```

## Auditoria de Integracao

- Arquivo: `validacoes/auditoria_cadeia_global_512_residuais_fechados.py`
- Resultado: `resultados/auditoria_cadeia_global_512_residuais_fechados.txt`
- Status: `PASSOU`
- Nivel: R1 de integracao documental

A auditoria verifica:

- existencia das teorias exigidas;
- existencia dos resultados exigidos;
- presenca de status `PASSOU` nos resultados;
- presenca de `status_global: PASSOU` na auditoria final dos `512` masks.

Observacao operacional: alguns resultados antigos usam bytes nulos
intercalados; a auditoria normaliza esses bytes antes de procurar marcadores de
status.

## Red Team

- **Conclusao forte demais:** esta nota nao prova originalidade historica.
- **Normalizacao para `c_3(Gamma)`:** continua separada da formula bruta
  `S_512`.
- **Risco de dependencia quebrada:** controlado pela auditoria documental, mas
  se qualquer prova local for retratada, esta cadeia deve ser rebaixada.
- **Escopo:** `p == 1 mod 4`; nao afirma extensao automatica para
  `p == 3 mod 4`.

## Limitacoes

1. A auditoria de integracao nao substitui as provas locais.
2. A precedencia historica segue em aberto.
3. A passagem de `S_512` para uma formula final de clique deve manter o red
   team de normalizacao ja registrado.

## Proximo Passo

Preparar uma nota de normalizacao global:

```txt
S_512 -> c_3(Gamma) -> K_5(P_p)
```

com os fatores combinatorios, dominios e ordenacoes explicitados, usando o red
team de normalizacao existente como checklist.
