---
id: research.historico.labs-clique-maximo-espacos-literatura-krpan-povh-2026-11-24
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/literatura-krpan-povh-2026-11-24.md
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# Histórico — literatura-krpan-povh-2026-11-24.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-24 | arquiteto | pedido do Guilherme em chat, 2026-11-24: Sim, ler Krpan-Povh | criacao | registra a leitura completa do artigo mais perto da escada do lab, para que ninguem leia de novo e para separar o que ja e do lab do que e novo (descascar por teto) | 29f2bf0c6017 |
| 2 | 2026-11-24 | arquiteto | parecer do subagente revisor (sonnet), 2026-11-24, sobre a leitura de Krpan-Povh | correcao | a primeira versao dizia que o lab nao descasca por teto; claims-certas l.1269 mostra que descasca, e o artigo (julho) tem precedencia sobre a escada (novembro); corrige tambem Fig. 3, sdp hibrido, Prop. 19, DSatur, citacao de nucleus e o paragrafo da 9.2 | ca79e7c1108a |
| 3 | 2026-11-24 | arquiteto | pedido do Guilherme em chat, 2026-11-24: Sim, baixar | extensao | registra o download, a compilacao sem Boost e MOSEK, o controle em C125-9 e o que falta para responder OP-996 | 34d2b9a82d57 |
| 4 | 2026-11-24 | arquiteto | pedido do Guilherme em chat, 2026-11-24: continu (revisor parou no limite de uso) | extensao | controle completo com o piso deles em tres grafos, tc e tc_struc; declara que nao houve revisao independente desta secao | 6b62b6a96eea |
| 5 | 2026-11-24 | arquiteto | pedido do Guilherme em chat, 2026-11-24: Sim, rodar nos 70 | extensao | acrescentar §6: código de Krpan-Povh nos 70 grafos da §79; structions certificam 56, todas as junções de Grötzsch em menos de 1 s, falham as 14 junções de sorteados; régua de consultas continua sem medir | 6861770816cd |
| 6 | 2026-11-24 | arquiteto | revisor subagente, 2026-11-24 | correcao | §6: 14 falhas casam só pelo nome; 'lab resolve em menos de uma hora' trocado pelo que a §79 diz; juízo 1 declara o limite de 300 s; juízo 2 fala do pior caso medido | c1364e855fbb |
| 7 | 2026-11-24 | arquiteto | pedido do Guilherme em chat, 2026-11-24: Sim, contar | extensao | acrescentar §7: structions contadas por consultas; batem com o registro deles nos 70; certificam 43; algoritmo junto tem pior caso 0,0740 do congelado | 901344db4bda |
| 8 | 2026-11-24 | arquiteto | gancho numeros-sem-fonte, 2026-11-24 | correcao | §7: razões escritas na forma exata da saída (4.48e-5 e 3.30e-1), em vez de reescritas de cabeça | 05e118817080 |
| 9 | 2026-11-24 | arquiteto | revisor subagente, 2026-11-24 | correcao | cobrar a leitura inicial n(n-1)/2 na struction contada (números regenerados); ω comparado em 42, não 43; M215 continua aberta no custo; pior caso congelado é o máximo dos 69 e vale para 70 grafos fixos; propriedade ω-1 sustentada por tests.cpp e força bruta do revisor | 8c638c14b9e7 |
| 10 | 2026-11-24 | arquiteto | gancho numeros-sem-fonte, 2026-11-24 | correcao | marcar como relato o 19482 do teste de força bruta, que veio do revisor e não de ferramenta desta sessão | 890cf4e4c76c |
| 11 | 2026-11-26 | arquiteto | pedido do Guilherme em chat, 2026-11-26: finalize o que ficou em aberto | extensao | acrescentar §8: truss d=0 e d=1 na descida (§85 de claims-certas); só as structions ajudam | 6cdd68fd216a |
| 12 | 2026-11-26 | arquiteto | revisor subagente, 2026-11-26 | correcao | contador guardado em c85/contador-triangulo.saida.txt (5 grafos, incluindo o pior); referências de linha corrigidas; d=1 'não exercitada' em vez de 'morreu'; E.has(k(u,a)) fora da conta declarado | ee8734e0c077 |
