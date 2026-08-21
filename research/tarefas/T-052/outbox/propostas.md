---
id: PROP-T-052
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
ator: agente-2
rodada: 2
criado_em: 2026-08-21
atualizado_em: 2026-08-21
decidido_por: agente-3
decididas: 1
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
