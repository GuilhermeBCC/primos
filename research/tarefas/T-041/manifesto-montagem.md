---
id: montagem:T-041:30cdfd7b-a3f8-4e1c-a765-d77a19b7c522
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-15
atualizado_em: 2026-08-15
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-041
papel: montador-contexto
tarefa_sha256: 7cf3e5b33b0de08f0370b19c8d67c81ba1285b01cc462c69db45c9b757ce61f8
outbox: [resultado.md, propriedade-pendente.md, auditoria-fidelidade-stv-s5.md, linhagens/stv/STV-dossie-c6.md, linhagens/stv/STV-status-global-pos-512.md, linhagens/stv/STV-scheduler-pesquisa.md, linhagens/stv/STV-planejamento-extracao-maxima.md, linhagens/stv/STV-auditoria-tautologia-c6-resultado.md, linhagens/stv/STV-c6-paley-modular-report.md, linhagens/stv/STV-auditoria-acesso-dickson-1935-t-d.md, linhagens/stv/STV-auditoria-cameron-goethals-seidel-1978-subconstitu.md, linhagens/stv/STV-auditoria-evans-pulham-sheehan-1981.md, linhagens/stv/STV-auditoria-precedencia-final-k5-c3-t5-plano.md, linhagens/stv/STV-auditoria-selberg-dixon-lema-j.md, linhagens/stv/STV-busca-camada-estrutural-regularidade-srg-2026-07-2.md, linhagens/stv/STV-busca-citacoes-eps-ciclotomicas-2026-07-23.md, linhagens/stv/STV-busca-dickson-1935-ciclotomia-ordem5.md, linhagens/stv/STV-busca-externa-precedencia-k5-c3-2026-07-23.md, linhagens/stv/STV-busca-formula-k4-g2q-2026-07-27.md, linhagens/stv/STV-busca-intersecoes-ordem4-paley-2026-07-23.md, linhagens/stv/STV-busca-k4-g2q-four-cliques-2026-07-27.md, linhagens/stv/STV-busca-pairwise-square-differences-2026-07-23.md, linhagens/stv/STV-busca-termos-sem-notacao-k4-g2q-2026-07-28.md, linhagens/stv/STV-consolidacao-precedencia-k5-c3-t5-2026-07-28.md, linhagens/stv/STV-fichamento-buchaev-tsfasman-2026-qr-length-4-5.md, linhagens/stv/STV-fichamento-estado-da-arte.md, linhagens/stv/STV-fichamento-evans-pulham-sheehan-1981-k4.md, linhagens/stv/STV-fichamento-kovacikova-2018-induced-subgraphs-srg.md, linhagens/stv/STV-precedencia-c5-t5.md, linhagens/stv/STV-transcricao-carlitz-1956-equacao-diagonal.md, linhagens/stv/STV-transcricao-dickson-1935-composite-e20.md, linhagens/stv/STV-transcricao-katre-rajwade-1985-ordem5.md, linhagens/stv/STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4.md, linhagens/stv/STV-transcricao-parnami-agrawal-rajwade-1982-aij-jacob.md, linhagens/stv/STV-varredura-citacoes-ablmp-k4-g2q-2026-07-28.md, linhagens/stv/STV-h-001-genus2-a2-governs-w3.md, linhagens/stv/STV-h-002-genus2-a1-sum-governs-w3.md, linhagens/stv/STV-avancos.md, linhagens/stv/STV-diario.md, linhagens/stv/STV-direcoes.md, linhagens/stv/STV-estado-historico.md, linhagens/stv/STV-estado.md, linhagens/stv/STV-fila.md, linhagens/stv/STV-template-proposta.md, linhagens/stv/STV-B-001.md, linhagens/stv/STV-template-briefing.md, linhagens/stv/STV-N-001.md, linhagens/stv/STV-template-nota.md]
outbox_opcional: []
---

# Plano de contexto — T-041

## Instrucoes

Contexto do lote: T-001 (linhagem inteira) mediu bundle minimo acima do teto de 1.000.000
bytes, foi bloqueada e cancelada (OP-016); esta tarefa e o lote **s5**, o ultimo dos 5 em
que T-001 foi decomposta e **o lote de risco de teto**: OP-016 o projetou a 84% do limite e
avisou que ele e "o lote a vigiar". A montagem mediu — ver Criterio de morte: coube, com
folga menor que a dos irmaos. Os lotes s1..s4 (T-037..T-040) ja foram montados com o
prefixo **STV** — este lote reusa o mesmo prefixo.

**Este lote e diferente dos irmaos em natureza, nao so em tamanho:** ele carrega a trilha
do episodio `exploratorio_c6` — o claim de sobreajuste refutado, o dossie que o refutou e o
material operacional que documenta o arco. Preserva-se a trilha do erro como evidencia, e o
executor transcreve tudo verbatim SEM reabilitar nada.

### Escopo

Preparar para a fase `preparada` os **45** documentos `migrar=sim` do lote `sato-s5.jsonl`,
com prefixo de linhagem **STV**. Transcricao verbatim: nada e reescrito, reinterpretado,
reclassificado ou renumerado.

Os outros **12** documentos do lote estao `migrar=talvez` (11 `cientifico`, 1
`operacional`) e **dependem de decisao do dono** — NAO se preparam nesta tarefa; o
`resultado.md` deve declara-los como pendencia.

Tipos dos 45 `sim`, declarados pelas linhas: 15 `avaliacao.auditoria`, 8
`evidencia.fonte_secundaria`, 3 `governanca.template`, 2 `operacao.estado`, 2
`operacao.fila`, 2 `investigacao.plano_estudo`, 2 `investigacao.hipoteses`, e 1 de cada:
`evidencia.dossie`, `avaliacao.relatorio_validacao`, `estudo.relatorio`,
`sintese.nota_tecnica`, `sintese.revisao_narrativa`, `operacao.log`, `operacao.diario`,
`operacao.roadmap`, `operacao.historico_arquivo`, `operacao.briefing`,
`avaliacao.reproducao_independente` — a ferramenta grava o que cada linha declara e voce
nao escolhe tipo. O campo `populacao` dos `sim` cruza quatro valores (31 `cientifico`, 11
`operacional`, 2 `espinha`, 1 `morto`); a checagem OP-048 agrupa por prefixo de caminho e
os 45 vem todos do mesmo lab — passa direta. Pre-registrado; nao e bloqueio.

### PRE-REGISTRO CENTRAL: o documento morto x sim

`exploratorio_c6/c6_paley_modular_report.md` esta marcado `migrar=sim` **e** populacao
`morto`, de proposito: e o documento-fonte do claim de sobreajuste **refutado** pelo
`DOSSIE_C6.md`, preservado como **evidencia primaria do erro**. Transcreva-o verbatim como
os demais, e o `resultado.md` deve dize-lo com todas as letras: este preparado entra como
registro historico de um claim refutado, nunca como ciencia viva. Nao o "atualize", nao o
suavize, nao o omita — apagar a trilha do erro e o defeito, nao a preservacao.

### O risco principal: R-13 — separar o que caiu do que sobreviveu

A linhagem tem um R3 retratado: **R-13** (`RETRACTIONS.md`, congelado no bundle) retratou a
formula "exata" `3*c5(Gamma) - 2*O256 + 10*O11 = 3p^5 - 315p^3 + 14712p - 43560` por erro
semantico. Este lote e o territorio de origem dessa retratacao (o episodio c6/c7).

**Medido nesta montagem, arquivo a arquivo, por termo exato** (`c5(Gamma)` em ambas as
notacoes, `O256`, `O11`, `14712`, `43560`, `3p^5`): **nenhum dos 45 documentos DEPENDE da
identidade retratada.** Tres arquivos a citam, e a citacao e legitima em cada caso —
classificacao feita nesta montagem, linha a linha:

- `DOSSIE_C6.md` — cita `R-13` e `c5(Gamma)` como **objeto da refutacao**: e o proprio
  dossie que derrubou o claim; e o lado que derrubou, nao o que caiu;
- `pesquisa/diario.md` — narra o arco: *"R-13, que retratou a formula 'exata' de
  c5(Gamma)/c7 deste mesmo lab"* — registro historico datado;
- `SCHEDULER_PESQUISA.md` — usa `O11` como **rotulo de orbita** em entradas de fila
  (`O05/O08/O11/O12`), a mesma colisao de notacao pre-registrada no lote s3: rotulo de
  orbita nao e o polinomio agregado da identidade retratada.

Se voce encontrar dependencia real que esta montagem nao viu, isso e achado bloqueante:
pare e registre, nao transcreva por cima.

### Portao de precedencia — percorrido na montagem, e o resultado VINCULA

Mesma fronteira dos lotes s1..s4 (manifestos de T-037..T-040), reconferido aqui:

- **`C-075`, confirmado:** formula fechada de `c5(P_p)` via Frobenius — a linha viva;
- **`C-097` tem parecer critico bloqueante aberto:** nao apoiar nenhuma afirmacao nele;
- **`R-13` e a unica retratacao que toca a linhagem** — e este lote e o territorio dela,
  tratado acima;
- um dos arquivos se chama `B-001-normalizacao-v2-precedente-c075.md` e nomeia `C-075` no
  proprio nome: e material de precedencia interna do lab sobre o claim confirmado —
  transcricao nao o re-demonstra nem o contesta.

**Consequencia direta, e ela vincula:** transcrever este lote NAO cria enunciado novo, NAO
reabilita o claim refutado do c6 e NAO promove status interno. Tudo entra na fase
`preparada` como trilha documental da linha C-075/F-09 e do episodio R-13, o legado segue
autoritativo, e nada vira claim ativo. Em divergencia sobre o que ja foi validado,
prevalece a leitura conservadora, que e a que nao promove.

### Entradas

Congeladas em `arquivos/`: os 45 corpos legados (434.423 bytes ao todo — o maior corpo dos
5 lotes), `research/labs/sato-tate-vertical-cliques/lab.md`,
`research/governanca/protocolos/migracao-entidade.md`, `research/migracao/MAPEAMENTO-LEGADO.md`,
o nucleo do brain (`REGISTRY.md`, `STATE.md`, `RETRACTIONS.md`) e o perfil normativo.

Confira a lista antes de rodar:

    sha256 de research/migracao/inventario-bruto/sato-s5.jsonl
    = 5a4581fdfa861edd337308b6815a002b055cf02ca969be08f4eb16c760e08588   (36713 bytes, 57 linhas: 45 sim, 12 talvez)

A lista nao pode ser congelada pela montagem (.jsonl sem front matter); a ferramenta a le
por caminho, por contrato. As copias congeladas dos 45 corpos existem para a
**conferencia**: e contra elas que se confere corpo verbatim e digest.

### Saidas — tudo, sem excecao, dentro de `outbox/`

    node research/ferramentas/preparar-linhagem.js \
      --prefixo STV \
      --lista research/migracao/inventario-bruto/sato-s5.jsonl \
      --destino research/tarefas/T-041/outbox/linhagens \
      --ator <seu ator>

Rodada da raiz do repositorio. Com `--destino`, a ferramenta escreve em
`outbox/linhagens/stv/` e o pedido de integracao em `outbox/propriedade-pendente.md`, e
**nao toca** o canonico. Sem `--destino` ela escreve no canonico — o que este papel nao
pode fazer.

Os **45 IDs** sao deterministicos, foram medidos nesta montagem com o proprio `idsUnicos`
da ferramenta, sairam **unicos** (45 de 45), e a allowlist do `outbox/MANIFESTO.md` E a
lista exata deles. Atencao a um deles: `B-001-normalizacao-v2-precedente-c075.md` casa o
padrao de ID local (`B-001`), entao o ID sai **exatamente `STV-B-001`** — o sufixo
descritivo do nome do arquivo cai, e o ID historico `B-001` e preservado sem renumeracao;
e assim que a regra do idPara trata IDs locais, medido nesta montagem. Nenhum outro dos 45
casa padrao local.
Se qualquer ID sair fora da allowlist, a ferramenta mudou de comportamento e isso e achado
(a escrita na outbox falharia pela propria allowlist — nao contorne).

**Medido tambem:** `transcrever()` sobre as 45 origens devolve **47** declaracoes ao todo;
**10** arquivos devolvem zero — sao os operacionais e templates do arco c6 (`DOSSIE_C6.md`,
`auditoria_tautologia_c6_resultado.md`, `c6_paley_modular_report.md`, `avancos.md`,
`diario.md`, `direcoes.md`, `estado-historico.md`, `fila.md`,
`B-001-normalizacao-v2-precedente-c075.md`, `TEMPLATE-briefing.md`), que nao declaram
status/rigor em cabecalho nas primeiras 80 linhas. **Verdade conferida**, nao o defeito
OP-039. Confira as contagens e diga no `resultado.md`.

O segundo ato **nao e seu**: `preparar-linhagem.js aplicar` e ato do `revisor-integrador`.

### Conflito registrado: onde vai a auditoria

Produza a auditoria de fidelidade em `outbox/auditoria-fidelidade-stv-s5.md`, declarando o
destino canonico pretendido — `research/migracao/auditorias/stv-s5-preparada-<AAAA-MM-DD>.md`
— para o integrador coloca-la la no segundo ato. **Nao escreva** em
`research/migracao/auditorias/`.

### Permissoes

Pode: ler o bundle; rodar `preparar-linhagem.js` (ato 1, com `--destino`) e comandos de
leitura sobre os caminhos que a lista nomeia; escrever **somente** dentro de `outbox/`.

Nao pode: escrever em `obsidian/`; escrever em `research/linhagens/`,
`research/migracao/propriedade.md` ou `research/migracao/auditorias/`; rodar
`preparar-linhagem.js` sem `--destino`; rodar `preparar-linhagem.js aplicar`; passar
`--aceitar-multi-populacao`; decidir o destino dos 12 `talvez` (e do dono); reabilitar,
suavizar ou "atualizar" o claim refutado do c6; promover claim; classificar
epistemologicamente; renumerar ID historico; avancar a fase para `validada` ou `migrada`;
apoiar afirmacao em `C-097` enquanto o parecer bloqueante estiver aberto.

### Criterios de aceitacao

1. 45 documentos preparados em `outbox/linhagens/stv/`, IDs exatamente os 45 da allowlist,
   sem renumeracao;
2. corpo verbatim conferido (`dest.endsWith(orig)`), 45 de 45, contra as copias congeladas
   em `arquivos/`;
3. digest SHA-256 de cada origem registrado no preparado e conferido contra a copia
   congelada — os digests integrais estao na tabela de Arquivos deste manifesto (linhas
   `LEG-STV-S5-01`..`LEG-STV-S5-45`); qualquer divergencia para a entrega;
4. declaracoes transcritas conferidas: 47 ao todo, com os 10 zeros declarados como verdade
   conferida — nem perdidas (OP-039), nem promovidas;
5. **nenhum campo epistemologico atribuido** alem do `tipo_documento` que cada linha da
   lista declara;
6. nenhuma escrita fora de `outbox/`, e nenhuma em `obsidian/`; os 12 `talvez` intocados;
7. auditoria de fidelidade em `outbox/auditoria-fidelidade-stv-s5.md`, com o destino
   canonico declarado;
8. `outbox/resultado.md` declara o que foi medido, o que nao foi, e o limite do que afirma —
   nomeadamente: que o `c6_paley_modular_report.md` (morto x sim) entrou como evidencia
   primaria de erro refutado, com o DOSSIE_C6 ao lado; que R-13 foi conferida arquivo a
   arquivo com as 3 citacoes classificadas (objeto da refutacao / narrativa / rotulo de
   orbita) e zero dependencias; que os 12 `talvez` aguardam decisao do dono; e que o portao
   de precedencia ja achou C-075 confirmado cobrindo a linha, de modo que a transcricao nao
   afirma novidade.

### Criterio de morte

`tarefa.md` pre-registra: se o bundle deste lote ultrapassar 1.000.000 bytes textuais na
montagem, a tarefa falha por criterio de morte propria e a oportunidade se registra com o
novo tamanho medido. **Medido nesta montagem: nao disparou, mas este e o lote mais cheio.**
As 80 fontes resolvidas somam 742.850 bytes; o total do bundle (fontes + tarefa + manifesto
+ propriedade + instrucoes) esta registrado na transicao para `contexto_pronto` e em
`prova-contexto.md`. OP-016 ja avisava: um documento grande a mais e s5 reencontra a parede
de T-001 — se a sua execucao precisar de contexto ALEM deste bundle, isso e sinal de
decomposicao, nunca de truncamento. A isencao de criterio de morte da execucao permanece:
transcricao verbatim nao testa hipotese; qualquer divergencia de digest ou de corpo
interrompe a entrega e vira achado — parcial silencioso e o defeito, nao a falha.

Use somente o bundle. Nao leia o repositorio alem do que a lista de trabalho nomeia, e nao
escreva fora da outbox. Se faltar contexto, registre a lacuna — nao pesquise por conta
propria.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | obsidian/brain/REGISTRY.md | 83bfc679c63b055c0d67f78e22e5f6d99b94cb3b08822f0daca5183bb6a5ee1c | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | obsidian/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | obsidian/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | b274433a52faf0287502589110bd62195d53d41f9213a58994ff5616600b31e6 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 23f69c66722dd48d5975bbafaa75b65d025ebcdee570c502ff45e44519853734 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | e4a3bcc33b141fed052591eee9fa92c9c51e83b395a6568c05db92837581d9f4 | perfil normativo e papel |
| research.papel.montador-contexto.v1 | research/governanca/papeis/montador-contexto.md | 36a94ab552cb51c6ebaf47fd25f76fa8b64044478ad2cf1ebd72464e97a65afc | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | e2d66730edf54ef9185202e6aa46b9d3a3ffc1d22dd5f70ba75e28917caea0f1 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | b079eb2df8baac90ce77fa1c4328ad2835fad62405c94429c500c814539ee6cd | Wikilink normativo de research/governanca/papeis/montador-contexto.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | cf723e7fd881a99ffed18b91a436e65730200de6ac9e99d5f798201b1901d769 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | f4b636bb73c02f4d07f957a897dd4eb4d004d66ee7d3670d28e7d1b4e2417dd6 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 2bbb0d51b0b687c4b25a8d6c3a003520157a8ab19a8c9f7cfe8b3eb70400c802 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| LEG-STV-S5-01 | obsidian/labs/sato_tate_vertical_cliques/DOSSIE_C6.md | 6700f1b4bd9442429000d9d1b4a3760d090ee5f3ba18324379cb64267d00312f | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-02 | obsidian/labs/sato_tate_vertical_cliques/STATUS_GLOBAL_POS_512.md | 0c3cd1b840178d61b61a492f93aa1b47f82aaf1523baf84b03b2f26870b5d029 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-03 | obsidian/labs/sato_tate_vertical_cliques/SCHEDULER_PESQUISA.md | b94408e74da03d6a4e520d10f928e0f77939dc4c2ac8b239af6feab6fef93b51 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-04 | obsidian/labs/sato_tate_vertical_cliques/PLANEJAMENTO_EXTRACAO_MAXIMA.md | 1993ad3c6a7c8a74aa8b98ca712a756bd7156bb7fe1d9c7c97fe23a2935e9830 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-05 | obsidian/labs/sato_tate_vertical_cliques/validacoes/auditoria_tautologia_c6_resultado.md | 42c878b67768c5398538f2b9d40ed7c05f6fb3585a16fb36bc8153c9f2c4c2dd | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-06 | obsidian/labs/sato_tate_vertical_cliques/exploratorio_c6/c6_paley_modular_report.md | 3f870b9a3f5ef7e3d57ab2819164394a15d805def6ad1300c66b96ae31d2846c | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-07 | obsidian/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_ACESSO_DICKSON_1935_T_D.md | 659696d4c6f6d6561c56e533252a04e5067a35e6038e5c22b779e5b9d52960a0 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-08 | obsidian/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_CAMERON_GOETHALS_SEIDEL_1978_SUBCONSTITUINTES.md | c13d9c628022b03889fb2f34cad8cf30783c9177759a50f164b9f49ef8446039 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-09 | obsidian/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md | e0ff70190484d6fe1dad00eb6be09882d4b90d182b98376eda2311f0eb9a583e | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-10 | obsidian/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md | f5c7d89dcc904961d35d83a57a33e424b4bd0759d30e3f90778ae71843829c38 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-11 | obsidian/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_SELBERG_DIXON_LEMA_J.md | 2e4adf20763a3f37bdac9c2867dd5cecebd00122af7f29f1d2758048b51d1b93 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-12 | obsidian/labs/sato_tate_vertical_cliques/referencias/BUSCA_CAMADA_ESTRUTURAL_REGULARIDADE_SRG_2026-07-23.md | 6051bb5565fc40097fb650ecea0a816ada1ed0d7a30e0a72e3c9f7107231ad6f | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-13 | obsidian/labs/sato_tate_vertical_cliques/referencias/BUSCA_CITACOES_EPS_CICLOTOMICAS_2026-07-23.md | b96e7c42b87914e4b9a9ddb068760855692cf3ad3d642b057186033fce9fcb9e | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-14 | obsidian/labs/sato_tate_vertical_cliques/referencias/BUSCA_DICKSON_1935_CICLOTOMIA_ORDEM5.md | 8f94298c54c84281887fa80d50cf452f93d9751564e4a5a6c53f2269663390b1 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-15 | obsidian/labs/sato_tate_vertical_cliques/referencias/BUSCA_EXTERNA_PRECEDENCIA_K5_C3_2026-07-23.md | 79cdb9f1431a1341fa0f21c8fa46c4c6faa15244b2737ec9bf2453af5143260f | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-16 | obsidian/labs/sato_tate_vertical_cliques/referencias/BUSCA_FORMULA_K4_G2Q_2026-07-27.md | 269858799020f15bf059a0b74c8cddfc0ad12d4154b7de698a741b1fabb16999 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-17 | obsidian/labs/sato_tate_vertical_cliques/referencias/BUSCA_INTERSECOES_ORDEM4_PALEY_2026-07-23.md | c6731eb3fc57dfe83a3b650bf7361773a79a163dd78e0ef712bc18a92367973b | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-18 | obsidian/labs/sato_tate_vertical_cliques/referencias/BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md | 5417ccf52e7a9b3ebcddce194595d63102037a9a9bdba5d68da3017d96ac8c60 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-19 | obsidian/labs/sato_tate_vertical_cliques/referencias/BUSCA_PAIRWISE_SQUARE_DIFFERENCES_2026-07-23.md | a874b05e3205b73e5a1fb93b47875a065bdd51014668b95e90566bf8bc15c3d7 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-20 | obsidian/labs/sato_tate_vertical_cliques/referencias/BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md | 6533f9daf2e3cbc09b56deff3a59fd6b91c8eb934170819c346ef97f147595b0 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-21 | obsidian/labs/sato_tate_vertical_cliques/referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md | c6213072fbf9c4488a6e06626526d986d42d5f7f3130fc095a2f6349f66d9efe | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-22 | obsidian/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_BUCHAEV_TSFASMAN_2026_QR_LENGTH_4_5.md | a952b723884c39877dbed725fa6892c0db084a1e2521f544a36e3937f4546efa | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-23 | obsidian/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_ESTADO_DA_ARTE.md | 1aa7a48bd00570ef53821b2bf0d6c858bc8134f67379c9db9cac6f65b85447f7 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-24 | obsidian/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_EVANS_PULHAM_SHEEHAN_1981_K4.md | 70f62a3072a375722b9eb4c04ba34de05c56aa3f44fe679bdad5fc1b4a309574 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-25 | obsidian/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_KOVACIKOVA_2018_INDUCED_SUBGRAPHS_SRG.md | a06e771050a77d03375b1145164fd2f4cab662dd7376b9225ef8c7e507dba5b6 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-26 | obsidian/labs/sato_tate_vertical_cliques/referencias/PRECEDENCIA_C5_T5.md | 7fd0c32e925d32eb1429dc251b1bd5ffe4485d0699c6134f456c314ec7a320f8 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-27 | obsidian/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_CARLITZ_1956_EQUACAO_DIAGONAL.md | 9466288421b3b41e8a861b71e739c615dd9fa2bfb438926f97dd60de4fefdc0b | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-28 | obsidian/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_DICKSON_1935_COMPOSITE_E20.md | 1b5958dae1f9e8535c3dc0120abbaa71fd40ec6ecf22565b2f9351bd3fd99b4e | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-29 | obsidian/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1985_ORDEM5.md | 65d485026617fa42f89005fea789be4cedbfdfa34c44f2116704d322c99d1891 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-30 | obsidian/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md | 99c4869b3d091c871cd31c495b07fb89ce08e5dbe504714d3c7d28ca75a9fd94 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-31 | obsidian/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_PARNAMI_AGRAWAL_RAJWADE_1982_AIJ_JACOBI.md | 5ad937c72050d256e0aa45b04eea597586447304c6c879d9285772bf6b115300 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-32 | obsidian/labs/sato_tate_vertical_cliques/referencias/VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md | 9ddcbfc4180f5d9f4e7c00aa8d29a65db344b9fb05ffab7d83228db9a075815b | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-33 | obsidian/labs/sato_tate_vertical_cliques/w3_langlands/hipoteses/H-001_genus2_a2_governs_W3.md | 9d1ec7f9fdf85b9140fe4fa0b284360eb08548d49a267a6ee24d75e804316719 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-34 | obsidian/labs/sato_tate_vertical_cliques/w3_langlands/hipoteses/H-002_genus2_a1_sum_governs_W3.md | c873bba05c5168edfdc4d105cf96d56fb748d4d021ff0849c1d853625aa56681 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-35 | obsidian/labs/sato_tate_vertical_cliques/pesquisa/avancos.md | b1490f0d9a799befac0508c2db3c8a954d76055805fd63dfe1d3f6963479902c | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-36 | obsidian/labs/sato_tate_vertical_cliques/pesquisa/diario.md | 1943dc943f00daa042742532d582c6126a7dbd2bf8b4e3b258d7fd582b0a1525 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-37 | obsidian/labs/sato_tate_vertical_cliques/pesquisa/direcoes.md | 82aa5e981a75517071b5947cc5df06036b2ee041d8eec18672ec2facb3e3dce1 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-38 | obsidian/labs/sato_tate_vertical_cliques/pesquisa/estado-historico.md | ba7d60c60df5bcf7c4195b8ca39d8003d0e84e35ca9a815e2c337de3d9564da7 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-39 | obsidian/labs/sato_tate_vertical_cliques/pesquisa/estado.md | 640903a2b55f3e82f26833d36961e88c60563b832bcca1890ddebc773ab93227 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-40 | obsidian/labs/sato_tate_vertical_cliques/pesquisa/propostas/fila.md | c863aa7a68a2854ccf18eeffa6e5f7030fb7b985340c6ae5035d8ea2b05e97ac | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-41 | obsidian/labs/sato_tate_vertical_cliques/pesquisa/propostas/TEMPLATE-proposta.md | ec1490ff3cce8443e47e5de225581edf7a0f830990cafba24be4dcd2630ca99a | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-42 | obsidian/labs/sato_tate_vertical_cliques/pesquisa/lab/briefings/B-001-normalizacao-v2-precedente-c075.md | 5818e6fc6f1a874b0fbce82548164cb6c9a1762b28e61262335ae19a9ce26a38 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-43 | obsidian/labs/sato_tate_vertical_cliques/pesquisa/lab/briefings/TEMPLATE-briefing.md | 8b138556c11083f2105cb6610b21f2d1f0f92d6f0a01bfc85f057dc807358810 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-44 | obsidian/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/N-001-validacao-numerica-c075-cadeia-s512-c3-k5.md | 014d558fa9edcbef63e5276a20bf6dd0f84555fe163623085e95c1f383d11b39 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LEG-STV-S5-45 | obsidian/labs/sato_tate_vertical_cliques/pesquisa/lab/notas/TEMPLATE-nota.md | b4f0e79d7d4ce9432c37552d493156b344e58d7e2ac3ce3e097d34d3ed091594 | corpo legado a transcrever (migrar=sim); copia congelada para conferencia verbatim e do digest |
| LAB-SATO-TATE-VERTICAL-CLIQUES | research/labs/sato-tate-vertical-cliques/lab.md | 344041a8907d2e38c3893a31951b3d82d73669b4e8bea9cbefbc9529912f0329 | lab de destino: contem Tecnicas descartadas com a R-13, que o executor precisa conhecer para separar o que caiu do que sobreviveu |
| research.protocolo.migracao-entidade.v1 | research/governanca/protocolos/migracao-entidade.md | 3e82f0c73f71e5e213a17f608702c3f789da51ab562a622fc3f5eb9d80db4e90 | protocolo que define a fase preparada e o que a transcricao pode e nao pode fazer |

## Exclusoes

| caminho | motivo |
|---|---|
| research/migracao/inventario-bruto/sato-s5.jsonl | lista de trabalho .jsonl, sem front matter: nao e entidade resolvivel por propriedade e nao pode ser congelada. Lida pela ferramenta por caminho; digest registrado nas Instrucoes. Passa direta na checagem OP-048 (os 45 sim vem do mesmo lab; populacao cruza cientifico/operacional/espinha/morto, pre-registrado nas Instrucoes) |
| 12 documentos migrar=talvez do lote (11 cientifico, 1 operacional) | dependem de decisao do dono; a ferramenta os ignora (filtra migrar=sim) e o resultado.md deve declara-los como pendencia, nao como cobertos |
| obsidian/labs/sato_tate_vertical_cliques/ demais arquivos | fora do lote s5; os lotes irmaos T-037..T-040 ja estao montados (OP-016) |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
