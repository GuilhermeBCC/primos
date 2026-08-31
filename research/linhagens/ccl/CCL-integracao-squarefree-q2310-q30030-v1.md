---
id: CCL-integracao-squarefree-q2310-q30030-v1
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/integracao_squarefree_q2310_q30030_v1.md`
> - **digest da origem:** `021bdcdc46251033…`
> - **o original declara:** *"Status:"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: integrar_squarefree_q2310_q30030.py

---
# Integracao Squarefree, Q2310 e Q30030

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.  
> Assistencia tecnica: Codex, apenas organizando, validando e documentando a decisao.  
> Versao: `v1`  
> Data: `2026-05-09`

---

## Validacao computacional

Arquivo de validacao:

```text
../../codigos/integrar_squarefree_q2310_q30030.py
```

Relatorio gerado:

```text
../../resultados/integracao_squarefree_q2310_q30030_2026-05-09.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/integrar_squarefree_q2310_q30030.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Decisao incorporada

A frente `relacao_quadrado_primo` confirmou uma regra util para retornar aos dominios primoriais amplos:

```text
usar squarefree/nao-squarefree como separador de fundo;
manter Q2310 como dominio de equilibrio;
usar Q30030 apenas como lupa local para micro-assinaturas.
```

Esta decisao nao substitui os controles operacionais com `SPF`/cofactor. Ela organiza a camada natural de fundo antes de aplicar dominios mistos.

---

## Criterios validados

| criterio | valor | leitura |
|---|---:|---|
| `Q2310` rank 1 em compatibilidade natural | 1 | melhor equilibrio sem `SPF`/cofactor |
| erro da densidade squarefree em `U2310` | 0.000006770 | fundo segue o valor condicionado por `6/pi^2` |
| TV primos vs squarefree compostos em `Q2310` | 0.010021 | primos permanecem proximos do fundo squarefree |
| TV primos vs nao-squarefree em `Q2310` | 0.024334 | camada nao-squarefree fica mais separada |
| TV residual `Q2310` em `U30030` | 0.000792 | residual baixo no dominio de equilibrio |
| TV residual `Q30030` em `U30030` | 0.003171 | lupa amplia micro-assinaturas |
| retencao `Q30030 -> Q2310` | 0.249684 | grande parte do detalhe fino cancela ao projetar |
| retencao `Q30030 -> Q30` | 0.036577 | dominios muito comprimidos perdem quase todo o detalhe fino |

---

## Leitura para a pesquisa por dominios

### 1. Separador de fundo

O par:

```text
squarefree / nao-squarefree
```

deve ser usado como separador de fundo porque divide a populacao por uma propriedade estrutural anterior a qualquer seletor de primalidade.

O fundo `squarefree` e o fundo esperado por `6/pi^2` explicam boa parte da proximidade entre primos e compostos squarefree. A camada `nao-squarefree` se afasta mais e deve ser usada como controle negativo ou contaminacao quadratica.

### 2. Dominio-base

`Q2310` permanece como dominio-base para estrutura natural porque combina:

- `30` celulas;
- suporte ainda suficiente;
- boa compatibilidade com o fundo squarefree;
- resolucao maior que `Q30` e `Q210`;
- menor fragmentacao que `Q30030`.

Em termos de pesquisa:

```text
Q2310 e a tela principal.
squarefree/nao-squarefree e a separacao de fundo.
```

### 3. Lupa local

`Q30030` deve ser usado como lupa local porque amplia o residual:

```text
TV Q2310 = 0.000792
TV Q30030 = 0.003171
```

Mas a validacao tambem mostrou que esse ganho vem com maior variancia e cancelamento quando projetado para dominios menores.

Assim:

```text
Q30030 serve para procurar micro-assinaturas.
Q30030 nao deve virar dominio-base nesta escala.
```

### 4. Camada secundaria

O residual:

```text
primos - squarefree compostos
```

deve ser mantido como camada secundaria. Ele existe como diferenca medida nos intervalos testados, mas ainda nao mostrou estabilidade forte por janelas maiores.

Isso evita que a pesquisa confunda uma micro-assinatura local com a estrutura principal dos primos.

---

## Impacto nas prioridades

A prioridade natural da pesquisa fica:

```text
P1 natural:
  Q2310 + separacao squarefree/nao-squarefree

P2 diagnostico:
  Q30030 como lupa local

P3 controle:
  Q30 e Q210 como projecoes compactas

camada secundaria:
  residual primos - squarefree compostos
```

Esta organizacao deve ser usada antes de voltar aos dominios mistos com `SPF`, cofactor e camada `zeta(3)`.

---

## Ponte para dominios mistos

Quando a pesquisa retornar para `M2310 quadratico_spf` e `M2310 q2 cofactor`, a recomendacao e medir sempre quatro camadas:

```text
1. primos;
2. squarefree compostos;
3. nao-squarefree;
4. camada propria do objetivo em teste, quando existir.
```

Assim fica mais claro se um dominio esta capturando:

- fundo quadratico global;
- contaminacao por quadrados;
- residual especifico dos primos;
- estrutura propria de composicao ou fatoracao.

---

## Conclusao

A decisao incorporada para `dominios_primoriais_amplos` e:

```text
squarefree/nao-squarefree e o separador de fundo;
Q2310 e o dominio natural de equilibrio;
Q30030 e uma lupa local;
residual primo-squarefree composto e camada secundaria.
```

Essa leitura permite voltar para os dominios primoriais sem deixar que a Elevação ou o residual fino dominem toda a pesquisa.

