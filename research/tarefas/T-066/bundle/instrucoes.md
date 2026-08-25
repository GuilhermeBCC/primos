---
id: bundle:93adb93a-3389-47b1-b95e-02579c251c63:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:93adb93a-3389-47b1-b95e-02579c251c63
---

# Instrucoes

Reescopo vinculante do evento 000010: corrigir apenas os achados 1 a 3 e 5 de `RC-T-066`, sem experimento novo e sem reler o corpus.

Antes da recontagem, declare no `resultado.md` uma unica regra para o nivel de aplicacao das exclusoes (a) e (c), e aplique-a simetricamente nas oito linhas. Ha duas escolhas permitidas pelo parecer: (1) as exclusoes valem no nivel da passagem, fazendo `C-040` e `C-078` cairem como `C-043`; ou (2) nao valem nesse nivel, fazendo `17_fatos.md:377` voltar a contar e `C-043` subir. Qualquer uma serve se for declarada antes e aplicada sem mistura.

Depois, reconte somente a partir das passagens ja citadas no resultado e no parecer. Reescreva as secoes 0, 5, 6 e 10 com o total resultante e diga explicitamente se o criterio de morte dispara sob a regra escolhida. Substitua "sensivel a uma unica linha" pela lista das linhas contestaveis, nomeando o passo de cada uma. Na secao 5, separe consumo realizado de consumo planejado e reporte as duas contagens.

Preserve todas as medicoes mecanicas, os 93 hashes, a saida bruta e os negativos medidos. Nao rode `varredura.js`, nao altere `saida_varredura.txt`, nao abra artefato do corpus e nao trate o achado 4, que e menor.

Ao final, registre no resultado o comando local usado para conferir a coerencia da nova contagem e solicite a resolucao de `RC-T-066` pelo fluxo; o executor nao julga nem resolve o proprio parecer.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
