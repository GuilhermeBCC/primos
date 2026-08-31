---
id: CCL-compatibilidade-primos-pi2-v1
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/compatibilidade_primos_pi2_v1.md`
> - **digest da origem:** `44ec9c725680a1eb…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: analisar_compatibilidade_primos_pi2.py

---
# Compatibilidade Natural dos Dominios com Primos e pi^2/6

> Autoria da pesquisa: Guilherme Farias Lima.  
> Assistencia tecnica: Codex, apenas organizando, testando e documentando a hipotese.  
> Versao: `v1`  
> Data: `2026-05-09`

---

## Validacao computacional

Arquivo de validacao:

```text
../../codigos/analisar_compatibilidade_primos_pi2.py
```

Relatorio gerado:

```text
../../resultados/compatibilidade_primos_pi2_2026-05-09.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/analisar_compatibilidade_primos_pi2.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Pergunta

Antes de continuar a pesquisa operacional por `SPF`/cofactor, esta verificacao testa uma direcao mais natural:

> Qual dominio intrinseco e mais compativel com a estrutura dos primos depois da faixa instavel inicial, usando `24000` como corte?

Tambem mede como a constante:

```text
pi^2/6
```

entra na estrutura global.

Nesta validacao, `6/pi^2` foi usado como densidade esperada do fundo squarefree. Referencia externa nao foi verificada nesta sessao porque a regra da frente proibe browser.

---

## Protocolo

Limite:

```text
10.000.000
```

Corte de estabilidade testado:

```text
24.000
```

Janelas pos-corte:

```text
500.000
```

Dominios testados sem `SPF`/cofactor:

- `2adico32`;
- rodas `U30`, `U210`, `U2310`, `U30030`;
- classes quadraticas `Q30`, `Q210`, `Q2310`, `Q30030`;
- classes cubicas `C30`, `C210`, `C2310`, `C30030`.

Metricas:

- distancia entre distribuicao dos primos e distribuicao esperada do dominio;
- distancia entre distribuicao dos primos e fundo squarefree;
- volatilidade entre janelas pos-`24000`;
- suporte minimo por celula;
- score balanceando compatibilidade, estabilidade, suporte e resolucao.

---

## Fundo squarefree e `6/pi^2`

| universo | elegiveis | squarefree | densidade medida | densidade esperada | erro abs |
|---|---:|---:|---:|---:|---:|
| todos | 9976000 | 6064699 | 0.607928929 | 0.607927102 | 0.000001828 |
| U30 | 2660266 | 2526958 | 0.949889222 | 0.949886097 | 0.000003125 |
| U210 | 2280227 | 2211092 | 0.969680650 | 0.969675390 | 0.000005260 |
| U2310 | 2072934 | 2026837 | 0.977762437 | 0.977756019 | 0.000006419 |
| U30030 | 1913477 | 1882057 | 0.983579630 | 0.983575995 | 0.000003635 |

Leitura:

- No universo inteiro, a densidade squarefree medida ficou praticamente igual a `6/pi^2`.
- Ao condicionar por rodas primoriais, a densidade squarefree sobe.
- Isso acontece porque a roda ja remove multiplos dos primos pequenos; portanto tambem remove os quadrados desses primos.
- Assim, `pi^2/6` aparece como normalizador global do fundo squarefree, nao como seletor direto de primalidade.

---

## Ranking pos-24000

| rank | dominio | tipo | celulas | TV primo vs esperado | TV primo vs squarefree | volatilidade | min suporte | score |
|---:|---|---|---:|---:|---:|---:|---:|---:|
| 1 | `Q2310` | potencia_2 | 30 | 0.006723 | 0.006768 | 0.010321 | 953 | 0.836092 |
| 2 | `U210` | roda | 48 | 0.007927 | 0.007904 | 0.012368 | 591 | 0.807059 |
| 3 | `2adico32` | 2adico | 16 | 0.003922 | 0.003946 | 0.006193 | 1812 | 0.795928 |
| 4 | `C210` | potencia_3 | 16 | 0.004254 | 0.004242 | 0.006873 | 1800 | 0.787724 |
| 5 | `U30` | roda | 8 | 0.002425 | 0.002425 | 0.003939 | 3651 | 0.765478 |
| 6 | `C30` | potencia_3 | 8 | 0.002425 | 0.002425 | 0.003939 | 3651 | 0.765478 |
| 7 | `Q210` | potencia_2 | 6 | 0.002076 | 0.002082 | 0.003215 | 4827 | 0.758164 |
| 8 | `Q30` | potencia_2 | 2 | 0.000756 | 0.000752 | 0.001224 | 14711 | 0.751587 |
| 9 | `C2310` | potencia_3 | 160 | 0.016525 | 0.016600 | 0.024895 | 163 | 0.626377 |
| 10 | `Q30030` | potencia_2 | 180 | 0.019645 | 0.019659 | 0.029873 | 141 | 0.563406 |
| 11 | `U2310` | roda | 480 | 0.030708 | 0.030832 | 0.046839 | 42 | 0.367704 |
| 12 | `C30030` | potencia_3 | 640 | 0.039121 | 0.039061 | 0.057919 | 31 | 0.256442 |
| 13 | `U30030` | roda | 5760 | 0.126623 | 0.125871 | 0.184951 | 0 | 0.000000 |

Resultado:

```text
melhor equilibrio: Q2310
```

`Q2310` vence porque combina:

- resolucao suficiente: `30` celulas;
- suporte minimo ainda forte: `953`;
- baixa distancia ao fundo squarefree: `0.006768`;
- volatilidade moderada: `0.010321`.

---

## Compatibilidade bruta com squarefree

| dominio | TV primo vs squarefree | TV max | celulas | min suporte |
|---|---:|---:|---:|---:|
| `Q30` | 0.000752 | 0.001787 | 2 | 14711 |
| `Q210` | 0.002082 | 0.003802 | 6 | 4827 |
| `U30` | 0.002425 | 0.003182 | 8 | 3651 |
| `C30` | 0.002425 | 0.003182 | 8 | 3651 |
| `2adico32` | 0.003946 | 0.005446 | 16 | 1812 |

Leitura:

- `Q30` e `Q210` sao os mais proximos do fundo squarefree em sentido bruto.
- Eles sao muito comprimidos: `2` e `6` celulas.
- Portanto sao bons para medir estabilidade natural, mas nao carregam resolucao suficiente para guiar a pesquisa operacional.

---

## Instabilidade antes de `24000`

| dominio | primos pre | TV pre primo vs squarefree | TV media pos | volatilidade pos | razao pre/pos |
|---|---:|---:|---:|---:|---:|
| `Q2310` | 2663 | 0.011850 | 0.006768 | 0.010321 | 1.75 |
| `U210` | 2664 | 0.021200 | 0.007904 | 0.012368 | 2.68 |
| `2adico32` | 2667 | 0.010441 | 0.003946 | 0.006193 | 2.65 |
| `C210` | 2664 | 0.010308 | 0.004242 | 0.006873 | 2.43 |
| `U30` | 2665 | 0.005524 | 0.002425 | 0.003939 | 2.28 |
| `Q30030` | 2662 | 0.054480 | 0.019659 | 0.029873 | 2.77 |
| `U30030` | 2662 | 0.412232 | 0.125871 | 0.184951 | 3.28 |

Leitura:

- A faixa antes de `24000` e mais instavel em todos os dominios testados.
- O efeito e mais forte nos dominios de alta resolucao (`U2310`, `Q30030`, `U30030`) porque o suporte por celula ainda e baixo.
- Depois de `24000`, a distribuicao dos primos se aproxima mais do fundo squarefree e da distribuicao esperada do dominio.

---

## Conclusao

Para estrutura natural dos primos, sem usar `SPF` ou cofactor:

```text
dominio mais equilibrado:
  Q2310

dominios mais proximos do fundo squarefree:
  Q30, Q210

dominios com resolucao excessiva nesta escala:
  U2310, Q30030, U30030
```

A leitura sobre `pi^2/6` fica:

```text
pi^2/6 nao seleciona diretamente os primos.
6/pi^2 normaliza o fundo squarefree.
Os primos se distribuem de forma cada vez mais estavel sobre esse fundo.
```

Isso sugere uma nova direcao:

> Para entender a estrutura natural dos primos, usar `Q2310` como dominio intrinseco principal e medir como ele se acopla ao fundo squarefree antes de voltar aos dominios com `SPF`.

---

## Proxima frente

Testar a estabilidade de `Q2310` em escalas maiores e comparar:

```text
Q2310 em primos
Q2310 em squarefree
Q2310 em compostos squarefree
Q2310 em nao-squarefree
```

O objetivo e separar o que vem do fundo `6/pi^2` e o que e exclusivo dos primos.
