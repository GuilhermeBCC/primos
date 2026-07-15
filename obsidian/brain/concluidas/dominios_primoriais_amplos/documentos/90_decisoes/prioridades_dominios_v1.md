# Prioridades Atuais da Pesquisa por Dominios

> Autoria da pesquisa: Guilherme Farias Lima.  
> Assistencia tecnica: Codex, apenas organizando, testando e documentando a decisao.  
> Versao: `v1`  
> Data: `2026-05-09`

---

## Validacao computacional

Arquivo de validacao:

```text
codigos/definir_prioridades_dominios.py
```

Relatorio gerado:

```text
resultados/prioridades_dominios_2026-05-09.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/definir_prioridades_dominios.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Objetivo

Definir as prioridades da pesquisa por dominio depois dos testes de:

- domínios intrínsecos;
- domínios mistos com `SPF`;
- camada propria de `zeta(3)`;
- fronteira quadratica do cofactor em `M2310`;
- lente diagnostica `M30030`.

A regra desta versao e separar:

```text
P1: frente principal
P2: apoio ativo
P3: observacao
P4: congelado
```

---

## P1 - Prioridade principal

| dominio | classe | metrica | valor | cobertura | suporte | decisao |
|---|---|---|---:|---:|---:|---|
| `M2310 quadratico_spf` | composicao operacional | score robusto externo | 0.985637 | 0.990664 | 21.00 | controle operacional padrao de `zeta(3)` |
| `M2310 q2 cofactor` | fronteira estrutural | `Omega=2` fora classe `1` | 0.965747 | 1.000000 | 8473.00 | explicacao estrutural da fronteira `1` contra `29` |

Leitura:

- `M2310 quadratico_spf` fica como controle principal.
- `M2310 q2 cofactor` fica como dominio explicativo da separacao herdado/proprio.
- Toda nova frente de `zeta(3)` deve comparar contra `M2310 quadratico_spf`.

---

## P2 - Apoio ativo

| dominio | classe | metrica | valor | cobertura | suporte | decisao |
|---|---|---|---:|---:|---:|---|
| `M30030 q2 cofactor` | lente diagnostica | `Omega=2` fora classe `1` | 0.993312 | 1.000000 | 511.00 | refinar impureza da classe `1` |
| `M210 cubico_spf` | controle compacto cubico | score robusto suporte adaptativo | 0.953947 | 0.998468 | 760.30 | manter como controle compacto alinhado a Cubica |
| `M210 quadratico_spf` | controle misto estavel | score robusto suporte adaptativo | 0.878775 | 1.000000 | 288.00 | manter como controle de estabilidade |

Leitura:

- `M30030` nao vira controle operacional geral, mas deve ser usado como lente de refinamento.
- `M210 cubico_spf` preserva o vínculo conceitual com a camada Cubica.
- `M210 quadratico_spf` continua util como baseline estavel.

---

## P3 - Observacao

| dominio | classe | metrica | valor | cobertura | suporte | decisao |
|---|---|---|---:|---:|---:|---|
| `M30030 quadratico_spf` | controle fragmentado | score robusto externo | 0.938311 | 0.939433 | 4.00 | nao usar como controle principal nesta escala |
| `M2310 cubico_spf` | controle fragmentado | cobertura kfold interno | 0.636381 | 0.636381 |  | pausar como frente principal |
| `quadratico_classe puro` | intrinseco modular | spread classe pura `M2310` | 0.003083 | 1.000000 |  | usar apenas como geometria auxiliar |
| `cubico_classe puro` | intrinseco modular | spread classe pura `M2310` | 0.012907 | 1.000000 |  | usar apenas como geometria auxiliar |

Leitura:

- Estes dominios nao devem guiar os proximos ciclos.
- Podem voltar se uma pergunta especifica exigir geometria pura ou fragmentacao mais fina.

---

## P4 - Congelados

| dominio | classe | metrica | valor | cobertura | decisao |
|---|---|---|---:|---:|---|
| `2adico32` | primalidade intrinseca | spread | 0.000764 | 1.000000 | manter como controle negativo |
| `Giro x Casa` | primalidade intrinseca | spread | -0.010683 | 1.000000 | pausar |
| `produto/cofactor` | limite diagnostico | spread comparativo | 0.346865 | 0.660055 | usar apenas como limite diagnostico |

Leitura:

- Domínios intrínsecos testados ate aqui nao revelaram selecao forte de primalidade.
- `produto/cofactor` e forte, mas usa informacao muito direta para ser controle final.

---

## Fila de trabalho

1. Testar hierarquia `M2310 -> M30030` para refinar a impureza da classe `1`.
2. Usar `M2310 quadratico_spf` como controle operacional padrao de `zeta(3)`.
3. Manter `M210 cubico_spf` como controle compacto cubico.
4. Usar `M30030 q2 cofactor` como lente diagnostica ate novo teste de suporte.
5. Congelar classes puras, `2adico32`, `Giro x Casa`, `produto/cofactor` e `M2310 cubico_spf` como frentes principais.

---

## Conclusao

A pesquisa por dominios deve seguir centrada na fronteira quadratica do cofactor em `zeta(3)`.

O eixo operacional fica:

```text
controle principal:
  M2310 quadratico_spf

explicacao estrutural:
  M2310 q2 cofactor

lente diagnostica:
  M30030 q2 cofactor

controle compacto cubico:
  M210 cubico_spf
```

Assim, a Elevação continua definindo a camada, mas a prioridade dos proximos passos volta para a engenharia dos domínios que melhor revelam a estrutura interna dessa camada.
