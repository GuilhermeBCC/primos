---
id: STV-auditoria-agregados-corrigidos-triviais-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_agregados_corrigidos_triviais_v1.md`
> - **digest da origem:** `808aa1f09c6af83f…`
> - **o original declara:** *"Status: Resultado experimental / Pivot"* · *"Nivel de Rigor: R2 operacional"* · *"Status: `PIVOT`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_agregados_corrigidos_triviais.py

---
# Auditoria de agregados corrigidos por partes triviais

## Autor

Guilherme Farias Lima

## Status

Resultado experimental / Pivot

## Nivel de Rigor

R2 operacional

## Resumo

Esta nota audita a proxima rota desbloqueada depois da falha de `e7+e8` e do produto global. O objetivo e testar se remover explicitamente as contribuicoes triviais `|D4|` e massa all-positive deixa algum residuo nao trivial que sobreviva ao gate `p=61,73,89,97`.

O resultado e negativo para os candidatos globais obvios: remover so `|D4|` falha em `p=97`; remover `|D4|` e a massa all-positive zera por identidade; remover so a massa all-positive resta `-|D4|`, que fecha por conter o fator `p-5`.

## Hipotese

Se a anomalia modular sobreviver a remocao das partes triviais, entao algum agregado corrigido deve fechar modulo `p-5` no gate `61/73/89/97` sem ser uma identidade de dominio.

## Predicao

Os candidatos globais obvios devem cair em uma de tres classes:

1. refutado por `p=97`;
2. tautologico por identidade ponto a ponto;
3. inconclusivo se fechar no gate sem explicacao trivial.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_agregados_corrigidos_triviais.py`
- Resultado: `resultados/auditoria_agregados_corrigidos_triviais.txt`
- Entrada: dados ja auditados de `p=61,73,89,97`
- Status: `PIVOT`

## Resultado

Para `sum_positive = sum_{d>=1} e_d`, a identidade ponto a ponto e:

```txt
sum_positive = 2^14*N_all_positive - |D4|
```

Assim:

- `sum_positive + |D4|` resta a massa all-positive e falha em `p=97`;
- `sum_positive + |D4| - 2^14*N_all_positive` zera por identidade;
- `sum_positive - 2^14*N_all_positive` resta `-|D4|`, que e divisivel por `p-5` por construcao do dominio.

Nenhum desses candidatos fornece residuo aritmetico novo.

## Red Team

**Possivel contraexemplo:** `p=97` refuta o candidato que remove apenas `|D4|`.

**Risco de artefato:** baixo para a classificacao semantica, porque os candidatos sao expressoes algebricas dos resultados ja auditados.

**Metrica mede avanco real?** Sim, para bloquear rotas tautologicas. Nao mede formula nova.

**Explicacao alternativa:** os fechamentos decorrem apenas da decomposicao `produto global = massa all-positive - dominio`.

**Conclusao:** pivotar. A proxima busca deve abandonar agregados globais derivados diretamente de `sum_positive` e procurar estratos ou decomposicoes por grau que nao colapsem para `|D4|`/`c4(Gamma_e)`.

## Limitacoes

Esta auditoria nao testa todos os agregados possiveis. Ela cobre apenas as correcoes globais obvias derivadas de `sum_positive`. Tambem nao valida `X_k`, `W_3` ou qualquer formula de `c_6`.

## Proximo Passo

Abrir uma tarefa para mapear residuos por estratos nao globais, exigindo que cada candidato declare antes:

- qual parte de `|D4|` foi removida;
- qual parte all-positive foi removida;
- por que o restante nao e identidade formal;
- teste no gate `p=61,73,89,97`.
