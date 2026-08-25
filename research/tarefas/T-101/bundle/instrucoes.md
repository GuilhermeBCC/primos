---
id: bundle:41c2bf81-92d8-4cea-9aca-ea24f5936446:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:41c2bf81-92d8-4cea-9aca-ea24f5936446
---

# Instrucoes

1. Use somente este bundle e os dois alvos vivos autorizados: `outbox/codigo/gate-tautologia-cli.js` (sha256 `f08012365127facaf44b22748e8ab5c1c13a908f0343067d0414a212af913783`) e `outbox/resultado.md` (sha256 `96017e14a5ca8b9a63203e234112b20866dca3333fe071e7eecb60656262df22`).
2. Confira os dois digests antes de editar. Se algum divergir, devolva sem sobrescrever.
3. Implemente exatamente o reescopo de `tarefa.md`: `target` obrigatorio e validado em `c3|c4`, `name` apenas rotulo, regressao de renomeacao e remocao do `countOk` tautologico.
4. Rode `node --check` e a regressao existente. Acrescente testes negativos para `target` ausente e desconhecido. Nao altere a matematica das contagens.
5. Atualize o resultado com antes/depois, comandos e saidas. Preserve a reproducao 8/8 e 3/3.
6. Nao escreva fora dos dois alvos, nao promova claim, nao altere parecer/oportunidade e nao escreva em `legacy/`.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
