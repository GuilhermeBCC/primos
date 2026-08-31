---
id: STV-auditoria-evans-pulham-sheehan-1981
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md`
> - **digest da origem:** `e0ff70190484d6fe…`
> - **o original declara:** *"Status: Metadados verificados; PDF primario recuperado em 2026-07-23 via pagina publica de Ron Evans."* · *"Nivel de Rigor: R1 bibliografico/computacional. A existencia, escopo e formula interna de `K_4` por aresta foram verificados; a formula EPS foi validada por contagem direta em 12 primos."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validacao_eps_1981_k4_por_aresta.py

---
# Auditoria de Precedencia - Evans, Pulham, Sheehan 1981

## Autor

Guilherme Farias Lima

## Status

Metadados verificados; PDF primario recuperado em 2026-07-23 via pagina publica de Ron Evans.

## Nivel de Rigor

R1 bibliografico/computacional. A existencia, escopo e formula interna de `K_4` por aresta foram verificados; a formula EPS foi validada por contagem direta em 12 primos.

## Referencia Primaria

R. J. Evans, J. R. Pulham, J. Sheehan, "On the number of complete subgraphs contained in certain graphs", Journal of Combinatorial Theory, Series B 30(3), 364-371, June 1981.

DOI: `10.1016/0095-8956(81)90054-X`

URL principal: `https://www.sciencedirect.com/science/article/pii/009589568190054X`

URL recuperada: `https://mathweb.ucsd.edu/~revans/Pulham.pdf`

Arquivos locais:

- `referencias/evans_publications_ucsd_2026-07-23.html`
- `referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.pdf`
- `referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.txt`
- `referencias/FICHAMENTO_EVANS_PULHAM_SHEEHAN_1981_K4.md`
- `validacoes/validacao_eps_1981_k4_por_aresta.py`
- `resultados/validacao_eps_1981_k4_por_aresta.txt`

## Verificacao Externa

Consulta externa em 2026-07-23 encontrou:

- ScienceDirect: artigo em Journal of Combinatorial Theory, Series B, volume 30, issue 3, paginas 364-371, junho de 1981, autores R. J. Evans, J. R. Pulham, J. Sheehan, DOI `10.1016/0095-8956(81)90054-X`, marcado como open archive.
- OpenAIRE/HEBIS: mesmo titulo, autores, Journal of Combinatorial Theory, Series B 30:364-371, Elsevier, 1981; assuntos incluem Paley graph, complete subgraphs e enumeration in graph theory.
- Cambridge Core e bases bibliograficas posteriores citam a referencia como trabalho sobre numero de subgrafos completos em certos grafos.

## Relacao com a Frente

O resumo informado pelos metadados diz que o artigo conta grafos completos de ordem 4 em certos grafos. Portanto, a referencia e precedente primario forte para `K_4(P_p)`/grafos de Paley, mas ainda nao e evidencia direta para:

```txt
c_3(Gamma) = S_512/3072
K_5(P_p) = p(p-1)S_512/122880
```

## Tentativa de Download

Comando tentado dentro do lab:

```powershell
Invoke-WebRequest -Uri "https://www.sciencedirect.com/science/article/pii/009589568190054X/pdfft?isDTMRedir=true&download=true" -OutFile "obsidian/labs/sato_tate_vertical_cliques/referencias/evans_pulham_sheehan_1981_complete_subgraphs_paley_jctb.pdf"
```

Resultado: falhou. Primeiro por bloqueio/conexao remota no sandbox; depois, com permissao de rede, a conexao foi fechada inesperadamente pelo servidor. Nenhum PDF valido foi salvo.

## Recuperacao posterior

Em 2026-07-23, a pagina publica de publicacoes de Ron Evans foi salva localmente e indicou o link `Pulham.pdf` para o item:

```txt
(35) R. J. Evans, J. Pulham and J. Sheehan,
On the number of complete subgraphs contained in certain graphs,
J. Combinatorial Theory (Series B) 30 (1981), 364-371.
```

O PDF foi baixado com sucesso de:

```txt
https://mathweb.ucsd.edu/~revans/Pulham.pdf
```

## Avaliacao de Precedencia

**O que fica confirmado:** Evans-Pulham-Sheehan 1981 e fonte primaria real para subgrafos completos em grafos de Paley e deve ser citada antes de qualquer discussao de `K_4`. A formula para `K_4` contendo uma aresta fixa foi validada contra contagem direta.

**O que nao fica confirmado:** nao foi encontrado no texto extraido uma formula para `K_5`, `c_3(Gamma)`, triangulos na vizinhanca comum de uma aresta ou expansao de nove indicadores quadraticos.

## Red Team

**Hipotese avaliada:** EPS 1981 pode conter precedencia direta para a ponte soma-dupla e talvez para normalizacao local de cliques.

**Possivel contraexemplo:** o abstract/metadados indicam apenas contagem de completos de ordem 4; se o artigo nao trata ordem 5, ele nao precede a formula `K_5/T_5`.

**Risco de artefato:** medio se confundirmos arestas em `Gamma` com triangulos em `Gamma`.

**Conclusao:** manter como referencia primaria obrigatoria para `K_4`, mas nao usar como precedencia direta para `c_3(Gamma)=S_512/3072`.

## Proximo Passo

1. Buscar extensoes de EPS por `"triangles in common neighborhood"`, `"quadruple intersection numbers"` e `"K4 on a given edge"`.
2. Se for escrever artigo, citar EPS como baseline historico para `K_4` e explicitar que o resultado do lab avanca para triangulos em `Gamma`.
