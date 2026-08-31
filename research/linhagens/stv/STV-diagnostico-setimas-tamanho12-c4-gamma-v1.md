---
id: STV-diagnostico-setimas-tamanho12-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho12_c4_gamma_v1.md`
> - **digest da origem:** `da36c2cea3b66bc5…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: diagnostico_setimas_tamanho12_c4_gamma.py

---
# Diagnostico das orbitas setimas de tamanho 12

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R1/R2 computacional local

## Resumo

Esta nota diagnostica as `18` orbitas de tamanho `12` da classificacao de
grau `7`, usando o mesmo protocolo dos tamanhos `48` e `24`: familias
baseline conservadoras, holdout em `p=53`, registro de `SEM_AJUSTE_BASELINE`
e teste de divisibilidade por `p-5`.

## Resultado da Auditoria

A auditoria passou como diagnostico local:

- `orbitas_tamanho12=18`;
- `familias_por_vetor_treino=6`;
- `12/18` orbitas encaixaram em familias baseline conservadoras com holdout
  `p=53`;
- `6/18` orbitas ficaram `SEM_AJUSTE_BASELINE`;
- `holdout_failures=[]`;
- `12/18` orbitas falharam divisibilidade por `p-5` em todos os seis primos.

O padrao e consistente com os tamanhos `48` e `24`: baseline parcial e fator
`p-5` nao orbital geral.

## Hipotese

Se os tamanhos menores carregam parte do cancelamento agregado que preserva
`p-5` em `R_ge7`, entao o bloco tamanho `12` deve apresentar perfil de
divisibilidade por `p-5` diferente dos tamanhos `48/24`.

## Predicao

A auditoria deve avaliar todos os representantes de tamanho `12` em
`p=13,17,29,37,41,53`, registrar familias baseline com holdout e manter
qualquer orbita sem ajuste como diagnostico, sem promover `X_k` ou `W_3`.

## Criterio de Sucesso

O teste passa se as `18` orbitas forem avaliadas, se todo ajuste baseline
passar no holdout `p=53`, e se as orbitas sem baseline forem registradas sem
interpolacao.

## Criterio de Fracasso

Falhar se a contagem de orbitas tamanho `12` discordar da classificacao
S1-287, se houver falha de holdout, ou se uma familia nova for promovida sem
red team.

## Validacao Computacional

- Arquivo: `validacoes/diagnostico_setimas_tamanho12_c4_gamma.py`
- Entrada: `resultados/classificacao_setima_c4_gamma.csv`
- Saida: `resultados/auditoria_diagnostico_setimas_tamanho12_c4_gamma.txt` e
  `resultados/diagnostico_setimas_tamanho12_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: baseline parcial; sem `X_k` ou `W_3`.

## Red Team

- Contraexemplo simples: familia que bate no treino e falha no holdout.
- Risco de artefato: baseline incompleto pode inflar `SEM_AJUSTE_BASELINE`.
- Risco semantico: fator `p-5` ainda pode ser cancelamento agregado entre
  tamanhos.
- Conclusao: manter `X_k` e `W_3` bloqueados.

## Proximo Passo

Diagnosticar as orbitas setimas de tamanho `8` antes de qualquer subtotal de
grau `7`.
