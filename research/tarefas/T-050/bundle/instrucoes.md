---
id: bundle:001e6d84-9b45-42fc-837a-dd5772fc4308:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:001e6d84-9b45-42fc-837a-dd5772fc4308
---

# Instrucoes

Execute somente as sete edicoes da secao `Menor conserto` de `RC-T-050`, reproduzidas integralmente em `tarefa.md`, mais a reconciliacao do rotulo da saida. O negativo cientifico de `S1-311` e o rigor R2 permanecem de pe; nao ha numero a remedir.

Antes de editar, confira os tres alvos existentes pelos hashes congelados abaixo. Se algum hash divergir ou alguma edicao ja estiver aplicada, registre a divergencia no resultado e nao aplique aquele item:

- `outbox/resultado.md`: `sha256 1662eb1ffa74b6076954a0d175de8201c7a3e3305d24e23681ebf9a421040897`;
- `outbox/codigo/gate_graus_caudas_s1_311.py`: `sha256 73cc65492cce0d66b4026061e510c89a8d0b666a3d2fa9c60efbc09d4dc4e510`;
- `outbox/tabelas/saida_gate_graus_caudas_s1_311.txt`: `sha256 4826e2537026f12d672cc496a41113f4d31fed38aef9ccf28e70fcf4342cb532`.

Para o item 6, a conferencia local e o produto exato `56 * 68 * 84 * 92 = 29.428.224`. Para o item 7 e a reconciliacao adicional, nomeie explicitamente o **estagio de graus e caudas** tanto no `print` final do programa quanto na linha correspondente da saida existente, preservando `HA_CANDIDATO` como veredito daquele estagio e distinguindo-o do veredito final apos os controles. Nao execute o programa para regenerar a saida.

Mostre no resultado, para cada edicao, o texto anterior e o posterior. Registre os comandos locais de hash, busca textual e produto que verificaram o conserto, e declare expressamente que o gate nao foi reexecutado. Nao altere `RC-T-050`; a resolucao do parecer pertence ao revisor pelo fluxo.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
