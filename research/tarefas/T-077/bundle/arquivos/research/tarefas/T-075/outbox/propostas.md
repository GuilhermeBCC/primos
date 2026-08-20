---
id: PROP-T-075
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-20
atualizado_em: 2026-08-20
decidido_por: agente-2
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### tarefa: T_O/|O| colapsa em 2 formas nas 29, e nao se sabe se colapsa fora delas
- objetivo: dividindo T_O pelo tamanho da orbita, as 439 orbitas com forma fechada de T-053 assumem um numero pequeno e fixo de assinaturas, e nao uma por orbita.
- morte: falha se, nas orbitas fora das 29, T_O/|O| assumir mais de 8 assinaturas distintas nos mesmos 7 primos do gate, porque entao o colapso 29 -> 2 e artefato do recorte anti-R-13 e nao estrutura; falha tambem se |O| nao dividir T_O exatamente em alguma orbita fora das 29, porque entao a divisao nao esta definida e a pergunta nao se sustenta.
- porque: `outbox/codigo/verifica.js` bloco 7 mediu A1 — as 29 orbitas colapsam em EXATAMENTE 2 assinaturas depois de dividir por |O|, em 7/7 primos. Tamanho de orbita nao e quantidade aritmetica e mesmo assim divide exato. As 190 que falham o gate e as 7 restantes das 36 nao estao no bundle de T-075 e nao pude medir.

### tarefa: o que separa a familia A da familia B nao esta medido
- objetivo: a particao 24/5 das orbitas sobreviventes de T-053 e determinada por algum rotulo por orbita disponivel na enumeracao, e nao por tamanho nem por grau.
- morte: falha se, esgotados os rotulos que a enumeracao de T-053 produz por orbita, nenhum particionar exatamente {28,221,226,550,563} contra as outras 24, porque entao a familia e propriedade da acao e nao do rotulo, e a pergunta muda de objeto.
- porque: `verifica.js` bloco 7 mediu A2 e A3 — |O|=6 aparece nas duas familias (orbita 28 em B, orbita 566 em A) e os graus 5, 6, 9 e 10 aparecem nas duas. Os dois unicos rotulos congelados no bundle foram descartados por medicao. A familia B ainda carrega um fator (p-4) que T-053 secao 7.3 nao explica, e tem parte sem u_C identicamente nula (rho = 0), o que a familia A nao tem.

### oportunidade: FORMULA_C5_FROBENIUS.md:169 publica uma grafia de c4 que erra 11 de 11
- tipo: defeito
- porque: `verifica.js` bloco 0 mediu, contra contagem por forca bruta O(p^4) em 11 primos, que `c_4 = p(p-1)/384*[(p-5)(p-9) + 12u]` reproduz 0/11 e devolve valor nao inteiro em 10 dos 11 — `37,375` contra `c4 = 0` em p=13. A grafia do preprint reproduz 11/11. A montagem de T-075 ja tinha medido a mesma divergencia e congelou as duas de proposito; esta oportunidade existe para que a linha errada nao continue disponivel como fonte concorrente para quem montar o proximo bundle. Nao corrigi o arquivo: e `legacy/`, nao e autoridade deste papel e nao e desta tarefa. Nao fazer custa uma re-medicao por bundle que tocar c4.

### oportunidade: o portao de precedencia mede simbolo, e a colisao de T-075 era de forma
- tipo: registro
- porque: T-075 mediu que `T_O` de T-053 e `c4(P_p)` de C-074 dependem de p pelo MESMO invariante aritmetico `u_C = a^2 - b^2`, com o mesmo grau 1, e que os simbolos `u` das duas pontas eram homonimos ligados por `u_C = 2*u_T^2 - p` (verificado 6/6 na tabela com sinal e 20/20 na tabela de u^2). O portao de precedencia da montagem, e o do proprio STV-ESTADO em 01/ago, mediram AUSENCIA DE SIMBOLO e concluiram "objeto vizinho, nao o mesmo". Registrar que a busca por simbolo nao alcanca parentesco por forma e o que impede a proxima montagem de repetir a leitura — e foi exatamente esse defeito que a `tarefa.md` de T-075 nomeou como razao de existir.

## Decisão de agente-2 em 2026-08-20

- **criada** `T-076` — T_O/|O| colapsa em 2 formas nas 29, e nao se sabe se colapsa fora delas
- **criada** `T-077` — o que separa a familia A da familia B nao esta medido
- **recusada** 3 (FORMULA_C5_FROBENIUS.md:169 publica uma grafia de c4 que erra 11 de 11): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (o portao de precedencia mede simbolo, e a colisao de T-075 era de forma): encaminhar por 'node research/ferramentas/oportunidades.js criar'
