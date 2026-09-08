---
id: Z-065
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/validar.js
origem: revisao adversarial da migracao do passivo de DEC-006 7.3, achado 3; conferido por zelador em 2026-09-07
ator_fechamento: agente-1
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Z-065 — validar.js:300-302 declara em comentario a simetria recusada/encerrada/sem_desfecho e so recusada e sem_desfecho tem verificacao: encerrada nao tem nenhuma, e oportunidades.js encerrar nao pede artefato

## O que esta errado

`research/ferramentas/validar.js:300` abre o comentario que declara a simetria dos tres rotulos —
*"`recusada` aponta o motivo, `encerrada` aponta o artefato que a resolveu (schema linha 47), e
`sem_desfecho` aponta a TAREFA que terminou sem resolver"* — mas so dois dos tres viraram codigo:
`recusada` na linha **297** e `sem_desfecho` na linha **321** [leitura: grep -n em validar.js as 21:12:42, colado abaixo].
**Para `encerrada` nao ha verificacao nenhuma.** Conferido com

```
grep -n 'estado === "recusada"'     research/ferramentas/validar.js | cut -d: -f1   # 297
grep -n 'recusada. aponta o motivo' research/ferramentas/validar.js | cut -d: -f1   # 300
grep -n 'estado === "sem_desfecho"' research/ferramentas/validar.js | cut -d: -f1   # 321
```

— e a busca por `estado === "encerrada"` no mesmo arquivo nao devolve linha nenhuma.

Do outro lado, `research/ferramentas/oportunidades.js:364` (`encerrarOportunidade`) **nao pede
artefato**, nao le o estado da tarefa e aceita qualquer estado de origem. O unico portao e
`pareceresBloqueantesDaOrigem` (`:351`), e ele so dispara quando a `origem` da OP casa
`/T-[0-9]{2,}/`. Compare com `marcarSemDesfecho` (`:424`), que confere formato, existencia da
tarefa, estado reduzido `concluida` e a aresta unica `em_tarefa -> sem_desfecho`.

**A instancia medida.** A `origem` de `OP-018` e `retrospectiva:bloqueios-abertos (2026-08-12)`
(lido as 21:10:29), sem `T-NNN` — entao o portao **passou vazio**, e `encerrar` gravou o rotulo
que o schema linha 47 diz exigir artefato sem cobrar artefato nenhum.

**Alcance, medido por mim as 21:10:29** varrendo o front matter de cada `.md` de
`research/oportunidades/` (excluindo `.log.md`) e cruzando com o `.log.md` companheiro:

| medida | valor |
|---|--:|
| oportunidades em `estado: encerrada` | **398** |
| ...com entrada de historico de origem `oportunidades.js encerrar` | **180** |
| **...sem essa entrada** | **218** |

O corpo do documento nao recebe o artefato em caso nenhum: quem le so o `.md` ve `encerrada` sem
referente.

## O menor conserto

Dois atos, e os dois cabem numa rodada:

1. **`oportunidades.js encerrar` passa a exigir `--artefato`** e a grava-lo no ato — front matter
   ou linha de historico —, no molde de `--tarefa` em `sem-desfecho`;
2. **guarda em `validar.js`** para `estado: encerrada` no molde da de `sem_desfecho` (`:321`):
   exigir o rastro do ato que escreveu o rotulo.

## Cuidado de escopo — leia antes de resolver

O conserto **daqui para frente** cabe numa rodada. O **retroativo nao cabe**, e o numero acima e o
motivo: uma guarda no molde exato da de `sem_desfecho` reprovaria **218** documentos ja no disco.
Isso e o oposto do que aquela guarda foi desenhada para fazer — o comentario de `validar.js:300`
registra que a versao anterior dela foi refeita justamente por reprovar (ou aprovar) acervo por
acidente, e `oportunidades.js:148` registra que retroativo obrigatorio ja mordeu este repositorio
antes.

Entao, para quem pegar: **a guarda nova nao pode reprovar acervo sem que o retroativo tenha sido
decidido**. Se a unica forma de implementa-la for reprovando os 218, isto deixa de caber num ato e
a saida e `promover` (`zelador.md` secao 3), nao resolver por metade. Saida barata que preserva o
ato: cobrar o rastro so de documentos **cujo ato de encerramento e posterior a esta data**, que e
mudanca de codigo e nao de norma.

## Custo estimado

Baixo para os dois atos, e assimetrico: `--artefato` em `encerrar` e uma validacao de argumento
mais a linha de historico; a guarda em `validar.js` e um bloco no molde do que ja existe em `:321`.
O caro nao e escrever — e a decisao de retroatividade descrita acima, que pode nao ser de quem
executa.

## Critério de morte

Morre se for medido que a exigencia **ja existe em algum lugar do caminho de `encerrar`** — por
exemplo, se algum portao a montante recusar encerramento sem artefato. A medicao e direta: rodar
`encerrar` sobre uma oportunidade de teste com `origem` sem `T-NNN` e verificar se algo cobra o
artefato. Se cobrar, o item cai.

Nao morre por argumento de que "na pratica quem encerra sempre escreve o artefato no motivo": o
que a guarda cobra e o **rastro conferivel**, e 218 documentos no disco nao o tem.

## Busca de duplicata

Feita em 2026-09-07 21:02:20 e 21:02:09, sobre a fila inteira
(`node research/ferramentas/zeladoria.js listar`, `Z-001` a `Z-064`) e sobre
`research/zeladoria/` por termo:

- **`Z-003`** (`resolvida`) — *"encerrar oportunidade nao olha os pareceres bloqueantes que a
  citam"*. **O vizinho mais proximo, e nao e duplicata:** foi ele que produziu
  `pareceresBloqueantesDaOrigem`, o portao que este item mede como **vazio quando a `origem` nao
  tem `T-NNN`**. Aquele item pergunta se ha parecer aberto; este pergunta se ha artefato. Um item
  que resolveu um portao nao cobre a ausencia do outro;
- **`Z-063`** (`resolvida`) e demais itens com o termo `guarda` — sobre `despertar.js` e lease por
  ator. Outro arquivo, outro objeto;
- nenhum item da fila enuncia `encerrada` sem artefato. A fila esta em `Z-064` como ultimo id.

Na fila de oportunidades, `OP-651` (`sem_desfecho`) toca o rotulo `encerrada` de passagem — *"
`encerrada` mente, porque nada a resolveu e o schema exige apontar o artefato resolvedor"* — mas o
alvo dela e o estado que faltava (`DEC-006`), nao a guarda de ferramenta, e ela esta em estado
terminal.

## O que NAO se sustenta

- **Nao se sustenta que os 398 encerramentos estejam errados.** O que esta medido e que **218**
  nao tem rastro do ato; nada aqui afirma que o artefato nao exista, so que a ferramenta nunca o
  pediu e o documento nao o carrega;
- **Nao se sustenta que o encerramento de `OP-018` deva ser revertido.** Ele e a instancia que
  mostra o portao vazio, e e citado por isso. Este item **nao pede reversao de ato nenhum**;
- **Nao se sustenta que a guarda de `sem_desfecho` esteja errada.** Ela e o modelo, e o comentario
  de `:300` e correto no que declara — o defeito e a metade que nao virou codigo;
- **Nao se sustenta um numero para "quantos dos 218 teriam artefato se alguem procurasse".** Isso
  exigiria ler 218 documentos, e nao foi feito.
