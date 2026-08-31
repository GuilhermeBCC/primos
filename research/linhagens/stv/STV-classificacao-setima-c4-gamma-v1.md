---
id: STV-classificacao-setima-c4-gamma-v1
tipo_documento: formal.derivacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/classificacao_setima_c4_gamma_v1.md`
> - **digest da origem:** `3d6c27255fc27c80…`
> - **o original declara:** *"Status: Resultado experimental local"* · *"Nivel de Rigor: R1/R2 computacional local"* · *"Status: `PASSOU`."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_classificacao_setima_c4_gamma.py

---
# Classificacao setima de `M4`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R1/R2 computacional local

## Resumo

Esta nota classifica os termos de grau `7` na expansao de `M4` usando a
mesma acao aplicada aos graus anteriores: permutacoes das quatro variaveis por
`S4` e troca global `0<->1`. O objetivo e criar o mapa orbital apos a
reparametrizacao parcial de `R_ge7/(p-5)`, sem promover qualquer formula para
`X_k` ou `W_3`.

## Resultado da Auditoria

A classificacao passou como mapa orbital local:

- `total_setimos=3432`;
- `classes=108`;
- histograma de tamanhos `{8: 6, 12: 18, 24: 36, 48: 48}`;
- `total_ok=True`, `orbit_ok=True`, `value_ok=True`;
- em `p=13`, `108/108` classes tiveram valor divisivel por `p-5`.

A divisibilidade por `p-5` em `p=13` deve ser usada apenas como etiqueta
diagnostica para priorizar orbitas. Ela nao prova que cada formula orbital
tem fator `p-5` em geral.

## Hipotese

Os `binom(14,7)=3432` termos de grau `7` se particionam em orbitas sob `S4`
e troca global `0<->1`, com valores constantes por classe nos primos pequenos
auditados.

## Predicao

A auditoria deve obter:

- exatamente `3432` termos;
- orbitas completas sob a acao do grupo;
- constancia de valor por classe em `p=5,13`;
- histograma de tamanhos orbitais;
- etiqueta diagnostica de divisibilidade por `p-5` em `p=13`.

## Criterio de Sucesso

O teste passa se a contagem total for `3432`, todas as classes coincidirem
com suas orbitas completas e os valores forem constantes dentro de cada
classe em `p=5` e `p=13`.

## Criterio de Fracasso

Falhar se alguma classe nao for uma orbita completa, se a contagem total nao
for `3432`, ou se dois membros da mesma classe tiverem valores diferentes nos
primos auditados.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_classificacao_setima_c4_gamma.py`
- Comando: `python validacoes/auditoria_classificacao_setima_c4_gamma.py`
- Resultado: `resultados/auditoria_classificacao_setima_c4_gamma.txt`
- CSV: `resultados/classificacao_setima_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: `3432` termos de grau `7` particionados em `108` orbitas; todas
  as classes sao orbitas completas e constantes em `p=5,13`.

## Red Team

- Contraexemplo simples: uma classe canonica pode estar menor que a orbita
  real.
- Risco de artefato: constancia em `p=5,13` nao implica formula geral.
- Risco semantico: etiqueta `p-5` em `p=13` nao valida borda assintotica.
- Conclusao: usar apenas como mapa de trabalho; `X_k` e `W_3` continuam
  bloqueados.

## Proximo Passo

Diagnosticar as `48` orbitas de tamanho `48` contra familias baseline e
divisibilidade por `p-5`, mantendo holdout e sem `X_k`/`W_3`.
