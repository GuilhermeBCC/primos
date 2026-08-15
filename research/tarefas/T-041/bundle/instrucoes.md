---
id: bundle:0eff4ec6-ae36-4e2e-8f36-cf7e97695937:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:0eff4ec6-ae36-4e2e-8f36-cf7e97695937
---

# Instrucoes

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
