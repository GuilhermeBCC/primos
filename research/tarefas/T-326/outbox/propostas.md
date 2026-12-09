---
id: PROP-T-326
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-12-09
atualizado_em: 2026-12-09
decidido_por: sub-arq-c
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

### oportunidade: o digesto sha256_lean cobre so o .lean do modulo, nao os modulos Primos.* que ele importa
- decidido_por: sub-arq-c
- tipo: defeito
- classe: nao-classificada
- porque: lean/scripts/lean.js grava o sha256 do arquivo de arquivoDoModulo(modulo) e validar.js confere esse arquivo. Hoje `grep -n "^import" lean/Primos/Piloto.lean lean/Primos/Paley/C3.lean` devolve so `import Mathlib` nos dois (2 arquivos, 2 linhas), entao o limite e latente. No dia em que um claim importar `Primos.Claims.X` de outro modulo do projeto, uma mudanca nesse outro .lean altera o que o teorema prova sem mudar o digesto do dossie. Menor conserto: lean.js grava tambem o fecho de imports `Primos.*` (modulo e sha256 de cada) e validar.js confere cada um; custo e quorum de nivel 3 de novo, por isso e oportunidade e nao parte de T-326.

### oportunidade: o primeiro lake build numa copia nova de lean/ leva dezenas de minutos, e lean:verificar nao e "30 s" fora do cache
- decidido_por: sub-arq-c
- tipo: registro
- classe: nao-classificada
- porque: medido em T-326: `node lean/scripts/lean.js verificar` numa copia de lean/ sem .lake/build, com .lake/packages por junction para o Mathlib ja compilado, levou real 35m5.656s (`time`; o primeiro processo lean subiu so as 17:47, 7 min depois do inicio as 17:40), e a segunda corrida na mesma copia (controle negativo) levou real 5m11.154s; `node lean/scripts/lean.js controle` com tudo em cache, real 0m30.839s. Quem for gatear integracao em `lean:verificar` precisa saber que o numero de ~30 s vale so com o build quente. Custo de nao registrar: um revisor ou integrador numa copia limpa acha que travou.

## Decisão de sub-arq-c em 2026-12-09

- **encaminhada** 1 (o digesto sha256_lean cobre so o .lean do modulo, nao os modulos Primos.* que ele importa): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **recusada** 2 (o primeiro lake build numa copia nova de lean/ leva dezenas de minutos, e lean:verificar nao e "30 s" fora do cache): nao selecionada pelo revisor
