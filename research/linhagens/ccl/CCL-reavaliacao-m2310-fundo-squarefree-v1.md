---
id: CCL-reavaliacao-m2310-fundo-squarefree-v1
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/30_fronteira_cofactor/reavaliacao_m2310_fundo_squarefree_v1.md`
> - **digest da origem:** `97ad1eba84ede02a…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: reavaliar_dominios_m2310_com_fundo.py

---
# Reavaliacao M2310 com Fundo Squarefree

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.  
> Assistencia tecnica: Codex, apenas organizando, validando e documentando a decisao.  
> Versao: `v1`  
> Data: `2026-05-09`

---

## Validacao computacional

Arquivo de validacao:

```text
../../codigos/reavaliar_dominios_m2310_com_fundo.py
```

Relatorio gerado:

```text
../../resultados/reavaliacao_m2310_fundo_squarefree_2026-05-09.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/reavaliar_dominios_m2310_com_fundo.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Pergunta

Depois da integracao `squarefree/Q2310/Q30030`, a pergunta para os dominios mistos foi:

```text
M2310 quadratico_spf e M2310 q2 cofactor estao capturando fundo squarefree
ou estao capturando informacao de composicao via SPF/cofactor?
```

Camadas medidas:

```text
1. primos;
2. squarefree compostos;
3. nao-squarefree.
```

Dominios medidos:

```text
M2310 quadratico_spf = (n^2 mod 2310, SPF(n) mod 2310)
M2310 q2 cofactor    = (n/SPF(n))^2 mod 2310
```

---

## Resultado principal

Distancia media por janela pos-`24000`:

| dominio | TV primo vs sq comp | TV primo vs nao-sq | TV sq comp vs nao-sq |
|---|---:|---:|---:|
| `M2310 quadratico_spf` | 0.968510 | 0.981303 | 0.489283 |
| `M2310 q2 cofactor` | 0.966445 | 0.965575 | 0.034605 |

Distancia acumulada:

| dominio | TV primo vs sq comp | TV primo vs nao-sq | TV sq comp vs nao-sq |
|---|---:|---:|---:|
| `M2310 quadratico_spf` | 0.968490 | 0.981181 | 0.423073 |
| `M2310 q2 cofactor` | 0.966457 | 0.965590 | 0.020993 |

Leitura:

- a separacao entre primos e compostos fica enorme nos dois dominios mistos;
- essa separacao e muito maior do que a separacao vista no `Q2310` puro;
- portanto, o sinal forte nao vem apenas do fundo squarefree;
- o sinal forte vem do uso de `SPF` e da geometria do cofactor.

---

## Fronteira classe 1 em q2 cofactor

| camada | total | classe 1 | share classe 1 | share fora classe 1 |
|---|---:|---:|---:|---:|
| primos | 664574 | 664574 | 1.000000 | 0.000000 |
| squarefree compostos | 1367138 | 45858 | 0.033543 | 0.966457 |
| nao-squarefree | 46208 | 1590 | 0.034410 | 0.965590 |

Esta tabela explica a separacao:

```text
Para primo n=p:
  SPF(n)=p
  cofactor=n/SPF(n)=1
  q2 cofactor = 1

Para composto n=p*c:
  SPF(n)=p
  cofactor=c
  q2 cofactor = c^2 mod 2310
```

Assim, a classe `1` nao e apenas uma classe estatistica: ela e a ancora da camada herdada quando o dominio usa `SPF`.

Isso e poderoso para diagnostico de composicao, mas nao deve ser interpretado como seletor natural de primos, porque o proprio `SPF` ja embute informacao de fatoracao.

---

## Papel do squarefree

Em `q2 cofactor`, `squarefree compostos` e `nao-squarefree` ficaram muito proximos:

```text
TV acumulada sq comp vs nao-sq = 0.020993
```

Em `quadratico_spf`, a distancia entre essas duas camadas foi maior:

```text
TV acumulada sq comp vs nao-sq = 0.423073
```

Leitura:

- `q2 cofactor` organiza principalmente a fronteira `cofactor=1` contra `cofactor!=1`;
- `quadratico_spf` tambem captura o residue do menor fator, entao separa melhor contaminacoes de composicao;
- a camada `nao-squarefree` deve continuar como controle de contaminacao quadratica;
- a camada `squarefree compostos` e o fundo correto para medir o que sobra depois de remover quadrados.

---

## Impacto na prioridade dos dominios

Esta rodada confirma uma separacao de papeis:

```text
Q2310:
  dominio natural de equilibrio;
  mede o fundo squarefree sem usar fatoracao.

M2310 q2 cofactor:
  fronteira explicativa;
  mostra por que primos herdados ficam na classe 1.

M2310 quadratico_spf:
  controle operacional forte;
  usa SPF para organizar composicao.
```

Portanto, `M2310 quadratico_spf` deve continuar P1 operacional, mas com uma leitura mais precisa:

```text
ele nao revela primos de forma pura;
ele revela composicao quando SPF/cofactor ja estao disponiveis.
```

---

## Decisao

A prioridade deve ser ajustada assim:

```text
dominio-base natural:
  Q2310 + separacao squarefree/nao-squarefree

explicacao da fronteira:
  M2310 q2 cofactor

controle operacional:
  M2310 quadratico_spf

lupa local:
  Q30030 ou M30030 apenas quando Q2310/M2310 apontarem uma regiao candidata
```

Essa decisao preserva o valor de `M2310 quadratico_spf`, mas impede que ele seja confundido com um dominio intrinseco de primalidade.

---

## Proxima frente

O proximo teste deve aplicar o mesmo protocolo na camada `zeta(3)`:

```text
Omega=1 herdado;
Omega=2 proprio;
squarefree;
nao-squarefree;
q2 cofactor;
quadratico_spf.
```

O objetivo e separar:

- efeito de fundo squarefree;
- efeito de cofactor `1`;
- efeito de semiprimalidade propria;
- efeito operacional do `SPF`.

