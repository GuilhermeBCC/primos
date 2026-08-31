---
id: OP-377
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-078 (montagem, agente-3)
papel_alvo: montador-contexto
criado_em: 2026-08-25
medido_em:
  - research/tarefas/T-078/bundle/arquivos/legacy/labs/sato_tate_vertical_cliques/teorias/classificacao_cubica_c4_gamma_v1.md@bc5391459757
  - research/tarefas/T-078/bundle/arquivos/legacy/labs/sato_tate_vertical_cliques/teorias/classificacao_quartica_c4_gamma_v1.md@4bba288f484a
  - research/tarefas/T-078/bundle/arquivos/legacy/labs/sato_tate_vertical_cliques/teorias/classificacao_quintica_c4_gamma_v1.md@a5216999b1d7
  - research/tarefas/T-078/bundle/prova-contexto.md@a2c4ac85ab90
  - research/tarefas/T-078/manifesto-montagem.md@ee01fa1197fe
atualizado_em: 2026-08-30
---

# OP-377 — o portao de precedencia da montagem nao tem lista canonica de termos e cada montador escreve a sua: a de T-077 declarou ZERO hits nos 243 arquivos de teorias so com constantes numericas, e a mesma varredura com 'estabilizador' e 'S4 x C2' le 4 e 3 arquivos

## Oportunidade

O portao de precedencia da secao 2 de `montador-contexto.md` manda buscar por "constante e
termo tecnico exato", mas nao fixa nem deriva a lista de termos: cada montagem escreve a sua a
mao, e o resultado negativo e artefato da lista escolhida — sem que nada no bundle registre
que a lista podia estar incompleta.

## Por que vale

Medido em `T-078` (montagem, `agente-3`), com `node -e` sobre os 243 arquivos de
`legacy/labs/sato_tate_vertical_cliques/teorias/`, todos lidos e nenhum recusado por
codificacao.

O `manifesto-montagem.md` de `T-077` declara, verbatim: *"procurei as constantes `16128`,
`16213`, `2879`, `2837`, `271`, `rep0x`, `orbita_28`, `orbita_221`, `orbita_226`,
`orbita_550`, `orbita_563`. ZERO arquivos com qualquer hit"*. Rodei a mesma varredura sobre o
mesmo diretorio acrescentando dois termos do OBJETO, e nao constantes do dado:

- `S4 x C2` -> **3** arquivos (`classificacao_cubica_c4_gamma_v1.md`,
  `classificacao_quartica_c4_gamma_v1.md`, `classificacao_quintica_c4_gamma_v1.md`). E o mesmo
  grupo agindo sobre o mesmo conjunto de 14 fatores que `T-053` enumera: precedente de OBJETO;
- `estabilizador` -> **4** arquivos (`diagnostico_sexticas_pequenas_c4_gamma_v1.md` linha 52,
  `orbitas_finais_e_bloco_cubico_total_c4_gamma_v1.md` linha 79, `prova_orbitas_30_pequenas_v1.md`
  linha 134, `prova_orbitas_32_pequenas_v1.md` linha 103).

Nenhum dos 7 derruba `T-077`: li as 4 linhas de `estabilizador` e as tres falam da ORDEM do
estabilizador ou de auditoria de constancia dentro da orbita, nao de classificacao por
subgrupo. O defeito nao e o veredito — e o **lastro**. `T-077` escreveu "ZERO arquivos com
qualquer hit" e o numero certo, para termos do mesmo objeto, e 7.

O agravante e de mecanismo e nao de descuido: `estabilizador` era o termo do UNICO rotulo que
sobreviveu a propria varredura de `T-077` (`E-ordensStab`, o multiconjunto das ordens dos
elementos do estabilizador, taxa exata `1,095e-4`). A lista foi escrita antes de a tarefa
saber qual seria o seu objeto, e nunca foi reescrita depois. Uma lista fixada antes do
resultado e cega exatamente onde o resultado aponta.

Esta e a **quinta** instancia da mesma familia, e `OP-147` ja escreveu o que a terceira
significava: *"se a familia reaparece pela terceira vez apos dois consertos nominais, o defeito
e do metodo e nao da lista"*. Duas instancias depois, o metodo continua o mesmo.

E ha uma consequencia que muda o conserto proposto. `OP-253` (aberta) propoe **substituir lista
por regex de distancia** e afirma que isso "elimina a classe inteira". Nao elimina esta: as
quatro instancias anteriores sao o mesmo termo em outra GRAFIA (`O₂₅₆` contra `$O_{256}$`,
unicode contra ASCII contra LaTeX, `3/2` contra `teorico de 1,5`), e distancia as alcanca. Aqui
`estabilizador` e `S4 x C2` estao escritos no legado exatamente como o objeto da tarefa os
escreve — nenhuma distancia de edicao os aproxima de `16128`, `rep0x` ou `orbita_221`, que era
o que a lista de `T-077` tinha. **A lista nao errou a grafia do termo: nao tinha o termo.** Um
conserto de normalizacao passaria por cima deste caso sem toca-lo.

O que se perde ao nao fazer: o portao continua produzindo negativos que parecem medicao e sao
escolha de lista, e o §2 do papel (*"registre que voce olhou. Ausencia de precedente nao prova
originalidade"*) fica sem lastro — o bundle registra que olhou, mas nao registra o que a lista
nao podia ver.

## Custo estimado

Baixo para o conserto minimo, medio para o completo.

- **minimo** — obrigar a montagem a derivar a lista do OBJETO da tarefa e nao so do dado: os
  substantivos tecnicos do `objetivo` e do `criterio_de_morte` da `tarefa.md`, alem das
  constantes. Em `T-078` isso teria produzido `estabilizador`, `classe de conjugacao`, `tipo de
  isomorfismo`, `S4 x C2` sem nenhuma escolha humana. E texto no papel mais uma checagem no
  `prova-contexto.md`; nao muda ferramenta;
- **completo** — uma ferramenta `portao-precedencia.js` que receba a `tarefa.md`, derive os
  termos, rode as tres varreduras (registros, teorias do lab, outras raizes) e escreva a secao
  do manifesto com os comandos e as contagens. Cara pela decisao de o que e "termo tecnico"
  numa string em portugues sem acento e sem tokenizacao confiavel — `OP-311` ja mediu falso
  positivo de varredura por token unico.

## Criterio de morte

Sao **7** as montagens que declaram portao de precedencia hoje
(`grep -l "PORTAO DE PRECEDENCIA" research/tarefas/T-*/manifesto-montagem.md | wc -l` devolve
7). Falha se, aplicada a derivacao de termos a partir do `objetivo` e do `criterio_de_morte`
dessas 7 `tarefa.md`, o conjunto derivado nao contiver ao menos um termo ausente da lista
escrita a mao em pelo menos **3** delas — porque entao a lista manual ja cobre o objeto na
pratica, `T-077` e caso isolado, e o conserto nao compra completude, so cerimonia.

Falha tambem, por um segundo ramo e de forma independente, se os termos derivados assim para a
propria `T-077` nao produzirem `estabilizador` — porque entao a regra proposta nao teria pego
nem o caso que a originou.

## Busca de duplicata

Rodei `grep -il "portao de precedencia\|lista de termos\|lista de grafias\|varredura"
research/oportunidades/OP-*.md`, excluindo os `.log.md`: **92** oportunidades casam. Li o titulo
das 92 e abri as 6 mais proximas (`OP-074`, `OP-093`, `OP-147`, `OP-247`, `OP-253`, `OP-266`),
na secao `## Oportunidade` de cada uma. Nenhuma e duplicata, e a diferenca importa:

- `OP-074`, `OP-093`, `OP-147`, `OP-253` medem a lista errando a GRAFIA de um termo que o
  objeto ja tinha (unicode contra ASCII contra LaTeX; `3/2` contra `teorico de 1,5`). Aqui a
  lista nao tinha o termo, em grafia nenhuma — e por isso o conserto por normalizacao que
  `OP-253` propoe nao alcanca este caso, como esta medido em "Por que vale";
- `OP-266` mede ausencia de lista canonica de REPOSITORIOS, isto e, ONDE procurar. Aqui o onde
  estava certo — os 243 arquivos foram varridos, nenhum recusado — e o QUE procurar e que
  faltava;
- `OP-247` mede que o portao compara SIMBOLO e nao FORMA. Aqui a direcao e a oposta e por isso
  ela nao cobre: o simbolo existia no legado, escrito identico, e mesmo assim nao foi buscado.

O que as sete juntas dizem, e que nenhuma diz sozinha, e que a lista de termos e um ponto unico
de falha do rito, sem dono, sem derivacao e sem validacao.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
