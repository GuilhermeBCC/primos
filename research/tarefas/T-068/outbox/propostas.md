---
id: PROP-T-068
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.
>
> **Cada campo esta em UMA linha, de proposito** (`OP-138`: `propor.js` le o campo com
> regex de uma linha e trunca no primeiro newline; `T-058` nasceu com objetivo cortado no
> meio da frase). Se um campo parecer curto demais, e por isso.

### oportunidade: a banda de calibracao de tempo entre implementacoes do nivel A nao discrimina, medido em 362,057 s contra 870,1 s e 954,2 s no mesmo ponto p=11 m=4
- tipo: defeito
- porque: o bundle de T-068 secao 4.2 usa a banda 870,1 s a 954,2 s como o teste de que uma terceira implementacao do nivel A esta medindo a mesma coisa que as duas anteriores, e a minha rodou o mesmo ponto em 362,057 s de parede (2,40x e 2,63x mais rapida) com T = 150 070 250 identico ao publicado, ou seja: passou no teste de valor e falhou na banda de tempo, e a banda nao consegue separar "implementacao mais rapida" de "implementacao que mede outra coisa" porque OP-174 impede o diff de codigo (os .py das outbox anteriores nao sao congelaveis, id nulo) e porque as taxas de RES-T-067 estao declaradas como piso (ate 3 processos simultaneos) enquanto a maquina de RES-T-065 nao esta declarada — o que se perde ao nao registrar e que a proxima montagem repete a banda como portao e o proximo executor ou a viola sem saber o que fazer, ou desacelera de proposito para caber nela

### tarefa: medir o ganho real do paralelismo por linha no nivel A, que o proprio acervo registra como nunca medido
- objetivo: o speedup de parede do nivel A ao distribuir a extracao de v_p das n+1 entradas de uma linha ja montada entre 12 processos, em p=11 m=4, e de pelo menos 2x contra a rodada serial de 362,057 s medida em T-068, mantendo T identico
- morte: falha se o speedup medido ficar abaixo de 2x com 12 processos (o custo sequencial da recorrencia aditiva de Pascal domina e a alavanca do bundle de T-068 secao 4.1 nao existe na pratica), e falha tambem se qualquer rodada paralela devolver T diferente do T serial 150 070 250, caso em que o resultado e o T divergente e o numero de processos que o produziu
- porque: RES-T-067 secao 10.3 registra que o paralelismo por linha "e real e daria no maximo 12x nesta maquina" e que nunca foi medido, o nivel A rodou em 1 thread nas tres entregas (T-065, T-067 e T-068), e T-068 declarou no pre-registro que deixava essa alavanca de fora para nao fazer as duas leituras do braco 2 divergirem — a afirmacao de 12x segue sendo a unica linha do acervo sobre custo paralelo do nivel A e segue sem lastro medido

### oportunidade: preflight acusa OP-344 mudou fora do protocolo, digest nao bate com a ultima entrada do historico, e o aviso e anterior a esta rodada
- tipo: defeito
- porque: `npm run research:preflight` rodado em 2026-08-21 antes de eu escrever qualquer arquivo desta entrega devolveu `[AVISO] research/oportunidades/OP-344-a-allowlist-da-outbox-de-t-094-enumera-saidas-por-escala-e-r.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico` e depois `[RESEARCH] PASSOU: 3247 documentos, 3247 IDs, 1 aviso(s)`, ou seja o aviso nao derruba o preflight e por isso sobrevive rodada apos rodada sem dono — o que se perde ao nao registrar e que a garantia de historico do acervo (a mesma que o legado sustenta com 461 hashes) fica com uma excecao permanente que ninguem tem tarefa para fechar, e DESPERTAR secao 6 manda registrar oportunidade justamente quando o preflight acusa algo que nao e meu
