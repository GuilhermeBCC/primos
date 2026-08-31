---
id: STV-diagnostico-setimas-tamanho24-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/diagnostico_setimas_tamanho24_c4_gamma_v1.md`
> - **digest da origem:** `73e47534071e5fe0…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: diagnostico_setimas_tamanho24_c4_gamma.py

---
# Diagnostico das orbitas setimas de tamanho 24

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R1/R2 computacional local

## Resumo

Esta nota diagnostica as orbitas de tamanho `24` da classificacao de grau
`7`. Ela segue o mesmo protocolo usado em S1-288 para o tamanho `48`: valores
em `p=13,17,29,37,41,53`, familias baseline conservadoras, holdout em `p=53`
e teste de divisibilidade por `p-5`.

## Resultado da Auditoria

A auditoria passou como diagnostico local:

- `orbitas_tamanho24=36`;
- `familias_por_vetor_treino=9`;
- `24/36` orbitas encaixaram em familias baseline conservadoras com holdout
  `p=53`;
- `12/36` orbitas ficaram `SEM_AJUSTE_BASELINE`;
- `holdout_failures=[]`;
- `23/36` orbitas falharam divisibilidade por `p-5` em todos os seis primos.

O resultado reforca a conclusao de S1-288: o fator `p-5` nao e propriedade
orbital geral nas camadas setimas grandes. Ele deve ser tratado como
cancelamento agregado/local ate prova em contrario.

## Hipotese

Se a falha orbital do fator `p-5` observada em tamanho `48` e compensada por
outros tamanhos, entao as orbitas de tamanho `24` devem mostrar um perfil
distinto de familias baseline e residuos modulo `p-5`.

## Predicao

A auditoria deve:

- avaliar todas as orbitas setimas de tamanho `24`;
- testar as familias baseline ja usadas em graus anteriores;
- registrar `SEM_AJUSTE_BASELINE`;
- medir quais orbitas falham divisibilidade por `p-5` em todos os seis
  primos auditados.

## Criterio de Sucesso

O teste passa se todas as orbitas de tamanho `24` forem avaliadas, se qualquer
familia detectada no treino passar no holdout `p=53`, e se as orbitas sem
baseline forem registradas sem interpolacao.

## Criterio de Fracasso

Falhar se a contagem de orbitas tamanho `24` discordar da classificacao
S1-287, se houver falha de holdout em uma familia baseline, ou se uma familia
nova for promovida sem red team.

## Validacao Computacional

- Arquivo: `validacoes/diagnostico_setimas_tamanho24_c4_gamma.py`
- Entrada: `resultados/classificacao_setima_c4_gamma.csv`
- Saida: `resultados/auditoria_diagnostico_setimas_tamanho24_c4_gamma.txt` e
  `resultados/diagnostico_setimas_tamanho24_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: baseline parcial; sem `X_k` ou `W_3`.

## Red Team

- Contraexemplo simples: familia que bate no treino e falha no holdout.
- Risco de artefato: familias baseline incompletas podem inflar
  `SEM_AJUSTE_BASELINE`.
- Risco semantico: o fator `p-5` pode ser cancelamento agregado entre
  tamanhos, nao propriedade orbital.
- Conclusao: manter `X_k` e `W_3` bloqueados.

## Proximo Passo

Diagnosticar as orbitas setimas de tamanho `12`; depois, avaliar se os blocos
menores `8/12` explicam parte das falhas de `p-5` dos tamanhos `48/24`.
