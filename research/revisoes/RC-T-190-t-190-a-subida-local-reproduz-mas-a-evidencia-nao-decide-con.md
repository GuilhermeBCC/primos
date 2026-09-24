---
id: RC-T-190
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-190
ator: codex-ator-b
severidade: menor
estado: resolvida
origem: T-190, parecer de merito independente
criado_em: 2026-09-23T22:48:04-03:00
atualizado_em: 2026-09-23T22:54:50-03:00
---

# RC-T-190 — T-190: a subida local reproduz, mas a evidencia nao decide convergencia

## Contrato e execução

A tarefa pede ampliar `N` ao menos dez vezes, repetir a regressão de T-149 no recorte final e decidir se a inclinação se aproxima de `1/(2k)`. O critério de morte congelado pede verificar a subida após dobrar o maior `N` inicial. A entrega conta `k`-livres por segmentos em `10^8`, `10^9` e `2·10^9`, reutiliza a regressão congelada e declara `inconclusivo`, R2.

Conferi as linhas `RESULT` de `outbox/tabelas/expoente-segmentado.txt` contra a tabela de `outbox/resultado.md`: para largura 1,5, `k=3` passa de `0,14370142` a `0,16034683` e `k=4` de `0,06898322` a `0,08414694` entre `10^9` e `2·10^9`. O script `outbox/codigo/expoente-segmentado.py` executa antes da medição os asserts `pi(10000)=1229` e da contagem segmentada contra a rotina integral congelada em três pontos para cada `k`; a saída registra todos como `OK`. O teste de `10^8` recompõe os dois expoentes de T-149 dentro dos algarismos publicados. Não rodei novamente a varredura completa; esta conferência é de código e de saída regenerável.

A lacuna decisiva está reconhecida na própria entrega: três ou quatro blocos de bootstrap, recorte móvel, ausência de isolamento da frequência e reversão de `k=3` entre `10^8` e `10^9`. Essas limitações sustentam o estado `inconclusivo`, não uma lei de convergência.

## Achados

### Achado 1 — comparação de escalas sem distribuição da diferença (`menor`)

O resultado afirma que as subidas entre `10^9` e `2·10^9` são menores que um erro padrão em cada ponta e, por isso, o instrumento não as distingue de flutuação. As linhas `RESULT` e `block_bootstrap_ci` da fonte congelada de T-149 mostram erros padrão calculados **separadamente** para cada inclinação. Não há reamostragem conjunta da diferença `a(2·10^9)-a(10^9)`; comparar a diferença a cada erro marginal não mede diretamente sua incerteza, sobretudo porque os domínios são aninhados. O menor conserto documental é dizer que os erros marginais são grandes e que a significância da diferença não foi estimada. Isso não altera a classificação inconclusiva, já apoiada também na reversão anterior e na sensibilidade à largura.

Não encontrei achado bloqueante no mérito da conclusão efetivamente publicada.

## Explicação rival

O terço final começa em `x` diferente quando `N` cresce (`2.153.772`, `9.996.838`, `15.868.739`, conforme as linhas `N=... recorte` da saída). Mudar a composição do recorte pode alterar a inclinação sem que exista convergência assintótica do expoente. A própria entrega nomeia essa alternativa e não a exclui; por isso seu veredito inconclusivo resiste. Não se deve converter a subida local em confirmação de `1/(2k)`.

## O que não caiu

A contagem segmentada passa os controles impressos, o baseline reproduz T-149 e as inclinações da tabela batem com a saída. O script varia três larguras e duas escalas ampliadas. A queda de `k=3` de `0,2225` no baseline para `0,1437` em `10^9` foi publicada, sem ocultar a anomalia. O resultado se limita a `inconclusivo`, sem promover claim. Lendo `bundle/prova-contexto.md`, as exclusões declaradas são o bundle duplicado de T-149 e scripts exploratórios do lab; nenhuma exclusão declarada parece fornecer uma contagem independente que mude este veredito restrito. Não há alegação de ausência de precedente nem fonte externa neste resultado.

## Oportunidades

Uma comparação conjunta das inclinações em recortes com suporte comum poderia estimar a incerteza da diferença; é pergunta posterior, não condição deste parecer nem prova de convergência. Não abri nova oportunidade porque a limitação já está exposta na entrega e a classificação é inconclusiva.
