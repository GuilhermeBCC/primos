---
id: montagem:T-223:fb18eb11-ac48-411e-82e1-adaf2ef81445
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-08
atualizado_em: 2026-10-08
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-223
papel: agente-cientifico
tarefa_sha256: 556d45dcdd5a5ff8e8d7ce8ae3fde3e9ba1a4cd31aca066a38f190a286084de1
tarefa_contrato_sha256: 16419bdf2b2a95b7e64abc5d73c1d2c34335368c907720a738fda83bc61d3387
outbox: [resultado.md, como-regenerar.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-223

## Instrucoes

Proposta pelo executor de T-222, confirmada por agente-2. Motivo declarado: RES-T-222 mediu NAO FECHA em todo d = 0..5 (posto([A|y]) = posto(A) + 1 em todos), inclusive na extensao d = 4, 5 que alcanca o termo p^4: a falta nao e de grau, e de gerador. E o passo 3-4 do "Teste minimo futuro" de preparacao_c6_w3_bloqueada.md (expandir por caracteres, separar termos conhecidos), agora com a contagem e o fator 60 conferidos. CRITERIO DE MORTE: o sistema com o invariante novo continua NAO FECHA em todo d <= 5 com os 120 primos p = 1 mod 4 em [5,1601] de RES-T-222 (fonte: tabelas/saida-executar.txt, linha 1, gerada por codigo/executar.js); ou um FECHA que tambem vale em todo q composto avaliavel (identidade formal vazia) NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `agente-1`, 2026-10-08, etapa 0)

Ajuste exato novo sobre contagens ja medidas. A hipotese de fundo e de Guilherme Farias Lima
(`preparacao_c6_w3_bloqueada.md`, "Hipotese futura": o residuo nao polinomial de `K_6(P_p)` via
4-cliques numa estrutura condicionada envolve somas de genero 2 ou termos `3F2`/modulares).
Esta tarefa testa UM gerador novo, pre-registrado abaixo, e nada mais.

Entradas: `c4(Gamma_p)`, `c3(Gamma_p)`, `u_p`, `T5(p)` dos 120 primos `p = 1 mod 4`, `5 <= p <= 1601`,
lidos de `research/tarefas/T-222/outbox/tabelas/c4_gamma.csv` (T-222 `concluida`, artefato
imutavel, congelado), e as contagens dos 170 `q` compostos de `gate_contagens.csv`. O executor
RECONTA `c4`, `c3`, `u`, `T5` por implementacao propria (algoritmo distinto dos de T-222) em
todos os 120 primos e em pelo menos 20 `q` compostos, e o ajuste so roda se a recontagem bater
em 100% dos pontos recontados. O invariante novo e computado so por esta tarefa.

Edicao autorizada: somente `research/tarefas/T-223/outbox/`. Obrigatorias: `resultado.md` e
`como-regenerar.md`. Opcionais: `codigo/*.js`, `codigo/*.cpp` (JS com `module.exports` +
`require.main === module`), `tabelas/*.csv`, `tabelas/*.txt`, `propostas.md`.

**Propriedade.** `STV-N-001` e `STV-STATUS-GLOBAL-POS-512` estao em fase `preparada`
(`research/migracao/propriedade.md`): congeladas pela ORIGEM legada em `fontes-legadas/`; as
copias em `research/linhagens/stv/` ficam em Exclusoes (dual-write), como em T-222.

### 2. O INVARIANTE NOVO (pre-registro; nao se troca depois de ver resultado)

Definicoes herdadas sem mudanca (N-001 legado itens 10-12; RES-T-222 secao 3): `chi` = Legendre
mod `p`; `a_x = -sum_{t in F_p} chi(t(t-1)(t-x))`; `T5(p) = sum_{x=2}^{p-1} chi(x) a_x^2 + (p-3)`;
`u_p = A^2 - B^2`, `p = A^2 + B^2`, `A` impar, `B` par.

**Invariante unico pre-registrado: o terceiro momento torcido dos tracos de Legendre,**

    M3(p) = sum_{x=2}^{p-1} chi(x) chi(x-1) a_x^3      (inteiro; termos x = 0, 1 sao nulos)

computado por definicao: tabela `a_x` para todo `x` em `O(p^2)` em inteiros exatos (BigInt na
soma), depois a soma. No gate, a mesma formula em `Z/qZ` com o simbolo de Jacobi (`chi = 0` se
`gcd > 1`), `t` em `0..q-1`, `x` em `2..q-1`.

**Por que este e nao outro (razao escrita antes de medir).** Na expansao por caracteres de
`24*2^14*c4(Gamma_p)` (14 arestas: 8 ancoradas em `0,1` e 6 internas; STATUS S1-239..S1-310), o
termo do grafo de 11 arestas em que um vertice livre `x` liga a `0` e `1` e os outros tres
vertices livres `y, z, w` ligam cada um exatamente a `{0, 1, x}` reduz, somando `y, z, w` (cada um
de grau 3: `sum_y chi(y(y-1)(y-x)) = -a_x`), a `-M3(p)` mais somas com menos variaveis livres
(correcoes de distincao `y = z` etc.). E o analogo, um degrau acima, do papel de `T5` na camada
`c3(Gamma)` (tres vertices livres: momento de ordem 2). O STATUS registra que os graus `0..6` da
expansao fecharam em `p` e `u_p` e que graus `>= 7` nao fecharam em baseline `(p,u)`: o termo de
11 arestas esta nessa faixa. Isto e argumento do executor, nao verificado; NAO implica que
`c4` caiba no modulo com `M3`, porque outras somas de duas variaveis aparecem na expansao.

**Por que nao e combinacao dos geradores ja testados (OP-867, RES-T-222).** Os geradores testados
sao funcoes de `(p, u_p, T5(p))` — polinomios ate `u^3, u*T5, T5^2` —, o fator `(2/p)` e o corte
por classe mod 8. `M3` e uma soma sobre `x` de um cubo de `a_x`, nao uma funcao de `(p, u, T5)`
por construcao. Se ele cai NUMERICAMENTE no span de `p^i*{1,u,u^2,T5}` e medido ANTES do ajuste de
`y` (secao 3, passo P0) e publicado qualquer que seja; se cair, o invariante esta gasto e isso
e o resultado. Nao ha troca de invariante em nenhum caso. O exemplo da tarefa
`sum chi(x)chi(y)chi(x-y) a_x a_y a_{x-y}` e o coeficiente de forma de peso 4 nao foram escolhidos:
o primeiro nao corresponde a nenhum grafo da expansao que o executor saiba nomear; o segundo
arrisca ser reparametrizacao de `T5` (momento torcido de ordem 2), sem conferencia possivel sem rede.

Conferencias internas obrigatorias de `a_x` e `M3`, impressas antes de qualquer ajuste:
(I1) Hasse `|a_x| <= 2 sqrt(p)` (comparado como `a_x^2 <= 4p`) para todo `x` em `2..p-1`;
(I2) `a_x = 2 mod 4` para todo `x` em `2..p-1` (curva de Legendre com 2-torcao completa,
`p = 1 mod 4`) [argumento do executor, a conferencia mede]; (I3) as parcelas
`s(x) = chi(x)chi(x-1)a_x^3` sao invariantes por `x -> 1/x` e `x -> 1-x` (argumento do executor:
`a_{1/x} = chi(x) a_x`, `a_{1-x} = chi(-1) a_x`), conferido para todo `x` nos 120 primos; falhou
(I1)-(I3): nenhum resultado com `M3` vale; (I4) `T5` recalculado pela mesma tabela `a_x` bate com a
coluna `T5` de `c4_gamma.csv` em 120/120.

### 3. HIPOTESE, PREDICAO, VEREDITO, CONTROLES (pre-registro; hipotese de fundo de Guilherme)

- **Hipotese testada:** `c4(Gamma_p)` pertence ao modulo `N_d` = span racional das colunas
  `p^i * g`, `i = 0..d`, `g in {1, u_p, u_p^2, T5(p), M3(p)}`, para algum `d <= 5`.
  Parametros `5(d+1)` (5, 10, 15, 20, 25, 30); equacoes 120; excesso `120 - 5(d+1)` (115..90).
- **P0 (antes de ajustar y):** posto de `A_d` sem `M3` (`B_d`, esperado `4(d+1)` por RES-T-222) e
  com `M3`; publicar `posto(A_d) - posto(B_d)` e o nucleo de `A_d`. Se `< d+1`, declarar a
  colinearidade (quais `p^i*M3` caem no span) antes de olhar `y`.
- **Predicao do executor, escrita agora:** (a) `M3` independente: `posto(A_d) = 5(d+1)` em todo
  `d`; (b) `c4` NAO FECHA em `N_d` para todo `d = 0..5` (o executor espera que mais de uma soma de
  duas variaveis seja necessaria). Predicao nao e criterio: qualquer desfecho e valido.
- **Veredito por d:** eliminacao exata em racionais (BigInt). FECHA sse `posto(A) = posto([A|y])`
  e excesso `>= 10`; NAO FECHA sse `posto([A|y]) > posto(A)`; consistente com excesso `< 10`:
  INDETERMINADO. Publicar `equacoes - posto`. Nenhum limiar de residuo.
- **Sensibilidade (nao muda veredito):** o mesmo ajuste so com `p >= 101` (109 primos).
- **Controle positivo 1 (ajustador):** `y = c3(Gamma_p)` na base `N_d`: esperado NAO FECHA em
  `d <= 2` e FECHA em `d = 3` com coeficientes de `S_512/3072` e coeficientes de `p^i*M3` nulos
  (se `M3` independente). Falhou: nenhum veredito sobre `c4` vale.
- **Controle positivo 2 (coluna M3 plantada):** `y_plant = p*M3 - 5u + T5` (no span de `N_1`):
  esperado FECHA em todo `d >= 1` com esses coeficientes. Falhou: o pipeline do invariante esta
  errado e nenhum veredito vale.
- **Controle nulo 1:** `c4` embaralhado entre primos, 20 seeds, em cada `d`. Qualquer seed que
  FECHE anula o FECHA daquele `d`.
- **Controle nulo 2:** coluna `M3` embaralhada entre primos (20 seeds), `y = c4` verdadeiro, em
  cada `d`. Qualquer seed que FECHE anula o FECHA daquele `d` (o invariante nao discriminaria).
- **Gate em q composto:** toda forma que FECHAR (c4, e os controles positivos 1 e 2) e avaliada nos
  170 `q = 1 mod 4` compostos de `[9, 1001]` (lista e contagens de `gate_contagens.csv` de T-222;
  `M3(q)` computado aqui; `c4(Gamma_q)` reconferido por implementacao propria em >= 20 `q`). "Vale
  em q" se alguma representacao `q = A^2 + B^2` (`A` impar, `B` par, `A, B >= 0`) reproduz o
  valor; `q` sem representacao e "nao avaliavel". Forma que vale em TODO `q` avaliavel (>= 5) e
  identidade formal vazia (ramo 2 do criterio de morte, se for a de `c4`).
- **Criterio de morte (o da `tarefa.md`, sem reescrita):** NAO FECHA em todo `d <= 5` nos 120
  primos; ou um FECHA de `c4` que tambem vale em todo `q` composto avaliavel. Se disparar, a
  transicao e `falhou --por-criterio-de-morte` e isso e resultado, nao erro.
- **Rigor pretendido:** R2.

### 4. GROUND TRUTH (impresso pelo programa antes de qualquer ajuste)

(G1) contagem de primos `p = 1 mod 4` em `[5,1601]` = 120 e lista igual a de `c4_gamma.csv`;
(G2) recontagem propria de `|S_p|`, `c3(Gamma_p)`, `c4(Gamma_p)`, `u_p`, `T5(p)` = colunas de
`c4_gamma.csv` em 120/120, e `c4(Gamma_q)`, `c3(Gamma_q)` = `gate_contagens.csv` em >= 20 `q`;
(G3) `3072*c3(Gamma_p) = S_512` com `u`, `T5` proprios em 120/120 (STATUS); (G4) `c4(Gamma_97) =
70` e `c4 = 0` para `p < 97` (STATUS S1-272/S1-306). O que cada ancora exercita (OP-447): G2-G4
exercitam `c3`, `c4`, `u`, `T5` e a construcao de `Gamma`; NENHUMA exercita `M3`. `M3` e
ancorado so pelas conferencias internas (I1)-(I3) e pelo controle positivo 2.

### 5. PORTAO DE PRECEDENCIA, PROIBICOES, TEMPO

Portao (papel 0.2) nao se aplica: a tarefa nao afirma novidade; mede pertencimento a um modulo.
Nenhuma afirmacao de ausencia de precedente sai daqui. A LMFDB e qualquer literatura nao sao lidas
(sem rede): rotulo de forma modular citado, se algum, sai `[NAO LIDO]`.
NAO usar nada de `exploratorio_c6/`, `STV-dossie-c6.md`, `DOSSIE_C6.md` (nao congelados, nao lidos
na montagem); nao comparar com `W3`, `3F2`, `20.3.d.a`; nao declarar formula de `c6`; nao
promover claim; nao escrever em `fontes-legadas/`, `research/evidencias/`, REGISTRY. Nao usar
`grep -i -F` juntos. Execucoes longas em background com log no scratchpad da sessao. Tempo de
parede informativo. Claim token: `pasta/lease/lease.md`, unica leitura operacional fora do bundle.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| STV-STATUS-GLOBAL-POS-512 | fontes-legadas/labs/sato_tate_vertical_cliques/STATUS_GLOBAL_POS_512.md | 0c3cd1b840178d61b61a492f93aa1b47f82aaf1523baf84b03b2f26870b5d029 | fonte cientifica autoritativa |  |
| STV-N-001 | fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/N-001-validacao-numerica-c075-cadeia-s512-c3-k5.md | 014d558fa9edcbef63e5276a20bf6dd0f84555fe163623085e95c1f383d11b39 | fonte cientifica autoritativa |  |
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
| RES-T-222 | research/tarefas/T-222/outbox/resultado.md | 55a9d6ff42b644db30b084ff69021638cfc653b7127e495c485f3973c6713acd | entrega de T-222 (concluida): definicoes, vereditos NAO FECHA d=0..5, controles, gate; base desta tarefa |  |
| T-222.como-regenerar | research/tarefas/T-222/outbox/como-regenerar.md | 2409c1fd0b7dff9db2e7ac3a0855ee93aaab7aa9f4ed42a45fbe065d8447568d | comandos que geram as tabelas de T-222 (concluida) |  |
| T-222.propostas | research/tarefas/T-222/outbox/propostas.md | 59db78070c79f4b53dbf0f242afc7d0ff5f3171090098b01793cf2f2b56d7b51 | proposta que originou T-223 (concluida) |  |
| T-222.ajuste.js | research/tarefas/T-222/outbox/codigo/ajuste.js | b0883776836507c8cd46c66887d67f6af1446202a9758f75d42275f1fb360177 | ajustador exato de T-222 (referencia; T-223 reimplementa/reusa com conferencia) |  |
| T-222.c4gamma.js | research/tarefas/T-222/outbox/codigo/c4gamma.js | 5c12c23092de62410373309c0b011212867292deb4d291d4a4b6e5363b5a6990 | contagem c4(Gamma) JS de T-222 (referencia de definicao; recontagem propria e distinta) |  |
| T-222.c4gamma.cpp | research/tarefas/T-222/outbox/codigo/c4gamma.cpp | 880250988baa5c9e043682ac9860561ebbf76519534081a80d1446eda194c5de | contagem c4(Gamma) C++ de T-222 (referencia) |  |
| T-222.c6direto.cpp | research/tarefas/T-222/outbox/codigo/c6direto.cpp | e9d7e541d5f3b44ef6e48c758668f221d1f265a1df49511f6625cc856c8b2ffa | contagem global de c6 de T-222 (so referencia; nao usada) |  |
| T-222.executar.js | research/tarefas/T-222/outbox/codigo/executar.js | 3b49f7b5a28a23fa25cc36e3cab89de09847355cd04ed59ecefcafca04958064 | orquestrador de T-222: definicoes de u, T5, alpha, gate e formato das tabelas |  |
| T-222.c4_gamma.csv | research/tarefas/T-222/outbox/tabelas/c4_gamma.csv | 42a59f3ccd9008635c359afae02956547ecac713f3873141873ce17c4d2ec843 | ENTRADA: c4, c3, |S|, u, T5 dos 120 primos (recontados por T-223 antes do uso) |  |
| T-222.gate_contagens.csv | research/tarefas/T-222/outbox/tabelas/gate_contagens.csv | 784cfecb2fb61624b4190bb64fa67d544d05ccdb37120c084ce0679ce46a70d4 | ENTRADA do gate: 170 q compostos, contagens e representacoes |  |
| T-222.saida-executar.txt | research/tarefas/T-222/outbox/tabelas/saida-executar.txt | 1c12b3ef270d2f2d63943dde8ccb76f1c26d2ca91730e3d11485ecf713f43aca | saida integral de T-222; linha 1 citada pelo criterio de morte |  |
| T-222.ajuste.csv | research/tarefas/T-222/outbox/tabelas/ajuste.csv | 3a3fc73cdf5b85536a207bd4a1e852d1b3d2c44929d5640a3275ffc1935988c0 | postos e vereditos de T-222 (comparacao do P0) |  |
| T-222.nulo.csv | research/tarefas/T-222/outbox/tabelas/nulo.csv | 8c7102b4097a831728508b21ba479f19fe1d8c3c16cf5336be4787b12375a9db | controle nulo de T-222 |  |
| T-222.gate_formas.csv | research/tarefas/T-222/outbox/tabelas/gate_formas.csv | 252748b9ab17873aa9afe9c539816ede786a2e2c244b1d583c6a0ceec68aa899 | gate de T-222 (forma de c3) |  |
| T-222.fator60.csv | research/tarefas/T-222/outbox/tabelas/fator60.csv | 1cc9245f64db9e5f1e5d11a97219cb4bf897b417cd0fc55a311684af06faa226 | identidade do fator 60 (contexto; nao usada no ajuste) |  |
| T-222.c4cpp_primos.csv | research/tarefas/T-222/outbox/tabelas/c4cpp_primos.csv | 087dbbc3a2d8c3ec513d11e351946625eac78a112623ad3ab68109ebcf5ab50b | saida C++ de T-222 nos primos (conferencia) |  |
| T-222.c4cpp_compostos.csv | research/tarefas/T-222/outbox/tabelas/c4cpp_compostos.csv | 3a68abf2018ab6bbd2f7d49a0bfaad84ef266587bdd04dd58b64bf17334b37be | saida C++ de T-222 nos compostos (conferencia) |  |
| T-222.c6direto.csv | research/tarefas/T-222/outbox/tabelas/c6direto.csv | 9028059178aacfdbc26fac956bfeea383238dee9e8ebd0d4011225011e076d80 | c6 global de T-222 (contexto; nao usada no ajuste) |  |
| RC-T-222 | research/revisoes/RC-T-222-c4-gamma-p-de-t-222-reproduz-por-terceira-implementacao-em-1.md | 984ea499bd4203ed744c69940c831675a7515d5b11d4ad0f6fe75aabd24e7669 | parecer de merito de T-222: reproducao, fator 60 provado por incidencia, alpha=2u identidade, sondas |  |
| OP-867 | research/oportunidades/OP-867-para-o-pre-registro-de-t-223-no-mesmo-conjunto-de-120-primos.md | faa233f5991c0629cac8edb01d3f674bab96781f10bc932c8ac661cde99e3be9 | sondas que ja nao fecham (u^3, uT5, T5^2, (2/p), mod 8, p>=401): leitura obrigatoria do pre-registro |  |
| STV-PREP-C6-W3 | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/preparacao_c6_w3_bloqueada.md | fe355b19d007ceefda975c09e6e22b7ee30d35a0d78db124451bdcea1f7990df | Hipotese futura e Teste minimo futuro (de Guilherme). Entidade ausente do manifesto de propriedade: legado autoritativo. Nenhum numero deste arquivo e usado |  |
| research.governanca.piloto-frente-admitida | research/governanca/piloto-frente-admitida.md | c3f0cb2f31d63d96e32fb0b309f1a842dec260100124d57bea95e1575f5b96c8 | admissao da frente T-223 (DEC-008) e cotas |  |
| DEC-012 | research/governanca/DEC-012-duas-semanas-so-de-pesquisa.md | 9734e48254aad088c4359d0aad5ade3cfcd18e50cf8616b7b3f65c9c8bbefa7f | regime: nao alterar ferramenta nem norma |  |

## Exclusoes

| caminho | motivo |
|---|---|
| fontes-legadas/labs/sato_tate_vertical_cliques/exploratorio_c6/ (arvore inteira) | proibida pela ordem desta rodada e por preparacao_c6_w3_bloqueada.md: nenhum valor de la entra; nao lida na montagem |
| research/linhagens/stv/STV-dossie-c6.md | proibida pela ordem desta rodada; nao lida |
| fontes-legadas/labs/sato_tate_vertical_cliques/DOSSIE_C6.md | proibida pela ordem desta rodada; nao lida. O aviso de topo de preparacao_c6_w3_bloqueada.md nao se aplica: nenhum numero daquele arquivo e usado |
| fontes-legadas/labs/sato_tate_vertical_cliques/w3_langlands/ | W3/Langlands fora do escopo; a tarefa nao compara com W3 |
| research/linhagens/stv/STV-N-001.md e research/linhagens/stv/STV-status-global-pos-512.md | copias research/ de entidades em fase preparada; a origem legada autoritativa esta congelada (dual-write evitado) |
| research/linhagens/stv/ (demais arquivos) | copias research/ ou documentos da linhagem fora da pergunta |
| fontes-legadas/labs/sato_tate_vertical_cliques/teorias/ (demais arquivos, inclusive *_c4_gamma_v1.md) | decomposicao orbital parcial de c4(Gamma_e), resumida no STATUS congelado; nenhuma forma fechada a conferir. Classe inteira em bloco (OP-367) |
| fontes-legadas/labs/sato_tate_vertical_cliques/validacoes/, resultados/, referencias/, red_team/, pesquisa/ (exceto N-001), SCHEDULER_PESQUISA.md, PLANEJAMENTO_EXTRACAO_MAXIMA.md | scripts, tabelas e auditorias do lab; os numeros usados vem de T-222 (recontados) e de STATUS/N-001 congelados |
| research/tarefas/T-222/bundle/, manifesto-montagem.md, eventos/, tentativas.jsonl | copias congeladas e rito de T-222; as fontes autoritativas que importam estao congeladas diretamente |
| research/tarefas/T-095/ e research/tarefas/T-096 a T-221, T-224+ (serie) | regra de serie (OP-367): nenhuma ajusta c4(Gamma_p) em M_d com gerador novo; T-095 foi ground truth de c6 em T-222, nao necessario aqui |
| research/oportunidades/ (demais OP), inclusive as 12 da ordem de despertar | so OP-867 trata do pre-registro de T-223; as demais sao de processo e nao tocam a pergunta |
| research/governanca/DEC-008-piloto-de-frente-cientifica.md | regime do piloto; o que vincula a tarefa esta em piloto-frente-admitida.md congelado |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
