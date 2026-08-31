---
id: CCL-classificador-portais-holdout-train5000000-test100
tipo_documento: estudo.registro_execucao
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/classificador_portais_holdout_train5000000_test10000000_2026-05-08.md`
> - **digest da origem:** `841012445a75dbd3…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: classificador_portais_holdout.py

---
# Classificador Holdout por Portais

> Autoria da pesquisa: Guilherme Farias Lima.
> Validação: `../codigos/classificador_portais_holdout.py`

---

## Escopo

- Treino: `[2, 5000000]`
- Teste: `[5000001, 10000000]`
- O score de cada chave é a fração de semiprimos observada no treino.
- A avaliação compara o topo 10% e o fundo 10% dos compostos cobertos no teste.
- O classificador usa SPF calculado por validação; portanto mede poder de separação do domínio, não substitui fatoração.

## Resultado

| M | feature | min total | células treino | cobertura teste | baseline coberta | top 10% | lift top | bottom 10% | lift bottom | spread |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | ordered | 2000 | 64 | 1.000000 | 0.566077 | 0.744953 | 0.178876 | 0.405798 | -0.160279 | 0.339155 |
| 30 | unordered | 2000 | 36 | 1.000000 | 0.566077 | 0.717707 | 0.151630 | 0.437227 | -0.128850 | 0.280480 |
| 30 | spf | 5000 | 16 | 1.000000 | 0.566077 | 0.745160 | 0.179082 | 0.406016 | -0.160061 | 0.339144 |
| 210 | ordered | 500 | 341 | 0.506508 | 0.452393 | 0.582344 | 0.129951 | 0.350521 | -0.101872 | 0.231823 |
| 210 | unordered | 500 | 508 | 0.726300 | 0.543518 | 0.749573 | 0.206055 | 0.382178 | -0.161341 | 0.367395 |
| 210 | spf | 2000 | 96 | 0.707103 | 0.521541 | 0.753087 | 0.231546 | 0.351145 | -0.170396 | 0.401942 |
| 2310 | ordered | 100 | 1079 | 0.204790 | 0.383238 | 0.405980 | 0.022742 | 0.381049 | -0.002189 | 0.024931 |
| 2310 | unordered | 100 | 1197 | 0.225891 | 0.394917 | 0.427879 | 0.032962 | 0.382998 | -0.011919 | 0.044882 |
| 2310 | spf | 500 | 294 | 0.475585 | 0.452340 | 0.576637 | 0.124297 | 0.365046 | -0.087293 | 0.211591 |

## Melhores e piores chaves no treino

| M | feature | melhor chave treino | pior chave treino |
|---:|---|---|---|
| 30 | ordered | `(1, (1, 29))` | `(19, (7, 19))` |
| 30 | unordered | `(1, (1, 1))` | `(1, (7, 7))` |
| 30 | spf | `(19, 1)` | `(19, 7)` |
| 210 | ordered | `(109, (41, 107))` | `(151, (11, 151))` |
| 210 | unordered | `(109, (67, 101))` | `(151, (11, 11))` |
| 210 | spf | `(109, 71)` | `(1, 11)` |
| 2310 | ordered | `(751, (19, 79))` | `(379, (13, 1219))` |
| 2310 | unordered | `(631, (23, 53))` | `(379, (13, 1219))` |
| 2310 | spf | `(841, 47)` | `(379, 13)` |

## Leitura

- O teste em janela posterior mede se o ranking aprendido no treino continua útil fora da própria janela de ajuste.
- Spreads positivos indicam que o topo do ranking contém mais semiprimos que o fundo dentro dos compostos cobertos.
- Cobertura baixa significa que o threshold de suporte do treino está excluindo muitas chaves no teste; esse caso deve ser tratado como filtro parcial.

## Próxima ação

Criar versão `beta` de score composto combinando `M=30 ordered`, `M=210 spf` e `M=2310 spf`, mantendo pesos derivados apenas do treino.
