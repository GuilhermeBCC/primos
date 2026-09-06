---
id: T-148
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-148
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 0
criterio_de_morte: A tarefa derivada **falha** se qualquer um destes ocorrer:  1. Rodando `espectro-k-livre-gamma-sobre-k.py` em `N = 10^9`, o placar de `k=3` deixar de separar:    se `gamma/2` casar com **1 ou mais** dos 8 maiores picos em `k=3`, ou se `gamma/3` casar com    **menos de 4**. (Medido hoje: 0 e 6.) 2. Em `k=2`, menos de **7** dos 8 maiores picos casarem com `gamma_n/2` dentro de 0,15 largura de    lobulo. (Medido hoje: 8.) 3. A derivacao de Perron para `zeta(s)/zeta(ks)` nao localizar os polos oscilatorios em    `s = 1/(2k) + i*gamma/k` — isto e, se a explicacao teorica estiver errada, os numeros    sobrevivem mas a atribuicao de causa cai, e o lab volta a ter pergunta aberta. 4. Aparecer fonte publicada que ja enuncie exatamente a dependencia em `k` medida aqui **e** o lab    for encerrado como se fosse achado deste projeto.
criado_em: 2026-09-04T18:16:37.502Z
atualizado_em: 2026-09-06T01:51:07.722Z
---

# T-148 — picos de FFT do erro k-livre caem em gamma/k, nao so gamma/2: a estrutura que o LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA…

## Objetivo

Os picos que `OP-087` mediu no espectro do erro do crivo squarefree **existem e nao sao artefato de discretizacao** — e a posicao deles nao e propriedade do caso squarefree: ela e `gamma_n/k` para o crivo **k-livre**, com `k` variando. Isso identifica a causa: a serie de Dirichlet dos inteiros k-livres e `zeta(s)/zeta(ks)`, e por Perron os termos oscilatorios de `Q_k(x) = #{n<=x : n e k-livre}` ve

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-591-picos-de-fft-do-erro-k-livre-caem-em-gamma-k-nao-so-gamma-2-.md (OP-591). Por que vale: `OP-087` fechou em 2026-08-31 medindo **um** pico (`gamma_1/2`, desvio 0,0051) com controle de Custo estimado pela oportunidade: **Ja gasto e ja disponivel.** Os dois geradores estao no repositorio e rodam sozinhos: NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: A tarefa derivada **falha** se qualquer um destes ocorrer:  1. Rodando `espectro-k-livre-gamma-sobre-k.py` em `N = 10^9`, o placar de `k=3` deixar de separar:    se `gamma/2` casar com **1 ou mais** dos 8 maiores picos em `k=3`, ou se `gamma/3` casar com    **menos de 4**. (Medido hoje: 0 e 6.) 2. Em `k=2`, menos de **7** dos 8 maiores picos casarem com `gamma_n/2` dentro de 0,15 largura de    lobulo. (Medido hoje: 8.) 3. A derivacao de Perron para `zeta(s)/zeta(ks)` nao localizar os polos oscilatorios em    `s = 1/(2k) + i*gamma/k` — isto e, se a explicacao teorica estiver errada, os numeros    sobrevivem mas a atribuicao de causa cai, e o lab volta a ter pergunta aberta. 4. Aparecer fonte publicada que ja enuncie exatamente a dependencia em `k` medida aqui **e** o lab    for encerrado como se fosse achado deste projeto. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.
