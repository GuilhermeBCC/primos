---
id: bundle:8f6faa30-a2be-4654-a185-65dcf2bda818:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:8f6faa30-a2be-4654-a185-65dcf2bda818
---

# Instrucoes

Proposta pelo executor de T-288, confirmada por critico-t288. Motivo declarado: é o que faltou em `RES-T-288` seção 4.3; os dois artigos não foram abertos no corpo. CRITERIO DE MORTE: abandona se os dois artigos, lidos no corpo, só cobrem `p > √N` e a estimativa bilinear por Weyl–van der Corput não tiver economia de potência no caso crítico `M ≈ N' ≈ √y`, depois de uma tentativa com expoentes de pares. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Ordem direta do dono (Guilherme) em chat em 2026-11-23: 'Sim, atacar H1'. Objetivo: decidir se H1* (soma de ln p * psi(aN/p), p<=sqrt N, = o(sqrt N)) segue de literatura lida no corpo (Granville-Ramare Teorema 9', Ma-Wu Prop. 3.1, familia Sum f([x/n]): Bordelles-Dai-Heyman-Pan-Shparlinski, Wu, Zhai, Liu-Wu-Yang) ou de Vaughan com somas bilineares; senao tentar a prova (so se pede o(sqrt x)); medir numericamente R(x) em x aleatorios e x maus (quadrados, perto de m^2, primorial) buscando contraexemplo pontual. Entregar resultado.md, codigo/, tabelas/, propostas.md com nota pronta e lugar exato (lab P-007, RES-T-288). Todo numero cita o script; ausencia de literatura so com corpo lido, motor nomeado e controle positivo; proibido grep com -i e -F juntos; NAO escrever em dossie, fontes-legadas/, README, OBJETIVOS; sem git commit. Criterio de morte da tarefa conforme tarefa.md, seguido a letra.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
