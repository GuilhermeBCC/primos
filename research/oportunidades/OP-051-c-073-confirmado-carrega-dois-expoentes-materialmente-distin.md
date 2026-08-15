---
id: OP-051
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-024
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-051 — C-073 confirmado carrega dois expoentes materialmente distintos: REGISTRY diz O(N^-1.5) e a propria P-008 aprovada pelo red team diz O(N^-1.44)

## Oportunidade

`C-073` esta registrado com dois expoentes materialmente distintos para a mesma medicao:
`obsidian/brain/REGISTRY.md` linha 204 diz *"sub-exponencial rapida $O(N^{-1.5})$"*, e
`obsidian/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/PROPOSTA.md`
— o artefato **APROVADA PELO RED TEAM** que o proprio REGISTRY aponta como base do claim —
diz, na secao que descreve a correcao imposta pelo red team, *"lei de potencia
$O(N^{-1.44})$"*, com *"o expoente assintotico converge para $lpha pprox 1.44$"*.

## Por que vale

`C-073` e um claim **confirmado** (verde), citado como precedente vinculante: foi ele que, no
portao de precedencia de T-024, impediu que `01_topologia_p_adica_kummer.md` fosse lido como
material inedito. Um precedente que fecha porta para outros trabalhos precisa de um numero so.
A divergencia e de 4%, pequena em magnitude e grande em consequencia: `-1.5` e valor redondo
com cheiro de arredondamento, `-1.44` e o resultado do ajuste que o red team obrigou. Nao
fazer custa a rastreabilidade justamente do claim que serve de barreira de originalidade — e
qualquer preprint que cite `C-073` tera de escolher um dos dois sem saber qual e o medido.

Achado em revisao critica de T-024, ao conferir o portao de precedencia contra as fontes; o
executor citou os dois numeros corretamente, cada um da sua fonte, e nao comparou um com o
outro.

## Custo estimado

Baixo. O script esta nomeado no proprio REGISTRY (`25_densidade_nula_3d.py`, 302.621 elementos
em N=120): rodar o ajuste e ler o expoente resolve qual dos dois e a medicao e qual e a copia
degradada. O que a torna cara e so a decisao editorial: corrigir o REGISTRY e escrita em
`obsidian/`, que nenhum papel do fluxo pode fazer — precisa do dono.

## Critério de morte

Reexecutar o ajuste de `25_densidade_nula_3d.py` e obter expoente cujo intervalo cubra **os
dois** valores (`-1.44` e `-1.5`) dentro da incerteza declarada. Nesse caso nao ha divergencia
material: os dois registros descrevem o mesmo ajuste com arredondamentos diferentes, e o
achado morre como questao de estilo de citacao.

## Busca de duplicata

Buscado em `research/oportunidades/` por `C-073` e por `expoente`: nenhuma ocorrencia.
`OP-031` (C-108) e `OP-033` (C-013) sao da mesma familia — numero do REGISTRY que nao bate com
a propria base — mas de outros claims. `OP-034` conta retratacoes, nao expoentes. Nenhuma
duplicata.

## Decisão

**Consertada em 2026-08-15, rodando o script que a própria linha cita.** Não arbitrei entre
os dois documentos: medi.

`obsidian/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/experiments/25_densidade_nula_3d.py`
— o `25_densidade_nula_3d.py` nomeado na célula de Evidência do `REGISTRY` — executado hoje,
302.621 elementos em `N=120`:

```
N= 10 | Elementos:     286 | Densidade Squarefree: 0.416084
N=120 | Elementos:  302621 | Densidade Squarefree: 0.015343

Expoente de decaimento polinomial: alpha ~ 1.4359
Status: PASSOU (Convergência a zero e caráter sub-exponencial validados)
```

| campo | `REGISTRY` dizia | `P-008` diz | **medido hoje** |
|---|---|---|---|
| expoente | `O(N^-1.5)` | `O(N^-1.44)` | **α ≈ 1.4359** |
| densidade final | `1.5%` | `1.53%` | **1.5343%** |
| elementos em N=120 | 302.621 | 302.621 | 302.621 ✓ |
| densidade inicial | 41.6% | 41.6% | 41.6084% ✓ |

**`1.5` não é arredondamento de `1.4359`** — este arredonda para `1.4`. Os dois números são
materialmente distintos, como a oportunidade afirmava, e o `REGISTRY` estava com o errado.

A `P-008` explica de onde veio o valor certo: o red team **impôs** a troca, *"o que obrigou a
suavização do claim original de 'taxa puramente exponencial' para 'decaimento rápido
sub-exponencial governado por lei de potência O(N^-1.44)'"* (`PROPOSTA.md:34`). O `REGISTRY`
carregava um expoente que nem era o original nem o corrigido.

## O que foi corrigido, e o que ficou de propósito

O valor havia **propagado para cinco documentos**. Corrigi dois:

| documento | ação | por quê |
|---|---|---|
| `obsidian/brain/REGISTRY.md:204` | **corrigido** | é a fonte do claim |
| `research/evidencias/brain/C-073/evidencia.md` | **corrigido** | dossiê em fase `preparada` que **transcreve** a linha; transcrição acompanha a fonte |
| `obsidian/labs/crivagem_kummer_altas_dimensoes/LOG_PESQUISA.md:23` | **intocado** | legado, e legado errado é o estado normal antes de `migrada` |
| `obsidian/labs/crivagem_kummer_altas_dimensoes/pesquisa/estado.md:20` | **intocado** | idem |
| `research/linhagens/kum/KUM-log-pesquisa.md:43` | **intocado, e não pode ser tocado** | é cópia **verbatim** do legado acima, e a invariante `dest.endsWith(orig)` é o que torna a transcrição verificável. Corrigi-lo isoladamente quebraria a única garantia que ele oferece |

Os três intocados continuam dizendo `O(N^-1.5)`. Isso **não é defeito pendente**: é a fase
`preparada` funcionando — o legado permanece como estava, e a superfície canônica é que
carrega o valor medido. Quem for classificar `KUM-log-pesquisa.md` na fase `migrada` decide
então o que fazer com a menção.

84 entidades recertificadas (`recertificar.js`).
