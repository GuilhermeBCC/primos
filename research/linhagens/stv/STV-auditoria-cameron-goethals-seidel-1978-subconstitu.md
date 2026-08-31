---
id: STV-auditoria-cameron-goethals-seidel-1978-subconstitu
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_CAMERON_GOETHALS_SEIDEL_1978_SUBCONSTITUINTES.md`
> - **digest da origem:** `c13d9c628022b038…`
> - **o original declara:** *"Status: auditoria bibliografica R1. Nao prova originalidade. Nao promove claim."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Auditoria - Cameron-Goethals-Seidel 1978, Subconstituintes Fortemente Regulares

Autor intelectual da frente: Guilherme Farias Lima.

Status: auditoria bibliografica R1. Nao prova originalidade. Nao promove claim.

Data: 2026-07-23.

## Referencia

P. J. Cameron, J. M. Goethals, J. J. Seidel, "Strongly regular graphs having strongly regular subconstituents", Journal of Algebra 55(2), 257-280, 1978.

DOI: `10.1016/0021-8693(78)90220-X`

URL DOI: `https://doi.org/10.1016/0021-8693(78)90220-X`

Pagina de metadados salva:

- `referencias/cameron_goethals_seidel_1978_st_andrews_metadata.html`

Fonte de metadados aberta:

- St Andrews Research Portal: `https://research-portal.st-andrews.ac.uk/en/publications/strongly-regular-graphs-having-strongly-regular-subconstituents/`
- ScienceDirect: `https://www.sciencedirect.com/science/article/pii/002186937890220X`

## Objetivo da Busca

Verificar se a referencia fornece uma ponte direta entre subconstituintes fortemente regulares e a contagem:

```txt
Gamma = N(0) cap N(1) em P_p,
c_3(Gamma) = triangulos em Gamma,
K_5(P_p)=p(p-1)c_3(Gamma)/40.
```

## Resultado

Metadados primarios foram localizados e salvos. Nao foi encontrado PDF aberto direto nesta rodada.

A informacao acessivel confirma:

- autores, titulo, revista, volume, paginas e DOI;
- tema: grafos fortemente regulares com subconstituintes fortemente regulares;
- conexao com Bose-Mesner algebra, parametros de Krein, designs esfericos e comparacao dos espectros restritos dos subconstituintes;
- foco em familias como grafos de Smith, quadrangulos generalizados, Gewirtz, McLaughlin e exemplos esporadicos.

Nao foi encontrada, nesta rodada, evidencia de que o artigo trate explicitamente:

- grafos de Paley de ordem prima;
- `K_5(P_p)`;
- triangulos em `N(a) cap N(b)`;
- formula com `u` ou `T_5(p)`;
- normalizacao local `S_512/3072`.

## Relevancia Estrutural

O artigo e relevante porque `Gamma=N(0) cap N(1)` e um subgrafo local definido por uma aresta fixa. A literatura de subconstituintes pergunta quando subgrafos locais de um SRG possuem regularidade forte adicional.

Separacao para o lab:

| Objeto | CGS 1978 | Lab |
| --- | --- | --- |
| Subconstituinte de um vertice | objeto central da teoria | adjacente |
| Subconstituinte fortemente regular | classificado/estudado via Krein/designs | nao assumido para `Gamma` |
| Vizinhanca comum de uma aresta | nao confirmado na rodada | objeto central |
| Triangulos no subgrafo local | nao confirmado na rodada | `c_3(Gamma)` |
| Formula aritmetica Paley | nao localizada | `p,u,T_5` |

## Interpretacao para a Formula do Lab

A existencia de uma teoria classica de subconstituintes reforca que a formula deve ser apresentada como uma contagem local de ordem superior dentro de Paley, nao apenas como "mais uma formula de clique".

Mas a classificacao de subconstituintes fortemente regulares nao substitui a avaliacao de `c_3(Gamma)`. Mesmo que um subconstituinte de vertice seja fortemente regular em certos grafos, o lab usa a vizinhanca comum de uma aresta, e a contagem de triangulos dessa vizinhanca comum.

## Red Team

**Risco de falso precedente:** medio/alto. O titulo contem exatamente "subconstituintes fortemente regulares", o que pode parecer resolver a camada `Gamma`, mas `Gamma=N(0) cap N(1)` e mais refinado que o primeiro subconstituinte de um vertice.

**Risco de sobreinterpretacao:** alto sem PDF. A rodada atual usa metadados e abstracts, nao leitura completa.

**Conclusao:** citar CGS 1978 apenas como referencia estrutural classica sobre subconstituintes de SRG. Nao citar como precedencia direta para `K_5(P_p)` ou `c_3(Gamma)`.

## Proximos Passos

1. Tentar obter o PDF por acesso institucional, biblioteca ou reimpressao em "Geometry and Combinatorics" 1991, capitulo homonimo.
2. Buscar referencias derivadas que mencionem Paley + subconstituent + Krein.
3. Testar computacionalmente se `Gamma=N(0) cap N(1)` e fortemente regular para primos pequenos; se falhar, registrar como red team contra a rota "subconstituinte SRG".
4. Prosseguir para a comparacao dos tres parametros livres de Kovacikova com `u` e `T_5`.

