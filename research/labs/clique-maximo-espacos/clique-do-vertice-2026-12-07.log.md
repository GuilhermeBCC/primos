---
id: research.historico.labs-clique-maximo-espacos-clique-do-vertice-2026-12-07
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/clique-do-vertice-2026-12-07.md
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# Histórico — clique-do-vertice-2026-12-07.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-07 | arquiteto | pedido do Guilherme em chat, 2026-12-07 | criacao | Registra a primeira parte do pedido do Guilherme (2026-12-07): ler o clique maximo de um vertice pelos valores das arestas dele (omega_v, M_v, H_v, nucleo, leitura direta quando M_v=1 e descida quando M_v>1), conferida contra forca bruta em 1889 vertices, e o custo contra enumerar G[N(v)] uma vez, que e o ponto de partida da segunda parte (encurtar). Nota nova e nao secao do estudo de 2026-12-03 porque a pergunta mudou de efeito da aresta para achar o clique. | 7fe3c079b11a |
| 2 | 2026-12-07 | arquiteto | pedido do Guilherme em chat, 2026-12-07 | extensao | Acrescenta a §8 a pedido do Guilherme (2026-12-07, 'Sim, comecar'): primeira parte de encurtar a leitura. Enumeracao unica de G[N(v)] (E1) e a mesma com cota de coloracao so no topo (E2) dao os mesmos omega_v, h(w), M_v e clique que a leitura da §1, com zero erros nas 8 familias; E1 usa de 0.0945 a 0.6078 dos nos, e E2 chega a 175.8 vezes mais rapido em G(24,0.9). A ordem por grau (E3) nao ajudou e fica registrada para ninguem refazer. | 0c8796d76c0b |
| 3 | 2026-12-07 | arquiteto | conferencia do proprio arquiteto, 2026-12-07 | correcao | Corrige a §8b: a primeira versao dizia que E1 so ganha de E2 no esparso, mas pela coluna tempo_us E1 tambem e mais rapido em G(24,0.5) e no Paley(29), e empata em G(30,0.5); a regra pratica passa a ser E1 ate densidade 0.5 e E2 de 0.7 para cima. Tambem precisa que E3 colore igual a E2 no Paley(29). | 6ab12c2f720c |
