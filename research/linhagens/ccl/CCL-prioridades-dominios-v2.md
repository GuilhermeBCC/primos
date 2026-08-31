---
id: CCL-prioridades-dominios-v2
tipo_documento: governanca.decisao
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/90_decisoes/prioridades_dominios_v2.md`
> - **digest da origem:** `b9982e7808129261…`
> - **o original declara:** *"Status:"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** documento processual/de governança — não carrega afirmação científica testável; classificação aqui é só para consistência de schema

---
# Prioridades dos Dominios v2

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.  
> Assistencia tecnica: Codex, apenas organizando, validando e documentando a decisao.  
> Versao: `v2`  
> Data: `2026-05-09`

---

## Validacao computacional

Arquivo de validacao:

```text
../../codigos/definir_prioridades_dominios_v2.py
```

Relatorio gerado:

```text
../../resultados/prioridades_dominios_v2_2026-05-09.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/definir_prioridades_dominios_v2.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Mudanca em relacao a v1

A versao `v1` organizava a pesquisa com `M2310 quadratico_spf` como controle operacional central.

A versao `v2` mantem esse dominio como controle forte, mas separa dois eixos:

```text
Eixo A:
  natureza dos primos sem SPF/cofactor.

Eixo B:
  composicao, cofactor e camada zeta(3).
```

Essa separacao ficou necessaria porque os testes mostraram que:

```text
Q2310 revela o fundo natural;
M2310 q2 cofactor revela a fronteira cofactor=1;
M2310 quadratico_spf opera bem quando SPF ja esta disponivel.
```

---

## Validacoes usadas

| criterio | valor | decisao |
|---|---:|---|
| score natural `Q2310` | 0.836092 | base natural |
| retencao `Q30030 -> Q2310` | 0.249684 | lupa local |
| retencao `Q30030 -> Q30` | 0.036577 | detalhe fino cancela |
| `M2310 quadratico_spf` primo vs sq comp | 0.968510 | composicional |
| `M2310 q2 cofactor` primo vs sq comp | 0.966445 | fronteira cofactor |
| `zeta(3)` q2 herdado vs proprio | 0.965911 | fronteira principal |
| `zeta(3)` q2 sq vs nao-sq | 0.062020 | fundo secundario |
| `zeta(3)` quadratico_spf sq vs nao-sq | 0.967014 | controle de contaminacao |
| `Omega=1` na classe 1 | 1.000000 | ancora herdada |
| `Omega=2` fora classe 1 | 0.965911 | camada propria |

---

## Eixo A: natureza dos primos

| prioridade | dominio | papel | regra de uso |
|---|---|---|---|
| P1 | `Q2310 + squarefree/nao-squarefree` | dominio-base natural | sempre medir antes de dominios com fatoracao |
| P2 | `Q30030` | lupa local | usar apenas onde `Q2310` apontar residual candidato |
| P3 | `Q30`, `Q210` | controles compactos | verificar projecao e cancelamento |
| P4 | `U30030`, rodas muito finas | fragmentacao | evitar como base nesta escala |

Leitura:

- `Q2310` e a tela principal para estrutura natural;
- `squarefree/nao-squarefree` e o separador de fundo;
- `Q30030` nao deve abrir a pesquisa inteira, apenas ampliar regioes candidatas.

---

## Eixo B: zeta(3) e composicao

| prioridade | dominio | papel | regra de uso |
|---|---|---|---|
| P1 | `M2310 q2 cofactor` | fronteira explicativa | explicar `Omega=1` contra `Omega=2` |
| P1 | `M2310 quadratico_spf` | controle operacional | comparar qualquer novo dominio de `zeta(3)` |
| P2 | `M30030 q2 cofactor` | lupa de fronteira | refinar classe `1` quando houver suporte |
| P2 | `M210 cubico_spf` | controle compacto | manter alinhamento com a camada Cubica |
| P3 | `M2310 cubico_spf` | fragmentado | usar apenas com suporte adaptativo |
| P4 | `produto/cofactor` direto | limite diagnostico | nao tratar como controle final |

Leitura:

- `q2 cofactor` explica a fronteira da camada;
- `quadratico_spf` continua o melhor controle operacional;
- `M30030` so entra como lupa quando ha suporte suficiente;
- `produto/cofactor` direto continua forte, mas usa informacao de composicao de modo direto demais para guiar a teoria.

---

## Protocolo padrao a partir da v2

Toda nova analise de dominio deve responder nesta ordem:

```text
1. O que aparece em Q2310 sem SPF/cofactor?
2. O efeito sobrevive ao separar squarefree e nao-squarefree?
3. Se for zeta(3), q2 cofactor explica a fronteira?
4. quadratico_spf melhora o controle operacional?
5. Q30030/M30030 adiciona detalhe com suporte suficiente?
```

Esse protocolo impede que uma frente operacional com `SPF` seja confundida com uma frente natural de primalidade.

---

## Conclusao

A prioridade v2 fica:

```text
Q2310:
  melhor base natural dos primos.

M2310 q2 cofactor:
  melhor explicacao da fronteira zeta(3).

M2310 quadratico_spf:
  melhor controle operacional quando SPF ja esta disponivel.

Q30030/M30030:
  lupa local, nao base principal.
```

A pesquisa agora pode continuar por dominios sem misturar tres objetos diferentes:

```text
fundo natural;
fronteira composicional;
controle operacional.
```

