---
id: STV-auditoria-vetor-dominante-sem-baseline-grau7-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_vetor_dominante_sem_baseline_grau7_v1.md`
> - **digest da origem:** `7221904ff3eaf545…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_vetor_dominante_sem_baseline_grau7.py

---
# Auditoria do vetor dominante sem baseline no grau 7

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R2 computacional local

## Resumo

Esta nota audita o vetor recorrente dominante entre as orbitas setimas
`SEM_AJUSTE_BASELINE`:

```txt
(-48, 312, -912, 2112, -600)
```

Ele apareceu em `11` classes distribuídas por todos os tamanhos orbitais
`48/24/12/8`. A auditoria separa valor por representante, contribuição
ponderada por tamanho da orbita e residuos modulo `p-5`.

## Hipotese

Se o fator `p-5` sobrevive no agregado apesar de falhar por orbita individual,
entao o peso orbital das classes recorrentes pode restaurar a divisibilidade
por `p-5` na contribuição total do vetor.

## Predicao

O teste deve verificar:

- classes que carregam o vetor dominante;
- multiplicidade total ponderada por tamanho orbital;
- residuos de valores individuais modulo `p-5`;
- residuos da contribuição ponderada total modulo `p-5`;
- ajustes exatos conservadores com leave-one-out.

## Criterio de Sucesso

A auditoria passa se identificar corretamente as `11` classes do vetor
dominante, medir a contribuição ponderada e separar ajuste robusto de
interpolação.

## Criterio de Fracasso

Falhar se o vetor dominante nao for encontrado, se a multiplicidade ponderada
discordar dos CSVs, ou se um ajuste interpolado for promovido.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_vetor_dominante_sem_baseline_grau7.py`
- Entrada: CSVs `diagnostico_setimas_tamanho{48,24,12,8}_c4_gamma.csv`
- Saida: `resultados/auditoria_vetor_dominante_sem_baseline_grau7.txt` e
  `resultados/vetor_dominante_sem_baseline_grau7.csv`
- Status: `PASSOU`.

## Resultado da Auditoria

A validacao encontrou as `11` classes esperadas com o vetor dominante:

- distribuicao por tamanho: `{48:1,24:3,12:4,8:3}`;
- peso orbital total: `192`;
- o valor individual falha divisibilidade por `p-5` em `p=41`;
- a contribuicao ponderada por tamanho orbital e divisivel por `p-5` em
  todos os seis primos auditados `13,17,29,37,41,53`;
- o ajuste LOO dos valores normalizados ponderados falhou em `6/6`, portanto
  nenhuma formula foi promovida.

Interpretacao conservadora: ha sinal de cancelamento por multiplicidade
orbital no vetor dominante, mas isso ainda nao prova familia estrutural nem
desbloqueia `X_k` ou `W_3`.

## Red Team

- Contraexemplo simples: divisibilidade ponderada por `p-5` pode vir de
  multiplicidade aritmetica acidental, nao da soma de caracteres.
- Risco de artefato: apenas seis primos.
- Risco semantico: fator ponderado nao prova formula orbital.
- Conclusao: manter `X_k` e `W_3` bloqueados.
