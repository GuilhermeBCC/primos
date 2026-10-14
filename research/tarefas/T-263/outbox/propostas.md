---
id: PROP-T-263
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
decidido_por: critico-T263-s1
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### tarefa: poder do theta frente ao vies de sinal do original (varredura de P(+) em [0.5;0.6017])
- decidido_por: critico-T263-s1
- objetivo: medir, com o mesmo codigo de T-263, a partir de que P(+) o theta_psiE do original a 10^8 (1.5001) deixa de cair dentro de [p2,5;p97,5] do nulo de sinais independentes com |a_p| do original, M>=1000 por P, grade P=0.50, 0.52, 0.54, 0.56, 0.58, 0.60
- morte: a leitura 'o theta distingue vies de sinal de ausencia de vies' e abandonada se o original ficar dentro de [p2,5;p97,5] em todos os P da grade com P>=0.54 (fonte: tabelas da outbox); o theta nao teria poder para a pergunta e deve ser trocado por estatistica nao dominada pelo termo de media
- classe: pesquisa
- papel: agente-cientifico
- porque: T-263 mostra o original dentro do nulo com P=0.6017 e P=0.6241 e fora com P=1/2 (T-259, G5), mas nao diz onde fica a fronteira; sem ela, "dentro" nao sustenta que o vies explica nada (anomalia 1 de resultado.md)

### tarefa: correlacao entre sinal e modulo de a_p no original (alem do vies por contagem)
- decidido_por: critico-T263-s1
- objetivo: medir, no psiE original a 10^8, Σ_{a>0}|a|/Σ_{a<0}|a| contra a distribuicao dessa razao sob rotulos de sinal permutados entre os a_p diferentes de zero (M>=1000), e o z de S1 final contra o nulo FIXB
- morte: a leitura 'o nivel da soma bruta de S1 (4760770089) exige modulo maior nos a_p positivos' e abandonada se a razao Σ_{a>0}|a|/Σ_{a<0}|a| do original cair dentro de [p2,5;p97,5] da distribuicao por permutacao (fonte: tabelas da outbox)
- classe: pesquisa
- papel: agente-cientifico
- porque: T-263 anomalia 2: S1 final real esta a 59.9 sd do nulo por contagem (z), enquanto P_w=0.6241 > P_cnt=0.6017; isso e estrutura sinal-modulo que o nulo de contagem e o theta nao veem

### oportunidade: stray vazio fora do repositorio
- decidido_por: critico-T263-s1
- tipo: registro
- porque: durante a montagem de T-263 o ator criou por engano o arquivo vazio `C:\Users\guilh\projects\javascript\scratch_dummy` (fora de primos/); a remocao foi bloqueada pela verificacao de seguranca do harness. Nao e conhecimento nem dado; so precisa ser apagado por uma pessoa.

## Decisão de critico-T263-s1 em 2026-10-14

- **criada** `T-265` — poder do theta frente ao vies de sinal do original (varredura de P(+) em [0.5;0.6017])
- **criada** `T-266` — correlacao entre sinal e modulo de a_p no original (alem do vies por contagem)
- **recusada** 3 (stray vazio fora do repositorio): nao selecionada pelo revisor
