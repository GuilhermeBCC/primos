---
id: CCL-reavaliacao-zeta3-m2310-fundo-squarefree-v1
tipo_documento: avaliacao.relatorio_validacao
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/10_elevacoes_zeta/reavaliacao_zeta3_m2310_fundo_squarefree_v1.md`
> - **digest da origem:** `483f34849b9f6316…`
> - **o original declara:** *"Status:"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: reavaliar_zeta3_m2310_com_fundo.py

---
# Reavaliacao zeta(3) M2310 com Fundo Squarefree

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.  
> Assistencia tecnica: Codex, apenas organizando, validando e documentando a decisao.  
> Versao: `v1`  
> Data: `2026-05-09`

---

## Validacao computacional

Arquivo de validacao:

```text
../../codigos/reavaliar_zeta3_m2310_com_fundo.py
```

Relatorio gerado:

```text
../../resultados/reavaliacao_zeta3_m2310_fundo_squarefree_2026-05-09.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/reavaliar_zeta3_m2310_com_fundo.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Pergunta

A reavaliacao anterior mostrou que, fora da camada `zeta(3)`, `M2310 q2 cofactor` e `M2310 quadratico_spf` separam primos de compostos porque usam `SPF/cofactor`.

Agora a pergunta foi:

```text
Na camada zeta(3), a separacao Omega=1 contra Omega=2 vem do fundo squarefree
ou da fronteira cofactor=1 contra cofactor!=1?
```

Camadas medidas:

```text
Omega=1 herdado;
Omega=2 proprio;
Omega=2 squarefree;
Omega=2 nao-squarefree.
```

Dominios medidos:

```text
M2310 q2 cofactor    = (n/SPF(n))^2 mod 2310
M2310 quadratico_spf = (n^2 mod 2310, SPF(n) mod 2310)
```

---

## Protocolo

```text
treino:
  X=200, intervalo (X, X^3]

janelas externas:
  200^3..220^3
  220^3..240^3
  240^3..250^3

filtro:
  SPF(n) > X no treino
  SPF(n) > hi_X nas janelas externas
  Omega(n) <= 2
```

Esse protocolo mantem compatibilidade com os testes anteriores da camada `zeta(3)`.

---

## Resultado 1: nao-squarefree e raro em Omega=2

| janela | registros | Omega=1 | Omega=2 | Omega=2 squarefree | Omega=2 nao-sq | share nao-sq em Omega=2 |
|---|---:|---:|---:|---:|---:|---:|
| X=200 | 835471 | 539731 | 295740 | 295376 | 364 | 0.001231 |
| 200^3..220^3 | 275206 | 164985 | 110221 | 110170 | 51 | 0.000463 |
| 220^3..240^3 | 323183 | 194632 | 128551 | 128494 | 57 | 0.000443 |
| 240^3..250^3 | 182390 | 109081 | 73309 | 73279 | 30 | 0.000409 |

Leitura:

- dentro de `Omega=2`, quase tudo e squarefree;
- os casos `nao-squarefree` sao basicamente quadrados de primos admitidos pela janela;
- como o suporte e pequeno, qualquer distancia envolvendo `Omega=2 nao-squarefree` deve ser tratada como diagnostico, nao como eixo principal.

---

## Resultado 2: herdado/proprio continua sendo fronteira de cofactor

Distancias por janela:

| janela | q2 herdado vs proprio | q2 sq vs nao-sq | quad_spf herdado vs proprio | quad_spf sq vs nao-sq |
|---|---:|---:|---:|---:|
| X=200 | 0.965747 | 0.055132 | 0.965747 | 0.967184 |
| 200^3..220^3 | 0.965070 | 0.240556 | 0.965070 | 0.994890 |
| 220^3..240^3 | 0.966504 | 0.278386 | 0.966504 | 0.996724 |
| 240^3..250^3 | 0.966798 | 0.342829 | 0.966798 | 0.998458 |

Distancias acumuladas:

| dominio | herdado vs proprio | Omega=2 sq vs nao-sq |
|---|---:|---:|
| `M2310 q2 cofactor` | 0.965911 | 0.062020 |
| `M2310 quadratico_spf` | 0.965911 | 0.967014 |

Leitura:

- `Omega=1` contra `Omega=2` fica em torno de `0.966` nos dois dominios;
- em `q2 cofactor`, `Omega=2 squarefree` e `Omega=2 nao-squarefree` ficam relativamente proximos no acumulado;
- em `quadratico_spf`, a separacao `sq` contra `nao-sq` fica alta, mas o suporte `nao-sq` e pequeno;
- o sinal principal continua sendo herdado/proprio, nao squarefree/nao-squarefree.

---

## Resultado 3: classe 1 continua sendo a ancora herdada

| camada | total | classe 1 | share classe 1 | share fora classe 1 |
|---|---:|---:|---:|---:|
| Omega=1 herdado | 1008429 | 1008429 | 1.000000 | 0.000000 |
| Omega=2 proprio | 607821 | 20720 | 0.034089 | 0.965911 |
| Omega=2 squarefree | 607319 | 20702 | 0.034088 | 0.965912 |
| Omega=2 nao-squarefree | 502 | 18 | 0.035857 | 0.964143 |

Esta tabela fecha a interpretacao:

```text
Omega=1 herdado:
  cofactor = 1
  q2 cofactor = 1

Omega=2 proprio:
  cofactor = segundo fator
  q2 cofactor espalha por 30 classes
```

Logo, a separacao forte da camada `zeta(3)` nao depende principalmente de `squarefree/nao-squarefree`. Ela depende da fronteira:

```text
cofactor=1 contra cofactor!=1
```

---

## Resultado 4: papel de quadratico_spf

`M2310 quadratico_spf` preserva a mesma separacao herdado/proprio:

```text
TV acumulada herdado vs proprio = 0.965911
```

Mas ele tambem separa fortemente `Omega=2 squarefree` contra `Omega=2 nao-squarefree`:

```text
TV acumulada sq vs nao-sq = 0.967014
```

Essa segunda separacao precisa de leitura cuidadosa porque o conjunto `nao-squarefree` tem apenas `502` registros no acumulado. O resultado e util como controle de contaminacao quadratica, mas nao deve dominar a conclusao.

O valor operacional de `quadratico_spf` permanece:

```text
ele combina a classe quadratica de n com o residue de SPF(n);
isso organiza a composicao da camada;
ele e um controle forte quando SPF ja esta disponivel.
```

---

## Decisao

A camada `zeta(3)` fica organizada assim:

```text
camada:
  Cubica define o topo e a pergunta zeta(3)

fronteira explicativa:
  M2310 q2 cofactor

controle operacional:
  M2310 quadratico_spf

fundo natural:
  Q2310 + squarefree/nao-squarefree
```

Esta decisao evita duas confusoes:

```text
1. tratar quadratico_spf como seletor puro de primalidade;
2. tratar squarefree/nao-squarefree como causa principal da fronteira Omega=1/Omega=2.
```

O que a validacao sustenta e:

```text
squarefree/nao-squarefree explica o fundo natural;
cofactor=1/cofactor!=1 explica a fronteira zeta(3);
quadratico_spf e o controle operacional que combina essas informacoes com SPF.
```

---

## Proxima frente

Voltar para `dominios_primoriais_amplos` com uma regra de uso:

```text
1. começar por Q2310 para medir fundo natural;
2. separar squarefree e nao-squarefree;
3. se a pergunta for zeta(3), medir q2 cofactor;
4. usar quadratico_spf como controle operacional;
5. usar Q30030/M30030 apenas como lupa local.
```

