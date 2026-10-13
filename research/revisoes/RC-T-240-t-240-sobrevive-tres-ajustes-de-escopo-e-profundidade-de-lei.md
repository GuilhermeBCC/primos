---
id: RC-T-240
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-240
ator: critico-T240-s1
severidade: menor
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-10-12T20:54:58-03:00
atualizado_em: 2026-10-12T20:59:53-03:00
---

# RC-T-240 — T-240 sobrevive; tres ajustes de escopo e profundidade de leitura

## Contrato e execução

Prometido (OP-903 / `tarefa.md`): ler o corpo de Iwaniec 1971 e 1978 e dizer que cota cada um prova. Entregue, R1: 1978 `C(r) << r^2 log^2 r` (Corolario) e Teorema com produto `prod(1-1/q_i)^{-1} r^2 log r`; 1971 `C_0(r) << r^2 log^2 r` (primeiros primos); `r^2` puro e so a pergunta de Jacobsthal; draft l.190 e RESUMO l.22 nao sustentados.

Conferido por mim (nao so lido):
- `node research/tarefas/T-240/outbox/codigo/verifica-t240.js` (Node, rc=0) reproduz `outbox/tabelas/verifica-t240.txt` byte a byte (`diff` sem saida; 0 falhas, N6 ausente como esperado).
- Os PDFs em `<tmp>/t240/` tem o sha256 declarado (`sha256sum`: aaw/aa.pdf `06040f87...`, dpdf/dema.pdf `1878afbe...`). Renderizei `pdftoppm -r 120` a p. 226 de 1978: a imagem mostra o Teorema com o produto e `r^2 log r`, o Corolario `C(r) << r^2 log^2 r` e, na linha acima, "(1) C_0(r) << r^2 log^2 r" atribuido a [3]. A expoente `log^2` do Corolario e do resultado (1) de 1971 esta, portanto, na imagem, nao so na transcricao. Para 1971 so reabri a p. 1 (sumario/inicio); o enunciado do Teorema 2 (p. 2) nao reconferi, mas a p. 226 de 1978, lida inteira, repete o mesmo `log^2` para o resultado de 1971 por conta propria do autor.
- Confronto: li o draft (l.23, 29, 76, 84-85, 190, 193-212) e os dois RESUMO (l.22 e l.37). A nota de T-232 no draft ja dizia "nenhuma linha lida atribui O(n^2) puro a Iwaniec" e "consistent... a finite table cannot confirm"; o executor classifica por linha, e nao em bloco: l.190 e RESUMO l.22 "Nao sustenta", l.76/l.23 "consistente no sentido trivial", RESUMO l.37 "sem conteudo verificavel". "Nao sustentado" e a classe certa para l.190 (o texto afirma "was proved by Iwaniec") e para a l.22 ("Analitico ✅", constante 0,43 ausente do artigo).

## Achados

1. **menor — afirmacao de ausencia sem a marca de profundidade ao lado (pergunta 9).** `resultado.md` §2 ("nem no de 1971 ... uma cota r^2 sem log") e §3 linha 1 ("A cota sem log nao esta provada em nenhum dos dois corpos lidos") sao ausencia sobre o texto de 1971 (so pp. 1-3 e 28-30 lidas) e de 1978 (pp. 227-229 so por OCR). A profundidade esta na tabela §1 e em §4.3, mas nao junto dessas duas frases; "corpos lidos" e ambiguo para 1971 (so 6 de 30 paginas). O que salva: o proprio 1978, lido inteiro, descreve o resultado de 1971 como `log^2` e diz que o expoente 2 nao se reduz pelo crivo. Menor conserto: nessas duas frases, escrever `[LIDO — 1971 pp. 1-3, 28-30; 1978 texto completo, pp. 227-229 so OCR]` e recuar para "nas paginas lidas e na descricao que 1978 faz de 1971, nao ha cota r^2 sem log; pp. 4-27 de 1971 nao lidas". A afirmacao "1971 nao tem resultado para primos arbitrarios" (§1 tabela) ja esta limitada a "nas paginas lidas" e e corroborada por 1978 (aim: "to prove (1) for C(r)"); nao e achado.
2. **menor — a contagem "as quatro linhas do draft (23, 29, 76, 190) citam a atribuicao sem fator de log" (§3, linha 2) inclui a l.29**, que so cita `\cite{Erdos50,Iwaniec78}` para "classical object"; nao atribui cota nenhuma. Menor conserto: tres linhas (23, 76, 190); l.29 e citacao de tema.
3. **menor — omissao de contexto que mudaria a leitura do conserto (pergunta 10).** A exclusao de OP-877 / openai-math 021a (`bundle/prova-contexto.md`, Exclusoes) esconde que o projeto registra uma fonte, nao verificada (Lean "unchecked"), que alega `h(k) <= C k^2/(loglog 3k)^2`, isto e, quadratico sem log. `resultado.md` §5 diz so que "nao decide se j(P_n#)=O(n^2) e verdadeiro". Quem corrigir a l.190 pelo resultado pode concluir que `O(n^2)` ficou sem apoio algum; o que ficou sem apoio e a atribuicao a Iwaniec. Nao muda a conclusao do executor (a atribuicao a Iwaniec cai de qualquer modo). Menor conserto: uma linha em §3/§5 apontando OP-877 como onde o `O(n^2)` por outra fonte esta registrado e ainda nao conferido.

Nenhum achado bloqueante.

## Explicação rival

Para a divergencia Hajdu-Saradha (`r^2 log r`, atribuido a 1971): o Teorema de 1978 tem de fato `r^2 log r` multiplicado pelo produto; citar o Teorema sem o produto, sob a referencia errada de 1971, explicaria a citacao. O executor propoe exatamente isto, rotulado como hipotese nao testada, e eu a considero a mais barata. Nao explica tudo (a referencia e 1971, nao 1978), e hipotese alternativa igualmente barata e erro de transcricao ou de memoria do expoente. As duas deixam o expoente do corpo (`log^2`) intacto. A divergencia nao cria rival para a conclusao do executor: ela so cria a pergunta de onde veio o `log` de Hajdu-Saradha, que fica como oportunidade.

## O que não caiu

- A forma exata das cotas (`log^2` em 1971 para os primeiros `r` primos, `log^2` em 1978 para primos arbitrarios, Teorema com produto) esta na imagem da p. 226 de 1978 e na transcricao do verificador; o criterio de morte de OP-903 (cota sem log) nao disparou.
- A derivacao do Corolario (produto `<< log r`, logo `r^2 log^2 r`) e a de 1971 (`y = e^{c_1} P_r^2`, `P_r ~ r log r`) estao marcadas como derivacao do executor, nao do artigo, e batem com Mertens.
- Licenca: so extratos curtos; PDFs fora do repositorio; Internet Archive declarado como rota; nenhum desafio de bot contornado (`tentativas.md`).
- "Nao sustentado" para l.190 e RESUMO l.22 e a classe certa; o projeto afirmou "proved by Iwaniec" e "Analitico", nao apenas "consistente".
- A divergencia Hajdu-Saradha esta registrada como divergencia com a ressalva de que as pp. 4-27 de 1971 nao foram lidas; o executor nao a transforma em retratacao.

## Oportunidades

- A proposta de oportunidade de `propostas.md` (Hajdu-Saradha) segue; ver confirmacao.
- A proposta de tarefa (nota datada no draft/RESUMO) e do papel integrador e nao viola o limite do executor; ver confirmacao.
