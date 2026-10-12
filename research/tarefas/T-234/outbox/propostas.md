---
id: PROP-T-234
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-11
atualizado_em: 2026-10-11
decidido_por: critico-T234-s1
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: pt/main.tex e en/main.tex do artigo 05 divergem no status do teorema (incondicional x condicional)
- decidido_por: critico-T234-s1
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: medido por leitura das copias congeladas de T-234 (verifica-nota.js confere as linhas de pt): pt l.95-98 enuncia "Nenhum zero nao-trivial ... Re(rho_0) > 1/2, provando que theta = 1/2" sem hipotese; en l.97 titula "Conditional on C_k = O(k)" e enuncia "Assuming the Tensorial Uniformity Conjecture". Enunciado incondicional de Re(rho_0) > 1/2 equivale a afirmar a hipotese de Riemann, que openai/math 003 diz nao estabelecer. Nao fazer = a versao em portugues continua dizendo mais do que a em ingles, e a nota datada de T-234 precisa contornar a divergencia em vez de resolve-la

### oportunidade: bundle/instrucoes.md de T-234 truncado por interpolacao de $ na montagem
- decidido_por: critico-T234-s1
- tipo: defeito
- classe: nao-classificada
- porque: research/tarefas/T-234/bundle/instrucoes.md l.50 termina em "Conditional on $C_k = O(k" e em seguida vem o texto do plano de montagem (manifesto-montagem.md), o que sugere que o $ foi interpretado por shell ao gravar as instrucoes (hipotese, nao verificada). O trecho cortado e a continuacao da §3 e de qualquer §4 ficaram perdidos. Nao fazer = a montagem que usa shell com $ em texto de instrucao perde o final sem erro

## Decisão de critico-T234-s1 em 2026-10-11

- **encaminhada** 1 (pt/main.tex e en/main.tex do artigo 05 divergem no status do teorema (incondicional x condicional)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 2 (bundle/instrucoes.md de T-234 truncado por interpolacao de $ na montagem): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
