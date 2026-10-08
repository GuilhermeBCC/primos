---
id: montagem:T-222:644ad8aa-c954-47c1-ab48-14f93d5f2f51
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-08
atualizado_em: 2026-10-08
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-222
papel: agente-cientifico
tarefa_sha256: 22ef27034176801ede3d95f47a744fbf1a948f99ef49f21c06b022b431b002e3
tarefa_contrato_sha256: 30765185f550a4c86bddd20325f8c62abf2bc851b739bc25d38b3294e2ac1009
outbox: [resultado.md, como-regenerar.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-222

## Instrucoes

Origem: ordem direta do dono em 2026-10-08 ('Pode iniciar a pesquisa relacionada aos primos'), sob DEC-012. Tarefa do dono: entra na frente de tudo (planejador.md secao 4). Admitida como frente do piloto de DEC-008 em research/governanca/piloto-frente-admitida.md. CONTEXTO. E o passo 1-2 do 'Teste minimo futuro' de fontes-legadas/labs/sato_tate_vertical_cliques/teorias/preparacao_c6_w3_bloqueada.md: fixar uma estrutura comum por transitividade, contar c4 na estrutura condicionada por metodo direto, e so depois comparar. A camada abaixo ja fechou assim: c5(P_p) = p(p-1) c3(Gamma)/40 com c3(Gamma) = S_512/3072 (fontes-legadas/labs/sato_tate_vertical_cliques/STATUS_GLOBAL_POS_512.md; research/linhagens/stv/STV-N-001.md). O fator 60 do objetivo e a mesma conta de incidencia (p(p-1)/4 arestas, 15 arestas por 6-clique, transitividade de arestas de P_p) e e hipotese a conferir, nao dado. T-095 (research/tarefas/T-095/outbox) tem contagens diretas c_k e o gate de tautologia; reuse como controle independente, nao como substituto da sua contagem. O QUE FAZER. (1) Contar c4(Gamma_p) por duas implementacoes independentes (ex.: JS e C++), que precisam concordar em todo p. (2) Conferir a identidade do fator 60 contra c6 direto em todos os p onde c6 direto for viavel, declarando quantos. (3) Definir u_p e T5(p) exatamente como STATUS_GLOBAL_POS_512.md os usa, e alpha(p) pela LMFDB 16.3.c.a com fonte; medir o posto da base antes do ajuste e declarar colinearidades (alpha pode ser combinacao de u). (4) Para d = 0,1,2,3, ajustar em aritmetica exata (racionais), declarar numero de parametros, numero de equacoes e excesso; um sistema fecha ou nao fecha, sem limiar de residuo. (5) Gate de tautologia: computar a mesma grandeza com o simbolo de Jacobi para q composto = 1 mod 4 e avaliar ali qualquer forma que fechar; se valer em q composto, e identidade formal vazia e se registra assim. (6) Entregar em outbox/resultado.md, com como-regenerar.md, dados em CSV e os comandos. NAO FACA. Nao usar nenhum valor, coeficiente ou invariante de exploratorio_c6/ ou de research/linhagens/stv/STV-dossie-c6.md como entrada. Nao comparar com 20.3.d.a, W3 nem 3F2 nesta tarefa. Nao declarar formula de c6 como resultado nem promover claim: e insumo para o lab. Nao escrever em fontes-legadas/, research/evidencias/ nem REGISTRY. Nao usar grep -i -F juntos. Nao alterar ferramenta nem norma (DEC-012). Criterio de aceitacao: tabela c4(Gamma_p) por p com as duas implementacoes; tabela da identidade do fator 60 com o numero de primos conferidos; tabela por d com parametros, equacoes, excesso, posto e veredito FECHA ou NAO FECHA; resultado do gate em q composto; e a entrega declara o que mediu, o que nao mediu e o limite do que afirma. NAO FECHA em todo d e desfecho valido, nao morte.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `agente-4`, 2026-10-08, etapa 0)

Contagem nova e ajuste exato novo. Nenhum numero entra de fora como entrada do ajuste: `c4`,
`c3`, `u_p`, `T5(p)` e `alpha(p)` sao computados pelo programa desta tarefa a partir das
definicoes da secao 2. Numeros de fontes congeladas servem SO como ground truth (secao 4).

Edicao autorizada: somente `research/tarefas/T-222/outbox/`. Obrigatorias: `resultado.md` e
`como-regenerar.md` (a `tarefa.md` exige o segundo; por isso esta no `outbox` do front matter).
Opcionais: `codigo/*.js` e `codigo/*.cpp` (programas com `module.exports` + `require.main ===
module` no JS), `tabelas/*.csv` e `tabelas/*.txt` (dados e saida integral), `propostas.md`.

**Correcao de propriedade feita na montagem.** A `tarefa.md` cita
`research/linhagens/stv/STV-N-001.md`. Pelo manifesto de propriedade
(`research/migracao/propriedade.md`, linha da entidade `STV-N-001`, fase `preparada`), a fonte
autoritativa e a origem legada
`fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/N-001-validacao-numerica-c075-cadeia-s512-c3-k5.md`
(sha256 `014d558f...`, igual ao `Hash legado` do manifesto). Congelar as duas seria dual-write; a
copia `research/` fica em Exclusoes. As definicoes de `u` e `T5` estao na origem legada (tabela
"Comparacao termo a termo", itens 10-12).

### 2. DEFINICOES (fixadas antes de medir)

- `chi(x)`: simbolo de Legendre mod `p` (no gate, simbolo de Jacobi mod `q`, com `chi(x) = 0` se
  `gcd(x, q) > 1`).
- `P_p`: grafo de Paley em `F_p`, `p = 1 mod 4`; `x ~ y` sse `chi(x - y) = 1`.
- `Gamma_p`: subgrafo de `P_p` induzido por `S_p = {x : chi(x) = 1 e chi(x - 1) = 1}` (vizinhanca
  comum da aresta `{0,1}`). `c_k(G)`: numero de subgrafos completos de `k` vertices.
- `u_p = A^2 - B^2`, com `p = A^2 + B^2`, `A` impar, `B` par (N-001 legado, item 12: "o quadrado
  impar menos o par").
- `a_x = -sum_{t in F_p} chi(t(t-1)(t-x))`; `T5(p) = sum_{x=2}^{p-1} chi(x) a_x^2 + (p - 3)` (N-001
  legado, itens 10-11, incluindo o limite inferior `x >= 2`).
- `alpha(p)`: coeficiente da forma CM de peso 3, nivel 16, com CM por `Q(i)`. **A LMFDB nao e
  lida nesta tarefa (sem rede): o rotulo `16.3.c.a` fica `[NAO LIDO]` (AGENTS.md secao 2.11).**
  `alpha` vem de derivacao, por DUAS rotas que tem de concordar em todo `p` da faixa:
  - rota H (caractere de Hecke): para `p = 1 mod 4`, `pi = A + Bi` com `A` impar, `B` par
    (`pi = 1 mod 2` a menos de sinal, o que `pi^2` nao ve); `alpha(p) = pi^2 + conj(pi)^2 =
    2(A^2 - B^2)`; para `p = 3 mod 4`, `alpha(p) = 0`. Caractere `psi((pi)) = pi^2`, condutor `(2)`,
    nivel `|disc Q(i)| * N((2)) = 4 * 4 = 16`, peso `2 + 1 = 3`;
  - rota E (produto eta): coeficiente de `q^n` em `eta(4z)^6 = q prod_{m>=1} (1 - q^{4m})^6`,
    expandido em inteiros exatos.
  Conferencias internas obrigatorias, impressas: H = E em todo primo da faixa; `a(n) = 0` para
  `n = 3 mod 4`; multiplicatividade `a(mn) = a(m)a(n)` para `gcd(m,n) = 1`, `m,n <= 200`; relacao
  de Hecke `a(p^2) = a(p)^2 - chi_{-4}(p) p^2` para `p` impar `<= 40`; cota de Ramanujan
  `|a(p)| <= 2p`. A identificacao de `eta(4z)^6` com o rotulo `16.3.c.a` NAO e conferida; o que
  se afirma e so que `alpha` e a forma de peso 3, nivel 16, caractere `chi_{-4}`, CM por `Q(i)`
  definida acima. Se H e E discordarem, o ajuste roda sem `alpha` e isso e declarado.
- `M_d` (d = 0..3): colunas `p^i * g`, `i = 0..d`, `g in {1, u_p, u_p^2, T5(p), alpha(p)}`;
  parametros = `5(d + 1)`. Equacoes = numero de primos do conjunto de ajuste.

### 3. HIPOTESE, PREDICAO E CRITERIOS (pre-registro; a hipotese e de Guilherme)

- **Hipotese (preparacao_c6_w3_bloqueada.md, "Hipotese futura"):** se `K_6(P_p)` se reduz por
  incidencia a 4-cliques numa estrutura condicionada, o residuo nao polinomial envolve somas de
  genero 2 ou termos `3F2`/modulares. A pergunta desta tarefa e o primeiro filtro: `c4(Gamma_p)` ja
  fecha no modulo de `c5` (`{1, u, u^2, T5}` com o controle CM `alpha`)?
- **Predicoes do executor, escritas agora:** (a) `alpha(p) = 2u_p` em todo primo (colinearidade
  exata; posto de `M_d` = `4(d+1)`); (b) `d = 0..3`: NAO FECHA, por grau: `c4(Gamma_p) ~
  C(p/4, 4)/2^6 ~ p^4/393216` [hipotese; `4^4*24*64 = 393216` por `node -e "console.log(4**4*24*64)"`], e `p^4` nao esta em `M_3`; (c) identidade do fator 60 confere em
  todo `p` conferido (conta de incidencia + transitividade de arestas).
- **Veredito por d:** monta `A x = y` (`y = c4(Gamma_p)`), elimina em racionais exatos (BigInt).
  **FECHA** sse `posto(A) = posto([A|y])` **e** `excesso = equacoes - parametros >= 10`.
  **NAO FECHA** sse `posto([A|y]) > posto(A)`. Consistente com excesso `< 10`: `INDETERMINADO`.
  Publicar tambem `equacoes - posto`. Nenhum limiar de residuo.
- **Conjunto de ajuste:** todos os primos `p = 1 mod 4`, `5 <= p <= 1601` (a faixa e fixada agora;
  se o tempo nao der, o limite efetivo e declarado e o veredito usa so o que as duas
  implementacoes contaram). Sensibilidade (nao muda veredito): mesmo ajuste so com `p >= 101`.
- **Extensao declarada, FORA da tabela de aceitacao:** `d = 4, 5`, mesmas regras. Existe porque a
  predicao (b) diz que `d <= 3` nao alcanca o termo `p^4`; sem ela o NAO FECHA de `d <= 3` nao
  separa "grau insuficiente" de "base insuficiente".
- **Controle positivo do ajustador:** o mesmo ajuste sobre `y = c3(Gamma_p)` contado. Esperado:
  NAO FECHA em `d <= 2`, FECHA em `d = 3` com coeficientes de `S_512/3072`
  (`STATUS_GLOBAL_POS_512.md`). Se falhar, nenhum veredito sobre `c4` vale.
- **Controle nulo:** `y` embaralhado entre primos, 20 seeds, em cada `d` (incl. extensao).
  Qualquer seed que FECHE anula o FECHA daquele `d` (sem poder discriminante).
- **Criterio de morte:** o da `tarefa.md`, sem reescrita. Ramo (3): a identidade
  `c6 = p(p-1) c4/60` falhando em algum `p` conferido proibe o fator 60 na entrega.
- **Rigor pretendido:** R2 (contagem exata, algebra linear exata; sem prova formal).

### 4. GROUND TRUTH (papel secao 3), impresso pelo programa antes de qualquer ajuste

(G1) `|S_p| = (p - 5)/4` e `c3(P_p) = p(p-1)(p-5)/48` contado direto, nos primos onde `c3(P_p)`
for contado; (G2) `c3(Gamma_p)` contado = `S_512/3072` com `u`, `T5` desta tarefa, em TODO primo
da faixa (`STATUS_GLOBAL_POS_512.md`; N-001 legado); (G3) `c4(Gamma_p) = 0` para `p < 97` e
`c4(Gamma_97) = 70` (`STATUS_GLOBAL_POS_512.md`, S1-272 e S1-306); (G4) `c6(P_p)` contado direto
por esta tarefa confere com as colunas `c6_M0/c6_M1/c6_M2` de `T-095/outbox/dados-contagens.csv`
nos primos comuns. Falhou qualquer um: nenhum resultado do programa vale. O ancoramento (G2)
exercita `u`, `T5` e a construcao de `Gamma`; ele NAO exercita `c4` nem `alpha` (OP-447) — `c4`
e conferido por (G3), pelas duas implementacoes e pela identidade do fator 60.

### 5. DUAS IMPLEMENTACOES, c6 DIRETO, GATE

- `c4(Gamma_p)`: JS (bitsets de vizinhos superiores, interseccao recursiva) e C++ (matriz de
  adjacencia, laco sobre arestas e pares de vizinhos comuns superiores). Algoritmos distintos;
  concordancia exigida em todo `p` e todo `q` do gate. O C++ tambem recomputa `|S|`, `c3(Gamma)`,
  `u`, `T5` como conferencia cruzada.
- `c6(P_p)` direto: contagem global de 6-cliques de `P_p` sem usar transitividade (C++),
  obrigatoria para todo `p = 1 mod 4`, `p <= 409` (cobertura de T-095), estendida ate onde o tempo
  permitir; declarar quantos primos.
- **Gate (tarefa item 5):** `q` composto, `q = 1 mod 4`, `9 <= q <= 1001`, `Z/qZ` com simbolo de
  Jacobi. Computar `|S_q|`, `c3(Gamma_q)`, `c4(Gamma_q)` (duas implementacoes), `T5(q)` pela mesma
  formula com Jacobi, `alpha(q)` pela rota E (definida para todo `n`), e todas as representacoes
  `q = A^2 + B^2` (`A` impar, `B` par, `A, B >= 0`). Toda forma que FECHAR (aceitacao, extensao e
  o controle `c3`) e avaliada em cada `q`: "vale em q" se alguma representacao reproduz a contagem;
  `q` sem representacao e "nao avaliavel" e nao conta. Forma que vale em TODO `q` avaliavel (pelo
  menos 5) e **identidade formal vazia**. Se nada fechar, o gate publica as contagens e diz que
  nao ha forma a avaliar.

### 6. PORTAO DE PRECEDENCIA (papel secao 0.2)

Nao se aplica: a tarefa nao afirma novidade; mede pertencimento de uma contagem a um modulo
fixado pelo dono. Nenhuma busca de precedencia foi rodada e nenhuma afirmacao de ausencia de
precedente sai daqui. Precedente interno conhecido e congelado: o lab ja decompos `c4(Gamma_e)`
por orbitas de caracteres (S1-238..S1-310 em `STATUS_GLOBAL_POS_512.md`), sem formula fechada.

### 7. PROMOCAO, CLASSIFICACAO, TEMPO

NAO promover claim; nao declarar formula de `c6` como resultado; nao tocar REGISTRY,
`fontes-legadas/`, `research/evidencias/`. Declare `passou | falhou | inconclusivo | erro` e o
rigor. Tempo de parede e informativo (papel secao 5, OP-440). Execucoes longas em background com
log no scratchpad da sessao. Claim token: `pasta/lease/lease.md`, unica leitura operacional fora
do bundle.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | 31ed901cd96c32a21cb92f489dfd16d9630b558d8f106f21696f9458adeef876 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | db74adb4d2c49d1e33b4368289a86be2b00bdd476ccfaee339d46539a2435c63 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 4f75874a7d773190f0d6c3641680e9b3140155e41a6c381f731c975fb3e510bf | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 10e3a28e0dbe2062632443d8c255f3f7f9e1240095b07f488b3f0276a6009dbb | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 7ec6767b47386bef7e17a34b58fce39b7b18407553b95c96edd8bf698f127b0d | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| STV-PREP-C6-W3 | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/preparacao_c6_w3_bloqueada.md | fe355b19d007ceefda975c09e6e22b7ee30d35a0d78db124451bdcea1f7990df | origem da tarefa: "Teste minimo futuro" passos 1-2, "Hipotese futura" (de Guilherme) e o controle CM `{1,p,p^2,u,u^2,alpha}` com 16.3.c.a. Entidade ausente do manifesto de propriedade: legado autoritativo |  |
| STV-STATUS-GLOBAL-POS-512 | fontes-legadas/labs/sato_tate_vertical_cliques/STATUS_GLOBAL_POS_512.md | 0c3cd1b840178d61b61a492f93aa1b47f82aaf1523baf84b03b2f26870b5d029 | S_512, c3(Gamma) = S_512/3072, c5 = p(p-1)c3/40 (ground truth G2); c4(Gamma_97) = 70 e primeiro c4 nao zero em p = 97 (G3); "/60 fechado para K_6"; J(p) = 2u_p; decomposicao orbital de c4(Gamma_e) S1-238..S1-310. Fase preparada: legado autoritativo |  |
| STV-N-001 | fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/N-001-validacao-numerica-c075-cadeia-s512-c3-k5.md | 014d558fa9edcbef63e5276a20bf6dd0f84555fe163623085e95c1f383d11b39 | definicoes exatas de u (impar^2 - par^2), a_x e T5 (x >= 2, + (p-3)), conferidas contra codigo. Fase preparada: legado autoritativo (a tarefa cita a copia research/, ver Exclusoes) |  |
| RES-T-095 | research/tarefas/T-095/outbox/resultado.md | b09f55723f1b52bd499448654a01fa096ecce083ee85fe69446553426285f6cf | controle independente: metodos M0/M1/M2 de contagem de c_k(P_p), convencao de sinal, desenho do gate em q nao-primo. T-095 concluida, artefato imutavel |  |
| T-095.dados-contagens | research/tarefas/T-095/outbox/dados-contagens.csv | 3fece13245132d3859b1c501d38c995c14120dbc1dc0b7ba2fdc829aecca2717 | ground truth G4: c6(P_p) direto por tres metodos, p = 1 mod 4, p <= 409. Usado so como conferencia da contagem propria, nunca como entrada do ajuste. T-095 concluida |  |
| T-095.como-regenerar | research/tarefas/T-095/outbox/como-regenerar.md | f67d9d69a26fc770b617569285a9b24e7cfa18fb414d530858c7dae1d0b42897 | colunas e comandos de dados-contagens.csv (le-se o que cada coluna conta). T-095 concluida |  |
| T-095.gate | research/tarefas/T-095/outbox/codigo-gate-tautologia.js | 76ed092c8efe83001eaa375d7a3695f940f52268143bf4c9d2b1801387cdc716 | referencia de desenho do gate (teste de representacao q = a^2+b^2 multipla); o gate desta tarefa e em Z/qZ com Jacobi, como a tarefa manda. T-095 concluida |  |
| research.governanca.piloto-frente-admitida | research/governanca/piloto-frente-admitida.md | e3b996051aceb27b4b6908d5934e6e84931c707c0176ec6ce11b34f9c5cdadf1 | admissao da frente (T-222, DEC-008) e cotas |  |
| DEC-012 | research/governanca/DEC-012-duas-semanas-so-de-pesquisa.md | 9734e48254aad088c4359d0aad5ade3cfcd18e50cf8616b7b3f65c9c8bbefa7f | regime da tarefa: nao alterar ferramenta nem norma |  |

## Exclusoes

| caminho | motivo |
|---|---|
| fontes-legadas/labs/sato_tate_vertical_cliques/exploratorio_c6/ (arvore inteira) | proibida pela tarefa (NAO FACA) e pelo ramo (4) do criterio de morte: nenhum valor de la entra |
| research/linhagens/stv/STV-dossie-c6.md | proibida pela tarefa (NAO FACA) |
| fontes-legadas/labs/sato_tate_vertical_cliques/DOSSIE_C6.md | veredito sobre W3/3F2/newform de peso 3 (sobreajuste); a tarefa proibe comparar com W3/3F2/20.3.d.a, e o dossie carrega coeficientes de c6 que nao podem virar entrada. O aviso de topo de preparacao_c6_w3_bloqueada.md ("leia o dossie antes de usar qualquer numero deste arquivo") nao se aplica: nenhum numero daquele arquivo e usado |
| fontes-legadas/labs/sato_tate_vertical_cliques/w3_langlands/ | W3/Langlands, fora do escopo pela tarefa |
| research/linhagens/stv/STV-N-001.md | copia research/ da entidade STV-N-001 em fase preparada; a origem legada autoritativa esta congelada. Congelar as duas seria dual-write |
| research/linhagens/stv/ (demais arquivos, inclusive STV-status-global-pos-512.md) | copias research/ de entidades em fase preparada/legado ou documentos da linhagem fora da pergunta; o legado autoritativo do que e usado esta congelado |
| fontes-legadas/labs/sato_tate_vertical_cliques/SCHEDULER_PESQUISA.md | o "GATE DE TAUTOLOGIA" dele manda rodar detector_tautologia_polinomial.js, que mede se uma COLUNA e polinomio em p (OP-004/OP-346); o gate desta tarefa e o item (5) da tarefa.md, operacionalizado na secao 5 das instrucoes. SCHEDULER legado orfao |
| fontes-legadas/labs/sato_tate_vertical_cliques/teorias/ (demais arquivos, inclusive *_c4_gamma_v1.md, bloco_*_c4_gamma_v1.md, classificacao_*_c4_gamma_v1.md) | decomposicao orbital parcial de c4(Gamma_e) por caracteres (S1-238..S1-310), resumida em STATUS_GLOBAL_POS_512.md congelado; nenhuma forma fechada de c4 a conferir; esta tarefa conta c4 direto e ajusta modulo fixado. Classe inteira excluida em bloco (OP-367) |
| fontes-legadas/labs/sato_tate_vertical_cliques/validacoes/, resultados/, referencias/, red_team/, pesquisa/ (exceto N-001), PLANEJAMENTO_EXTRACAO_MAXIMA.md | scripts, tabelas e auditorias do lab; os numeros usados como ground truth vem do STATUS e do N-001 congelados; a contagem e propria |
| research/tarefas/T-095/outbox/ (codigo-ajuste.js, codigo-contagem.cpp, codigo-contagem.js, dados-ansatz.json, dados-contagens.json, propostas.md, saida-bruta.txt) | o ajuste de T-095 e sobre c_k(P_p)/(p(p-1)) em (p,a), outra base; contagens reimplementadas aqui de forma independente; o CSV congelado basta como controle |
| research/tarefas/T-096/ a T-221/ e research/revisoes/RC-T-095*.md | regra de serie (OP-367): nenhuma conta c4(Gamma_p) nem ajusta em M_d; RC-T-095 julga o ansatz de Jacobi de T-095, nao a contagem de c6 usada como controle |
| research/governanca/DEC-008-piloto-de-frente-cientifica.md | regime do piloto; o que vincula esta tarefa (admissao, cotas) esta em piloto-frente-admitida.md congelado |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
