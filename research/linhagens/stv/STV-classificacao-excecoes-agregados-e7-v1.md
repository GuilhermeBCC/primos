---
id: STV-classificacao-excecoes-agregados-e7-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/classificacao_excecoes_agregados_e7_v1.md`
> - **digest da origem:** `24b5fa76f92ac41d…`
> - **o original declara:** *"Status: Resultado experimental local."* · *"Nivel de Rigor: R2 computacional local."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: classificacao_excecoes_agregados_e7.py

---
# Classificacao de Excecoes e Agregados Apos `p=61`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local.

## Nivel de Rigor

R2 computacional local.

## Hipotese

Se `p=61` refuta apenas o recorte artificial `e7+e8`, entao algum agregado mais natural dos graus elementares pode continuar fechando modulo `p-5` em primos maiores.

## Predicao

Ao medir `p=73/89` incrementalmente, devemos comparar:

- `e7+e8`;
- `e7+cauda_m_14` para `m=8..14`;
- caudas `m..14`;
- soma de todos os graus positivos `sum_{d>=1} e_d`.

O alvo mais plausivel, apos S1-303, e a soma positiva total.

## Criterio de Sucesso

Esta etapa passa como classificacao se:

- o sanity `D4` passa para cada primo executado;
- os residuos por grau e agregados sao salvos por primo;
- a conclusao fica limitada a classificacao experimental, sem formula e sem `X_k/W_3`.

## Criterio de Fracasso

Falha se `D4` nao bater ou se a execucao nao produzir artefatos por primo.

## Validacao Computacional

- Arquivo: `validacoes/classificacao_excecoes_agregados_e7.py`
- Saida: `resultados/classificacao_excecoes_agregados_e7.txt`
- CSV resumo: `resultados/classificacao_excecoes_agregados_e7.csv`
- CSV padroes: `resultados/classificacao_excecoes_agregados_e7_padroes.csv`

## Resultado

Execucao consolidada:

```txt
python validacoes/classificacao_excecoes_agregados_e7.py --primes 73 89
```

Resumo:

```txt
p=73: d4_ok=True, e7_res=44, e8_res=64, e7+e8_res=40 mod 68, all_positive_res=0
p=89: d4_ok=True, e7_res=60, e8_res=0,  e7+e8_res=60 mod 84, all_positive_res=0
```

Junto com S1-303:

```txt
p=61: e7+e8_res=40 mod 56, all_positive_res=0
```

Conclusao experimental: `e7+e8` nao e o agregado correto em primos maiores. A soma de todos os graus positivos `sum_{d>=1} e_d` sobreviveu em `p=61,73,89`.

Isto sugere que a proxima hipotese deve mirar a identidade elementar

```txt
sum_{d>=1} e_d = prod_i(1+s_i) - 1
```

estratificada por padroes `(zeros, negativos)`.

## Red Team

**Risco de artefato:** a medicao ainda usa os mesmos 14 fatores estruturais. Ela classifica agregados, nao valida uma formula nova.

**Risco semantico:** uma soma positiva total pode ser uma identidade elementar do produto dos sinais, sem conteudo modular.

**Conclusao permitida:** identificar quais agregados sobrevivem aos primos testados.

**Conclusao proibida:** promover lei geral, originalidade, `X_k` ou `W_3`.

## Proximo Passo

Procurar uma identidade elementar para `prod_i(1+s_i)-1`, possivelmente estratificada por numero de zeros, antes de qualquer retorno a orbitas, `X_k` ou `W_3`.
