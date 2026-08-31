---
id: CCL-c65-full-data-agregado-200m-2026-05-14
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c65_full_data_agregado_200m_2026-05-14.md`
> - **digest da origem:** `2f61930e3beddd1c…`
> - **o original declara:** *"Status: `C65_FULL_DATA_AGREGADO_200M_OK`"*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c65_full_data_agregado_200m.py

---
# C65 — Prototipo Full-Data Agregado em `N=200M`

## Autor

Guilherme Farias Lima

## Status

Resultado Experimental / Viabilizacao Tecnica.

## Nivel de Rigor

R2 tecnico para viabilidade full-data agregada.

Nao promove R3 geral, pois o controle full-data aleatorio com 20 seeds ainda nao foi implementado.

## Objetivo

Atacar o bloqueio full-data sem depender de `numpy`, compilador C/C++ ou runtime JS.

O gargalo anterior era avaliar modelos por registro e por seed. C65 troca isso por agregacao exata:

```txt
janela x estado x classe_de_gap
```

Assim, a avaliacao percorre contagens agregadas, nao todos os registros repetidamente.

## Hipotese

Se o bloqueio full-data era principalmente computacional, entao uma representacao agregada deve
permitir avaliar todos os gaps de `N=200M` em Python puro.

Se o sinal de `mask8` sobreviver fora da amostra full-data, entao `B_excesso` deve continuar positivo
contra um controle local esperado que preserva `mask8 | janela, spoke`.

## Controle Usado

Controle:

```txt
controle deterministico esperado preservando mask8 | janela, spoke
```

Ele nao e o mesmo que o controle aleatorio com 20 seeds exigido por C57. E um passo intermediario:
preserva as marginais locais em agregados e calcula o controle esperado com contagens fracionarias.

## Configuracao

| parametro | valor |
|---|---:|
| limite | `N=200M` |
| ground truth | `pi(200M)=11078937` |
| gaps usados | `11078926` |
| alphas | `0.675`, `0.70` |
| horizontes | `5`, `10` |
| janelas de teste | `10..19` |
| baseline | `spoke_only` |
| assinatura | `mask8` |
| controle | esperado local `mask8 | janela, spoke` |
| amostragem | nenhuma |

## Validacao Computacional

- Arquivo: `codigos/c65_full_data_agregado_200m.py`
- Resultado JSON: `resultados/c65_full_data_agregado_200m_2026-05-14.json`
- Comando:

```bash
python3 -B obsidian/brain/pesquisas/coordenadas_primoriais/codigos/c65_full_data_agregado_200m.py > /tmp/c65_full_data_agregado_200m.json
```

- Status: `C65_FULL_DATA_AGREGADO_200M_OK`

Checks:

| check | status |
|---|---|
| `pi_200m_reference_ok` | passou |
| dois alphas presentes | passou |
| todos resultados por alpha OK | passou |
| full-data usado | passou |
| `B_excesso` esperado positivo | passou |

## Resultado Principal

| alpha | horizonte | q_count | `L_spoke` | `L_mask8` | `L_ctrl_esperado` | `B_raw` | `B_ctrl` | `B_excesso` | `B_excesso/q` |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 0.675 | 5 | 1178 | 3.610689 | 2.034147 | 3.614817 | 1.576542 | -0.004128 | 1.580670 | 0.001341825 |
| 0.675 | 10 | 1178 | 3.611587 | 2.040476 | 3.613647 | 1.571111 | -0.002060 | 1.573171 | 0.001335459 |
| 0.70 | 5 | 1217 | 3.610689 | 2.016615 | 3.614795 | 1.594074 | -0.004105 | 1.598179 | 0.001313212 |
| 0.70 | 10 | 1217 | 3.611587 | 2.022030 | 3.613627 | 1.589557 | -0.002040 | 1.591597 | 0.001307803 |

## Observacao Sobre Horizonte

No full-data agregado, o horizonte `10` ficou ligeiramente pior que o horizonte `5` para `mask8`:

| alpha | `H_real = L5-L10` | leitura |
|---:|---:|---|
| 0.675 | -0.006329 | horizonte 10 pior |
| 0.70 | -0.005415 | horizonte 10 pior |

Isso reforca a conclusao anterior:

```txt
horizonte e parametro operacional/local, nao mecanismo estrutural central.
```

O nucleo da evidencia continua sendo `B_excesso > 0` para a assinatura.

## Resultado Tecnico

C65 remove parcialmente o bloqueio full-data:

```txt
E possivel avaliar todos os gaps de N=200M em Python puro usando agregacao por janela, estado e classe.
```

O bloqueio remanescente nao e mais a avaliacao full-data real. Agora ele e mais especifico:

```txt
implementar controle aleatorio full-data com 20 seeds em agregados,
ou validar que o controle esperado local e substituto aceitavel para uma pergunta especifica.
```

## Red Team

**Possivel contraexemplo:** o controle aleatorio full-data com 20 seeds pode divergir do controle
esperado local por causa da nao linearidade do log-loss.

**Risco de artefato:** medio. O uso full-data reduz artefato de amostragem, mas o controle esperado
usa contagens fracionarias e nao sementes aleatorias.

**Risco de benchmark injusto:** baixo para a avaliacao real full-data; medio para a comparacao com
controle esperado ate a versao aleatoria ser implementada.

**Metrica mede o avanco real?** Parcial. Mede log-loss full-data fora da amostra contra controle
esperado local, nao contra 20 seeds full-data.

**Conclusao:** resultado tecnico promissor; nao promover para R3 geral.

## Limitacoes

- Executado apenas em `N=200M`.
- Controle aleatorio full-data com 20 seeds ainda nao implementado.
- Controle esperado usa contagens fracionarias.
- Nao ha `numpy`/compilador no ambiente.
- Nao prova lei geral dos gaps.

## Proximo Passo

C66 deve implementar uma versao full-data com controle aleatorio agregado por seeds.

Opcoes:

1. aproximar o shuffle full-data por amostragem hipergeometrica agregada;
2. usar controle esperado como baseline deterministico e auditar sua proximidade contra seeds em escala
   menor;
3. escalar o mesmo agregador para `N=300M` antes de implementar seeds.
