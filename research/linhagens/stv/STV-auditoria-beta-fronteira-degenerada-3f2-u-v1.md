---
id: STV-auditoria-beta-fronteira-degenerada-3f2-u-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_beta_fronteira_degenerada_3f2_U_v1.md`
> - **digest da origem:** `6036d2a06541f30f…`
> - **o original declara:** *"Status: Resultado experimental"* · *"Nivel de Rigor: R2-beta"*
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validacao_colisoes_3f2_U_fronteira.py

---
# Auditoria beta da fronteira degenerada do sublema U

> **RESULTADO INVALIDADO COMO CLASSIFICACAO DE `3F2`.** O script herdou a transcricao incorreta de Dawsey-McCarthy (3.6), usando `C*bar(E)` no lugar de `bar(C)*E`. As nove colisoes pertencem ao kernel implementado incorretamente e nao devem ser interpretadas pelas formulas de Greene. O achado foi util como red team da normalizacao, mas nao como evidencia matematica sobre orbitas hipergeometricas.

## Autor

Guilherme Farias Lima

## Status

Resultado experimental

## Nivel de Rigor

R2-beta

## Hipotese

As nove colisoes quarticas que reproduzem `H_main` devem separar-se em um bloco nao degenerado contido na orbita `T1..T8` e um bloco de fronteira ao qual o Teorema 3.15 de Greene se aplica.

## Predicao

A enumeracao exata dos `4^5` quintuplos em quatro primos deve:

1. reproduzir as nove colisoes;
2. classificar cada colisao como pertencente ou nao a `X_4`;
3. explicitar os parametros triviais ou coincidencias superior-inferior dos casos fora de `X_4`;
4. verificar se algum caso satisfaz diretamente os padroes de Greene 4.37 ou 4.38.

## Criterio de Sucesso

Obter uma classificacao exaustiva e estavel das colisoes, com pelo menos um representante degenerado cuja reducao por Greene 3.15 seja formalmente auditavel.

## Criterio de Fracasso

Falha em reproduzir as nove colisoes, dependencia de um unico primo, ou classificacao ambigua dos parametros.

## Criterio de Morte da Hipotese

**Hipotese:** as colisoes revelam uma fronteira degenerada estruturada.

**Criterio de morte:** abandonar se as colisoes nao persistirem nos quatro primos ou se nao houver separacao por degenerescencia.

**Numero maximo de tentativas antes de pivotar:** uma enumeracao completa.

**Sinal minimo para continuar:** colisoes persistentes com razoes de degenerescencia explicitas.

**Custo estimado de continuar:** baixo.

## Fonte Primaria

Greene 1987, Teorema 3.15, pp. 84-85. A leitura visual confirma que uma serie reduz quando um parametro superior e trivial ou quando ocorre coincidencia entre parametros superiores e inferiores, com termos corretivos delta.

## Validacao Computacional

- Arquivo: `validacoes/validacao_colisoes_3f2_U_fronteira.py`
- Resultado: `resultados/validacao_colisoes_3f2_U_fronteira.txt`
- Aritmetica: inteiros gaussianos exatos, sem tolerancia numerica.
- Escalas: `p=13,17,29,37`.

## Red Team

- Quatro primos nao provam igualdade geral; servem apenas para identificar candidatos simbolicos.
- Pertencer a mesma fibra de valores nao fornece uma transformacao formal.
- Compatibilidade com um padrao de Greene exige depois auditar fatores e termos delta.
- A busca testa todos os `4^5` quintuplos, evitando selecao manual do candidato desejado.
