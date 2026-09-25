---
id: bundle:76e53eb6-a29e-4063-b4e2-ec6a4e5382cd:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:76e53eb6-a29e-4063-b4e2-ec6a4e5382cd
---

# Instrucoes

Oportunidade de origem: research/oportunidades/OP-624-*.md (canonica; secao "Evidencia nova" de 2026-09-25 traz a tabela T-196/T-197/T-200/T-201 com os comandos), absorvendo OP-685 e OP-777 (ambas recusadas como duplicatas). Causa por LEITURA do planejador, nao medicao: research/ferramentas/despertar.js:1752 so cunha a lease de veredito quando ordem.estado_atual ja esta em ESTADOS_DE_VEREDITO; a transicao que abre em_revisao (despertar.js:1792, transitionTask com proximo_estado) nao cunha nenhuma, e quem desperta depois recebe a lease. Reproduza em fixture ANTES de consertar.

Entradas: research/ferramentas/despertar.js (bloco --reservar, 1740-1800), research/ferramentas/tarefas.js (diretorioLeaseVeredito, exigirLeaseVereditoAtiva), research/governanca/DESPERTAR.md secao 2 (linhas 92-102, que descrevem onde a lease nasce), testes de despertar em research/testes/.

Saidas na outbox: (1) copia corrigida de despertar.js; (2) texto proposto para DESPERTAR.md secao 2, se o contrato da ordem mudar; (3) teste de fixture com o PAR ASSIMETRICO de OP-685: X entra por resultado_entregue -> em_revisao via --reservar; Y desperta com --reservar durante a visita; antes do conserto a lease fica com Y (ou X fica sem lease) e, depois, a pasta lease/veredito/em_revisao-<visita> tem owner X, Y nao recebe ordem de merito daquela visita, e X fecha com o token da propria ordem; (4) medicao, sobre todo research/tarefas/*/eventos, da duracao de cada visita de em_revisao (evento que abre -> evento que fecha): quantas excedem VEREDITO_TTL_MS, com o comando. Menor conserto: depois que transitionTask devolve estado em ESTADOS_DE_VEREDITO, adquirir a lease de veredito da visita nova em nome do ator e por o token em ordem.lease_veredito_token. Declare se a abertura manual (tarefas.js transition sem despertar) fica coberta ou nao.

Quorum de nivel 3: NAO se aplica a despertar.js — ele nao esta em ARQUIVOS_N3 (research/ferramentas/catraca-normativa.js:64-71) nem carrega ancora (grep -a -o 'arquivo: "[^"]*"' catraca-normativa.js | sort | uniq -c nao o lista). tarefas.js CARREGA 2 ancoras e entra em ARQUIVOS_ANCORADOS, que e a lista que arquivosNivel3Tocados confere (tarefas.js:821): se o conserto precisar tocar tarefas.js, declare, e saiba que a transicao de fechamento cobrara quorum de nivel 3.

NAO fazer: nao mudar VEREDITO_TTL_MS (a medicao do item 4 vai para oportunidade nova se mostrar visita maior que o TTL); nao mexer na claim lease, na lease de rodada nem na regra de uma rodada, uma ordem (Z-063); nao remover a excecao de escalada_esgotamento (OP-552); nao instalar no arquivo vivo (a entrega e copia na outbox); nao tratar a contagem de piloto.jsonl (OP-781/OP-782). NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador).

Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; o teste do item 3 falha contra despertar.js vivo e passa contra a copia; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.


Notas da montagem (agente-4, 2026-09-25, etapa 0; fatos com o comando):
- `grep -n "ESTADOS_DE_VEREDITO" research/ferramentas/despertar.js` acha a acquireLease de veredito em 1752-1760 condicionada a `ESTADOS_DE_VEREDITO.has(ordem.estado_atual)`, e a transicao do --reservar em 1792-1798 sem acquireLease depois; bate com a leitura do planejador.
- listTasks grava `atualizado_em: tarefa.state.updatedAt` (tarefas.js:635, por grep -n), o mesmo campo que exigirLeaseVereditoAtiva usa (tarefas.js:451); a pasta da visita pode ser calculada de r.state.updatedAt.
- `git log -1 --format=%h research/ferramentas/despertar.js` = 512d785c; arvore limpa no arquivo (git status --short vazio).



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
