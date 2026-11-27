---
id: bundle:313460fa-0572-4ac2-a077-c1a0463ee973:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:313460fa-0572-4ac2-a077-c1a0463ee973
---

# Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-27: 'Vamos atacar o que sobrou em aberto'. Antecedentes: RC-T-301 A7, RC-T-302, RC-T-304-r2. Nao tocar validar.js (nivel 3), AGENTS, README, MANIFESTO, OBJETIVOS, C-113. Se montar-contexto.js for nivel 3 pela catraca (research/ferramentas/catraca-normativa.js ARQUIVOS_N3), parar o item 1 e registrar; os outros seguem. Diffs na outbox; quem aplica e o revisor-integrador. Declarar a outbox completa na montagem. Nunca grep com -i e -F juntos; sem commit; Write/Edit, nada de heredoc ou node -e com barras; nao matar node alheio; contas longas em background.

PLANO DE EXECUCAO (anotado na etapa 0, ANTES de qualquer medicao; ator executor-t305): (M) Catraca medida na montagem: `ARQUIVOS_N3` de catraca-normativa.js tem seis arquivos e montar-contexto.js NAO esta entre eles (tabelas/medicao-catraca.txt reproduz); o item 1 segue. (0) ENSAIO em copia FORA do repositorio (scratchpad/t305/), por codigo/ensaio-t305.js (module.exports + require.main): git ls-files copiados mais .git clonado (com-git) e uma copia sem .git (sem-git). (1) item 1: derivar a allowlist do CONTRATO por vocabulario fechado, sem caminho livre: (a) tokens entre crases `outbox/<caminho>` passam por validOutboxPolicy; (b) nomes bare `prova.md` e `evidencia.md` (nao precedidos de `/`) nas secoes Objetivo e Instrucoes; tudo entra como OPCIONAL (so resultado.md continua obrigatorio); `--outbox` explicito segue valendo. Teste com tarefa ficticia de claim e de pesquisa simples, mais negativos (`..`, absoluto, `**`, `outbox/*.md`, `MANIFESTO.md`). (2) item 2: t.skip com motivo escrito em E3.7/E3.8 SO quando PROJECT_ROOT nao tem `.git`; copia com .git roda; prova nas duas copias. (3) item 3: celula() escapa `\` antes de `|`; teste de contagem com divisor que consome o par `\\`, e o ataque a\|b. Criterio de morte: o item que so passe afrouxando a allowlist ou deixando de rodar E3.7/E3.8 no repositorio real cai e e registrado; os outros seguem.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)
- `obsidian/brain/ROADMAP.md` -> `fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
