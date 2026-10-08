---
id: montagem:T-224:83f538bf-da88-48be-a90c-04753c3f6e7b
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-08
atualizado_em: 2026-10-08
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-224
papel: agente-cientifico
tarefa_sha256: 4fb4b3b3501c24db3c82d80fde988c95726150ecfdc5f94867429664b86595d4
tarefa_contrato_sha256: 04e7561c144b88bbc75009c929daa083859954d68e73f762acca853facc509ae
outbox: [resultado.md, como-regenerar.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-224

## Instrucoes

Proposta pelo executor de sato-tate-vertical-cliques, confirmada por agente-6. Motivo declarado: T-223 falhou pelo criterio de morte (ajuste_t223.csv: postoAug = postoA + 1 em d = 0..5, excesso 115..90) e OP-867/OP-869 ja esgotaram os geradores de uma variavel e os polinomios em (u, T5); o passo 5 do Teste minimo futuro de preparacao_c6_w3_bloqueada.md pede formas modulares depois de separar os termos conhecidos. Os tres geradores sao fixados pelo diretor para impedir escolha depois de medir. Entradas por caminho: research/tarefas/T-223/outbox/ (codigo/t223.js, codigo/ajuste.js sha256 b0883776..., tabelas/contagens_t223.csv), research/tarefas/T-222/outbox/tabelas/c4cpp_primos.csv e c4cpp_compostos.csv, OP-867, OP-869, RC-T-223. NAO fazer: W3, 3F2 ou 20.3.d.a (tecnica descartada no lab.md); gerador fora dos tres; gate mod (p-5); promover claim; escrever em fontes-legadas/. Se G2/G3 nao forem os coeficientes que o diretor supos (identificacao com 4F3 nao lida), testar a definicao por produto eta assim mesmo e declarar. Atencao a OP-868: conferir que toda linha do manifesto de montagem entrou no bundle (nenhum '|' na finalidade). Se falhar, o proximo diretor nao propoe outro gerador (ver plano acima nesta decisao). CRITERIO DE MORTE: c4(Gamma_p) continua NAO FECHA em todo d <= 5 com cada um dos tres geradores sozinho e com os tres juntos, nos 120 primos (fonte: tabela de ajuste gerada pelo codigo da tarefa, linhas c4 por gerador e d); ou todo FECHA obtido tambem vale em todo q composto avaliavel (identidade formal vazia) NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `agente-5`, 2026-10-08, etapa 0)

Ajuste exato novo sobre contagens ja medidas, com tres geradores fixados pelo diretor antes de
qualquer dado (`tarefa.md`). A hipotese de fundo e de Guilherme Farias Lima
(`preparacao_c6_w3_bloqueada.md`, "Hipotese futura" e passo 5 do "Teste minimo futuro").
Declaracao de independencia: `agente-5` foi o diretor que PROPOS estes tres geradores (decisao
de continuidade em `research/labs/sato-tate-vertical-cliques/outbox/propostas.md`, confirmada por
`agente-6`) e agora monta e executa. Nao julga a entrega. A escolha dos geradores e anterior a
qualquer medicao deles; esta montagem nao acrescenta nem troca gerador.

Entradas: `contagens_t223.csv` de T-223 (`p, u, S, c3G, c4G, T5, M3` dos 120 primos
`p = 1 mod 4`, `5 <= p <= 1601`; T-223 `falhou`, terminal, artefato imutavel) e `gate_m3.csv` de
T-223 (170 `q` compostos com contagens e representacoes). Conferencia: `c4cpp_primos.csv`,
`c4cpp_compostos.csv`, `gate_contagens.csv` e `c4_gamma.csv` de T-222 (`concluida`). O executor
pode reutilizar funcoes de `t223.js` (congelado) para `a_x`, `T5`, `u` e contagens, desde que o
ground truth da secao 4 seja reimpresso pelo programa novo. Os tres geradores sao computados so
por esta tarefa.

Edicao autorizada: somente `research/tarefas/T-224/outbox/`. Obrigatorias: `resultado.md` e
`como-regenerar.md`. Opcionais: `codigo/*.js`, `codigo/*.cpp`, `tabelas/*.csv`, `tabelas/*.txt`,
`propostas.md`.

**Propriedade.** `STV-N-001` e `STV-STATUS-GLOBAL-POS-512` em fase `preparada`: congeladas pela
origem legada; copias em `research/linhagens/stv/` em Exclusoes (dual-write), como em T-222/T-223.

### 2. OS TRES GERADORES (pre-registro; nao se trocam depois de ver resultado)

Herdado sem mudanca (N-001 itens 10-12; RES-T-222 secao 3; RES-T-223 secao 3): `chi` = Legendre
mod `p`; `a_x = -sum_{t in F_p} chi(t(t-1)(t-x))`; `T5(p) = sum_{x=2}^{p-1} chi(x) a_x^2 + (p-3)`;
`u_p = A^2 - B^2`, `p = A^2 + B^2`, `A` impar, `B` par.

- **G1 = B2(p) = sum_{x in F_p} sum_{y in F_p} chi(x(x-1)y(y-1)(x-y)) a_x a_y** (inteiro; parcelas
  com `x` ou `y` em `{0,1}` ou `x = y` sao nulas). Rota 1: tabela `a_x` em `O(p^2)`, soma dupla em
  `O(p^2)`, BigInt na soma. Rota 2 (conferencia): definicao pura em `O(p^4)`, sem tabela, nos 10
  primos `p <= 89`. No gate: mesma formula em `Z/qZ` com Jacobi (`chi = 0` se `gcd > 1`).
  Origem: `T-223/outbox/propostas.md`, item 2 ("somas de duas variaveis com dois vertices de grau
  3"). Que B2 seja um termo da expansao de `24*2^14*c4` e argumento de quem propos, nao verificado.
- **G2 = b2(p)**, coeficiente de `q^p` em `eta(2z)^4 eta(4z)^4 = q prod_{m>=1} (1-q^{2m})^4 (1-q^{4m})^4`.
- **G3 = b3(p)**, coeficiente de `q^p` em `eta(2z)^12 = q prod_{m>=1} (1-q^{2m})^12`.
  G2 e G3: serie ate `q^1601` em BigInt. Rota 1: produto direto dos fatores truncados. Rota 2:
  `prod (1-x^m)` pelo teorema dos numeros pentagonais, depois potencias e substituicao `x = q^2`,
  `q^4`. As duas rotas iguais em todo `n <= 1601`. No gate, o coeficiente em `q` composto.

**Identificacao de G2, G3 [registrada antes de medir].** O diretor supos (memoria, `[NAO LIDO]`)
que G2 se liga a `4F3(1)` (Ahlgren-Ono) e G3 a um quintuplo de Ahlgren. Unica fonte local: a lista
de referencias de Dawsey-McCarthy 2020 (congelada), `[LIDO - so os titulos das refs. 1 e 2,
l.2357-2360; corpo dos dois trabalhos nao lido, sem rede]`: o titulo da ref. 1 fala em "twelfth
power of the eta function" sem dizer o argumento; o da ref. 2 nao nomeia forma. A identificacao
fica NAO VERIFICADA e nao e usada: testa-se a definicao por produto eta, como `tarefa.md` manda.
Nenhum rotulo LMFDB e citado como fato.

**Conferencias impressas antes de qualquer ajuste** (falhou: nenhum resultado com aquele gerador vale):
(I1) herdadas de T-223 para `a_x`: Hasse `a_x^2 <= 4p`, `a_x = 2 mod 4`, `T5` recalculado = coluna
`T5` em 120/120; (I2) B2 rota 1 = rota 2 nos 10 primos `p <= 89`; (I3) G2, G3 rota 1 = rota 2 em
todo `n <= 1601`, coeficientes de indice par nulos; (I4) primeiros coeficientes, contados a mao pelo
montador (conta do montador, o programa mede): `b2(1), b2(3), b2(5) = 1, -4, -2` e
`b3(1), b3(3), b3(5) = 1, -12, 54`; (I5) teste de autoforma de Hecke, informativo: `b(mn) = b(m)b(n)`
para `m, n` impares coprimos com `mn <= 1601`, `b(p^2) = b(p)^2 - p^{k-1}` (`k = 4` para G2,
`k = 6` para G3) para `p` primo impar com `p^2 <= 1601`, e `b(p)^2 <= 4 p^{k-1}`. Se (I5) falhar,
nao invalida o teste: declare que o produto eta nao se comporta como autoforma e siga com a
definicao.

### 3. HIPOTESE, PREDICAO, VEREDITO, CONTROLES (pre-registro)

- **Modulos:** para cada `G` em `{G1, G2, G3}`, `N_d(G)` = span racional de `p^i * g`, `i = 0..d`,
  `g in {1, u, u^2, T5, G}` (5(d+1) parametros, excesso 115..90); e `N_d(todos)` com
  `g in {1, u, u^2, T5, G1, G2, G3}` (7(d+1) parametros, excesso 113..78). `d = 0..5`. 120 equacoes.
- **Hipotese testada:** `c4(Gamma_p)` pertence a algum desses quatro modulos para algum `d <= 5`.
- **P0 (antes de ajustar y):** posto de `B_d` (sem gerador; esperado `4(d+1)`, `p0_posto.csv`) e de
  cada `A_d`; publicar acrescimo e nucleo. Se o acrescimo for menor que o numero de colunas novas,
  declarar quais `p^i * G` caem no span antes de olhar `y`.
- **Predicao do executor, escrita agora:** (a) cada gerador independente (acrescimo `d+1`; o
  conjunto, `3(d+1)`); (b) `c4` NAO FECHA nos quatro modulos em todo `d`. Predicao nao e criterio.
- **Veredito:** eliminacao exata em racionais (BigInt; `ajuste.js` congelado ou equivalente com o
  autoteste dele impresso). FECHA sse `posto(A) = posto([A|y])` e excesso `>= 10`; NAO FECHA sse
  `posto([A|y]) > posto(A)`; consistente com excesso `< 10`: INDETERMINADO. Publicar
  `equacoes - posto`. Nenhum limiar de residuo.
- **Sensibilidade (nao muda veredito):** os mesmos ajustes so com `p >= 101` (109 primos).
- **Controle positivo 1 (ajustador):** `y = c3(Gamma_p)` em cada modulo: esperado FECHA a partir de
  `d = 3` com os coeficientes de `S_512/3072` e coeficientes dos geradores nulos (se independentes).
  Falhou: nenhum veredito sobre `c4` vale.
- **Controle positivo 2 (plantado, um por gerador):** `y = p*G - 5u + T5` em `N_d(G)`, e
  `y = G1 + G2 + G3 + p*u` em `N_d(todos)`: esperado FECHA em todo `d >= 1` com esses coeficientes.
  Falhou: o pipeline daquele gerador esta errado e nenhum veredito com ele vale.
- **Controle nulo 1:** `c4` embaralhado entre primos, 20 seeds (`mulberry32(s)`, `s = 1..20`), em
  cada modulo e `d`. Qualquer seed que FECHE anula o FECHA daquele modulo e `d`.
- **Controle nulo 2:** coluna(s) do gerador embaralhada(s) entre primos, 20 seeds, `y = c4`
  verdadeiro (seeds `1001..1020` para G1, `2001..2020` para G2, `3001..3020` para G3,
  `4001..4020` para o conjunto, cada coluna com permutacao propria derivada da seed). Qualquer seed
  que FECHE anula o FECHA daquele modulo e `d`.
- **Gate em q composto:** toda forma que FECHAR (c4 e os controles positivos) e avaliada nos 170 `q`
  compostos de `gate_m3.csv` (contagens de T-223, conferidas contra `gate_contagens.csv` e
  `c4cpp_compostos.csv`), com `G(q)` computado aqui. "Vale em q" se alguma representacao
  `q = A^2 + B^2` (`A` impar, `B` par, `A, B >= 0`) reproduz o valor; sem representacao: "nao
  avaliavel". Forma que vale em TODO `q` avaliavel (>= 5) e identidade formal vazia.
- **Criterio de morte (o de `tarefa.md`, sem reescrita):** NAO FECHA em todo `d <= 5` com cada
  gerador sozinho e com os tres juntos; ou todo FECHA obtido vale em todo `q` composto avaliavel.
  Se disparar, a entrega declara `falhou` como estado de execucao e isso e resultado, nao erro.
- **Se algum FECHA sobreviver ao gate e aos nulos:** declarar como resultado experimental R2 numa
  amostra; nao promover; o passo seguinte (validacao em primos acima de 1601) e proposta, nao
  execucao desta tarefa.
- **Rigor pretendido:** R2.

### 4. GROUND TRUTH (impresso pelo programa antes de qualquer ajuste)

(G1) contagem de primos `p = 1 mod 4` em `[5,1601]` = 120, lista igual a `contagens_t223.csv`;
(G2) `S, c3G, c4G, T5` de `contagens_t223.csv` = `c4cpp_primos.csv` em 120/120, e `u` recalculado =
coluna `u` em 120/120; (G3) `3072*c3(Gamma_p) = S_512` com `u`, `T5` em 120/120 (STATUS; forma
impressa em RES-T-223 secao 6); (G4) `c4(Gamma_97) = 70` e `c4 = 0` para `p < 97`. O que cada ancora
exercita (OP-447): G1-G4 exercitam `c3`, `c4`, `u`, `T5`; NENHUMA exercita B2, b2 ou b3. Os
geradores sao ancorados so por (I1)-(I5) e pelo controle positivo 2.

### 5. PORTAO DE PRECEDENCIA, PROIBICOES, TEMPO

Portao (papel 0.2) nao se aplica: a tarefa nao afirma novidade; mede pertencimento a um modulo.
Nenhuma afirmacao de ausencia de precedente sai daqui. Literatura e LMFDB nao sao lidas (sem rede).
NAO: `W3`, `3F2`, `20.3.d.a` (tecnica descartada no `lab.md`); gerador fora dos tres; gate
`mod (p-5)`; nada de `exploratorio_c6/`, `STV-dossie-c6.md`, `DOSSIE_C6.md`; formula de `c6`;
promover claim; escrever em `fontes-legadas/`, `research/evidencias/`, REGISTRY. Nao usar
`grep -i -F` juntos. Execucoes longas em background com log no scratchpad. Tempo de parede
informativo, com `%CPU` se publicado (OP-440). Claim token: `pasta/lease/lease.md`, unica leitura
operacional fora do bundle.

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
| STV-STATUS-GLOBAL-POS-512 | fontes-legadas/labs/sato_tate_vertical_cliques/STATUS_GLOBAL_POS_512.md | 0c3cd1b840178d61b61a492f93aa1b47f82aaf1523baf84b03b2f26870b5d029 | fonte cientifica autoritativa: expansao por caracteres de c4 e c3(Gamma), S_512 (fase preparada, origem legada) |  |
| STV-N-001 | fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/N-001-validacao-numerica-c075-cadeia-s512-c3-k5.md | 014d558fa9edcbef63e5276a20bf6dd0f84555fe163623085e95c1f383d11b39 | fonte cientifica autoritativa: definicoes de a_x, T5, u (fase preparada, origem legada) |  |
| STV-PREP-C6-W3 | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/preparacao_c6_w3_bloqueada.md | fe355b19d007ceefda975c09e6e22b7ee30d35a0d78db124451bdcea1f7990df | Hipotese futura e Teste minimo futuro de Guilherme (passo 5: formas modulares). Entidade ausente do manifesto de propriedade: legado autoritativo |  |
| STV-REF-DAWSEY-MCCARTHY-2020 | fontes-legadas/labs/sato_tate_vertical_cliques/referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt | db1e92b54e4c54ffb7295033718620ce6513f4de92ce575a97735a8299c4f7f3 | unica fonte local que cita os trabalhos de Ahlgren e Ahlgren-Ono (lista de referencias l.2357-2360); so para declarar a profundidade da identificacao de G2 e G3. Entidade ausente do manifesto de propriedade: legado autoritativo |  |
| LAB-SATO-TATE-VERTICAL-CLIQUES | research/labs/sato-tate-vertical-cliques/lab.md | 7f6c136d4c44814b31737b6a5932f437f0b92c763666264874af9e2084651bc2 | tecnicas descartadas do lab (R-13, W3 via 3F2 e 20.3.d.a, gate mod p-5) |  |
| RES-T-223 | research/tarefas/T-223/outbox/resultado.md | ebc6ea7ff536b0fd78a35194b1c7c73a3c8dd4219a533a874c83c6c15950d18f | entrega de T-223 (falhou por criterio de morte): M3 independente, c4 NAO FECHA d=0..5, controles, gate; base desta tarefa | falhou |
| T-223.como-regenerar | research/tarefas/T-223/outbox/como-regenerar.md | f48b8c023c40b360cfade818f26040573009f91014d74a0b37c535382f83d476 | comandos de T-223 | falhou |
| T-223.propostas | research/tarefas/T-223/outbox/propostas.md | 6f95f790defb8973a8fa6c38fc2965605d58adfb1c1823126b073e4b96140e83 | propostas de T-223 com a origem de B2 (item 2) | falhou |
| T-223.t223.js | research/tarefas/T-223/outbox/codigo/t223.js | 6b650408795e79e5ef241761a10843957c09e1fb1f835bb1345844966afc8122 | codigo de T-223: recontagem propria de c3, c4, u, T5, a_x, gate; reutilizavel com ground truth reimpresso | falhou |
| T-223.ajuste.js | research/tarefas/T-223/outbox/codigo/ajuste.js | b0883776836507c8cd46c66887d67f6af1446202a9758f75d42275f1fb360177 | ajustador exato (copia byte a byte do de T-222, sha256 b0883776) | falhou |
| T-223.contagens | research/tarefas/T-223/outbox/tabelas/contagens_t223.csv | 0b9b271ab022d40002cd8c375809611e234f12226905542874a6bb3d8d3faca5 | ENTRADA: p, u, S, c3G, c4G, T5, M3 dos 120 primos (recontagem de T-223) | falhou |
| T-223.gate_m3 | research/tarefas/T-223/outbox/tabelas/gate_m3.csv | 3a0d43b4f46d573d8d8c3342ff61bbd24c6e052fa48acfb20d772571261d7edd | ENTRADA do gate: 170 q compostos com S, c3G, c4G, T5, M3 e representacoes | falhou |
| T-223.ajuste | research/tarefas/T-223/outbox/tabelas/ajuste_t223.csv | a74bed9d939b99083ad149fde191a669895ef72da542bea4d3b06ddc8254dbcb | postos e vereditos de T-223 (comparacao do P0) | falhou |
| T-223.p0 | research/tarefas/T-223/outbox/tabelas/p0_posto.csv | 064a32ccd9e3d0919a0cd0717b040fd6d26f94f8ff96d133fece5e3bdebc13b4 | P0 de T-223: posto de B_d = 4(d+1) | falhou |
| T-223.nulo | research/tarefas/T-223/outbox/tabelas/nulo_t223.csv | 0b0bdef2c9b321361895632edb03fc03e2f7514f5011119f35cf90a03ab3983c | nulos de T-223 | falhou |
| T-223.gate_formas | research/tarefas/T-223/outbox/tabelas/gate_formas_t223.csv | 19060bf67758fae528403b94a8823a2f2a36dace60f53075191019fc4c01e2c7 | gate de T-223 (controle c3 0/72, plantado 72/72) | falhou |
| T-223.saida | research/tarefas/T-223/outbox/tabelas/saida-t223.txt | da0a9503dca23ac74325046f00f1a1a6b58d759e9e092e49c18b39d15eccdec5 | saida integral de T-223 | falhou |
| RES-T-222 | research/tarefas/T-222/outbox/resultado.md | 55a9d6ff42b644db30b084ff69021638cfc653b7127e495c485f3973c6713acd | entrega de T-222 (concluida): definicoes, NAO FECHA d=0..5 em p^i vezes 1, u, u^2, T5, gate |  |
| T-222.c4cpp_primos | research/tarefas/T-222/outbox/tabelas/c4cpp_primos.csv | 087dbbc3a2d8c3ec513d11e351946625eac78a112623ad3ab68109ebcf5ab50b | ENTRADA de conferencia: contagens C++ de T-222 nos 120 primos |  |
| T-222.c4cpp_compostos | research/tarefas/T-222/outbox/tabelas/c4cpp_compostos.csv | 3a68abf2018ab6bbd2f7d49a0bfaad84ef266587bdd04dd58b64bf17334b37be | ENTRADA de conferencia: contagens C++ de T-222 nos q compostos |  |
| T-222.gate_contagens | research/tarefas/T-222/outbox/tabelas/gate_contagens.csv | 784cfecb2fb61624b4190bb64fa67d544d05ccdb37120c084ce0679ce46a70d4 | ENTRADA do gate: 170 q compostos e representacoes (lida por t223.js) |  |
| T-222.c4_gamma | research/tarefas/T-222/outbox/tabelas/c4_gamma.csv | 42a59f3ccd9008635c359afae02956547ecac713f3873141873ce17c4d2ec843 | ENTRADA: contagens JS e C++ de T-222 com u (a linha que caiu do bundle de T-223 por OP-868) |  |
| T-222.ajuste | research/tarefas/T-222/outbox/tabelas/ajuste.csv | 3a3fc73cdf5b85536a207bd4a1e852d1b3d2c44929d5640a3275ffc1935988c0 | postos e vereditos de T-222 |  |
| RC-T-222 | research/revisoes/RC-T-222-c4-gamma-p-de-t-222-reproduz-por-terceira-implementacao-em-1.md | 984ea499bd4203ed744c69940c831675a7515d5b11d4ad0f6fe75aabd24e7669 | parecer de merito de T-222 |  |
| RC-T-223 | research/revisoes/RC-T-223-t-223-c4-gamma-p-nao-fecha-em-p-i-1-u-u-2-t5-m3-d-0-5-reprod.md | 9e2f1cced7ad95fd512cf84426970d8d4bc881a34da9382285925e98dcafb8c7 | parecer de merito de T-223 |  |
| OP-867 | research/oportunidades/OP-867-para-o-pre-registro-de-t-223-no-mesmo-conjunto-de-120-primos.md | faa233f5991c0629cac8edb01d3f674bab96781f10bc932c8ac661cde99e3be9 | sondas em (u, T5), (2/p), mod 8 que ja nao fecham |  |
| OP-868 | research/oportunidades/OP-868-montar-contexto-js-build-descarta-em-silencio-linha-de-arqui.md | 95eded57e42c98dd49ac6e1d7f559ffac212563859fd746a283c6a15ae3d4f22 | defeito de build que descarta linha com barra vertical na finalidade (conferido nesta montagem) |  |
| OP-869 | research/oportunidades/OP-869-c4-gamma-p-tambem-nao-fecha-com-o-terceiro-momento-torcido-m.md | a547877a2e6a28d35c267116ff5e85dbe017e4f74d73672ae9c1972884a6ca41 | registro: M3 nao fecha |  |
| research.governanca.piloto-frente-admitida | research/governanca/piloto-frente-admitida.md | 52d2e42ed488672e31178113a4a54f7332e818aefa6a8865402a01ca2a19505b | admissao da frente T-224 (DEC-008) e cotas |  |
| DEC-012 | research/governanca/DEC-012-duas-semanas-so-de-pesquisa.md | 9734e48254aad088c4359d0aad5ade3cfcd18e50cf8616b7b3f65c9c8bbefa7f | regime: nao alterar ferramenta nem norma |  |

## Exclusoes

| caminho | motivo |
|---|---|
| fontes-legadas/labs/sato_tate_vertical_cliques/exploratorio_c6/ (arvore inteira) | proibida pela ordem e por preparacao_c6_w3_bloqueada.md; nao lida na montagem |
| research/linhagens/stv/STV-dossie-c6.md e fontes-legadas/labs/sato_tate_vertical_cliques/DOSSIE_C6.md | proibidas pela ordem; nao lidas |
| fontes-legadas/labs/sato_tate_vertical_cliques/w3_langlands/ | W3 fora do escopo (tecnica descartada) |
| research/linhagens/stv/STV-N-001.md e research/linhagens/stv/STV-status-global-pos-512.md | copias research/ de entidades em fase preparada; origem legada congelada (dual-write evitado) |
| research/linhagens/stv/ (demais arquivos) | copias research/ ou documentos da linhagem fora da pergunta |
| fontes-legadas/labs/sato_tate_vertical_cliques/teorias/ (demais arquivos) | decomposicoes orbitais parciais de c4(Gamma), resumidas no STATUS congelado; classe em bloco (OP-367) |
| fontes-legadas/labs/sato_tate_vertical_cliques/referencias/ (demais arquivos, inclusive fuselier_2007 e mccarthy_springfield_2024) | literatura de precedencia de c5/T5 e K4; a identificacao de G2 e G3 nao e usada no teste e nao se resolve sem o corpo de Ahlgren e Ahlgren-Ono, ausentes do acervo |
| fontes-legadas/labs/sato_tate_vertical_cliques/validacoes/, resultados/, red_team/, pesquisa/ (exceto N-001), SCHEDULER_PESQUISA.md, PLANEJAMENTO_EXTRACAO_MAXIMA.md | scripts e auditorias do lab; os numeros usados vem de T-222 e T-223 |
| research/labs/sato-tate-vertical-cliques/outbox/propostas.md | arquivo vivo editado por outros atores; a decisao do diretor que fixa os geradores esta transcrita em tarefa.md (secao Instrucoes) e resumida em instrucoes.md secao 2 |
| research/tarefas/T-223/bundle/ (inclusive instrucoes.md, recusado pelo build por estar fora de outbox e sem entidade no manifesto de propriedade; o pre-registro herdado esta reescrito nas secoes 2 a 4 destas instrucoes e resumido em RES-T-223 secoes 2 a 7), manifesto-montagem.md, eventos/, tentativas.jsonl, piloto.jsonl | copias congeladas e rito de T-223; as fontes que importam estao congeladas diretamente |
| research/tarefas/T-222/bundle/, codigo/, demais tabelas (c6direto, fator60, nulo, gate_formas, saida-executar), como-regenerar.md, propostas.md, eventos/ | o que T-224 usa de T-222 sao as contagens de conferencia; o codigo de T-222 e substituido pelo de T-223 (que o reconferiu) |
| research/tarefas/T-001 a T-221, e T-225 em diante (serie) | regra de serie (OP-367): nenhuma ajusta c4(Gamma_p) com estes geradores |
| research/oportunidades/ (demais OP), inclusive as 12 da ordem de despertar | so OP-867, OP-868 e OP-869 tocam a pergunta ou a montagem; as 12 da ordem sao de processo |
| research/governanca/DEC-008-piloto-de-frente-cientifica.md | regime do piloto; o que vincula esta tarefa esta em piloto-frente-admitida.md congelado |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
