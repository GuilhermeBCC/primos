---
id: bundle:62d04ed9-9fed-4c85-bc36-844071bf8066:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:62d04ed9-9fed-4c85-bc36-844071bf8066
---

# Instrucoes

Proposta pelo executor de T-105, confirmada por agente-3. Motivo declarado: medido em RES-T-105 secao 7.2, `medicao.txt` secao 5.5: sob media `criada` cruza em 12, 14 e 15/ago; sob mediana cruza em 14, 15 e **16**/ago. Sao tres pontos em cada forma com apenas dois em comum — 12/ago sai e 16/ago entra. Trocar a forma troca QUAIS instantes acendem, e nao so quantos, e isso e uma medicao nova sobre o eixo que `OP-373` ja mede no eixo `W`. PRECONDICAO DECLARADA: `OP-371` esta aberta e proibe recalibrar `W` ou a forma; esta tarefa NAO recalibra nada — ela MEDE a forma alternativa contra os mesmos oito pontos, que e o insumo que falta para quem for decidir `OP-371`. Se o revisor entender que medir a forma ja e escolher a forma, a proposta deve ser recusada e a razao registrada. O que se perde ao nao fazer: `OP-371` continua sendo decidida sem saber o que a forma alternativa faz com a varredura. CRITERIO DE MORTE: se sob mediana o conjunto que cruza for identico a `{top-1}` nos oito pontos, entao o resultado de T-105 e propriedade da FORMA e nao do fluxo, e a tarefa reporta isso como veredito. A tarefa falha se nao conseguir rodar os oito pontos sob mediana com a mesma cadeia congelada e o mesmo ground truth de `criada`. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

**Escopo, e nada alem.** Rodar a varredura completa (dez estados x oito pontos) que RES-T-105
ja rodou sob a forma MEDIA, trocando **so** o numerador da razao: `r = mediana_recente_horas /
media_horas` no lugar de `r = media_recente_horas / media_horas`, do MESMO estado. `W = 2d`,
`RAZAO_MIN = 1,5`, `N_MIN = 5` sao os de producao e **nao se recalibram** — `OP-371` esta aberta
e proibe. Publicar, por ponto, o conjunto de estados que cruza sob mediana e responder se ele e
identico a `{top-1}` nos oito, exatamente como o criterio de morte da tarefa pede.

**Instrumento e entrada — reuse, nao reimplemente.**
`bundle/arquivos/research/tarefas/T-105/outbox/codigo/varredura-estados.js` (`sha256`
`88994fcb81ad7f7d8a9ba25960aacd87f99917d25f61cedf2c9b79e1edc1cf84`) ja e a copia verbatim de
`vazaoAsOf`/`mediana`/`horas`/`GRADE_W` de `replay.js` (T-106, `sha256`
`dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a`), ja le a mesma cadeia
congelada de T-114 (`sha256` `af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`,
1.296 linhas, 114 tarefas) por `cadeiasDoCsv`, e `vazaoAsOf` ja devolve `mediana_recente_horas`
por janela e por estado (`replay.js` linha 142). **A unica mudanca de codigo autorizada** e nas
funcoes `razao`/`cruza` do arquivo: trocar `j.media_recente_horas` por
`j.mediana_recente_horas` no numerador. Nao toque em `vazaoAsOf`, `mediana`, `horas`,
`GRADE_W`, `cadeiasDoCsv`, `PONTOS` (exceto o `T` de 15/ago, abaixo), `W`, `RAZAO_MIN` nem
`N_MIN`. O programa deve continuar abortando se os dois `sha256` de entrada divergirem — nao
remova o portao de entrada da secao 0.

**Correcao obrigatoria do `T` de 15/ago, antes de contar qualquer coisa.** `RC-T-105`
(`bloqueante`, achado 1, `resolvida`) mediu que o `T` pre-registrado para 15/ago —
`2026-08-15T04:15:00Z` — esta **12 horas e 1 minuto adiantado**: rodando `vazaoAsOf` nesse
instante, so 9 das 30 celulas dos nove estados batem contra as sete projecoes primarias
congeladas neste bundle; no instante corrigido `2026-08-15T16:16:00Z` as 30 batem. Substitua
**so** o `T` desse ponto em `PONTOS` por `2026-08-15T16:16:00Z`; os outros sete pontos
permanecem os de `RES-T-105` §1/§2 (herdados de `RES-T-072` §2), sem alteracao. **Nao herde o
defeito**: `RC-T-105` e a `outbox/propostas.md` de T-105 avisam explicitamente que T-162 e
T-163 recontam a partir das tabelas por ponto e que "a de 15/ago esta no instante errado" —
corrigir antes de contar e o proprio objeto desta instrucao.

**Ground truth, no output, antes de qualquer numero novo (papel, secao 3).** Reproduza para os
NOVE estados (nao so `criada`) do ponto de 15/ago, no `T` corrigido, contra as tabelas *"Vazao"*
das sete `research/projecoes/retrospectiva-2026-08-{12,13,14,15,16,18,19}.md` congeladas neste
bundle — a mesma conferencia que `RC-T-105` fez e que esta transcrita nele. Se alguma celula
divergir, **pare e devolva**: o `T` ainda esta errado e nenhum numero da varredura sob mediana
vale enquanto isso não fechar. Alem disso, reproduza o ground truth de `criada` de `RES-T-105`
§3.1 (contra `RES-T-047` §4, transcrita em `RES-T-105`) e §3.2 (contra `RES-T-072` §6,
transcrita em `RES-T-105`) nos oito pontos **com o `T` corrigido de 15/ago** — os oito, nao os
sete inalterados; se qualquer celula de `criada` divergir da que `RES-T-105` publicou fora do
ponto de 15/ago, registre a divergencia e nao a interprete.

**A varredura sob mediana.** Para cada um dos oito `T` (sete originais + 15/ago corrigido) e
cada estado de `espera_por_estado`, publique `estado`, `horas`, `passagens`, `media_horas`,
`n(2d)`, `mediana_recente_horas(2d)`, `r = mediana_recente_horas/media_horas` e se cruza
(`n >= 5` e `r >= 1,5`), marcando o top-1. A tabela inteira vai para `outbox/tabelas/`; o
resultado transcreve ao menos os pontos em que o conjunto difere de `{top-1}` e os pontos em
que e identico.

**Criterio de morte, ja pre-registrado (nao reescreva).** Se o conjunto de estados que cruza
sob mediana for identico a `{top-1}` nos oito pontos, a tarefa **falhou**: o resultado de
`RES-T-105` e propriedade da FORMA e nao do fluxo. Responda tambem, sem que o criterio de morte
exija: quantos dos oito pontos tem conjunto identico ao de `RES-T-105` §5 sob media, e em quais
pontos a IDENTIDADE dos instantes que acendem muda (a pergunta que `RES-T-105` §7.2 deixou
aberta) — `RES-T-105` §7.2 ja mediu, so para `criada` e so nas 17 travessias que existem sob
media, que 12/ago sai e 16/ago entra; a varredura completa decide se isso se repete nos outros
nove estados.

**Controle obrigatorio (papel, secao 4).** Reproduza o controle shuffle de `RES-T-105` §6
(embaralhar qual `dt` pertence a cada instante de fechamento, dentro de cada estado, preservando
a marginal e o conjunto de instantes; **>= 20 seeds**) sobre a varredura sob mediana, com `k`
= quantos estados cruzam por ponto. Se o `k` real nao ficar acima da nuvem embaralhada em nenhum
ponto — como aconteceu sob media —, registre **artefato** e nao promova a multiplicidade;
declare o percentil resolvivel (`1 - 1/M`).

**Anomalia (papel, secao 7).** Confira se a razao explosiva por denominador pequeno de
`RES-T-105` §7.1 (`media_horas <= 1h`, `r` inteiro por construcao) se repete sob mediana nos
mesmos estados ou em outros; e se a troca de conjunto entre 12/ago e 16/ago (§7.2) e a unica
troca de identidade ou se ha mais alguma nos outros nove estados.

**Saidas autorizadas.** `outbox/resultado.md` (obrigatoria); opcionais `outbox/codigo/*.js`
(o `varredura-estados.js` modificado), `outbox/tabelas/*.txt|csv|json|tsv` e
`outbox/propostas.md`. Nada fora de `research/tarefas/T-163/outbox/`.

**Proibicoes.** Nao recalibrar `W`, `RAZAO_MIN`, `N_MIN` nem tocar em
`research/ferramentas/retrospectiva.js` (nao esta no bundle e nao deve ser lido nem executado —
`LIMIARES` ja esta congelado como constante dentro do instrumento reusado). Nao promover claim
(`AGENTS.md` §2.5; quem atravessa e o `revisor-integrador`). Nao escrever em `fontes-legadas/`
nem em `research/ferramentas/`. Nao criar tarefa nem oportunidade diretamente — propor em
`outbox/propostas.md`. Sem rede.

**Criterio de aceitacao.** A entrega declara: o `T` usado para cada um dos oito pontos (com a
correcao de 15/ago explicita e citada), o ground truth dos nove estados em 15/ago no `T`
corrigido, a tabela completa da varredura sob mediana, a resposta ao criterio de morte na forma
pre-registrada, o controle shuffle, e o que NAO foi medido — em particular que isto nao
recalibra `W` nem decide `OP-371`, apenas mede o insumo que falta para quem decidir.

SENTINELA-T-163-INSTRUCOES-COMPLETAS

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
