---
id: bundle:6959035a-22cb-458d-aaa9-604b1cd6c161:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:6959035a-22cb-458d-aaa9-604b1cd6c161
---

# Instrucoes

Proposta pelo executor de T-292, confirmada por critico-t292. Motivo declarado: `RES-T-292` §4.6 lista cinco pontos citados ou esboçados; a barra pede que esses cinco sejam fechados por quem não os escreveu. CRITERIO DE MORTE: abandona se a separação por Perron com `T = D²` não fechar o custo em `x^ε` (erro de truncamento `≫ x^(11/24)` em `D ≈ √x`), ou se algum dos três lemas, lido no original, exigir hipótese que as somas de §4.2 e §4.3 violam. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Ordem direta do dono (Guilherme) em chat em 2026-11-23: "Sim, rodar T-293". A ordem manda executar a tarefa e NAO dispensa o criterio de morte (a T-292 falhou por seguir adiante depois que ele disparou). Objetivo operacional: (1) escrever por inteiro a separacao de D<mn<=2D por Perron truncado, T=D^2, extremos meio-inteiros, para o tipo II de RES-T-292 4.3, com custo explicito, conferindo o criterio de morte; (2) reler os tres lemas (Vaaler/Graham-Kolesnik A.6, contagem de Fouvry-Iwaniec, segunda derivada de van der Corput com alfa e lambda2) na fonte mais primaria abrivel legitimamente, sem espelhos nem contorno de paywall, declarando profundidade (2.11), e conferir hipoteses nas somas de 4.2 e 4.3 com faixas de H, M, N e o caso H' diferente de M; (3) se Fouvry-Iwaniec nao for legivel, provar a contagem diretamente ou substitui-la, dizendo qual; (4) algebra de expoentes em fracoes exatas e teste numerico do caso H' diferente de M; (5) entregar resultado.md (RES-T-293), codigo/, tabelas/ e propostas.md com notas prontas e lugar exato para lab P-007 (depois de Atualizacao T-292), forma-fechada-ruido-2026-11-23.md e C-091, dizendo o que mudou no grau de certeza da H1. Autoria de Guilherme Farias Lima; teoremas externos com credito aos autores. Sem git commit; nao escrever em dossie, fontes-legadas/, README, OBJETIVOS. Nunca grep com -i e -F juntos. Todo numero cita o script (2.4), toda afirmacao sobre repositorio cita o comando (2.10).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
