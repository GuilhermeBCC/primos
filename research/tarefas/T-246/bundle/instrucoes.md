---
id: bundle:db04c557-4faf-4686-bb64-24b91e93e33a:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:db04c557-4faf-4686-bb64-24b91e93e33a
---

# Instrucoes

Montagem por `cientifico-T246-s1` (etapa 0, 2026-10-13); o mesmo ator executa e nao julga a entrega. Origem: proposta de T-239 (resultado.md/propostas.md, T-239 `falhou`: p=13 e p=181 devolvem 0 em compute_ap_fast_v2). Esta tarefa NAO afirma novidade matematica: a formula de contagem via simbolo de residuo sextico e classica (Ireland-Rosen, cap. 18); portao de precedencia nao se aplica.

OBJETO. Entregar `compute_ap_fast_v3` para y^2=x^3+7 que decide o a_p SEM ambiguidade de candidato (nao por teste [N]P=O), sem forca bruta por p. Criterio escolhido (terceira abordagem, diferente das duas citadas no criterio de morte): a_p pela caracterizacao via p = ππ-barra em Z[w] (π primario) e o carater sextico de 4D mod π, calculado em F_p por potenciacao. Verificar a formula contra forca bruta ANTES de usar (sinal e convencao de primario calibrados no teste, nao assumidos). Fontes de apoio no bundle: compute-ap-sucessor.cpp (v2, simbolos usados), cornacchia-v2.cpp, main-medicao-ap.inc (forca bruta ap_bf_tab, ap_bf_euler).

ENTREGA. Em outbox/codigo/: fonte C++ autocontida (ou que reutilize os simbolos citados), driver de teste. Em outbox/tabelas/: saida regeneravel. resultado.md com: (1) a formula e a demonstracao ou a citacao exata do teorema com profundidade de leitura declarada (nao ha acesso externo; a formula e relatada de memoria e so a verificacao computacional a sustenta); (2) teste contra forca bruta nos 1609 primos p=1 mod 3, 13<=p<30000 (alvo da tarefa) e em TODOS os p=1 mod 3 ate 10^5 sem regressao (um oraculo independente: ap_bf_tab e ap_bf_euler); (3) p=13 e p=181 explicitamente; (4) confirmacao de que a funcao nao chama forca bruta por p (grep/inspecao com comando); (5) tempo por chamada.

CRITERIO DE MORTE (transcrito do front matter, pre-registrado): qualquer divergencia contra a forca bruta nos 1609 primos, ou chamada de forca bruta por `p` dentro da funcao. Estendo o teste a 10^5 como verificacao adicional; divergencia ali e registrada, mas o veredito da tarefa segue o criterio acima.

LIMITES. Scratch so em os.tmpdir()/t246, nunca no repositorio. Escrita so em research/tarefas/T-246/outbox/. Sem processo em segundo plano. NAO promover claim; NAO escrever em fontes-legadas/. Python indisponivel; g++ existe.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
