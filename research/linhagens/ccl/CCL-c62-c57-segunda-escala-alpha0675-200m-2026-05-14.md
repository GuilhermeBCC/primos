---
id: CCL-c62-c57-segunda-escala-alpha0675-200m-2026-05-14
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c62_c57_segunda_escala_alpha0675_200m_2026-05-14.md`
> - **digest da origem:** `b499ab33d6f64924…`
> - **o original declara:** *"Status: `C62_C57_SEGUNDA_ESCALA_ALPHA0675_200M_OK`"*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c62_c57_segunda_escala_alpha0675_200m.py

---
# C62 — Segunda Escala em `alpha=0.675` para `mask8`

## Autor

Guilherme Farias Lima

## Status

Resultado Experimental.

## Nivel de Rigor

R2 forte como teste isolado. Fortalece o R3 parcial restrito ao espelhar em `N=200M` a dupla de
alphas usada em C58 para `N=300M`.

## Hipotese

Se a informacao operacional controlada de `mask8` for estavel em segunda escala, entao em `N=200M`,
`alpha=0.675`, a assinatura real deve vencer os controles negativos globais e pareados por `spoke`,
com `B_excesso > 0` e `B_excesso/q_count > 0`.

## Predicao

Ao repetir o protocolo C57 em `N=200M`, `alpha=0.675`, janelas posteriores `10..19` e horizontes
`5` e `10`, esperamos observar:

- `pi(200M)=11078937`;
- 20 seeds nos controles aleatorios;
- `mask8` real vencendo o maximo dos controles;
- `B_excesso` positivo nos dois horizontes;
- `B_excesso/q_count` positivo nos dois horizontes;
- decomposicao `H_massa/H_residuo` presente.

## Configuracao

| parametro | valor |
|---|---:|
| limite | `N=200M` |
| ground truth | `pi(200M)=11078937` |
| alpha | `0.675` |
| Q | `9546` |
| q_count | `1178` |
| lambda | `20` |
| baseline | `spoke_only` |
| assinatura | `mask8` |
| controle primario | `shuffle_by_spoke` |
| seeds por controle | `20` |
| janelas de teste | `10..19` |
| horizontes | `5`, `10` |
| amostra | `30000` gaps por janela |
| total amostrado | `600000` registros |

## Validacao Computacional

- Arquivo: `codigos/c62_c57_segunda_escala_alpha0675_200m.py`
- Resultado JSON: `resultados/c62_c57_segunda_escala_alpha0675_200m_2026-05-14.json`
- Comando:

```bash
python3 -B obsidian/brain/pesquisas/coordenadas_primoriais/codigos/c62_c57_segunda_escala_alpha0675_200m.py > /tmp/c62_c57_segunda_escala_alpha0675_200m.json
```

- Status: `C62_C57_SEGUNDA_ESCALA_ALPHA0675_200M_OK`

Checks:

| check | status |
|---|---|
| `pi_200m_reference_ok` | passou |
| `seed_count_ok` | passou |
| `sample_all_test_windows_nonempty` | passou |
| real vence shuffle global nos dois horizontes | passou |
| real vence shuffle pareado por `spoke` nos dois horizontes | passou |
| `B_excesso > 0` nos dois horizontes | passou |
| `B_excesso/q_count > 0` nos dois horizontes | passou |
| `H_massa` e `H_residuo` presentes | passou |

## Resultado Principal

| horizonte | `L_spoke` | `L_mask8` | `L_ctrl` | `B_raw` | `B_ctrl` | `B_excesso` | `B_excesso/q` |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 5 | 3.612989 | 2.141024 | 3.734043 | 1.471965 | -0.121054 | 1.593019 | 0.001352308 |
| 10 | 3.612419 | 2.099611 | 3.692681 | 1.512808 | -0.080263 | 1.593070 | 0.001352352 |

`mask8` venceu o maximo do controle pareado por `spoke` nos dois horizontes.

## Decomposicao de Horizonte

| componente | valor | parcela |
|---|---:|---:|
| `H_real` | 0.041413 | 100.00% |
| `H_massa` | 0.041362 | 99.88% |
| `H_residuo` | 0.000051 | 0.12% |

O resultado reforca a conclusao anterior: a diferenca entre horizonte `5` e `10` e quase totalmente
explicada por massa estatistica de treino, nao por mecanismo estrutural do horizonte.

## Comparacao em `N=200M`

| alpha | q_count | `B_excesso` h5 | `B_excesso/q` h5 | `B_excesso` h10 | `B_excesso/q` h10 | massa |
|---:|---:|---:|---:|---:|---:|---:|
| 0.675 | 1178 | 1.593019 | 0.001352308 | 1.593070 | 0.001352352 | 99.88% |
| 0.70 | 1217 | 1.610638 | 0.001323450 | 1.611887 | 0.001324476 | 97.06% |

Interpretacao: a segunda escala agora espelha a dupla de alphas de C58. O ganho total cresce
levemente em `alpha=0.70`, enquanto a eficiencia por `q` e levemente maior em `alpha=0.675`, coerente
com custo marginal crescente.

## Comparacao Com C58 em `N=300M`

| escala | alpha | q_count | `B_excesso` h5 | `B_excesso/q` h5 | `B_excesso` h10 | `B_excesso/q` h10 |
|---:|---:|---:|---:|---:|---:|---:|
| 200M | 0.675 | 1178 | 1.593019 | 0.001352308 | 1.593070 | 0.001352352 |
| 200M | 0.70 | 1217 | 1.610638 | 0.001323450 | 1.611887 | 0.001324476 |
| 300M | 0.675 | 1400 | 1.563403 | 0.001116717 | 1.565478 | 0.001118199 |
| 300M | 0.70 | 1449 | 1.580180 | 0.001090531 | 1.582122 | 0.001091871 |

O padrao qualitativo se manteve nas duas escalas: `B_excesso` positivo, `B_excesso/q` positivo e
vitoria contra controle pareado por `spoke`.

## Red Team

**Possivel contraexemplo:** uma escala maior, outro recorte temporal ou controle full-data pode
alterar a magnitude de `B_excesso`.

**Risco de artefato:** menor que antes para a existencia do sinal, pois agora ha dois alphas em duas
escalas. Ainda ha risco medio para magnitude exata por causa da amostragem.

**Risco de benchmark injusto:** limitado para `mask8`, pois assinatura e controles usam o mesmo
desenho. A vantagem do horizonte continua controlada por `H_massa`.

**Metrica mede o avanco real?** Parcial. Mede ganho operacional fora da amostra contra controles
negativos; nao prova lei geral dos gaps.

**Conclusao:** fortalecer o R3 parcial restrito e preparar auditoria C63. Nao promover para R3 geral.

## Limitacoes

- O controle supervisionado ainda e amostrado, nao full-data.
- O resultado vale para classes locais de gaps e desenho C57.
- Nao estabelece resultado assintotico nem causalidade estrutural forte.
- Nao substitui verificacao externa de originalidade.

## Proximo Passo

C63 deve auditar formalmente C50+C53+C58+C60+C62 para atualizar o escopo do R3 parcial:

```txt
mask8 tem informacao operacional controlada positiva em dois alphas e duas escalas,
no desenho amostrado com 20 seeds e controle pareado por spoke.
```
