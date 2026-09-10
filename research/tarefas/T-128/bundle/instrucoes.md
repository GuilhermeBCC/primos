---
id: bundle:5a8a6630-a5eb-4142-9def-1bfd83988aea:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:5a8a6630-a5eb-4142-9def-1bfd83988aea
---

# Instrucoes

ORIGEM: ordem direta do dono em 2026-08-31, depois de `T-126` medir a ausencia em ato. A mesma
proposta esta em `research/tarefas/T-126/outbox/propostas.md` e NAO foi confirmada — o executor
de `T-126` nao pode confirmar as proprias propostas. Se o revisor de `T-126` confirmar aquela
proposta depois, a tarefa nascida dali e duplicata desta e deve ser recusada citando este ID.

O QUE FAZER:

1. ANTES DE ESCREVER, procurar a rota que talvez ja exista. Se `promover` ja for possivel por
outra ferramenta, o ramo (a) do criterio de morte manda FALHAR e registrar onde. Procure em
`research/ferramentas/*.js` por quem escreve a coluna `Fase` de `propriedade.md`.

2. O ATO, e ele e exatamente este: na linha da entidade em `research/migracao/propriedade.md`,
a coluna `Fase` vai de `preparada` (ou `validada`) para `migrada` E a coluna `Origem atual` vai
de `obsidian` para `research`. As duas juntas: `propriedade.js` valida que fase `migrada` exige
`origem_atual: research` (`researchOwned`/`expectedOrigin`), entao mudar so uma derruba o
validador. A coluna `Atualizado em` recebe o instante.

3. OS PORTOES, todos obrigatorios e todos com teste que exercita a RECUSA:
   (i) a entidade existe no manifesto e esta em `preparada` ou `validada`;
   (ii) `compare-claim` devolve `ok: true` — promover dossie que diverge do legado transferiria
   autoridade para uma copia que ja nao bate;
   (iii) nenhum parecer bloqueante aberto contra a entidade (`revisao-critica.js` exporta
   `bloqueios`); `validar.js` ja recusa isso DEPOIS, e o portao existe para nao chegar la;
   (iv) o arquivo de `Destino` existe em disco.

4. O QUE MUDA DEPOIS, e o comando tem de conferir: ao entrar em `migrada` a entidade SAI da
isencao de fase de `validar.js` (`FASES_ISENTAS = preparada, validada`) e as regras plenas
voltam. Rode `validar.js` depois de escrever; se ele reprovar por causa da promocao, DESFACA a
escrita e devolva o erro — promover nao pode deixar o repositorio invalido.

5. REGISTRO: `propriedade.md` tem `.log.md` companheiro e a escrita passa por `appendHistory`,
como `recertificar.js` ja faz. O `motivo` diz a CAUSA, nao o ato.

6. TESTE, em `research/testes/`: um caso feliz e os tres de recusa do item 3. Use raiz
temporaria; nao promova entidade de producao no teste.

ENTRADAS POR CAMINHO: `research/ferramentas/migrar.js`;
`research/ferramentas/propriedade.js` (`PHASES`, `validateOwnership`, `researchOwned`);
`research/ferramentas/validar.js` (`FASES_ISENTAS`, `validateCriticalReviews`);
`research/ferramentas/recertificar.js` (o padrao de reescrever celula por linha exata, e nao
por regex global); `research/migracao/propriedade.md`;
`research/tarefas/T-126/outbox/resultado.md` secao 5, que lista o que falta para `C-074`.

O QUE NAO FAZER: NAO promover nenhuma entidade de producao nesta tarefa — escrever o comando e
uma coisa, usa-lo e outra, e usar exige parecer e ator distinto. Nao atribuir classificacao
epistemologica. Nao mexer em `fontes-legadas/`. Nao afrouxar `validar.js` para o comando passar:
se o validador reprovar uma promocao, o defeito e da promocao.

CRITERIO DE ACEITACAO: a entrega mostra o comando, os quatro portoes com o teste que exercita a
recusa de cada um, a saida de `npm test` e de `validar.js`, e declara o que o comando
deliberadamente NAO faz.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `obsidian/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)
- `obsidian/brain/ROADMAP.md` -> `fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
