---
id: STV-tabela-camadas-srg-eps-brouwer-lab-v1-beta
tipo_documento: sintese.estado_da_arte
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/tabela_camadas_srg_eps_brouwer_lab_v1_beta.md`
> - **digest da origem:** `0be87c110dc607b8…`
> - **o original declara:** *"Status: Nota tecnica beta."* · *"Nivel de Rigor: R1 bibliografico/estrutural."*

---
# Tabela de Camadas: SRG -> EPS -> Brouwer-Martin -> Formula do Lab

## Autor

Guilherme Farias Lima

## Status

Nota tecnica beta.

## Nivel de Rigor

R1 bibliografico/estrutural.

## Resumo

Esta nota organiza a posicao da formula do lab para `c_3(Gamma)` dentro das camadas conhecidas de contagens locais em grafos de Paley. A conclusao atual e negativa para precedencia direta: a literatura localizada cobre camadas vizinhas, mas nao a formula aritmetica para triangulos em `Gamma=N(0) cap N(1)`.

## Definicoes

Seja `P_p` o grafo de Paley para `p == 1 mod 4`. Fixe uma aresta `{0,1}` e defina:

```txt
Gamma = N(0) cap N(1).
```

Entao:

```txt
c_3(Gamma) = numero de triangulos no grafo induzido por Gamma.
```

Cada triangulo em `Gamma` junto com `{0,1}` forma um `K_5(P_p)` contendo a aresta fixa.

## Tabela

| Camada | Objeto | Interpretacao | Referencia localizada | Status para `K_5` |
| --- | --- | --- | --- | --- |
| SRG | `|N(a) cap N(b)|` | tamanho da vizinhanca comum de um par | teoria classica de grafos fortemente regulares; Paley e SRG | abaixo de `K_5` |
| EPS 1981 | arestas em `Gamma` | `K_4(P_p)` contendo uma aresta fixa | Evans-Pulham-Sheehan 1981 | precedente direto para `K_4`, nao para `K_5` |
| Brouwer-Martin 2021 | `|N(a) cap N(b) cap N(c)|` | vertices que completam um triangulo para `K_4` | Brouwer-Martin, "Triple intersection numbers for the Paley graphs" | adjacente, mas conta outro objeto |
| `t`-vertex / isoregularidade | subgrafos de ate `t` vertices sobre par fixo | linguagem estrutural para invariantes locais de ordem maior | Pech 2014; Reichard 2014 | enquadramento conceitual, sem formula Paley `K_5` localizada |
| subgrafos induzidos em SRG | contagens globais de subgrafos de ordem 4 e 5 | sistemas lineares e parametros livres | Kovacikova 2018 | mostra que ordem 5 em SRG geral exige parametros adicionais; nao especializa Paley |
| subconstituintes SRG | quando grafos locais de um SRG sao novamente fortemente regulares | Krein/designs/espectros restritos | Cameron-Goethals-Seidel 1978 | adjacente; rota direta refutada para `Gamma=N(0) cap N(1)` por red team R1 |
| Lab | triangulos em `Gamma` | `K_5(P_p)` contendo uma aresta fixa | formula interna validada por expansao de 512 masks | sem precedencia direta localizada |

## Formula do Lab

A forma atualmente validada internamente e:

```txt
S_512(p)=p^3 - 54p^2 + 866p - 3579 + 12up - 228u + 15T5,
```

com normalizacao:

```txt
c_3(Gamma)=S_512(p)/3072,
K_5(P_p)=p(p-1)S_512(p)/122880.
```

## Leitura Estrutural

A formula do lab ocupa a camada:

```txt
subgrafo de 5 vertices sobre aresta fixa
= aresta fixa + triangulo em N(0) cap N(1).
```

Isso explica por que buscas por `K_4`, intersecoes triplas ou clique number sao insuficientes:

- `K_4` por aresta conta arestas em `Gamma`;
- intersecao tripla conta vertices comuns a um triangulo fixo;
- `K_5` por aresta conta triangulos internos de `Gamma`.

## Red Team

**Contraexemplo a equivalencia com Brouwer-Martin:** um vertice comum a tres vertices fixos completa um `K_4` sobre um triangulo; ele nao escolhe simultaneamente tres vertices livres dentro de uma mesma `Gamma`.

**Contraexemplo a equivalencia com EPS:** EPS conta uma aresta dentro de `Gamma`; `K_5` exige um triangulo dentro de `Gamma`.

**Risco de artefato de linguagem:** "subgraph on five vertices" pode designar contagens globais induzidas, contagens sobre par fixo, ou problemas extremais. Qualquer citacao precisa especificar a normalizacao.

**Conclusao:** a tabela deve ser usada como mapa de precedencia e nao como prova de novidade.

## Proximos Testes

1. Comparar os tres parametros livres de ordem 5 em SRG geral, destacados por Kovacikova, com os invariantes Paley `u` e `T_5`.
2. Medir se a falha de regularidade forte de `Gamma` se expressa em termos de `u` e `T_5`.
3. Obter PDF/leitura completa de Cameron-Goethals-Seidel 1978 antes de usar qualquer resultado tecnico da referencia.
4. Traduzir `c_3(Gamma)` para a notacao de `t`-vertex condition para facilitar buscas e citacao.
