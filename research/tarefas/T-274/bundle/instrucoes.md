---
id: bundle:9c67a9f5-8ab4-4af8-987b-e7e84270af07:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:9c67a9f5-8ab4-4af8-987b-e7e84270af07
---

# Instrucoes

Objetivo: em tarefas.js, permitir em_revisao -> devolvida somente ao ator que abriu em_revisao, com motivo que cite RC-T-NNN e o menor conserto, mantendo QUORUM_INSUFICIENTE para concluida e SEPARACAO_VIOLADA, e o integrador obrigatorio depois. Texto integral em bundle/tarefa.md.

PRE-CONDICAO: comparar com a alternativa so-norma (o critico escreve o achado como pedido de ajuste e o integrador devolve sem rodada propria) por regra pre-registrada (sha256) ANTES de implementar; rejeitar e resultado valido (ganho medido = teto 42, minimo desconhecido).

DECLARACAO (OP-947, conserta-a para esta tarefa): o bundle inclui RC-T-272, RES-T-272, PROP-T-272 (versao corrigida) e RC-T-273, RES-T-273, como a ordem pediu.

Implementacao (se escolhida): editar COPIA de tarefas.js em tmpdir, testar, so entao substituir; nivel 3 (catraca: ancoras intactas). Testes automatizados para: devolvida por ator que nao abriu o degrau; por integrador; por executor; sem RC-T-NNN no motivo; concluida pelo ator que devolveu; QUORUM_INSUFICIENTE e guarda de em_revisao preservados; caminho em_revisao->devolvida->...->em_revisao->em_conformidade->concluida. Registrar em test/run.js; node test/run.js completo depois de substituir. Atualizar FLUXO.md e papeis do critico e integrador com .log.md via historico.js. NAO promover claim; NAO escrever em legacy/.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
