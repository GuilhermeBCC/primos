---
id: CCL-c50-controle-negativo-mask8-300m-2026-05-14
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c50_controle_negativo_mask8_300m_2026-05-14.md`
> - **digest da origem:** `17d2362d7d80e425…`
> - **o original declara:** nada sobre status ou rigor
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c50_controle_negativo_mask8_300m.py

---
# C50: Controle negativo de mask8 embaralhada/pareada em N=300M

## Autor

Guilherme Farias Lima

## Status

Resultado Experimental

## Nivel de Rigor

R2 para o controle negativo da informacao de `mask8`; R1/R2 para a leitura da fronteira 5 vs 10,
pois a avaliacao supervisionada usou amostra estratificada.

## Hipotese

Se o ganho de `mask8` for apenas artefato de cardinalidade, marginal de estados ou pareamento com
`spoke`, entao uma `mask8` embaralhada preservando essas marginais deve obter ganho semelhante ao
da `mask8` real.

## Predicao

O controle deve observar:

- `mask8` real melhor que `mask8` embaralhada global;
- `mask8` real melhor que `mask8` embaralhada dentro de cada `spoke`;
- 20 seeds independentes para o Red Team aleatorio;
- ground truth `pi(300M)` no output.

## Criterio de Sucesso

A hipotese de artefato sera enfraquecida se o ganho real de `mask8` contra `spoke_only` ficar acima
do maximo observado nos controles embaralhados, tanto para horizonte `5` quanto para horizonte `10`.

## Criterio de Fracasso

O controle indicaria artefato se os shuffles reproduzissem o ganho de `mask8` real ou se o ganho real
ficasse dentro da faixa dos controles.

## Configuracao

- `N = 300000000`
- `pi(300M)` esperado: `16252325`
- `pi(300M)` obtido: `16252325`
- `alpha = 0.675`
- `Q = 11691`
- `q_count = 1400`
- `lambda = 20`
- janelas de teste: `20..29`
- horizontes locais: `5` e `10`
- seeds: `20`
- amostra estratificada: `30000` gaps por janela, `900000` registros no total

## Nota Metodologica

O ambiente nao tinha `numpy`, `node`, `g++` nem `clang++`. Por isso, para cumprir o Red Team com
20 seeds em tempo viavel, o teste supervisionado usa amostra estratificada deterministica por janela.
O crivo, a contagem de primos, as mascaras e o recorte das janelas continuam sendo de `N=300M`.

Consequencia: este C50 e forte como controle negativo da informacao da assinatura `mask8`, mas nao
substitui a medicao full-data da fronteira fina `5` vs `10`.

## Validacao Computacional

- Arquivo: `codigos/c50_controle_negativo_mask8_300m.py`
- Comando:

```bash
python3 -B obsidian/brain/pesquisas/coordenadas_primoriais/codigos/c50_controle_negativo_mask8_300m.py > /tmp/c50_controle_negativo_mask8_300m.json
```

- Resultado bruto salvo em:
  `resultados/c50_controle_negativo_mask8_300m_2026-05-14.json`
- Status do programa: `C50_CONTROLE_NEGATIVO_MASK8_300M_OK`

Checks:

| Check | Status |
|---|---|
| `pi(300M) = 16252325` | passou |
| 20 seeds | passou |
| janelas de teste amostradas e nao vazias | passou |
| ganho real acima do maximo do shuffle global nos dois horizontes | passou |
| ganho real acima do maximo do shuffle por spoke nos dois horizontes | passou |

## Resultado Real

| horizonte | spoke loss | mask8 real loss | ganho real vs spoke |
|---:|---:|---:|---:|
| 5 | 3.657948 | 2.214486 | 1.443462 |
| 10 | 3.656486 | 2.169397 | 1.487089 |

Delta real:

| metrica | valor |
|---|---:|
| `loss(size5) - loss(size10)` | 0.045089 |
| `gain(size5) - gain(size10)` | -0.043627 |

## Controle 1: Shuffle Global de mask8

Modelo: `mask8` embaralhada globalmente entre registros amostrados.

Seeds: `20`

| horizonte | loss controle media +- sigma | ganho controle media +- sigma | real - ganho controle medio | real acima do max controle |
|---:|---:|---:|---:|---|
| 5 | 3.887275 +- 0.001139 | -0.229327 +- 0.001139 | 1.672789 | sim |
| 10 | 3.809438 +- 0.001164 | -0.152952 +- 0.001164 | 1.640041 | sim |

Delta `loss(size5)-loss(size10)` do controle:

- media: `0.077837`
- sigma: `0.001086`
- range: `[0.075845, 0.080453]`

## Controle 2: Shuffle Pareado por spoke

Modelo: `mask8` embaralhada apenas dentro de cada `spoke`, preservando a marginal condicional
`mask8 | spoke`.

Seeds: `20`

| horizonte | loss controle media +- sigma | ganho controle media +- sigma | real - ganho controle medio | real acima do max controle |
|---:|---:|---:|---:|---|
| 5 | 3.777890 +- 0.000848 | -0.119942 +- 0.000848 | 1.563403 | sim |
| 10 | 3.734876 +- 0.000677 | -0.078390 +- 0.000677 | 1.565478 | sim |

Delta `loss(size5)-loss(size10)` do controle:

- media: `0.043014`
- sigma: `0.000680`
- range: `[0.041872, 0.044230]`

## Interpretacao

O controle negativo enfraquece a explicacao de que o ganho de `mask8` seja apenas cardinalidade ou
marginal de estados. A `mask8` real tem ganho positivo grande contra `spoke_only`, enquanto os dois
controles embaralhados ficam com ganho negativo contra `spoke_only`.

O controle pareado por `spoke` e mais forte que o shuffle global, porque preserva a distribuicao de
`mask8` dentro de cada spoke. Mesmo assim, a `mask8` real fica cerca de `1.56` bits acima do ganho
medio desse controle nos dois horizontes.

Porem, a leitura da fronteira `5` vs `10` exige cuidado: na amostra estratificada, os controles tambem
mostram `loss(size5) > loss(size10)`. Portanto, o C50 apoia a realidade informacional de `mask8`, mas
nao prova que a diferenca fina entre horizontes seja estrutural. Parte da vantagem de `10` pode ser
efeito estatistico de usar mais registros de treino.

## Red Team

**Hipotese avaliada:** o ganho de `mask8` perto da fronteira poderia ser artefato de cardinalidade,
marginal de estados ou associacao trivial com `spoke`.

**Possivel contraexemplo:** uma avaliacao full-data com shuffle pareado poderia reduzir a distancia
entre real e controle; este teste usa amostra estratificada.

**Risco de artefato:** baixo para a existencia de informacao em `mask8`, pois os controles ficam muito
abaixo do real. Medio para a interpretacao da fronteira `5` vs `10`, pois os controles tambem carregam
um efeito de horizonte.

**Risco de benchmark injusto:** parcial. O horizonte `10` usa mais dados de treino. Isso aparece tanto
no real quanto nos controles.

**Metrica mede o avanco real?** Parcial. Mede predicao supervisionada de classes de gap; nao prova lei
geral sobre primos.

**Conclusao:** manter a assinatura `mask8` como sinal real promissor; tratar a fronteira `5` vs `10`
como decisao operacional dependente de custo, amostragem e recorte temporal.

## Limitacoes

- A avaliacao supervisionada e amostrada, nao full-data.
- Apenas `alpha=0.675`.
- Apenas desenho `20..29`.
- Nao testa `alpha=0.70` no controle negativo.
- Nao substitui reproducao em escala maior.

## Proximo Teste

C51 deve separar explicitamente dois efeitos:

1. ganho informacional real de `mask8` contra controles embaralhados;
2. vantagem de horizonte `10` por maior massa estatistica de treino.

Teste recomendado: repetir C50 em `alpha=0.70` e comparar o delta `5-10` real contra shuffle pareado,
ou implementar uma versao full-data caso o ambiente ganhe `numpy`/compilador.
