---
id: bundle:bb7fbe2d-7b6e-4a6c-b542-241fa4948a7b:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:bb7fbe2d-7b6e-4a6c-b542-241fa4948a7b
---

# Instrucoes

Proposta pelo executor de T-290, confirmada por critico-t290. Motivo declarado: `RES-T-290` fecha H1* por citação de preprint v1 com um termo não lido; a barra pede que a prova mais frágil seja refeita por quem não a citou. CRITERIO DE MORTE: abandona se, depois de uma tentativa de reprodução do termo tipo I a partir do par `(1/2,1/2)` e da identidade de Vaughan, o expoente `(x³D²)^(1/9)` não se confirmar, ou se o texto de Ma–Wu não puder ser obtido (então é vão de literatura, registrar). NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Ordem direta do dono (Guilherme) em chat em 2026-11-23: "Sim, levar T-292". Objetivo operacional: refazer por escrito, com expoentes, a prova de Σ_{d∼D} Λ(d) ψ(x/d) ≪ (x²D⁷)^(1/12) x^ε na faixa x^(6/13) ≤ D ≤ C·x^(1/2) (com folga até um pouco acima de √x/√a para a<1), por Vaughan ou Heath-Brown, tipo I por Vaaler e par (1/2,1/2), tipo II por Cauchy-Schwarz e diferenciação; dizer onde reproduz LWY e onde discorda, com a conta; conferir expoentes por script de álgebra em frações exatas; checagem numérica de sanidade da cota de Λ·ψ em D≈√x (apoio, não prova); conferir se existe versão publicada ou corrigida de LWY 2105.10844 e comparar o enunciado da Prop. 4.1; obter Ma–Wu (Period. Math. Hung. 83, 2021, eq. (5.16)) ou registrar vão de literatura. Entregar resultado.md (RES-T-292), codigo/, tabelas/ e propostas.md com nota pronta e lugar exato no lab P-007 (lab.md linha 59), na nota forma-fechada-ruido-2026-11-23.md (linha 142) e no C-091 (evidencia.md linha 58); se confirmar, as notas passam a dizer que a condição "LWY 4.1" foi verificada de forma independente, com que profundidade e com que ressalvas; se não, dizem o que falhou. Critério de aceitação: MEDIR e provar; não concordar com LWY por construção. Se a conta reproduz LWY, dizer qual passo reproduz; se discorda, dizer qual e mostrar a conta. Um expoente pior mas ainda < 1/2 em D≈√x já basta para H1*. Não escrever em dossiê, fontes-legadas/, README, OBJETIVOS. Sem git commit. Profundidade de leitura em toda referência externa (§2.11); todo número cita o script (§2.4); toda afirmação sobre o repositório cita o comando (§2.10); nunca grep com -i e -F juntos.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
