---
id: PROP-T-228
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-09
atualizado_em: 2026-10-09
decidido_por: critico-T228-s1
decididas: 4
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

### oportunidade: O texto dos 6 objetivos (README do brain) nao tem superficie viva de escrita
- decidido_por: critico-T228-s1
- tipo: defeito
- classe: nao-classificada
- porque: T-228 precisou anotar o Objetivo 6 (OP-878, README l.83) e nao achou onde. legacy/brain/README.md saiu com legacy/ em 2026-08-26 e nao e origem declarada em propriedade.md (busca-literal, termo brain/README.md: 0 hits em propriedade.md; tabelas/busca-propriedade-brain-readme.json de T-228). As unicas copias sao fontes-t225/git (so leitura, OP-881) e o bundle congelado de T-044. Nenhuma nota, errata ou retratacao sobre o texto de um objetivo tem onde ser aplicada. Nao fazer = o texto que define os objetivos fica congelado sem overlay possivel, e toda anotacao vira relacao solta em oportunidade

### oportunidade: Nao ha rota de ferramenta para overlay datado em documento preparado/validado ja existente
- decidido_por: critico-T228-s1
- tipo: defeito
- classe: nao-classificada
- porque: FONTES-E-ESCRITA.md §2 admite para o legado "apenas overlay/relacao", e revisor-integrador.md §1-bis diz que research/linhagens/ so recebe escrita por preparar-linhagem.js aplicar, que recusa destino existente ("destino ja existe ... nada foi movido"). As notas A3 e A5 de T-228 (PSQ-ARTIGO-FINAL-PRIMORIAL-DILATION e PSQ-TEORIA-RH-RESUMO, fase validada) caem nesse vao; o unico precedente (bloco "Classificacao proposta", 2026-08-31) foi edicao direta do arquiteto por ordem do dono. Nao fazer = cada overlay depende de ordem direta, e o fluxo nao tem como anotar o legado sozinho

### oportunidade: artigos/ fora da tabela de superficies de FONTES-E-ESCRITA §2 e sem historico companheiro
- decidido_por: critico-T228-s1
- tipo: defeito
- classe: nao-classificada
- porque: as notas A2 e A4 de T-228 caem em artigos/, que montar-contexto.js trata como "nascido no repositorio" (fora do ledger de migracao), mas que FONTES-E-ESCRITA.md §2 nao lista como classe de superficie nem nomeia escritor; os arquivos tambem nao tem .log.md (AGENTS.md §2.8). Nao fazer = quem aplicar nota em artigo nao tem norma que diga se pode e onde registrar o porque

### oportunidade: Aplicar a nota datada de sigma > 7/8 tambem em artigos/05_riemann_geometric_constraint/pt/main.tex
- decidido_por: critico-T228-s1
- tipo: registro
- porque: a traducao pt do artigo 05 tem o mesmo teorema (l.97, "Nenhum zero nao-trivial ... Re(rho_0) > 1/2") e "Falso Zero" na l.77 (medido na montagem de T-228); OP-878 listou so a versao en. Sem a nota, a versao pt fica dizendo o que a en ja anota

## Decisão de critico-T228-s1 em 2026-10-10

- **encaminhada** 1 (O texto dos 6 objetivos (README do brain) nao tem superficie viva de escrita): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 2 (Nao ha rota de ferramenta para overlay datado em documento preparado/validado ja existente): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 3 (artigos/ fora da tabela de superficies de FONTES-E-ESCRITA §2 e sem historico companheiro): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 4 (Aplicar a nota datada de sigma > 7/8 tambem em artigos/05_riemann_geometric_constraint/pt/main.tex): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
