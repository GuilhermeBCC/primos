---
id: CCL-c60-c57-segunda-escala-200m-2026-05-14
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c60_c57_segunda_escala_200m_2026-05-14.md`
> - **digest da origem:** `69d726a89aae6da1…`
> - **o original declara:** *"Status: `C60_C57_SEGUNDA_ESCALA_200M_OK`"*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c60_c57_segunda_escala_200m.py

---
# C60 — Segunda Escala para Informacao Operacional Controlada de `mask8`

## Autor

Guilherme Farias Lima

## Status

Resultado Experimental.

## Nivel de Rigor

R2 forte como teste isolado. Fortalece o R3 parcial restrito de C58 por adicionar reproducao em
segunda escala, mas ainda nao estabelece resultado full-data nem afirmacao assintotica.

## Hipotese

Se a informacao operacional controlada de `mask8` nao for peculiar da escala `N=300M`, entao em
uma segunda escala (`N=200M`) a assinatura real deve continuar vencendo controles negativos globais
e pareados por `spoke`, com `B_excesso > 0` e `B_excesso/q_count > 0`.

## Predicao

Ao repetir o protocolo C57 em `N=200M`, `alpha=0.70`, janelas posteriores `10..19` e horizontes
`5` e `10`, esperamos observar:

- `pi(200M)=11078937`;
- 20 seeds nos controles aleatorios;
- `mask8` real vencendo o maximo dos controles;
- `B_excesso` positivo nos dois horizontes;
- decomposicao `H_massa/H_residuo` presente.

## Criterio de Sucesso

A hipotese recebe apoio se todos os checks acima passarem.

## Criterio de Fracasso

A hipotese e enfraquecida se `B_excesso <= 0`, se a assinatura real nao vencer o controle pareado
por `spoke`, ou se o ground truth `pi(200M)` falhar.

## Configuracao

| parametro | valor |
|---|---:|
| limite | `N=200M` |
| ground truth | `pi(200M)=11078937` |
| alpha | `0.70` |
| Q | `9899` |
| q_count | `1217` |
| lambda | `20` |
| baseline | `spoke_only` |
| assinatura | `mask8` |
| controle primario | `shuffle_by_spoke` |
| seeds por controle | `20` |
| janelas | `20` janelas de 10M |
| janelas de teste | `10..19` |
| horizontes | `5`, `10` |
| amostra | `30000` gaps por janela |
| total amostrado | `600000` registros |

## Validacao Computacional

- Arquivo: `codigos/c60_c57_segunda_escala_200m.py`
- Resultado JSON: `resultados/c60_c57_segunda_escala_200m_2026-05-14.json`
- Comando:

```bash
python3 -B obsidian/brain/pesquisas/coordenadas_primoriais/codigos/c60_c57_segunda_escala_200m.py > /tmp/c60_c57_segunda_escala_200m.json
```

- Status: `C60_C57_SEGUNDA_ESCALA_200M_OK`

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
| 5 | 3.612989 | 2.123048 | 3.733686 | 1.489941 | -0.120697 | 1.610638 | 0.001323450 |
| 10 | 3.612419 | 2.080597 | 3.692484 | 1.531822 | -0.080065 | 1.611887 | 0.001324476 |

`mask8` venceu o maximo do controle pareado por `spoke` nos dois horizontes.

## Decomposicao de Horizonte

| componente | valor | parcela |
|---|---:|---:|
| `H_real` | 0.042451 | 100.00% |
| `H_massa` | 0.041202 | 97.06% |
| `H_residuo` | 0.001249 | 2.94% |

A leitura de C51/C53 se manteve: quase toda a vantagem do horizonte `10` sobre `5` e explicada
pela massa estatistica adicional do treino, nao por uma vantagem estrutural forte do horizonte.

## Comparacao com C53 em `N=300M`

| escala | alpha | q_count | `B_excesso` h5 | `B_excesso/q` h5 | `B_excesso` h10 | `B_excesso/q` h10 | massa |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 200M | 0.70 | 1217 | 1.610638 | 0.001323450 | 1.611887 | 0.001324476 | 97.06% |
| 300M | 0.70 | 1449 | 1.580180 | 0.001090531 | 1.582122 | 0.001091871 | 95.67% |

O sinal controlado permaneceu positivo e ate aumentou levemente em `B_excesso` e `B_excesso/q` na
escala `200M`. Esta comparacao apoia reproducao em segunda escala, mas nao autoriza extrapolacao
assintotica.

## Red Team

**Possivel contraexemplo:** uma terceira escala ou outro `alpha` pode reduzir ou eliminar
`B_excesso`.

**Risco de artefato:** menor que antes porque o controle pareado por `spoke` foi preservado e houve
segunda escala, mas ainda existe risco por avaliacao amostrada.

**Risco de benchmark injusto:** limitado, pois baseline, assinatura e controles usam as mesmas
janelas, amostra, alvo e suavizacao.

**Metrica mede o avanco real?** Parcialmente. Mede ganho operacional fora da amostra em log-loss
contra controles negativos; nao mede prova matematica de lei dos gaps.

**Explicacao alternativa:** `mask8` pode estar capturando estrutura local/marginal de densidade de
gaps que ainda nao foi isolada por controles mais finos.

**Conclusao:** fortalecer o R3 parcial restrito; nao promover para R3 geral.

## Limitacoes

- O controle supervisionado ainda e amostrado, nao full-data.
- A reproducao em segunda escala foi feita em um alpha (`0.70`).
- O resultado vale para classes locais de gaps e para o desenho C57.
- Nao estabelece causalidade estrutural forte nem lei geral dos gaps.

## Proximo Teste

O caminho mais direto para novo fortalecimento e um destes:

1. repetir C60 em `alpha=0.675` para espelhar integralmente a dupla de alphas de C58 em segunda
   escala;
2. viabilizar ambiente vetorizado/compilado para controle full-data;
3. criar auditoria C61 combinando C50+C53+C58+C60 para atualizar formalmente o escopo do R3 parcial.
