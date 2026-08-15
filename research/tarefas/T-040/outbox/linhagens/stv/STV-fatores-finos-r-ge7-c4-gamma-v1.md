---
id: STV-fatores-finos-r-ge7-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/fatores_finos_R_ge7_c4_gamma_v1.md`
> - **digest da origem:** `aaf8174cfc3f9779…`
> - **o original declara:** *"Status: Resultado experimental local"* · *"Nivel de Rigor: R2 computacional local"* · *"Status: fator `p-5` detectado; pares universais ausentes"*

---
# Fatores finos do residuo R_ge7

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R2 computacional local

## Resumo

Esta nota registra a auditoria de fatores finos do residuo
`R_ge7 = M4 - P6`, obtido apos remover o bloco sextico total `B6`.
O objetivo e testar se o salto de normalizacao observado em S1-284
(`gcd=96`) vem de um fator de borda simples antes de iniciar qualquer
classificacao de grau `7` ou comparacao com `X_k`/`W_3`.

## Resultado da Auditoria

A auditoria passou como gate computacional local:

- `gcd_global(R_ge7)=96`;
- no range de borda `0..14`, o unico fator linear universal encontrado foi
  `p-5`;
- no range amplo `[-20,80]`, tambem aparecem `p-33`, `p-49` e `p-77`, mas
  estes devem ser tratados como aliases frageis de seis pontos ate ampliacao
  de amostra;
- nenhum par `(p-a)(p-b)` dividiu todos os residuos no range `[-20,80]`;
- apos dividir por `p-5`, o gcd remanescente cai para `8`.

Conclusao operacional: reparametrizar `R_ge7/(p-5)` antes de classificar grau
`7`. Este resultado nao valida `X_k` nem `W_3`.

## Hipotese

Se `R_ge7` ainda contem somente uma obstrucao de borda simples, entao os
valores nao nulos devem compartilhar, alem do gcd global, algum fator
linear `p-a`, algum par `(p-a)(p-b)` ou uma potencia universal pequena.

## Predicao

Ao executar a auditoria sobre `resultados/bloco_sextico_total_c4_gamma.csv`,
espera-se separar:

- a divisibilidade global por potencias pequenas;
- os gcds por sinal;
- fatores `p-a` e pares `(p-a)(p-b)` que dividem todos os residuos nao
  nulos;
- possiveis fatores que so aparecem por causa da amostra curta.

## Criterio de Sucesso

A auditoria passa se:

1. reproduzir o gcd global de `R_ge7`;
2. listar fatores candidatos e explicitamente declarar quando nenhum fator
   universal sobrevive;
3. salvar a tabela normalizada para reproducao.

## Criterio de Morte da Hipotese

Abandonar a hipotese de fator de borda simples se nenhum `p-a` ou
`(p-a)(p-b)` dividir todos os residuos nao nulos e se os gcds por sinal nao
forem estaveis para explicar a anomalia.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_fatores_finos_R_ge7.py`
- Entrada: `resultados/bloco_sextico_total_c4_gamma.csv`
- Saida: `resultados/auditoria_fatores_finos_R_ge7.txt` e
  `resultados/fatores_finos_R_ge7.csv`
- Resultado: `PASSOU`
- Status: fator `p-5` detectado; pares universais ausentes

## Red Team

- Contraexemplo simples: amostra de apenas seis primos pode criar fatores
  acidentais.
- Risco de artefato: alto para fatores condicionais por sinal; medio para
  gcd global.
- Explicacao alternativa: o `gcd=96` pode ser apenas normalizacao
  combinatoria da expansao apos remover `B6`, nao estrutura modular nova.
- Conclusao: nao promover `X_k` ou `W_3` com esta auditoria; usar apenas como
  gate para decidir se a proxima tarefa deve classificar grau `7`.

## Limitacoes

A auditoria usa os seis primos ja presentes na tabela sextica. Ela nao prova
ausencia de fatores assintoticos e nao substitui uma derivacao simbolica.

## Proximo Passo

Reparametrizar `R_ge7/(p-5)`, testar se a divisao corresponde a uma borda
combinatoria do prefixo ou a uma componente residual genuina, e so depois
decidir se a proxima etapa deve classificar as orbitas de grau `7`.
