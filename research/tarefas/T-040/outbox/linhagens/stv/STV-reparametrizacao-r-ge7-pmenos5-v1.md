---
id: STV-reparametrizacao-r-ge7-pmenos5-v1
tipo_documento: avaliacao.auditoria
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/reparametrizacao_R_ge7_pmenos5_v1.md`
> - **digest da origem:** `0e10614dea0aab16…`
> - **o original declara:** *"Status: Resultado experimental local"* · *"Nivel de Rigor: R1/R2 computacional local"* · *"Status: borda parcial detectada; sem formula simples promovida"*

---
# Reparametrizacao de R_ge7/(p-5)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R1/R2 computacional local

## Resumo

S1-285 detectou que o residuo pos-sextico `R_ge7` e divisivel por `p-5` nos
seis primos auditados. Esta nota testa a reparametrizacao

```txt
E7(p) = R_ge7 / (8*(p-5))
```

porque, depois de remover `p-5`, o gcd remanescente observado e `8`.

## Resultado da Auditoria

A auditoria indica `borda parcial`:

- `R_ge7` e divisivel por `p-5` nos seis pontos auditados;
- `R_ge7/(p-5)` tem gcd `8`;
- `E7=R_ge7/(8(p-5))` tem gcd `1`;
- `(p-5)^2` nao divide todos os residuos;
- a base `quadratica_sem_u2 = [1,p,u,p^2,pu]` falha em todos os seis
  leave-one-out;
- a base `quadratica_total = [1,p,u,p^2,pu,u^2]` interpola os seis pontos,
  mas nao tem grau de liberdade para teste preditivo e nao deve ser promovida.

Conclusao operacional: nao ha subtracao simples em `p,u_p` justificada por
esta amostra. A proxima tarefa deve classificar o grau `7` por orbitas ou
ampliar holdout apenas se a classificacao exigir.

## Hipotese

Se `p-5` e uma borda combinatoria real do residuo `R_ge7`, entao a
normalizacao `E7=R_ge7/(8(p-5))` deve apresentar uma forma mais simples em
`p,u_p`, ou pelo menos falhar de modo claro em ajustes de baixa complexidade.

## Predicao

A auditoria deve:

1. confirmar divisibilidade por `p-5`;
2. refutar ou apoiar divisibilidade por `(p-5)^2`;
3. testar ajustes exatos com leave-one-out em bases pequenas;
4. marcar como sobreajuste qualquer base com graus de liberdade insuficientes.

## Criterio de Sucesso

O gate passa se a auditoria separar uma das conclusoes:

- `borda explicada`: uma formula simples passa em leave-one-out;
- `borda parcial`: `p-5` divide, mas o residuo normalizado nao fecha em baixa
  complexidade;
- `artefato`: a divisibilidade falha quando a amostra for ampliada.

## Criterio de Morte da Hipotese

Abandonar a interpretacao de borda combinatoria se `p-5` falhar em novo
holdout ou se `E7` so puder ser ajustado por interpolacao sem poder preditivo.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_reparametrizacao_R_ge7_pmenos5.py`
- Entrada: `resultados/fatores_finos_R_ge7.csv`
- Saida: `resultados/auditoria_reparametrizacao_R_ge7_pmenos5.txt` e
  `resultados/reparametrizacao_R_ge7_pmenos5.csv`
- Resultado: `PASSOU`
- Status: borda parcial detectada; sem formula simples promovida

## Red Team

- Contraexemplo simples: com seis pontos, uma formula de dimensao alta pode
  interpolar sem significado.
- Risco de artefato: alto para qualquer ajuste com cinco ou seis coeficientes.
- Explicacao alternativa: `p-5` pode vir de cancelamento entre graus ainda nao
  classificados, nao de uma borda isolada.
- Conclusao: manter `X_k` e `W_3` bloqueados.

## Proximo Passo

Classificar as orbitas de grau `7` mantendo `R_ge7/(p-5)` como diagnostico de
borda, sem subtrair uma formula global ainda nao validada.
