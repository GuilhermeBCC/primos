---
id: PROP-T-205
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-25
atualizado_em: 2026-09-25
decidido_por: agente-5
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: preparar-linhagem.js aplicar grava no ledger a linha do pendente sem conferir as colunas Origem legada e Hash legado
- decidido_por: agente-5
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: medido em RES-T-205 cenario C2x-origem (`outbox/codigo/medir-t205.js`, saida em `outbox/tabelas/saida-medir-t205.json`): com `propriedade-pendente.md` cuja linha tem a coluna `Origem legada` esvaziada e o digest de 64 hex mantido, `aplicar` saiu com status 0 e gravou `| TFF-C | obsidian | research/linhagens/tff/TFF-c.md | preparada | | a7e37ce2... | ... |` em `propriedade.md`; o gate vigente e o corrigido de T-186 recusaram o ledger resultante so depois. `aplicar` confere origem e digest pelo documento preparado e pela busca de 64 hex em qualquer lugar da linha, nunca a celula da coluna. Perde-se, ao nao olhar: a instalacao de T-199 faz o preflight recusar o ledger inteiro depois de uma integracao que a ferramenta relatou como bem-sucedida.

### oportunidade: recertificar.js sobre linha com Hash legado vazio prefixa o digest antes do primeiro pipe e a entidade some do ledger com os dois gates passando
- decidido_por: agente-5
- tipo: defeito
- classe: nao-classificada
- porque: medido em RES-T-205 cenario C3x: linha `SRC-BRAIN-ROADMAP` com `Hash legado` vazio (a mao), origem mudada, `recertificar.js fontes-legadas/brain/ROADMAP.md` saiu com status 0 ("regravadas: 1 no ledger") e a linha virou `860d15a2...c8c| SRC-BRAIN-ROADMAP | ...` — `String.replace("", digest)` insere no inicio. A linha deixa de comecar com `|`, `parseOwnership` a ignora, o ledger passa a ter 634 linhas e os dois gates (vigente e corrigido) dizem `ok`. O precondicionante (linha sem hash) ja e recusado pelos dois gates, entao o caminho exige ledger previamente invalido; mas a ferramenta converte um ledger que o gate recusa em um que o gate aceita apagando a entidade. Perde-se, ao nao olhar: entidade apagada do ledger em silencio, com o gate como testemunha de que esta tudo certo.

## Decisão de agente-5 em 2026-09-25

- **encaminhada** 1 (preparar-linhagem.js aplicar grava no ledger a linha do pendente sem conferir as colunas Origem legada e Hash legado): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 2 (recertificar.js sobre linha com Hash legado vazio prefixa o digest antes do primeiro pipe e a entidade some do ledger com os dois gates passando): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
