---
id: PROP-T-045
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### tarefa: medir se `0.894` sobrevive — a clausula que separa as saidas (2) e (3) de `OP-053`

- objetivo: sob detrend linear (`μ·π(X)`) em `Σa_p/√p`, o expoente `θ` medido converge a `0.894`
  e sobrevive ao diagnostico de variancia trivial `O(X/ln X)` de `C-108`, ou o valor e artefato do
  detrend?
- morte: rodar `m2_ec_fast.cpp` (produtor declarado do `0.894`, `resultados_m2_ec_2026-05-16.md:47`)
  e `m2_ec_logdetrend*.cpp` na **mesma** entrada, maquina, flags e metrica, com ground truth
  (`π(10⁶)=78498`, `π(10⁸)=5761455`) impresso no output. Se `θ_LIN` reproduzir `0.894 ± 0.005` **e**
  o residuo detrended nao colapsar sob shuffle da ordem dos `a_p`, o valor sobrevive como medicao e
  a saida indicada e a (3) com clausula. Se `θ_LIN` nao reproduzir, ou se o shuffle preservar o
  expoente (assinatura de variancia trivial, ordem-invariante, como `verify_r09_wall_resultado.md`
  mede para `C-108`), o valor esta derrubado e a saida indicada e a (2).
- porque: `T-045` fechou em *"(2) ou (3) sem meio de escolher"*. A escolha e medicao, e o corpus
  congelado esta **empatado contra si mesmo**: `resultados_m2_ec_logdetrend_2026-05-17.md:11` chama
  o detrend linear de *"insuficiente"*, e `resultados_m2_ec_logdetrend_v2_2026-05-17.md:29` diz
  *"O detrending linear (μ·π) está CORRETO. O R²=1.000000 prova isso."* — mesma data, mesma familia.
  Nenhuma leitura documental adicional desempata. **Distinta de `T-049`**, que e bibliografica
  (se a celula de Evidencia da linha 101 substitui ou convive com `0.894`); esta roda codigo. Se o
  revisor achar que `T-049` deve rodar primeiro, a ordem importa e a dependencia e essa.

### oportunidade: `F-02` retrata `C-013` com enunciado e motivo, e nada disso entrou no ledger append-only

- tipo: defeito
- porque: `obsidian/brain/fronteiras/F-02_curvas_elipticas.md` declara `C-013` retratado em dois
  campos — `retracted: [C-012, C-013]` (linha 7) e a linha 30 riscada, *"θ_EC = 0.894 mede GRH —
  RETRATADO"*, com motivo na linha 31 (*"Valor reflete variância trivial de random walk, não
  estrutura espectral"*). Isso e uma retratacao **completa em conteudo** (enunciado + motivo) que
  **nunca recebeu `R-NN`** e nao existe em nenhuma das duas copias do ledger (`RETRACTIONS.md`,
  `REGISTRY` §3): `grep -F "C-013"` da 0 nos dois. `OP-053` supoe que so o resumo do `REGISTRY`
  afirma a retratacao, e a premissa e falsa — sao tres lugares afirmando e zero registrando.
  Alem disso o enunciado que `F-02:30` risca (*"θ_EC = 0.894 mede GRH"*, uma interpretacao) **nao e**
  o que `REGISTRY:101` registra (*"θ_EC(Σa_p/√p, detrend linear) = 0.894"*, uma medicao) — sao dois
  enunciados de tipos diferentes, e um pode cair com o outro de pe. O que se perde ao nao fazer:
  a saida (3) de `OP-053` (*"tirar `C-013` da linha 22"*) fica subdimensionada — executada como
  escrita, deixaria `F-02` declarando a retratacao em dois campos, e a contradicao migraria de
  dentro do `REGISTRY` para entre arquivos. A forma que vale fora deste caso: **o acervo tem
  retratacao sem numero, e nenhuma varredura de ledger a enxerga.**

### oportunidade: as duas copias do ledger de retratacoes divergem em texto em 8 das 13, e uma delas perde a evidencia

- tipo: defeito
- porque: `RETRACTIONS.md` e `REGISTRY` §3 sao tratadas como a mesma lista, e a contagem por termo
  bate em todos os termos buscados — mas a comparacao linha a linha (feita em `T-045`, secao 3 do
  resultado) mostra divergencia de texto em `R-01`, `R-02`, `R-03`, `R-04`, `R-08`, `R-11`, `R-12` e
  `R-13`. A mais cara e `R-11`: `RETRACTIONS.md:18` cita
  `artigos/07_selberg_duplication/preprint_selberg_duplication.tex`, e `REGISTRY.md:230` cita so o
  diretorio `artigos/07_selberg_duplication/` — quem consultar a copia do `REGISTRY` nao chega ao
  arquivo. E a propria evidencia de `R-12` (`RETRACTIONS.md:20`) documenta que a dessincronia ja
  aconteceu: *"(espelhado 20/jul — havia ficado só no REGISTRY §3)"*. O que se perde ao nao fazer:
  citacoes a "o ledger" continuam ambiguas, e um espelhamento futuro pode escolher a copia mais
  pobre. Nao toquei em nada: `T-045` so mediu. **Nao fiz busca de duplicata** — o bundle congelado
  traz apenas `OP-033`, `OP-053`, `OP-057` e `OP-118`, e o papel me proibe de ler a fila fora dele.
  Se ja existir oportunidade equivalente, esta e duplicata e deve ser recusada.
