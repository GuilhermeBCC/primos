---
id: bundle:1839aef7-20a3-4019-ae5c-7fe8d9231c75:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:1839aef7-20a3-4019-ae5c-7fe8d9231c75
---

# Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-24: 'Sim, levar a barra'. Origem: OP-981. Nao refazer derivacoes ja aceitas (T-288, T-290..T-296, T-291, T-298): citar. Escrever cada passo de modo que um leitor confira sem abrir outro arquivo alem das fontes citadas; marcar qualquer passo que nao tenha fonte como LACUNA. Se a constante for qualitativa (delta nao efetivo), dizer. Nao declarar originalidade nem 'inedito'. Nao escrever em research/evidencias/, dossie, fontes-externas/, fontes-legadas/, README, OBJETIVOS: o rascunho fica na outbox e quem cria o claim e o revisor-integrador, se a barra (AGENTS 2.5) for cumprida. Se nao existir rito para criar claim nativo (nao migrado do legado) em research/evidencias/brain/ e research/migracao/propriedade.md, registrar isso como achado em propostas.md em vez de inventar o rito.

PLANO DE EXECUCAO (anotado na etapa 0, antes de medir): (1) fixar o enunciado exato da forma (quantidade C(N)=N^(-1/2) soma_{p<=sqrt N} v_p(N!/prod x_j!) ln p; x_j=theta_j N inteiros; theta_j racionais em (0,1], soma 1, k>=2; N->infinito sobre multiplos do menor m com theta_j m inteiros) e conferir, por tabela, contra o que cada peca prova (Teorema A de RES-T-288 sec.3; reducao e Proposicao B de sec.4; H1* de RES-T-298 sec.5 com as tres correcoes de RC-T-298; Mathematika 39 Teorema 1 so como conferencia de eta(1/2)); (2) reconferir no PDF de Sander (Crelle 430, p.14 Teorema 3; p.2 definicao de A(X,Y); Mathematika 39 Lema 1) apenas o enunciado que a cadeia consome, com profundidade AGENTS 2.11; (3) escrever prova.md em passos numerados, cada um com fonte ou LACUNA; (4) lista de caixas-pretas e dizer que delta nao e efetivo; (5) script de verificacao algebrica exata da cadeia em N pequeno (identidade de Legendre via g, reducao a psi, soma de i>=3), com ground truth pi(10^6)=78498 no output, em outbox/codigo; nao e prova; (6) evidencia.md rascunho com classificacao proposta contra taxonomia, originalidade nao_avaliada; (7) propostas.md com o achado sobre rito de claim nativo (comando: git grep -n -E sobre governanca, propriedade.md e MANIFESTO; migracao-entidade.md so trata entidade legada com linha em propriedade.md) sem inventar rito. Criterio de morte: a letra da tarefa (passo sem fonte alem das caixas-pretas, ou enunciado das pecas diferente do da forma). Regras: AGENTS 2.1-2.5, 2.10, 2.11; nunca grep -i com -F; sem git commit; nada em research/evidencias, fontes-externas, fontes-legadas, README, OBJETIVOS. Autor de execucao: cientista-t299.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `obsidian/brain/concluidas/coordenadas_primoriais/resultados/teorema_cascata_exata_v1.md` -> `fontes-legadas/brain/concluidas/coordenadas_primoriais/resultados/teorema_cascata_exata_v1.md` (sha256 `9290e90d3a2c1a681f6a8b1ae7995867cda39bc9b2bb2d64e2692b24ddeb5c42`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
