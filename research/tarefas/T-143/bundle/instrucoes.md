---
id: bundle:0cce6530-82b3-461d-8390-8f5d0642f6ea:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:0cce6530-82b3-461d-8390-8f5d0642f6ea
---

# Instrucoes

ORIGEM: `OP-546`, criada por `RC-PROP-LINGUAGEM-ASERCAO`. Ordem direta do dono em 2026-08-31
para transformar em tarefa.

QUEM NAO DEVE EXECUTAR: o arquiteto. As duas conferencias do driver que criam a ambiguidade —
`conferir_citacoes` (`T-135`) e `conferir_numeros` (`T-138`) — foram escritas por ele, e foi ele
que as pendurou no mesmo objeto do veredito auditado. Julgar a fronteira que ele mesmo borrou e
o acumulo de papel que este fluxo existe para impedir.

O QUE ESTA MEDIDO, e `OP-546` traz o mapa das linhas:

| campo de `resumo.json` | quem produz | quem confere |
|---|---|---|
| `auditor` | o auditor independente | re-derivado de `spec.json` e `report.json`, em SUBPROCESSO |
| `citacoes` | o proprio driver | **ninguem** |
| `numeros` | o proprio driver | **ninguem** |

`audita()` recebe APENAS `spec` e `report`. As conferencias da porta leem o DISCO, que o auditor
nao ve — logo sao auto-relato no sentido estrito: verdadeiras, uteis, e nao verificadas por
ninguem que possa discordar. O comentario do proprio `audita()` diz por que e subprocesso e nao
import: *"o auditor tem de poder discordar do motor, e dividir processo com o codigo sob
auditoria e como isso deixa de ser verdade."*

O QUE FAZER:

1. ESCOLHER A FORMA, e justificar a escolha: (i) um campo por veredito declarando a natureza —
`verificado_por: "auditor" | "driver"` —, ou (ii) separacao estrutural em dois blocos no
`resumo.json`. A (ii) e mais dificil de atravessar por descuido; a (i) e menos invasiva para
quem ja le o artefato. Decida com argumento, nao por gosto.

2. O TESTE QUE CONGELA, e ele e a parte que nao pode faltar. O acervo irmao
(`descobrir-algo-novo`) chama isto de **fronteira honesta** e ja aplica a instrumentacao de
custo: tempo de relogio e contagem de operacoes ficam FORA do relatorio auditavel porque o
auditor nao tem como reconferi-los, e vao para artefato separado — com um teste que congela o
conjunto de chaves do relatorio, para a fronteira nao ser cruzada por descuido. Faca o mesmo:
um teste que falhe quando alguem acrescentar chave nova ao bloco auditado sem decidir de que
lado ela fica.

3. NAO MUDAR NENHUM VALOR. Nenhum veredito se move, nenhuma contagem muda. Se a mudanca fizer
algum numero mudar, o ramo (a) do criterio de morte disparou.

POR QUE AGORA, e a janela e estreita: `PROP-LINGUAGEM-ASERCAO` propoe um QUARTO veredito
(`verdadeiro`/`falso` sobre dados), que tambem le disco e tambem ficaria fora do alcance do
auditor. Nomear a distincao antes de acrescentar o terceiro campo do mesmo tipo custa uma linha;
depois custa uma migracao. `OP-546` diz isso e e a razao de ela ser `registro` e nao `defeito`.

ENTRADAS POR CAMINHO: `research/oportunidades/OP-546-*.md`;
`research/ferramentas/harness/motor.py` (`main()` por volta de :528-:552, e `audita()`);
`research/tarefas/T-135/outbox/resultado.md` e `research/tarefas/T-138/outbox/resultado.md`;
`research/entregas/PROP-LINGUAGEM-ASERCAO.md` §3.1 e §8;
`research/ferramentas/harness/PROVENIENCIA.md`.

O QUE NAO FAZER: nao tocar em `versoes/`; nao mexer na semantica de veredito nenhum; nao
acrescentar conferencia nova — esta tarefa ARRUMA a casa, nao aumenta a casa; nao mexer no
dossie de `C-074`, que e `T-137`.

CRITERIO DE ACEITACAO: a entrega mostra o `resumo.json` antes e depois, a forma escolhida com o
argumento, o teste que congela as chaves com a saida dele falhando ao acrescentar chave nova de
proposito, `npm test`, `validar.js`, e a declaracao de que nenhum valor mudou.

---

## Equivalencias de caminhos legados

- `obsidian/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
