---
id: CES-auditoria-m2-ec-2026-05-19
tipo_documento: avaliacao.auditoria
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/curvas_elipticas_schoof/resultados/auditoria_m2_ec_2026-05-19.md`
> - **digest da origem:** `9d129774652b1965…`
> - **o original declara:** *"Status: Auditoria R1 / Bloqueio de interpretacao"* · *"Nivel de Rigor: R1"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: m2_schoof.cpp

---
# Auditoria — M2 EC e Detrends para 12528.a1

## Autor
Guilherme Farias Lima

## Status
Auditoria R1 / Bloqueio de interpretacao

## Nivel de Rigor
R1

## Objetivo
Revisar o estado do Termometro M2 aplicado a curvas elipticas antes de gastar nova escala, separando engenharia validada, claims em conflito e hipoteses ainda nao robustas.

## Contexto

A frente `12528.a1` ja possui uma base solida para coeficientes e zeros:

- Curva correta: `y^2 = x^3 - 387x + 2930`.
- Condutor: `N = 12528`.
- Ground truth local no `m2_schoof.cpp`: `22/22` tracos de Frobenius passam contra LMFDB.
- Zeros por Mellin/funcao theta: documento R3 em `obsidian/brain/propostas/P-001_zeros_LE_12528a1/`.

O problema auditado aqui e diferente: medir um expoente tipo M2 a partir de somas parciais de coeficientes.

## Inconsistencia de Registro

Ha tensao entre documentos consolidados:

- `obsidian/brain/REGISTRY.md` ainda lista `C-012` como confirmado: `Σa_p/√p e soma correta para M2 EC`.
- `obsidian/brain/.research/RETRACTIONS.md` inclui `R-09`: `Σa_p/√p e soma correta para M2 EC` foi retratado, pois a variancia trivial `O(X/log X)` pode dominar o sinal.
- `R-10` tambem retrata uma leitura de soma convergente como confirmacao de GRH.

Conclusao da auditoria: enquanto essa divergencia existir, nenhum resultado novo de M2 EC deve ser promovido para R3. A rota M2 permanece exploratoria no laboratorio.

## Evidencia Computacional Recente

| Experimento | Escala | Resultado |
|---|---:|---|
| smoke | `100k` | `CV=0.7577`, inconclusivo |
| intermediario | `300k` | `CV=0.5447`, melhor mas instavel |
| research | `1M` | `CV=0.6104`, nao estabilizou |
| local detrend | `300k` | piorou: `CV=0.7302` |
| log estrutural | `300k` | falhou: `CV=0.5734` |
| holdout 5 janelas | `300k` | split bom tinha so 2 janelas; fragil |
| holdout 10 janelas | `300k` | odd->even `CV=0.3024`, even->odd `CV=0.9629`; falhou robustez |

## Avaliacao Critica

**O que funciona:** o motor Schoof C++ e a normalizacao modular da curva 12528.a1 estao operacionais; o ground truth local evita interpretar dados de uma curva errada.

**Ponto fragil:** o objeto estatistico do M2 EC ainda nao esta fixado. A soma `Σa_p/sqrt(p)` pode medir random walk de coeficientes normalizados mais do que zeros da L-function.

**Evidencia do problema:** aumentar escala de `300k` para `1M` nao reduziu o CV; detrends empiricos nao generalizaram em holdout simetrico.

**Isso invalida tudo?** Nao. Invalida apenas a leitura forte de M2 EC como evidencia espectral robusta nesta forma.

**Correcao possivel:** trocar regressao empirica simples por um canal pre-registrado derivado da formula explicita/Mellin, usando frequencias de zeros conhecidas e validando fora da amostra.

## Hipotese Nova

Se o drift/residuo de `S2(X)` contem uma componente de baixa frequencia governada pelos zeros ja validados de `L(E,s)`, entao um detrend com base fixa nesses zeros deve reduzir o CV no M2 e, principalmente, generalizar em holdout por janelas.

## Predicao

Ao executar `m2_schoof_validation.exe lmfdb_12528a1 300000 300000 10`, o novo canal `EXPLICIT/MELLIN DETREND` deve passar nos dois splits de holdout com:

- pelo menos `4` janelas de teste por split;
- `CV < 0.35` em ambos os splits.

## Criterio de Fracasso

A hipotese sera enfraquecida se apenas o ajuste global melhorar mas o holdout falhar, ou se um split passar e o inverso falhar.

## Red Team

**Possivel contraexemplo:** um modelo com muitos osciladores pode ajustar ruido dentro da amostra.

**Risco de artefato:** Alto se a conclusao usar apenas o fit global. Medio se for exigido holdout por janelas.

**Metrica mede o avanco real?** Parcial. O CV mede estabilidade entre janelas, mas a conexao com GRH depende da escolha correta da soma aritmetica.

**Explicacao alternativa:** melhora de CV pode vir de flexibilidade do modelo, nao da formula explicita.

**Conclusao:** manter como R1 ate sobreviver a holdout e a uma auditoria da estatistica correta.

## Proximo Teste

Implementar em `m2_schoof.cpp` um canal:

```txt
S2 ≈ a*pi(x) + b*pi(x)/log(x)
     + Σ sqrt(x/log x) * [c_gamma cos(gamma log(x/sqrt(N))) + d_gamma sin(gamma log(x/sqrt(N)))]
```

As frequencias `gamma` sao fixadas pelos zeros ja validados da 12528.a1. Os coeficientes podem ser ajustados, mas a validacao deve ocorrer fora da amostra.
