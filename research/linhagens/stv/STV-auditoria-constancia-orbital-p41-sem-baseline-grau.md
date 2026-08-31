---
id: STV-auditoria-constancia-orbital-p41-sem-baseline-grau
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **`criado_em`/`atualizado_em` datam esta preparação, não a origem legada** — a datação original, se existir, está no corpo verbatim abaixo (ou no bloco `o original declara`, quando reconhecida).
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_constancia_orbital_p41_sem_baseline_grau7_v1.md`
> - **digest da origem:** `645770217067d14a…`
> - **o original declara:** *"Status: Resultado experimental local"* · *"Nivel de Rigor: R2 computacional local"* · *"Status: `PASSOU`."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_constancia_orbital_p41_sem_baseline_grau7.py

---
# Auditoria de constancia orbital em p=41 para sem-baseline do grau 7

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R2 computacional local

## Resumo

A S1-296 reproduziu o residuo `24 mod 36` dos representantes sem-baseline em
`p=41`. Esta auditoria testa a fragilidade restante: a possibilidade de que
algum membro da orbita tenha valor diferente do representante em `p=41`,
invalidando o uso do tamanho orbital como multiplicidade.

## Hipotese

Se a falha `p=41` for artefato de constancia orbital, entao ao recomputar todos
os membros das `35` orbitas sem-baseline algum membro tera valor diferente do
representante salvo.

## Predicao

O teste deve:

- reconstruir as `35` orbitas sem-baseline;
- gerar todos os membros sob `S4` e troca global;
- recomputar o valor de cada membro em `p=41`;
- verificar constancia por classe;
- reproduzir o residuo ponderado `24 mod 36` se todas as classes forem
  constantes.

## Criterio de Sucesso

A auditoria passa se todas as orbitas tiverem tamanho esperado, valor constante
por membro e residuo ponderado total `24 mod 36`.

## Criterio de Fracasso

Falhar se algum membro divergir do representante, se algum tamanho orbital
divergir do CSV, ou se o residuo ponderado nao for reproduzido.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_constancia_orbital_p41_sem_baseline_grau7.py`
- Entrada: CSVs `diagnostico_setimas_tamanho{48,24,12,8}_c4_gamma.csv`
- Saida: `resultados/auditoria_constancia_orbital_p41_sem_baseline_grau7.txt` e
  `resultados/constancia_orbital_p41_sem_baseline_grau7.csv`
- Status: `PASSOU`.

## Resultado da Auditoria

A auditoria recomputou todos os membros orbitais das `35` classes
`SEM_AJUSTE_BASELINE` em `p=41`:

- `membros_orbitais_total=1056`;
- `pattern_count=16327`;
- `unique_masks_avaliados=1056`;
- `orbit_size_mismatches=[]`;
- `csv_mismatches=[]`;
- `constancia_failures=[]`;
- `weighted_total_p41=8448`;
- `weighted_residue_mod36=24`.

Conclusao conservadora: a falha `p=41` nao e erro de constancia orbital. O
residuo `24 mod 36` e reproduzido apos avaliar todos os membros das orbitas
sem-baseline. O proximo teste deve verificar se o residuo de grau `7` cancela
com a cauda de grau `8+`.

## Red Team

- Risco remanescente: mesmo constancia orbital em `p=41` nao prova formula
  geral.
- Risco de escopo: audita apenas sem-baseline e apenas `p=41`.
- Conclusao: a falha deve ser tratada como corte real do subtotal de grau `7`
  no nivel auditado. `X_k`, `W_3` e subtotal setimo continuam bloqueados ate
  teste de cancelamento com grau `8+`.
