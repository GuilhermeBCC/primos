---
id: PROP-T-269
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-26
atualizado_em: 2026-10-26
decidido_por: critico-T269-s1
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

### tarefa: a classe de a_p (quadro de v2) depende de g = [s'>t'] da cornacchia original?
- decidido_por: critico-T269-s1
- objetivo: testar, em p=1 mod 3 em [5,10^8], se a distribuicao da classe de a_p de v2 nas seis classes +-c0, +-c1, +-c2 difere entre os primos em que a cornacchia original tem exito (s'>t') e os da eisenstein_bf, e se a diferenca e predita por algum carater residual de p (a_p e g sao funcoes de p)
- morte: abandonada se o qui-quadrado de independencia g x classe (5 graus de liberdade) em dados regenerados por tarefa propria ficar abaixo de 20,5 (p=0,001), isto e, se o 921.9 de T-269 tabelas/qui2_t269.txt (pos-hoc, nao pre-registrado) nao se reproduzir num pre-registro; ou se uma reamostragem por pedaco mostrar que o desvio nao e comum aos 40 pedacos
- classe: pesquisa
- papel: agente-cientifico
- porque: T-269 tabelas/qui2_t269.txt: fracao da classe +-c0(v2) em g=1 e 0.157 contra 0.168 em g=0; classes +-c1 0.172 contra 0.166. Pos-hoc, so descritivo: nao se sabe se e artefato do criterio de exito da cornacchia ou estrutura aritmetica de p

### oportunidade: a cornacchia de m2_ec_psiE.cpp tem exito em 14.15% dos primos p=1 mod 3 e sempre devolve s'>t'; 85.85% caem em eisenstein_bf
- decidido_por: critico-T269-s1
- tipo: registro
- porque: T-269 tabelas/stats_t269.txt (K via|g): via=1 (cornacchia) 407649 primos, todos com s'>t'; via=2 (eisenstein_bf) 2472867, todos com s'<=t'; via=3 (nenhum) 0. Quem for corrigir ou portar o original precisa saber que o ramo "sorted" (min, max) de cornacchia nao e o que atua e que o tempo do original depende do fallback O(sqrt p) em 85.85% dos primos. Custo de registrar: nenhum; perde-se a razao pela qual a classe zerada se divide em 416622 e 70022

## Decisão de critico-T269-s1 em 2026-10-26

- **encaminhada** 2 (a cornacchia de m2_ec_psiE.cpp tem exito em 14.15% dos primos p=1 mod 3 e sempre devolve s'>t'; 85.85% caem em eisenstein_bf): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **recusada** 1 (a classe de a_p (quadro de v2) depende de g = [s'>t'] da cornacchia original?): nao selecionada pelo revisor
