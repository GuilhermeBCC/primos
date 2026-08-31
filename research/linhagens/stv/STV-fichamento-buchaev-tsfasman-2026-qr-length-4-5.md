---
id: STV-fichamento-buchaev-tsfasman-2026-qr-length-4-5
tipo_documento: evidencia.fonte_secundaria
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_BUCHAEV_TSFASMAN_2026_QR_LENGTH_4_5.md`
> - **digest da origem:** `a952b723884c3987…`
> - **o original declara:** *"Status: fichamento bibliografico R1. Nao e precedencia direta para `K_5(P_p)` ou `c_3(Gamma)`."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** documento de referência/compilação — agrega afirmações de terceiros; este rótulo não resume o conteúdo, cada sub-afirmação tem o próprio nível de verificação

---
# Fichamento - Buchaev-Tsfasman 2026, quadratic residue patterns length 4 and 5

Autor intelectual da frente: Guilherme Farias Lima.

Status: fichamento bibliografico R1. Nao e precedencia direta para `K_5(P_p)` ou `c_3(Gamma)`.

Data: 2026-07-23.

## Referencia

Abdulkadyr Buchaev, Michael Tsfasman, "Quadratic residue patterns of length 4 and 5", arXiv:2607.17418, 2026.

URL: `https://arxiv.org/abs/2607.17418`

Arquivos locais:

- `referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.pdf`
- `referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.txt`

## Hipotese de busca

Se a formula do lab para `K_5(P_p)` apareceu em linguagem de padroes de residuos, ela poderia estar descrita como padrao de comprimento 5, tracos de Frobenius, curvas hiperelipticas, ou Sato-Tate generalizado, sem usar as palavras `Paley` ou `K_5`.

## Conteudo identificado

O artigo trata contagens `n_p(S)` de palavras consecutivas de residuos e nao-residuos quadraticos em:

```txt
a, a+1, ..., a+l-1
```

para `l = 4` e `l = 5`, com formulas explicitas em termos de tracos de Frobenius de curvas elipticas e hiperelipticas, mais termos corretivos dependentes de congruencias de `p`.

Pontos localizados no texto extraido:

- O resumo afirma formulas explicitas para palavras de comprimentos `4` e `5`.
- A Secao 2 reescreve o problema via somas de Legendre e tracos de Frobenius.
- O Teorema 1 cobre `l = 4`.
- O Teorema 2 cobre `l = 5`.
- A Secao 5 discute distribuicoes limitantes via Sato-Tate generalizado para `l = 4`.
- As referencias historicas incluem Aladov, Jacobsthal, Conrad e KTVZ 2025.

## Relevancia para a formula do lab

Relevancia positiva:

- Atualiza o estado da arte em padroes quadraticos de comprimento 5.
- Confirma que a linguagem "padroes de residuos -> curvas/tracos -> Sato-Tate" esta ativa e recente.
- Mostra que termos de erro de padroes de comprimento 5 naturalmente envolvem varios tracos de Frobenius, nao apenas polinomios em `p`.

Limite critico:

- O artigo conta padroes consecutivos.
- A formula do lab para `K_5(P_p)` conta cinco pontos arbitrarios com todas as diferencas par-a-par quadraticas, apos fixar uma aresta e contar triangulos na vizinhanca comum.
- Portanto, este artigo nao fornece a formula `c_3(Gamma)=S_512/3072` nem `K_5(P_p)=p(p-1)S_512/122880`.

## Comparacao com KTVZ/Goncharova 2025

KTVZ/Goncharova 2025 continua sendo o precedente mais proximo para a linguagem de cliques Paley como padroes de diferencas quadraticas. Buchaev-Tsfasman 2026 e mais proximo da trilha de palavras consecutivas `R/N` de comprimento 5.

Assim, a separacao atual e:

| Objeto | Referencia mais proxima | Status |
| --- | --- | --- |
| Palavras consecutivas de comprimento 5 | Buchaev-Tsfasman 2026 | Precedencia direta para esse problema, nao para `K_5(P_p)` |
| Cliques Paley / diferencas quadraticas arbitrarias | KTVZ/Goncharova 2025 | Precedencia estrutural, com resultado explicito para `K_4` |
| Formula `K_5(P_p)` / `c_3(Gamma)` do lab | Nenhuma referencia direta localizada | Evidencia negativa bibliografica, nao originalidade provada |

## Red Team

**Risco de falso negativo:** medio/alto. O artigo pode conter alguma especializacao de `l=5` que, apos mudanca de variaveis, se aproxime de um subcaso dos masks do lab, mas a leitura textual nao encontrou clique Paley nem todas as diferencas entre cinco pontos.

**Risco de confusao:** alto se "length 5" for tratado como "5-clique". Comprimento 5 consecutivo e `K_5(P_p)` sao objetos diferentes.

**Conclusao:** manter como precedencia adjacente e usar como fonte de estado da arte, nao como precedencia direta.

## Proximo teste minimo

Criar um mapa formal:

```txt
palavra consecutiva RRRRR:
  chi(a), chi(a+1), chi(a+2), chi(a+3), chi(a+4)

5-clique Paley fixando {0,1}:
  chi(x), chi(x-1), chi(y), chi(y-1), chi(z), chi(z-1),
  chi(x-y), chi(x-z), chi(y-z)
```

O objetivo e provar por diferenca estrutural que uma formula de palavras consecutivas nao pode ser citada como formula de `K_5`, salvo se houver uma especializacao adicional explicita.

## Classificacao

Nivel de rigor: R1 bibliografico.

Status: precedente adjacente confirmado; precedencia direta nao encontrada.
