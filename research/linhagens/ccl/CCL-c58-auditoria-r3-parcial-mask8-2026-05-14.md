---
id: CCL-c58-auditoria-r3-parcial-mask8-2026-05-14
tipo_documento: avaliacao.auditoria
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/resultados/c58_auditoria_r3_parcial_mask8_2026-05-14.md`
> - **digest da origem:** `c3f0140e2a6646c6…`
> - **o original declara:** *"Status: `C58_PROMOVER_R3_PARCIAL_RESTRITO`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: c58_auditoria_r3_parcial_mask8.py

---
# C58: Auditoria de R3 Parcial Restrito para mask8

## Autor

Guilherme Farias Lima

## Status

Auditoria de Promocao

## Nivel de Rigor

R3 parcial restrito para a afirmacao auditada.

Nao e R3 geral.

## Afirmacao Auditada

```txt
mask8 tem informacao operacional controlada positiva em dois alphas.
```

## Escopo Aprovado

A afirmacao aprovada e restrita:

> Em `N=300M`, para classes locais de gaps e no desenho amostrado com 20 seeds, `mask8` apresenta
> `B_excesso > 0` e `B_excesso/q > 0` em `alpha=0.675` e `alpha=0.70`, vencendo controles negativos
> globais e pareados por `spoke`.

## Afirmacoes Nao Aprovadas

C58 nao aprova:

- lei geral dos gaps;
- resultado full-data;
- resultado assintotico;
- causalidade estrutural forte;
- vantagem estrutural do horizonte `10`;
- previsao deterministica de primos.

## Entradas da Auditoria

- `C50`: controle negativo em `alpha=0.675`;
- `C53`: aplicacao C57 em `alpha=0.70`;
- `C56`: validacao da metrica `B_excesso`;
- `C57`: protocolo padrao para assinaturas controladas.

## Validacao Computacional

- Script: `codigos/c58_auditoria_r3_parcial_mask8.py`
- Comando:

```bash
python3 -B obsidian/brain/pesquisas/coordenadas_primoriais/codigos/c58_auditoria_r3_parcial_mask8.py > /tmp/c58_auditoria_r3_parcial_mask8.json
```

- Resultado salvo:
  `resultados/c58_auditoria_r3_parcial_mask8_2026-05-14.json`
- Status: `C58_PROMOVER_R3_PARCIAL_RESTRITO`

## Checks de Promocao

| Check | Status |
|---|---|
| dois alphas distintos | passou |
| mesmo limite `N=300M` | passou |
| ground truth passou nos dois testes | passou |
| 20 seeds nos dois testes | passou |
| controle pareado vencido em todos os casos | passou |
| `B_excesso > 0` em todos os casos | passou |
| `B_excesso/q > 0` em todos os casos | passou |
| `H_massa` e `H_residuo` presentes | passou |
| horizonte majoritariamente massa nos dois alphas | passou |
| metrica C56 validada | passou |
| protocolo C57 validado | passou |

## Resultado Auditado

| alpha | horizonte | `B_excesso` | `B_excesso/q` | vence controle maximo |
|---:|---:|---:|---:|---|
| 0.675 | 5 | 1.563403 | 0.001116717 | sim |
| 0.675 | 10 | 1.565478 | 0.001118199 | sim |
| 0.70 | 5 | 1.580180 | 0.001090531 | sim |
| 0.70 | 10 | 1.582122 | 0.001091871 | sim |

## Decomposicao de Horizonte

| alpha | `H_real` | `H_massa` | `H_residuo` | massa |
|---:|---:|---:|---:|---:|
| 0.675 | 0.045089 | 0.043014 | 0.002075 | 95.40% |
| 0.70 | 0.044814 | 0.042872 | 0.001942 | 95.67% |

Leitura: a positividade de `B_excesso` se reproduz em dois alphas. A vantagem do horizonte `10`
continua majoritariamente explicada por massa estatistica, portanto nao entra como mecanismo central.

## Decisao

Promover para:

```txt
R3 parcial restrito
```

Afirmacao promovida:

```txt
mask8 tem informacao operacional controlada positiva em dois alphas,
no desenho amostrado N=300M com controle pareado por spoke.
```

## Red Team

**Possivel contraexemplo:** controle full-data pode alterar a magnitude ou reduzir `B_excesso`.

**Risco de artefato:** medio para magnitude exata, por causa da amostragem. Baixo para a positividade
no desenho testado, pois a assinatura vence o maximo dos controles em dois alphas.

**Risco de benchmark injusto:** mitigado pelo protocolo C57 e pela separacao `H_massa/H_residuo`.

**Metrica mede o avanco real?** Parcial. Mede informacao operacional controlada fora da amostra,
nao informacao mutua exata nem prova geral dos gaps.

**Conclusao do Red Team:** a promocao e aceitavel apenas com escopo restrito. Qualquer formulacao
mais ampla deve permanecer R2.

## Bloqueios Para R3 Mais Forte

Ainda falta:

- controle full-data;
- segunda escala;
- metodo alternativo confirmando `B_excesso > 0`;
- verificacao externa/literatura para enquadrar originalidade.

## Proximo Passo

Duas rotas:

1. **C59:** escrever uma sintese publicavel curta do resultado R3 parcial restrito.
2. **C54:** buscar caminho tecnico para controle full-data, exigindo ambiente vetorizado ou compilado.
