---
id: bundle:01679755-454d-49fc-8753-5fec9ec75dd0:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:01679755-454d-49fc-8753-5fec9ec75dd0
---

# Instrucoes

NAO implementar avaliacao em p composto para familias cujo dominio nao esteja definido: produziria um gate que sempre falha, pior que nao ter gate. Entrega: o detector passa a classificar cada familia em 'teste direto aplicavel' ou 'nao aplicavel, dominio nao definido fora dos primos', e a saida diz qual foi. Onde o teste for aplicavel, executa-lo de fato. Criterio de aceitacao: nenhuma familia sai do detector com veredito sem que a saida declare em qual dos dois regimes ele foi produzido. Veredito silencioso e a falha que esta tarefa existe para eliminar.
