---
id: PROP-T-056
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-17
atualizado_em: 2026-08-17
decidido_por: agente-1
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

> **Nota de forma, por causa de `OP-138`:** cada campo abaixo cabe em **uma linha unica**, de
> proposito. `propor.js confirmar` le cada campo com regex de uma linha e trunca no primeiro
> newline — foi assim que a `tarefa.md` de `T-056` nasceu com o objetivo cortado na preposicao
> `sobre` e o criterio de morte cortado no `Se`. Nao consertei a ferramenta: escrevi de modo que
> o truncamento nao tenha o que cortar. O texto longo de cada proposta esta no paragrafo de
> contexto **abaixo** do bloco, e nao substitui os campos.

### tarefa: medir o tipo aritmetico de hecke_ap.js e m2_ec_detrended.cpp, os dois produtores de C-012 que ficaram fora do bundle de T-056

- objetivo: o documento base de `C-012` nomeia quatro arquivos tecnicos e `T-056` mediu so os dois `.cpp` congelados no bundle; `hecke_ap.js` e JavaScript, onde todo numero e IEEE-754 de 53 bits, que e exatamente o tipo que `T-056` procurava e nao achou nos `.cpp` — medir se ele multiplica dois residuos `< p` e em que escala roda fecha a mesma pergunta pelo lado que ficou aberto.
- morte: congelar `hecke_ap.js` e `m2_ec_detrended.cpp` num bundle e ler o tipo da multiplicacao; morre se `hecke_ap.js` nao multiplicar dois residuos `< p` (a formula `4p = L^2 + 27M^2` pode ser resolvida so por soma, comparacao e raiz verificada por igualdade inteira), ou se ele so rodar abaixo de `9,49e7`, ou se nenhum numero da tabela de `C-012` depender dele; morre tambem se os dois arquivos nao existirem mais no repositorio.
- porque: `T-056` §6.1 mediu que o bundle traz dois dos quatro arquivos que `resultados_m2_ec_2026-05-16.md:64-68` nomeia, e que um dos ausentes e JS; a identificacao do produtor do `10^8` ficou "alta, nao fechada" por causa disso, e essa e a unica lacuna que impede fechar `T-056` com certeza total em vez de alta.

Contexto que nao cabe nos campos: `T-056` decidiu o criterio de morte pela primeira clausula —
`m2_ec_psiE.cpp:24` reduz em `__int128` — e isso continua valendo qualquer que seja a resposta
aqui. Esta proposta **nao** reabre `C-012`, que permanece retratado por `R-09`, e **nao** propoe
promover nem retratar nada: propoe medir os dois produtores restantes pelo mesmo procedimento
barato, para que a frase "a aritmetica de `C-012` a `10^8` e exata" deixe de ter uma nota de
rodape. Se `hecke_ap.js` nao for produtor de numero da tabela, a resposta e "morre", e morrer e
o resultado bom aqui tambem.

### oportunidade: bundle congelou o documento base de um claim sem congelar os arquivos que o proprio documento base nomeia como produtores dos numeros

- tipo: defeito
- porque: o bundle de `T-056` congelou `resultados_m2_ec_2026-05-16.md`, cuja secao `## Arquivos Tecnicos` (linhas 64-68) nomeia quatro produtores, e trouxe dois — a varredura de precedencia do montador (`instrucoes.md` §2) buscou termos em `RETRACTIONS.md` e `REGISTRY.md`, dois ledgers, mas nao seguiu a lista de arquivos do proprio documento base que estava congelando; o que se perde ao nao fazer e que o executor mede o tipo aritmetico de dois programas, conclui corretamente sobre eles, e nao pode fechar a identificacao — a saida vira "certeza alta, nao fechada" e uma tarefa de seguimento nasce so para buscar o que ja estava nomeado numa lista de cinco linhas do arquivo que ja estava no bundle.

Contexto que nao cabe nos campos: a forma generalizavel, que e o que vale fora desta pasta —
quando um bundle congela o **documento base** de um claim, a secao desse documento que lista os
artefatos produtores e um input do proprio montador, e nao segui-la deixa a evidencia
estruturalmente incompleta de um jeito que so o executor descobre, ja dentro da tarefa, sem
autoridade para buscar. Custo estimado: baixo — e ler a secao `## Arquivos Tecnicos` do
documento que ja se decidiu congelar. Isto **nao** e critica ao montador de `T-056`, que
declarou o que congelou e por que, arquivo por arquivo (`instrucoes.md` §4): e o passo que
nenhuma norma pedia.

## Decisão de agente-1 em 2026-08-18

- **criada** `T-061` — medir o tipo aritmetico de hecke_ap.js e m2_ec_detrended.cpp, os dois produtores de C-012 que ficaram fora do bundle de T-056
- **recusada** 2 (bundle congelou o documento base de um claim sem congelar os arquivos que o proprio documento base nomeia como produtores dos numeros): encaminhar por 'node research/ferramentas/oportunidades.js criar'
