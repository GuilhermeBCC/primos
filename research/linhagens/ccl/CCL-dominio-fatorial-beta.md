---
id: CCL-dominio-fatorial-beta
tipo_documento: formal.definicoes
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/00_taxonomia/dominio_fatorial_beta.md`
> - **digest da origem:** `7e87094cc83bbd70…`
> - **o original declara:** *"Status: dominio registrado em beta"* · *"Status:"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `definicao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_dominio_fatorial.py

---
# Dominio Fatorial Beta

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.  
> Assistencia tecnica: Codex, organizando validacao computacional e documentacao.  
> Status: dominio registrado em beta  
> Data: `2026-05-11`

---

## Validacao computacional

Arquivo de validacao:

```text
../../codigos/validar_dominio_fatorial.py
```

Relatorio gerado:

```text
../../resultados/dominio_fatorial_2026-05-11.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/validar_dominio_fatorial.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Definicao

O dominio fatorial entra na pesquisa com duas camadas separadas.

### 1. Fatorial cru

```text
F_M(n) = n! mod M
```

Em modulo primorial squarefree, essa forma colapsa quando `n` alcanca o maior primo que divide `M`.

Exemplos validados:

| M | maior primo de M | primeiro n com `n! = 0 mod M` |
|---:|---:|---:|
| 30 | 5 | 5 |
| 210 | 7 | 7 |
| 2310 | 11 | 11 |
| 30030 | 13 | 13 |

Assim, depois do corte `24.000`, o fatorial cru e sempre zero nesses modulos. Ele deve ser tratado como:

```text
diagnostico degenerado;
nao como dominio principal.
```

### 2. Fatorial restrito as unidades

```text
UFact_M(n) = produto dos k <= n com gcd(k,M)=1, mod M
```

Essa forma ignora os fatores que ja pertencem a roda e mede a fase multiplicativa acumulada apenas dentro das unidades de `M`.

Ela nao usa `SPF(n)` nem cofactor de `n`; usa apenas a roda fixa.

---

## Resultado da validacao

| M | phi(M) | ciclo `UFact` | periodo usado | celulas `UFact` | sempre unidade? |
|---:|---:|---:|---:|---:|---|
| 30 | 8 | 1 | 30 | 6 | sim |
| 210 | 48 | 1 | 210 | 28 | sim |
| 2310 | 480 | 1 | 2310 | 296 | sim |
| 30030 | 5760 | 1 | 30030 | 3620 | sim |

O ciclo fecha em `1` nos modulos testados:

```text
UFact_M(n + M) = UFact_M(n)
```

para `M` em:

```text
30, 210, 2310, 30030.
```

---

## Papel na taxonomia

O dominio fatorial deve ser classificado como dominio natural de fase multiplicativa:

```text
classe: natural;
usa SPF: nao;
usa cofactor: nao;
usa roda: sim;
objeto: fase acumulada das unidades da roda.
```

Ele nao substitui `Q2310`. O papel inicial e servir como dominio lateral para responder:

```text
existe uma fase multiplicativa da roda que altera o residual dos primos?
```

---

## Relacao com os dominios atuais

| dominio | objeto | relacao com fatorial |
|---|---|---|
| `Q_M` | quadrado da classe | projecao de potencia local |
| `SPF/cofactor` | composicao de n | usa fatoracao, nao natural |
| hiperplanos por classe | estado parcial do crivo | pode ser cruzado com `UFact_M` |
| `UFact_M` | fase acumulada das unidades | natural, periodico e nao degenerado |

O cruzamento mais promissor nao e:

```text
n! mod M
```

mas:

```text
(Q2310(n), UFact_2310(n), load_Q_cell, dead_Q_cell, collision_Q_cell)
```

---

## Decisao

Registrar como dominio extra novo:

```text
Dominio Fatorial de Unidades
```

Notacao sugerida:

```text
UFact_M
```

Uso inicial:

```text
UFact_2310(n)
```

com `Q2310` como dominio-base.

---

## Proxima validacao

Depois do teste em `(giro Q2310, classe quadratica, estado parcial de hiperplanos)`, testar se `UFact_2310` melhora o residual:

```text
baseline: hiperplanos_classe
teste:    hiperplanos_classe + UFact_2310
```

Se houver ganho, o dominio fatorial passa de registro beta para dominio ativo de fase multiplicativa.
