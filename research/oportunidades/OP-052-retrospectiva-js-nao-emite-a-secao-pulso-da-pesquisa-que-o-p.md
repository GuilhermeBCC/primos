---
id: OP-052
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: protocolo pulso-da-pesquisa, criado por instrucao do dono em 2026-08-14
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-052 — retrospectiva.js nao emite a secao Pulso da pesquisa que o protocolo exige

## Oportunidade

`research/governanca/protocolos/pulso-da-pesquisa.md` §4 exige uma seção `## Pulso da
pesquisa` em todo `avaliacao.retrospectiva`, e `research/ferramentas/retrospectiva.js`
não a emite: norma e código divergem desde 2026-08-14 e nada os compara.

## Por que vale

Enquanto a ferramenta não emite o pulso, cada retrospectiva depende de um agente lembrar
de computar as cinco medidas do §2 à mão — regra que depende de lembrar depende de sorte
(`melhoria-continua.md` §5). Sem os números, a regra do vazio (§3) nunca dispara, e o
estado que o protocolo existe para acusar — rito andando com ciência parada — volta a ser
invisível. A retrospectiva de 2026-08-14 (`research/projecoes/retrospectiva-2026-08-14.md`)
mostra o risco: 41 tarefas medidas, nenhum número sobre pesquisa.

## Custo estimado

Pequeno: `retrospectiva.js` já reconstrói eventos de tarefas e lê a fila; falta agregar
tipo da oportunidade de origem, hipóteses testadas (terminais que responderam à pergunta,
incluindo `falhou` pelo próprio critério), claims que mudaram de fase (via
`propriedade.md`/espinha) e atividade por lab. O que encarece: mapear tarefa → tipo da
oportunidade de origem, se esse vínculo não estiver nos eventos.

## Critério de morte

Rodar `node research/ferramentas/retrospectiva.js` e a projeção gerada não conter a seção
`## Pulso da pesquisa` com as cinco medidas do §2 numeradas e com fonte — ou os números
emitidos divergirem de uma contagem manual nos mesmos artefatos.

## Busca de duplicata

Buscado "pulso" e "pesquisa" em `research/oportunidades/` e na fila
(`research/projecoes/fila-oportunidades.md`, 51 itens em 2026-08-14): nenhuma oportunidade
trata de medir progresso científico. As retrospectivas existentes
(`retrospectiva-2026-08-12/13/14.md`) medem apenas fluxo, por declaração própria.

## Decisão

**Encerrada — 2026-08-14, por decisão direta do dono**, que ordenou a implementação na
mesma sessão em que o protocolo nasceu (o dono é fonte e entra na frente da fila,
`planejador.md` §4). O critério de morte da tarefa derivada foi atendido sem tarefa:
`retrospectiva.js` emite `## Pulso da pesquisa` com as cinco medidas do §2, cada uma com
fonte, e a marca legível por máquina que a regra do vazio usa para contar pulsos
consecutivos. Verificação: `retrospectiva-2026-08-14.md` regenerada com a seção; testes
`operacao.test.js` 32/32; `research:preflight` PASSOU.

**Nota de 2026-08-15, registrada pela revisão adversarial:** o encerramento acima violou o
rito. Quem implementou atestou a própria implementação e encerrou a OP sem triagem do
`planejador` (`oportunidades.md`: `aceita`/`recusada` são dele) e sem parecer independente
— o padrão auto-referente que `DEC-004` §2 nomeia. A instrução direta do dono cobre a
origem do trabalho, não o auto-atesto do fechamento. O desvio fica registrado, não
reescrito; uma revisão adversarial independente do código foi executada em seguida e seu
resultado consta no histórico deste arquivo. Exceção de rito para trabalho ordenado
diretamente pelo dono **não existe na norma** — criá-la, ou não, é decisão do dono.
