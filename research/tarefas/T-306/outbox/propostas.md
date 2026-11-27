---
id: PROP-T-306
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
estado_operacional: proposta
autoria: Guilherme Farias Lima
criado_em: 2026-11-27
atualizado_em: 2026-11-27
decidido_por: critico-t306
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: numero "~1,14 em n<=3M" do dossie C-091 sem comando que o reproduza
- decidido_por: critico-t306
- tipo: registro
- porque: `t306-medicao.js` da T-306 da `ln A_n/sqrt(2n) = 1.117945` em `n = 3e6` e a sequencia oscila (0.9509797 em `n=1e3`, 1.2427523 em `1e4`, 1.1564356 em `1e5`, 1.0386301 em `1e6`; `tabelas/t306-medicao.saida.txt`), sem ponto onde valha 1,14; o script `06_central_binomial_factorization.py` achado so cobre `n` de 100 a 100000 e escala por `2 sqrt(2n)`. A fonte regeneravel do 1,14 (media? maximo? faixa?) nao esta no repositorio; AGENTS 2.4 pede fonte. Se nao for achada, o valor segue nao-verificado.

### oportunidade: nota datada em C-091 e C-113 com o veredito da T-306 (do revisor-integrador)
- decidido_por: critico-t306
- tipo: registro
- porque: C-091 esta em fase `preparada` (propriedade.md: autoritativo e `fontes-legadas/brain/REGISTRY.md`); a nota vai no dossie `research/evidencias/brain/C-091/evidencia.md` como as notas datadas de T-288/T-290, sem tocar o enunciado nem `legado_*`. Frase de correcao proposta para o enunciado (OP-982, so aplicavel se a fase mudar): `C = 1/2 + eta(1/2) = 1/2 + (1-sqrt2) zeta(1/2) = 1,1048986`. Em C-113, uma linha de "fora do escopo" (prova.md 6 item 5) passa a "identidade `ln A_n = sqrt(N) C(N)` provada por definicao, T-306".

## Decisão de critico-t306 em 2026-11-27

- **recusada** 1 (numero "~1,14 em n<=3M" do dossie C-091 sem comando que o reproduza): recusada por '--aceitar nenhuma'
- **recusada** 2 (nota datada em C-091 e C-113 com o veredito da T-306 (do revisor-integrador)): recusada por '--aceitar nenhuma'
