---
id: bundle:d0c40adc-9b73-497f-bc11-3fe03804b2cb:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:d0c40adc-9b73-497f-bc11-3fe03804b2cb
---

# Instrucoes

### Instrucoes (etapa 0 por cientifico-T271-s1, 2026-10-26)

Objetivo: aviso Apache-2.0 nos 10 integrais de fontes-t225/openai-math/integral/ sem mudar bytes dos .txt. Oportunidade de origem: OP-897 (decisao do dono 2026-10-26: manter; aviso conforme Apache-2.0 sec. 4). Etapa 0 (com rede, fora do bundle): LICENSE de fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb baixado de raw.githubusercontent.com em tmpdir vazio, sha256 c71d239d..., 11357 bytes, cmp identico a fontes-t270/openai-math/LICENSE; NOTICE (3 grafias) 404 e listagem da raiz via API do GitHub sem NOTICE; copia verbatim gravada em fontes-t271/openai-math/LICENSE. Etapa 1 sem rede. Escrita autorizada: outbox/resultado.md, e (por ordem direta do chamador) os sidecars .meta.md e .meta.log.md dos 10 integrais, fontes-t271/openai-math/LICENSE e seu sidecar/log. Varredura de aviso proprio nos 10 .txt, feita na etapa 0 com GNU grep 3.0 em fontes-t225/openai-math/integral/*.layout.txt (10 de 10 arquivos legiveis como texto, 2477564 B por wc -c): `grep -c -i -E "copyright|license|licence|all rights"` = 0 em cada um dos 10; segunda varredura `grep -c -i -E "©|creative commons|cc[- ]by|apache|spdx|permission"` = 0 em 9 e 1 em 011a (linha 4021, a palavra matematica 'permissions', sem relacao com licenca); controle positivo `grep -c -i -E theorem` = 47, 50, 7, 71, 131, 66, 43, 38, 96, 19 (os mesmos arquivos, mesma via). Zero em texto extraido nao prova que o PDF nao traz aviso em imagem ou metadado. Medir (nao concordar): grep -i -E "copyright|license|all rights" nos 10 .txt com denominador e controle positivo; busca-literal.js ou grep -i -E, nunca -i com -F.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
