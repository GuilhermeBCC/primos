---
id: STV-diagnostico-setimas-tamanho48-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho48_c4_gamma_v1.md`
> - **digest da origem:** `a7bb42b31f8cdc2b…`
> - **o original declara:** *"Status: Resultado experimental local"* · *"Nivel de Rigor: R1/R2 computacional local"* · *"Status: `PASSOU`."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: diagnostico_setimas_tamanho48_c4_gamma.py

---
# Diagnostico das orbitas setimas de tamanho 48

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R1/R2 computacional local

## Resumo

Esta nota diagnostica as `48` orbitas de tamanho `48` da classificacao de
grau `7`. O objetivo e testar se essas orbitas seguem familias baseline ja
observadas em graus anteriores ou se exigem uma familia nova, preservando o
fator `p-5` apenas como diagnostico.

## Resultado da Auditoria

A auditoria passou como diagnostico local:

- `orbitas_tamanho48=48`;
- `familias_por_vetor_treino=9`;
- `34/48` orbitas encaixaram em familias baseline conservadoras com holdout
  `p=53`;
- `14/48` orbitas ficaram `SEM_AJUSTE_BASELINE`;
- `holdout_failures=[]`;
- `40/48` orbitas falharam divisibilidade por `p-5` em todos os seis primos.

O diagnostico refuta a leitura forte de que a divisibilidade por `p-5`
observada em `p=13` era automaticamente orbital para tamanho `48`. O fator
`p-5` permanece valido para o agregado `R_ge7` da amostra, mas nao para a
maior parte das orbitas individuais tamanho `48`.

## Hipotese

Se a camada setima ainda e majoritariamente borda combinatoria, entao as
orbitas de tamanho `48` devem encaixar em familias baseline envolvendo
`p-5`, `p,u_p` e combinacoes ja vistas em graus `5` e `6`, com holdout em
`p=53`.

## Predicao

Ao avaliar representantes em `p=13,17,29,37,41,53`, as orbitas devem:

- manter divisibilidade por `p-5` em todos os primos auditados, ou registrar
  excecoes;
- encaixar em alguma familia baseline com holdout, ou permanecer como
  `SEM_AJUSTE_BASELINE`;
- nao produzir claim positivo de `X_k` ou `W_3`.

## Criterio de Sucesso

O teste passa se todas as `48` orbitas forem avaliadas, o holdout for
respeitado para qualquer familia baseline detectada, e as orbitas sem baseline
forem registradas explicitamente.

## Criterio de Fracasso

Falhar se a contagem de orbitas tamanho `48` nao for `48`, se algum ajuste de
treino falhar no holdout, ou se a auditoria tentar promover uma familia
interpolada.

## Validacao Computacional

- Arquivo: `validacoes/diagnostico_setimas_tamanho48_c4_gamma.py`
- Entrada: `resultados/classificacao_setima_c4_gamma.csv`
- Saida: `resultados/auditoria_diagnostico_setimas_tamanho48_c4_gamma.txt` e
  `resultados/diagnostico_setimas_tamanho48_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: baseline parcial; sem `X_k` ou `W_3`.

## Red Team

- Contraexemplo simples: familia que bate no treino e falha no holdout.
- Risco de artefato: alto se forem adicionadas familias demais.
- Risco semantico: divisibilidade por `p-5` em poucos primos nao prova borda
  assintotica.
- Conclusao: manter `X_k` e `W_3` bloqueados; tratar `p-5` como cancelamento
  agregado, nao como fator orbital geral.

## Proximo Passo

Diagnosticar as orbitas setimas de tamanho `24` antes de consolidar qualquer
subtotal de grau `7`. As `14` orbitas sem baseline de tamanho `48` devem ser
preservadas para ajuste posterior somente se os demais tamanhos nao fecharem.
