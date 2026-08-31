---
id: CCL-c57-protocolo-assinaturas-controladas-2026-05-14
tipo_documento: estudo.protocolo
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c57_protocolo_assinaturas_controladas_2026-05-14.md`
> - **digest da origem:** `f144789ac8948cbd…`
> - **o original declara:** *"Status: `C57_PROTOCOLO_ASSINATURAS_CONTROLADAS_OK`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `metodo`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c57_protocolo_assinaturas_controladas.py

---
# C57: Protocolo Padrao para Assinaturas Operacionais Controladas

## Autor

Guilherme Farias Lima

## Status

Protocolo Metodologico

## Nivel de Rigor

R3 como protocolo interno de avaliacao, pois deriva das definicoes formais de C56 e das regras de
controle ja validadas no projeto.

R2 para qualquer assinatura nova ate que passe pelo protocolo.

## Objetivo

Definir um protocolo padrao para avaliar futuras assinaturas primoriais usando:

```txt
B_excesso
B_excesso/custo
H_massa
H_residuo
```

O objetivo e evitar confundir:

- informacao real da assinatura;
- cardinalidade/marginais preservadas;
- massa estatistica de treino;
- vantagem operacional de horizonte.

## Validacao Computacional

- Script: `codigos/c57_protocolo_assinaturas_controladas.py`
- Comando:

```bash
python3 -B obsidian/brain/pesquisas/coordenadas_primoriais/codigos/c57_protocolo_assinaturas_controladas.py > /tmp/c57_protocolo_assinaturas_controladas.json
```

- Resultado salvo:
  `resultados/c57_protocolo_assinaturas_controladas_2026-05-14.json`
- Status: `C57_PROTOCOLO_ASSINATURAS_CONTROLADAS_OK`

Checks:

| Check | Status |
|---|---|
| 10 passos definidos | passou |
| regras de decisao definidas | passou |
| exige 20 seeds para controles aleatorios | passou |
| exige `B_excesso` | passou |
| exige `B_excesso/custo` | passou |
| exige `H_massa` e `H_residuo` quando houver horizonte | passou |
| inclui conclusoes proibidas sem evidencia extra | passou |

## Protocolo

### P1 -- Definir alvo e desenho

Obrigatorio registrar:

- alvo `Y`;
- desenho de treino/teste;
- janelas usadas;
- modelo/suavizacao;
- se o teste e full-data ou amostrado.

Sem isso, o resultado nao e comparavel.

### P2 -- Definir baseline estrutural

Obrigatorio registrar:

- nome do baseline;
- features do baseline;
- motivo do baseline.

Para a rota atual, o baseline natural e:

```txt
spoke_only
```

pois ele representa a roda classica sem a assinatura parcial.

### P3 -- Definir assinatura real

Obrigatorio registrar:

- nome da assinatura;
- features usadas;
- custo da assinatura;
- unidade de custo.

Exemplos de custo:

- `q_count`;
- numero de estados distintos;
- numero de bits da mascara;
- registros de treino usados;
- tempo/memoria, se o objetivo for operacional.

Para assinaturas de hiperplanos, o custo primario deve ser:

```txt
q_count = numero de primos q ativos
```

### P4 -- Definir controles negativos

Obrigatorio registrar:

- familia do controle;
- marginais preservadas;
- associacao quebrada;
- numero de seeds.

Regra:

```txt
controles aleatorios exigem pelo menos 20 seeds
```

Controle padrao atual:

```txt
shuffle pareado por spoke
```

porque preserva `mask8 | spoke` e quebra a associacao da assinatura com o alvo.

### P5 -- Medir log-loss fora da amostra

Obrigatorio medir:

```txt
L_baseline
L_assinatura
L_controle_por_seed
```

Todos no mesmo desenho de treino/teste.

### P6 -- Calcular informacao operacional controlada

Obrigatorio calcular:

```txt
B_raw = L_baseline - L_assinatura
B_ctrl = L_baseline - mean(L_controle_por_seed)
B_excesso = B_raw - B_ctrl
B_excesso_por_custo = B_excesso / custo
```

Forma equivalente:

```txt
B_excesso = mean(L_controle_por_seed) - L_assinatura
```

### P7 -- Decompor horizonte ou massa estatistica

Quando houver comparacao de horizontes, obrigatorio calcular:

```txt
H_real = L_assinatura_curto - L_assinatura_longo
H_massa = mean(L_controle_curto - L_controle_longo)
H_residuo = H_real - H_massa
```

Regra interpretativa:

```txt
H_massa nao e informacao estrutural da assinatura.
```

### P8 -- Aplicar criterios de decisao

Minimo para sinal positivo exploratorio:

```txt
B_excesso > 0
B_excesso_por_custo > 0
assinatura real vence controle medio
ground truth passou
limitacoes documentadas
```

Mais forte:

```txt
assinatura real vence o maximo dos controles
controle alternativo ou fold alternativo tambem passa
Red Team documentado
```

### P9 -- Classificar rigor

Regras:

- R1: teste exploratorio simples;
- R2: sinal positivo com controles e LOG;
- R2 forte: vence controle maximo, folds/controle alternativo e Red Team;
- R3 parcial: reproduzido em outro alpha/escala ou full-data;
- R4: exigiria prova robusta, reproducao ampla e comparacao externa.

### P10 -- Registrar reproducibilidade

Obrigatorio registrar:

- script;
- comando;
- JSON bruto;
- documento interpretativo;
- entrada no `LOG_PESQUISA.md`.

Sem isso, o resultado permanece exploratorio.

## Regras de Decisao

### R2 Exploratorio Positivo

Exige:

- ground truth OK;
- pelo menos 20 seeds para controles aleatorios;
- `B_excesso > 0`;
- `B_excesso/custo > 0`;
- assinatura real vence controle medio;
- limitacoes documentadas.

### R2 Forte

Exige R2 exploratorio e:

- assinatura real vence o maximo dos controles;
- fold alternativo ou controle alternativo;
- Red Team documentado.

### R3 Parcial

Exige R2 forte e pelo menos um:

- reproducao em segundo alpha;
- reproducao em segunda escala;
- controle full-data;
- metodo alternativo que confirme a mesma conclusao.

### Nao Promover Se

Nao promover se:

- `B_excesso <= 0`;
- controle reproduz o ganho da assinatura;
- ground truth falha;
- controle aleatorio usa apenas uma seed;
- ganho de horizonte e reportado como ganho da assinatura sem `H_massa`.

## Tabelas Obrigatorias

Cada nova assinatura deve reportar:

| Tabela | Conteudo |
|---|---|
| perdas | `L_baseline`, `L_assinatura`, `L_controle` |
| bits | `B_raw`, `B_ctrl`, `B_excesso` |
| eficiencia | `B_excesso/custo` |
| controle | media, desvio, min, max por seed |
| horizonte | `H_real`, `H_massa`, `H_residuo`, se aplicavel |

## Conclusoes Proibidas Sem Evidencia Extra

Nao concluir sem nova evidencia:

- lei geral dos gaps;
- causalidade estrutural forte;
- previsao deterministica de primos;
- horizonte temporal como mecanismo central sem decomposicao `H_massa`;
- originalidade matematica sem verificacao de referencias.

## Aplicacao ao Resultado Atual

Para `mask8`, C50-C56 satisfazem:

- baseline: `spoke_only`;
- assinatura: `mask8`;
- controle: shuffle pareado por `spoke`;
- custo: `q_count = 1400`;
- `B_excesso > 0`;
- `B_excesso/q_count > 0`;
- `H_massa` separado de `H_residuo`;
- Red Team com 20 seeds.

Status atual:

```txt
R2 forte / candidato a R3 parcial
```

Ainda falta para R3 parcial:

- repetir em `alpha=0.70`;
- ou repetir em outra escala;
- ou executar controle full-data.

## Proximo Passo

C53 deve aplicar este protocolo em `alpha=0.70`, reutilizando:

```txt
B_excesso
B_excesso/q_count
H_massa
H_residuo
```

Isso testa se a conclusao de C55/C56 persiste no regime em que a fronteira `5` vs `10` quase empata.
