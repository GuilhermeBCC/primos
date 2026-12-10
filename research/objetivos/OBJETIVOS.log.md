---
id: research.historico.objetivos-objetivos
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/objetivos/OBJETIVOS.md
criado_em: 2026-10-12
atualizado_em: 2026-10-12
---

# Historico - OBJETIVOS.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-12 | revisor-integrador | T-237 (OP-889) | criacao | o texto dos seis objetivos nao tinha documento vivo em research/ onde o dono pudesse alterar texto e status e onde agentes pudessem acrescentar nota; inicializado como copia verbatim das linhas 46 a 84 de fontes-t225/git/brain-README.md (sha256 do bloco ae711cce8a0674f0), sem nota | 36251d2991be |
| 2 | 2026-10-12 | revisor-integrador | T-228 / OP-878 (nota), T-237 (aplicacao) | extensao | nota datada 1: o Objetivo 6 afirma exclusao de Falso Zero como framework condicional e o release openai/math declara incondicional a faixa sigma > 7/8; a nota registra isso sem alterar o bloco do dono | b7ba046f422f |
| 3 | 2026-10-27 | dono | chat 2026-10-27 | extensao | o dono registrou o Objetivo 7 (algoritmo polinomial para o problema do clique maximo), nas palavras dele no chat: 'objetivo nao e diretamente P vs NP mas um algoritmo polinomial para o problema do clique maximo, pode registrar como 7'; o arquiteto escreveu no bloco do dono por instrucao direta dele; status deixado como nao declarado porque o dono nao o declarou; contagem '6 macro-objetivos' trocada por '7' para ficar coerente com o registro | 9a292ed78fa0 |
| 4 | 2026-10-27 | dono | dono (chat 2026-10-27) | extensao | pino do bloco do dono apos o registro do Objetivo 7 por instrucao do dono no chat de 2026-10-27 (entrada 3 tem o motivo e as palavras dele): sha256 do bloco 6f93a651552fa09dd56f9a50c34f14a8d8068c9d93971504638bb3d6e5e402d9 | 9a292ed78fa0 |
| 5 | 2026-10-27 | revisor-integrador | T-276 / OP-952 | extensao | Nota 2 (Objetivo 7): equivalencia com P=NP e o que T-276 apurou (378 daria 2^{o(v)}, subexponencial, derivacao condicional); acrescimo fora do bloco do dono, FONTES-E-ESCRITA 9.3; origem OP-952/T-276 | a67525b3fb5a |
| 6 | 2026-11-01 | revisor-integrador | T-282 / OP-962 | extensao | Nota 3 (Objetivo 7): complemento à Nota 2 com a segunda fonte (paper da Anthropic, Corolário 7, 2^{δn}), separando o argumento próprio do paper do que já seguia de IPZ01/FG04 e dizendo que o circuito citado é de O(n) portas para |S|=s, não de limiar; continua subexponencial e não polinomial; acréscimo fora do bloco do dono, FONTES-E-ESCRITA 9.3; parecer RC-T-282-r2 | df6ff6a55871 |
| 6 | 2026-11-28 | arquiteto | T-282 / OP-962 (entrada 6) | correcao | errata da entrada 6: o motivo dela contem barras verticais (no termo S entre barras, igual a s) que quebram as colunas da tabela, e validar.js leu o digest na coluna errada e acusou mudou fora do protocolo; o arquivo nao mudou desde a Nota 3 (git show 4aa50cff), esta entrada so repete o digest atual | df6ff6a55871 |
| 7 | 2026-12-08 | dono | dono (chat 2026-12-08) | extensao | o dono mandou em chat (2026-12-08) atualizar os objetivos para refletir tudo o que o projeto faz; o agente redigiu por instrucao direta dele, como na entrada 3: objetivos 1 a 6 mantidos verbatim com uma Revisao de 2026-12-08 cada (numeros do README legado marcados como nao regenerados, codigo citado ausente do repositorio, rotas ECDLP e RH reavaliadas pelos labs e claims), status do 7 declarado a partir do lab de clique e de C-114, e objetivos 8 a 13 acrescentados (Paley, Kummer, espectro e crivo, curvas elipticas, rota ao enunciado do milenio, verificacao formal em Lean); o dono veta ou reverte qualquer linha; sha256 do bloco 512670634e441a571cc9915c2fa9fee82948c6e2131f37c5b9879d92db8bdf46 | 3b6f43b25d67 |
| 8 | 2026-12-10 | dono | dono (chat 2026-12-10) | correcao | o dono mandou mover primesieve_src para um lugar proprio (chat 2026-12-10); o clone foi para vendor/primesieve e a Revisao de 2026-12-08 do Objetivo 1 citava o caminho antigo, entao o agente trocou so essa citacao por instrucao dele, sem mexer em mais nada do bloco; sha256 do bloco 2976777fa4d4d97a989a07bc407c369dc44c5ec52e40c89f83f44f7b912f261e | c2bf01dc4e6d |
