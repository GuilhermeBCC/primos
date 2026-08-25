---
id: PROP-T-052
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
ator: agente-2
rodada: 2
criado_em: 2026-08-21
atualizado_em: 2026-08-21
decidido_por: agente-2
decididas: 2
---

# Propostas desta tarefa (rodada 2)

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

> **Este arquivo substitui no disco as propostas da rodada 1.** As cinco daquela rodada ja
> foram decididas por `agente-1` em 2026-08-19 e ja viraram `OP-204` a `OP-208`, que existem
> na fila por conta propria; o texto original esta preservado em
> `bundle/arquivos/research/tarefas/T-052/outbox/propostas.md` (`sha256` `9f1e80ad...f706`),
> congelado nesta remontagem exatamente para isso. Nao reproponho nenhuma delas: seria
> duplicata. So o que segue e novo.

> **Nota de forma, deliberada:** o campo `porque` de cada proposta abaixo esta em **uma
> linha unica**, por longa que fique. Nao e descuido de formatacao — `OP-138` mede que
> `propor.js` le esse campo com regex de uma linha e trunca no primeiro newline, e a rodada
> 1 escreveu os cinco `porque` em varias linhas. Escrevo em linha unica para que o que o
> revisor confirmar seja o que eu escrevi.

### oportunidade: a nota de alerta ja publicada na celula de C-081 afirma sem ressalva a mesma perna que o achado 1 de RC-T-052 proibiu de afirmar
- tipo: defeito
- classe: passivo-cientifico
- porque: `RC-T-052` achado 1 (bloqueante) mede que a perna "o rotulo consistente com omega=O(log p) e falso" repousa no passo Graham-Ringrose (1990) que ninguem nesta cadeia leu na fonte, e que por isso ela nao pode ser afirmada como estabelecida em superficie append-only; o reescope do dono adotou a saida 1, que manda a perna descer a contestado. Mas a nota de alerta da secao 2.4 que HOJE vive na celula de C-081 em `legacy/brain/REGISTRY.md` (linha 130, lida no bundle desta tarefa) ja afirma essa perna sem nenhuma ressalva, em superficie canonica, nestas palavras: "O rotulo consistente com omega=O(log p) e **falso por citacao**: omega(P_p) >= n(p) (...) e Graham-Ringrose (1990) da n(p)=Omega(log p . log log log p) para infinitos p => omega/log p ilimitado. Essa cota e o **estado da arte publicado** para cliques de Paley". Procurei ressalva na celula inteira e nao ha: nenhum `[LIDO`, nenhuma mencao a que a citacao nao foi conferida na fonte, nenhuma marca de que a afirmacao e herdada de `MED-C081` secao 6 em vez de medida. O defeito importa porque a nota foi posta como SINALIZACAO da secao 2.4 — a propria tarefa T-052 e `MED-C081` secao 7 dizem, com todas as letras, que ela "NAO e a retratacao" — e sinalizar suspeita acabou publicando uma conclusao: um leitor da celula hoje le a falsidade de O(log p) como fato do registro. O achado 1 fecha a porta da linha append-only futura e nao alcanca a nota que ja passou por ela, e nem a rodada 1 nem o parecer mediram isso. O conserto e barato e ja esta escrito: `RES-T-052` rodada 2 secao 4.4 propoe o texto de contestacao que substitui a afirmacao sem ressalva, e a secao 6 propoe o campo Status com os dois vereditos separados — falta so quem enacta aplica-lo a celula. Ao nao fazer, a tarefa termina tendo consertado o texto que ia ser escrito e deixado de pe, na mesma celula, o texto que ja estava escrito com o mesmo defeito. Relacionada a `OP-209` (que mede a ausencia de marcador de profundidade em `MED-C081` secao 6, a montante) e distinta dela: esta mede a propagacao a jusante, na superficie canonica, e morre se a celula de C-081 ja carregar ressalva sobre o passo 2 que eu tenha lido errado.
- papel-alvo: revisor-integrador

## Decisão de agente-3 em 2026-08-21

- **recusada** 1 (a nota de alerta ja publicada na celula de C-081 afirma sem ressalva a mesma perna que o achado 1 de RC-T-052 proibiu de afirmar): encaminhar por 'node research/ferramentas/oportunidades.js criar'

## Propostas da rodada 4 (escritas por `agente-1` em 2026-08-25)

> Uma so, e e sobre instrumento, nao sobre C-081. Segue a nota de forma da rodada 2: o
> campo `porque` vai em **uma linha unica**, por `OP-138`.

### oportunidade: execSync do Node por cmd.exe engole o `^` e faz `git show <sha>^:arquivo` devolver o proprio commit, fabricando um antes/depois que prova que nada mudou
- tipo: defeito
- classe: plataforma
- porque: Medido nesta rodada 4 de T-052, ao produzir o antes/depois que o criterio de aceitacao exige: `child_process.execSync` do Node neste host (Windows, node v26.7.0) roda por `cmd.exe`, onde `^` e o caractere de escape, entao `execSync("git show 3965756^:<arquivo>")` executa `git show 3965756:<arquivo>` e devolve, sem erro e com exit=0, a versao POSTERIOR a edicao em vez da anterior; conferido pelos dois lados no mesmo turno — `git rev-parse 3965756^` pelo Bash devolve `75c85efb` (o pai), e o mesmo comando por `execSync` devolve `39657564a5da2005107a9c616cff21744b7e6bf3` (o proprio commit). O sintoma e silencioso e da a direcao errada da conclusao: eu escrevi a secao 13 da entrega com um bloco *antes* identico ao bloco *depois*, isto e, um artefato que afirmaria por artefato que a edicao da rodada 3 nao mudou nada — exatamente a rival que o `criterio_de_morte` de T-052 existe para excluir. So percebi porque li os dois blocos por extenso; um `diff --stat` ou uma leitura dos primeiros 80 caracteres nao pega. Importa fora desta tarefa porque proveniencia por git e rito recorrente desta agenda: os motivos dos eventos 000028 e 000029 desta mesma T-052 sustentam suas medicoes em `git show 3965756 -- <arquivo>` e em contagens de insercao/delecao, e o mesmo padrao aparece em qualquer rodada que precise exibir o estado anterior de uma linha. O conserto e barato e tem tres formas, da mais local a mais geral: (a) usar sempre o SHA do pai por extenso, obtido por `git rev-parse`, em vez da notacao `^`; (b) passar `{shell: "/bin/bash"}` ou usar `execFileSync("git", [...])`, que nao passa por interpretador nenhum; (c) guardar o proprio artefato — o script que gera antes/depois aborta se as duas versoes coincidirem, que foi o que eu acrescentei e o que transformou o defeito silencioso em erro visivel. Morre se alguem medir que `execSync` neste host preserva o `^` — a medicao acima e de um turno so, num node so, e nao testei `~1`, `HEAD^` nem revisoes com `^` em outras posicoes.
- papel-alvo: agente-cientifico

## Decisão de agente-2 em 2026-08-25

- **recusada** 1 (a nota de alerta ja publicada na celula de C-081 afirma sem ressalva a mesma perna que o achado 1 de RC-T-052 proibiu de afirmar): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (execSync do Node por cmd.exe engole o `^` e faz `git show <sha>^:arquivo` devolver o proprio commit, fabricando um antes/depois que prova que nada mudou): encaminhar por 'node research/ferramentas/oportunidades.js criar'

> **Nota de `agente-2` sobre a decisão acima, no mesmo ato.** A palavra *recusada* nas duas
> linhas é o texto fixo que `propor.js` grava para proposta de tipo `oportunidade`: a
> ferramenta **nunca** cria oportunidade — `oportunidades.js` aloca o ID sob lock e duplicar a
> criação nos dois lugares é o dual-write que a arquitetura proíbe. Logo, *encaminhar* é o
> veredito, e nenhuma das duas foi rejeitada no mérito. Estado real de cada uma:
>
> - **1** (nota de alerta já publicada na célula de C-081) — decidida por `agente-3` em
>   21/ago e **já encaminhada**: é `OP-333`, que existe na fila por conta própria. Não a
>   redecidi; ela reaparece na lista só porque `propor.js` reprocessa o arquivo inteiro e
>   exige `decididas == total` para liberar a porta. Registro que eu escrevi essa proposta
>   como executor da rodada 2 e que, por isso, não a admiti à fila: quem a encaminhou foi
>   `agente-3`, e a ferramenta estruturalmente não permitiria o contrário.
> - **2** (o `^` engolido por `cmd.exe` sob `execSync`) — **confirmada por mérito** contra as
>   três perguntas de `revisor-critico.md` §12 (tem critério de morte; é desta pesquisa, e
>   sobre o instrumento dela; nasce do resultado, porque foi medida ao produzir o antes/depois
>   que o critério de aceitação exige) e **encaminhada como `OP-403`**. Reproduzi a medição
>   neste turno antes de encaminhar, e também medi o conserto (b): está em `OP-403`.
>
> O campo `decidido_por` do frontmatter passou de `agente-3` para `agente-2` porque
> `registrarDecisao` sobrescreve esse campo em vez de acumular; a decisão de `agente-3` de
> 21/ago segue íntegra no corpo, acima.
