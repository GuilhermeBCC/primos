---
id: STV-diagnostico-traco-cubico-representante-legendre-v1
tipo_documento: formal.derivacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **`criado_em`/`atualizado_em` datam esta preparação, não a origem legada** — a datação original, se existir, está no corpo verbatim abaixo (ou no bloco `o original declara`, quando reconhecida).
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/diagnostico_traco_cubico_representante_legendre_v1_beta.md`
> - **digest da origem:** `fc1b1af5fad89dd2…`
> - **o original declara:** *"Status: Reducao interna beta validada."* · *"Nivel de Rigor: R2 beta para a reducao interna; R1 para o agrupamento por `lambda`."* · *"Status: `PASSOU`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: diagnostico_traco_cubico_representante_legendre.py

---
# Diagnostico Legendre do Traco Cubico Representante

## Autor

Guilherme Farias Lima

## Status

Reducao interna beta validada.

## Nivel de Rigor

R2 beta para a reducao interna; R1 para o agrupamento por `lambda`.

## Resumo

Esta nota reduz a soma interna completa do representante cubico:

```txt
x(1-ux)(1-vx)
```

a um traco de Legendre com parametro:

```txt
lambda = v/u.
```

## Reducao

Use a mudanca:

```txt
t = ux.
```

Como `x=t/u`, temos:

```txt
x(1-ux)(1-vx)
  = (t/u)(1-t)(1-(v/u)t).
```

Logo:

```txt
sum_x chi(x(1-ux)(1-vx))
  = chi(u) * sum_t chi(t(1-t)(1-lambda t)),
```

onde:

```txt
lambda = v/u.
```

Definindo:

```txt
L(lambda) = sum_t chi(t(1-t)(1-lambda t)),
```

obtemos:

```txt
inner(u,v) = chi(u)L(v/u).
```

## Validacao Computacional

- Arquivo: `validacoes/diagnostico_traco_cubico_representante_legendre.py`
- Resultado: `resultados/diagnostico_traco_cubico_representante_legendre.txt`
- Status: `PASSOU`
- Escala: 15 primos `p == 1 mod 4` ate `149`

A auditoria checa:

- igualdade ponto a ponto entre soma completa direta e `chi(u)L(v/u)`;
- total agregado igual a `-6u_p-6`;
- agrupamento por `lambda` com `p-3` pares `(u,v)` por classe.

## Resultado

Em todos os primos testados:

```txt
sum_{u,v} outer(u,v) * chi(u)L(v/u) = -6u_p - 6.
```

O agrupamento por `lambda` preserva o alvo, mas ainda nao foi somado
simbolicamente.

## Red Team

- **Erro corrigido:** a contagem por `lambda` e `p-3`, nao `p-4`, porque
  `u=0`, `u=1` e `u=1/lambda` sao excluidos para `lambda != 0,1`.
- **Risco remanescente:** a reducao interna e formal, mas a soma externa em
  `u` para cada `lambda` ainda precisa ser avaliada.
- **Nao promovido a R3:** falta provar o total agregado `-6u_p-6`.

## Proximo Passo

Calcular simbolicamente:

```txt
W(lambda) = sum_u outer(u, lambda u) * chi(u),
```

com as exclusoes `u notin {0,1,1/lambda}`, e provar:

```txt
sum_lambda W(lambda)L(lambda) = -6u_p - 6.
```
