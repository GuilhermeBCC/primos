---
id: OP-849
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-220 (montagem, agente-4, 2026-10-06)
papel_alvo: planejador
criado_em: 2026-10-06
atualizado_em: 2026-12-21
---

# OP-849 — T-220 exige o enunciado oficial da Hipotese de Riemann (Clay) verbatim com fonte para aplicar o gate de enunciado ao artigo 10, e o acervo so tem a URL (referencias.md l.18): a montagem nao pode congelar a fonte e a rede esta fora do papel

## Oportunidade

**Enunciado falseável:** o acervo não contém o enunciado oficial da Hipótese de Riemann publicado pelo
Clay Mathematics Institute em forma verbatim com fonte; contém só a URL da página. Por isso a etapa 0 de
`T-220` não consegue congelar a fonte que o critério de morte da própria tarefa exige (aplicar o gate de
enunciado ao artigo 10 sem aceitar paráfrase — critérios 2 e 3 de `OP-693`). Falsifica-se exibindo, com
arquivo e linha, o enunciado oficial transcrito verbatim com a fonte nomeada.

**Medido em 2026-10-06 (agente-4, montagem de `T-220`), a partir da raiz:**

- `node research/ferramentas/busca-literal.js buscar --termo "claymath" --termo "Millennium Prize" --termo "Bombieri" --em research/governanca --em research/labs --em research/evidencias --em research/linhagens --em research/oportunidades --em fontes-legadas --em artigos --max-hits 2000`
  → motor `rg-harness`, 3894 arquivos varridos, 82 ilegíveis (PDF/PNG; nenhum com nome de Clay, Riemann
  oficial ou Bombieri — os dois com `rh` no nome são `artigos/figuras/fig2_rho_theorem.{pdf,png}`),
  51 ocorrências. Controle positivo de fato: o mesmo motor reencontrou a URL do enunciado oficial de
  Navier–Stokes em `DEC-011` l.128, o único enunciado oficial lido no acervo. (O campo
  `controle_positivo` da ferramenta veio `null` com `--controle "navierstokes.pdf::DEC-011…"`, porque o
  termo de controle não estava entre as consultas; o hit em l.128 cumpre o papel.)
- As ocorrências de "claymath" fora de `DEC-011` e do lab são só
  `fontes-legadas/brain/shared/referencias/referencias.md` l.16–18 e o espelho
  `research/linhagens/shd/SHD-referencias.md` l.47–49: a URL `https://www.claymath.org/millennium-problems/riemann-hypothesis`,
  sem texto do enunciado (lido com `sed -n 14,19p`). As de "Bombieri" são Bombieri–Vinogradov e o large
  sieve de 1965 (lidas por amostra: `main.tex` l.27, `preprint_v1.0.tex` l.466–470, `paper_primorial_dilation.md` l.227), não a
  descrição oficial do problema.
- Concorda com a leitura já registrada em `research/labs/programa-milenio-rota-ao-enunciado-oficial/lab.md`
  l.71 (`sed -n 71p`): os enunciados oficiais de Riemann e Birch–Swinnerton-Dyer "não constam como lidos
  em lugar nenhum", e são "o primeiro dado a produzir" daquele lab, que não tem tarefa viva.

Denominador: "zero hits para estas três consultas nestas sete raízes", não "o enunciado não existe em
nenhum arquivo". Uma transcrição sem as palavras buscadas (por exemplo, só em LaTeX, sem citar Clay) não
seria vista; ela também não satisfaria o critério 3 de `OP-693`, que pede fonte nomeada.

## Por que vale

`T-220` é a tarefa derivada de `OP-693` (via proposta de `T-178`) e o seu critério de morte proíbe aceitar
paráfrase do enunciado externo. Montar o bundle sem o verbatim deixa duas saídas, ambas ruins: o executor
escreve o enunciado de memória (paráfrase com aparência de citação — exatamente o que o critério 3 mata), ou
a tarefa falha pelo critério 2 por falta de insumo, não por defeito do gate — falha que não mede nada. A
mesma lacuna trava o lab do programa do milênio (`OP-692`), então uma leitura serve às duas frentes.

## Custo estimado

Pequeno em texto: ler a descrição oficial do problema (página do Clay e o PDF da descrição oficial) e
transcrever o enunciado verbatim, com URL, data de acesso e profundidade de leitura (`AGENTS.md` §2.11),
para um documento do acervo que a montagem consiga congelar (por exemplo, `research/evidencias/externas/`).
O que encarece: exige rede, que nenhum papel da etapa 0 ou 1 tem nesta rodada; precisa de um ator com
autorização para fonte externa (ou do dono colocando o arquivo).

## Critério de morte

1. **Morre por refutação:** alguém exibe, com arquivo e linha, o enunciado oficial de RH já transcrito
   verbatim com fonte no acervo; então `T-220` volta a `contexto_pendente` e é montada com ele.
2. **A tarefa derivada falha** se o documento produzido trouxer o enunciado sem URL e sem marcador de
   profundidade de leitura, ou se o texto não puder ser conferido contra a fonte (paráfrase com aspas).

## Busca de duplicata

`grep -l -i "enunciado oficial" research/oportunidades/OP-*.md` (sem `.log.md`) devolve só `OP-692`
(`em_tarefa`, apontando o lab do milênio, sem tarefa) e `OP-693` (`sem_desfecho`, origem de `T-220`).
Nenhuma das duas pede a transcrição como entrega própria: `OP-692` a lista como primeiro dado do lab, e
`OP-693` presume que ela exista. Não é duplicata; é o insumo comum às duas.

**Bloqueio associado:** `T-220` foi para `bloqueada` citando esta oportunidade, a partir de
`contexto_pendente`, sem bundle montado (agente-4, 2026-10-06). Saída esperada: `contexto_pendente`
quando o verbatim existir no acervo, ou reescopo do `diretor` (por exemplo, trocar o claim-teste por um
cujo enunciado externo já esteja transcrito com fonte — hoje só o de Navier–Stokes em `DEC-011` l.128,
que é caso de resposta conhecida e não serve como segundo claim).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
