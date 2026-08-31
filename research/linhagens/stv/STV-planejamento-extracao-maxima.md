---
id: STV-planejamento-extracao-maxima
tipo_documento: investigacao.plano_estudo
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/PLANEJAMENTO_EXTRACAO_MAXIMA.md`
> - **digest da origem:** `1993ad3c6a7c8a74…`
> - **o original declara:** *"Status: plano de pesquisa e estado da arte inicial."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `metodo`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validacao_c3_c4_character_sums.py

---
# Planejamento de Extracao Maxima - Sato-Tate Vertical & Cliques

Autor intelectual da frente: Guilherme Farias Lima.

Status: plano de pesquisa e estado da arte inicial.

Nivel de rigor atual: R0/R1. O levantamento bibliografico e reproduzivel pelos PDFs em `referencias/`, mas nenhuma nova relacao foi validada nesta etapa.

## Objetivo

Extrair o maximo de informacao matematica e computacional da relacao proposta entre momentos verticais de tracos de Frobenius em familias de Legendre e contagens de cliques em grafos de Paley, buscando pontos onde a literatura conhecida ainda nao explicita a ponte completa.

## Estado da arte inicial

O corpus baixado mostra quatro blocos relevantes:

1. **Contagens pequenas em Paley/generalized Paley.** Dawsey-McCarthy dao formulas para subgrafos completos de ordens 3 e 4 em generalized Paley usando Jacobi sums e funcoes hipergeometricas finitas `3F2`. Bhowmik-Barman dao provas/variantes para Paley-type e Peisert.
2. **Hipergeometria finita e modularidade.** Fuselier e Dawsey-McCarthy organizam a ligacao entre funcoes hipergeometricas finitas, contagem de pontos em variedades, curvas elipticas e coeficientes de formas modulares.
3. **Momentos de Frobenius.** Bringmann-Kane-Pujahari tratam momentos de tracos de Frobenius em progressoes aritmeticas e Sato-Tate em restricoes, uma base natural para auditar a anomalia mod 7.
4. **Clique number e pseudorandomness.** Yip e Kunisky-Yu tratam limites para maximum clique e SoS. Isso nao e o mesmo que contar `k`-cliques, mas fornece controles de pseudorandomness e complexidade.

Lacuna potencial: a literatura encontrada conecta Paley/generalized Paley a character sums e `3F2`, e conecta `3F2` a formas modulares. A relacao especifica "contagem de cliques = momentos verticais de uma familia de Legendre sobre F_p fixo", como formulada no lab, ainda precisa ser separada em proposicoes verificaveis e comparada formula a formula com esses precedentes.

## Hipotese de trabalho

Se as contagens `c_k(P_p)` podem ser reescritas como somas de caracteres sobre configuracoes normalizadas em `F_p`, entao parte dessas somas deve coincidir com momentos verticais e momentos torcidos de tracos de Frobenius da familia de Legendre, porque `a_v` tambem e uma soma quadratica de caracteres sobre `F_p`.

## Predicao

Ao expandir `c_5`, `c_6` e `c_7` por indicadores quadraticos e normalizar orbitas por automorfismos de Paley, os termos residuais nao polinomiais devem cair em uma destas classes:

1. Jacobi/Gauss sums explicitas.
2. Momentos `sum chi(twist(v)) a_v^r`.
3. Somas hipergeometricas finitas `2F1`, `3F2` ou variantes.
4. Coeficientes de formas modulares apos normalizacao adequada.

## Criterio de sucesso

A hipotese ganha suporte se, para pelo menos 5 primos `p == 1 mod 4` e em 2 metodos independentes:

1. a contagem direta de cliques bater exatamente com a formula por character sums;
2. a formula por character sums bater exatamente com a expressao por tracos de Frobenius;
3. o termo residual, depois de remover o componente polinomial/Gaussiano, bater com a forma modular ou funcao hipergeometrica finita proposta.

## Criterio de fracasso

Abandonar ou rebaixar a formulacao forte se ocorrer qualquer uma das condicoes:

1. divergencia exata em caso pequeno apos corrigir normalizacao e convencoes de caracteres;
2. dependencia da relacao em escolha arbitraria de representante, ordenacao de vertices ou parametrizacao sem invariancia;
3. termo residual explicado por formula conhecida mais simples que nao envolva momento vertical;
4. anomalia mod 7 desaparecer sob controles de congruencia, escala ou shuffle apropriado.

## Plano de trabalho

### Fase 0 - Higiene de contexto

- Registrar que `obsidian/.research/STATE.md` e `obsidian/registry/CLAIMS.md` nao existem neste checkout nos caminhos esperados.
- Tratar `README.md` do lab como documento de hipoteses internas, nao como fonte confirmada.
- Nao modificar `README.md` sem autorizacao.

### Fase 1 - Extracao bibliografica

- Ler os 10 PDFs baixados em `referencias/`.
- Para cada artigo, extrair definicoes, formulas aplicaveis, hipoteses de congruencia, normalizacao dos caracteres, notacao para `K_m`, conexoes com modular forms e referencias primarias ainda ausentes.
- Produto: `referencias/FICHAMENTO_ESTADO_DA_ARTE.md`.

### Fase 2 - Mapa de equivalencias formais

- Construir uma tabela ligando objeto combinatorio, expansao por indicadores quadraticos, soma de caracteres equivalente, objeto geometrico associado, peso/modularidade esperada e status.
- Produto: `mapa_equivalencias_beta.md`.

### Fase 3 - Reproducao computacional minima

- Criar validacao independente para primos pequenos `p == 1 mod 4`.
- O programa deve imprimir primo testado, numero de vertices, contagem direta de `k`-cliques, contagem por formula/character sums, diferenca exata e status.
- Comecar por `c_3` e `c_4`, depois subir para `c_5`.
- Produto: `validacoes/validacao_c3_c4_character_sums.py` ou equivalente dentro deste lab, apos autorizacao para criar subpasta se necessario.

### Fase 4 - Ponte com Legendre

- Derivar explicitamente `a_v = -sum_x chi(x(x-1)(x-v))`, com convencoes de zero.
- Expandir momentos verticais e comparar com as somas de cliques.
- Separar termo polinomial, termo Gaussiano `p=a^2+b^2`, termo modular/hipergeometrico e termos torcidos.
- Produto: `teorias/ponte_legendre_cliques_v1_beta.md`, somente depois da validacao minima.

### Fase 5 - Red Team da anomalia mod 7

- Formular a anomalia mod 7 como hipotese testavel, nao como descoberta.
- Controles obrigatorios: classes aleatorias de mesmo tamanho, shuffle preservando marginais, multiplas faixas de primos, e comparacao com `p mod 4`, `p mod 8`, `p mod 20` e nivel/conductor das formas candidatas.
- Criterio de morte: se o sinal mod 7 cair dentro do envelope de controles, registrar como artefato/congruencia espuria.

### Fase 6 - Busca ativa de novas descobertas

Perguntas nao obvias a testar:

1. O residuo modular de `c_6` tem uma decomposicao por orbitas `3F2` menor que as 64 somas atuais, usando o grupo de McCarthy-Springfield?
2. A anomalia mod 7 e um efeito de filtragem por nivel/caracter nebentypus, e nao uma propriedade primaria dos grafos de Paley?
3. A matriz de correlacoes dos momentos torcidos em `c_7` tem espectro de baixa patente, sugerindo uma decomposicao automorfa finita?

## Mapa de adjacencias

| Area adjacente | Conexao potencial | Ja tentado? | Teste minimo |
| --- | --- | --- | --- |
| Hipergeometria finita | Reduzir character sums de cliques a `3F2` e orbitas | Parcial na literatura | Reproduzir `K_4` de Dawsey-McCarthy para `k=2` e comparar com formulas internas. |
| Formas modulares | Identificar residuos nao polinomiais como coeficientes de formas | Parcial no README do lab | Comparar sequencias residuais para primos pequenos contra bases LMFDB/Sage, sem declarar match por proximidade numerica. |
| Momentos de Frobenius | Traduzir cliques para momentos verticais/twists de Legendre | Hipotese interna | Validar igualdade exata para `p` pequenos por dois calculos independentes. |
| Teoria de representacoes | Organizar simetrias de orbitas e caracteres | Nao documentado | Construir acao de grupo sobre os indices das somas `3F2`. |
| Complexidade/SoS | Testar se invariantes de baixo grau enxergam as camadas verticais | Nao documentado | Comparar estatisticas de baixo grau de Paley vs random graph com mesmo `p`. |

## Definition of Done desta etapa

Esta etapa de planejamento fica completa quando os PDFs principais estiverem em `referencias/`, houver indice de referencias, houver plano de extracao e validacao, as lacunas forem declaradas, e o log do lab registrar que a sessao foi levantamento bibliografico, sem promocao de resultado.

## Limitacoes atuais

- `STATE.md` e `CLAIMS.md` globais nao foram encontrados; nao ha checagem contra registry local.
- O artigo de Mullin-Yucas falhou no download por conexao remota.
- Cohen 1988, Broere-Doman-Ridley 1988 e Evans-Pulham-Sheehan ainda precisam de copia primaria verificavel.
- Nenhuma validacao computacional nova foi executada nesta etapa.
