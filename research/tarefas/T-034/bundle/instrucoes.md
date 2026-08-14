---
id: bundle:9c8ee48f-87b1-4687-819c-18dc96bd43da:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:9c8ee48f-87b1-4687-819c-18dc96bd43da
---

# Instrucoes

Oportunidade de origem: `OP-019` (`research/oportunidades/OP-019-16-de-18-labs-sem-objeto-declarado.md`),
limiar cruzado na retrospectiva de 2026-08-12. Dono nomeado pela medicao: `diretor`.

### O que este bundle pede

O projeto tem 18 labs. Dois ja tem objeto formulado; dezesseis nao tem. Lab sem objeto nao
admite tarefa com escopo conferivel, e formular o objeto e a primeira entrega do diretor
(`diretor` §2.1). Para cada um dos 16 labs ALVO: formular **o objeto** — UMA quantidade ou
pergunta — e **o criterio de encerramento**, a partir do material legado congelado neste
bundle. Nada mais.

Os dois labs que ja tem objeto (`LAB-INFORMACAO-CRIVO-GAPS`, `LAB-SATO-TATE-VERTICAL-CLIQUES`)
entram como **forma de referencia**, nao como alvo: eles mostram a granularidade esperada de
uma secao de objeto preenchida. Nao os altere.

### O que foi medido na montagem, e que voce nao precisa remedir

- **16 de 18** labs tem a secao de objeto com o marcador de nao-declarado da migracao. Os
  outros dois estao preenchidos. A contagem de `OP-019` confere com o repositorio hoje.
- **13 dos 16** labs alvo trazem, no material incluido, uma linha explicita de
  `Objetivo:` / `Objeto:` / `Tema:` / `Escopo:`. Os **3 sem** essa linha sao
  `inevitabilidade-estrutural-primos-ramsey`, `ramsey-paley-clique` e
  `unificacao-fine-structure-alpha` — o que **nao** os condena: os tres tem documento de
  estado com quantidades nomeadas. Linha de objetivo em README **nao e** objeto de lab; ela e
  ponto de partida, e a formulacao continua sendo sua.
- `obsidian/labs/mertens_oscilacao_segunda_ordem/README.md` declara literalmente um campo
  `Objeto:`. O comentario de migracao gravado em
  `research/labs/mertens-oscilacao-segunda-ordem/lab.md` afirma que o legado NAO declara
  objeto para o lab. **As duas coisas nao podem ser verdade.** A discrepancia esta registrada
  aqui e nao foi resolvida pela montagem — resolve-la e ler o README congelado e decidir.
- **Portao de precedencia:** cruzei o registro contra as 18 entidades `LAB-*` por constante e
  termo exato. **Zero** documentos de avaliacao ou entrega tem `alvo_entidade` ou titulo H1
  citando uma entidade `LAB-*`. Ausencia de precedente **nao** prova originalidade; ela diz
  que nenhum objeto de lab foi formulado antes neste registro, o que e consistente com
  `OP-019`. `REGISTRY.md` e `RETRACTIONS.md` estao no contexto: consulte-os antes de apontar
  um objeto para linha ja confirmada ou ja retratada.

### Conflito registrado, e a montagem NAO o resolveu

Dos 16 labs alvo, **11 estao `aberta`** e **5 estao `suspensa`**
(`caminho-b`, `ecdlp-orbit-investigation`, `ramsey-isomorfismo-5v`, `ramsey-paley-clique`,
`relacao-primo-quadrado-avancado` — todos sob `obsidian/labs_archive/`).

O papel `diretor` §1 abre com "voce e chamado quando **um lab esta aberto** e nao tem tarefa
viva". O escopo de `T-034` cobre os 16 sem objeto, o que inclui cinco labs que nao estao
abertos. A montagem **nao** estreitou o escopo da tarefa nem estendeu a sua autoridade: as
duas coisas sao decisao sua, e a entrega precisa dizer qual voce tomou e por que. Se concluir
que nao tem autoridade sobre lab suspenso, isso e **resultado** — registre por escrito, e
os 11 abertos continuam sendo a entrega cheia.

### Metodo, por lab

Para cada lab alvo, na ordem do papel `diretor` §2:

1. leia o material congelado daquele lab em `arquivos/` (mapa abaixo);
2. formule **o objeto**: UMA quantidade ou pergunta, em uma frase, com o simbolo nomeado;
3. formule **o criterio de encerramento**: como este lab morre;
4. preencha, se o material sustentar, **o escopo negativo** — os objetos vizinhos que
   pertencem a OUTROS labs, nomeados. Sem ele o lab absorve tudo que encosta nele, e o
   material deste bundle mostra pelo menos um caso real: o README de
   `langlands_geometric_bridge` registra que `W3(p)` saiu daquele lab para
   `sato_tate_vertical_cliques` por pertencer ao objeto de la;
5. se o legado **nao** sustentar UMA quantidade ou pergunta, **nao invente objeto**. Proponha
   encerramento com desfecho `abandonada` e escreva o que procurou e onde.

### Criterio de morte, pre-registrado

Por lab: se o legado nao registrar material suficiente para formular UMA quantidade ou
pergunta em uma frase, aquele lab NAO recebe objeto inventado — e proposto para encerramento
com desfecho `abandonada`, escrevendo o que foi procurado. **A tarefa falha por criterio
proprio se mais da metade dos labs (9 ou mais de 16) cair nesse caso**, porque ai o defeito
nao e falta de diretor: e a migracao ter trazido entidades sem conteudo que as sustente.

Nesse caso a saida e `falhou --por-criterio-de-morte`, e ela e **resultado**, nao fracasso.

### Escrita autorizada

Objeto e criterio de encerramento vao para `research/labs/<slug>/lab.md`, pela ferramenta do
papel — `diretor` §6 nomeia esta saida:

    node research/ferramentas/labs.js atualizar --lab <slug> --objeto "<UMA quantidade ou pergunta>" --encerramento "<como este lab morre>"

Aceita tambem `--nao_e`, `--dados`, `--descartar` (append-only) e `--estado`.

Tarefas, oportunidades e propostas de encerramento **nao** sao criadas por voce: vao para
`outbox/propostas.md`, um bloco por proposta, e quem cria e o revisor ao confirmar.

    node research/ferramentas/propor.js iniciar --task-dir research/tarefas/T-034

Toda proposta de tarefa exige o campo de morte; sem ele a confirmacao recusa.

### Saidas

- `outbox/resultado.md` — obrigatorio. **Criterio de aceitacao: declare o que mediu, o que
  nao mediu, e o limite do que afirma.** Por lab: objeto formulado (ou por que nao), criterio
  de encerramento, e a fonte congelada que sustentou cada um. Traga a contagem final: quantos
  dos 16 receberam objeto, quantos foram propostos para `abandonada`, e como isso se compara
  ao criterio de morte acima.
- `outbox/propostas.md` — quando houver tarefa, oportunidade ou encerramento a propor.

### Voce NUNCA

- **promove claim, classifica ou conclui tarefa.** A barra e `AGENTS.md` §2.5 e quem a
  atravessa e o `revisor-integrador`;
- **escreve em `obsidian/`.** O legado carrega 461 hashes registrados e 374 entidades
  certificadas contra eles. Todo o material legado deste bundle esta congelado em
  `arquivos/`; leia de la;
- **executa a tarefa que criou**, nem altera os dois labs que ja tem objeto;
- **inventa objeto** para lab cujo legado nao o sustenta.

### Mapa: lab alvo para material congelado em `arquivos/`

| lab (slug em `research/labs/`) | estado | material legado incluido |
|---|---|---|
| caminho-b | suspensa | `obsidian/labs_archive/caminho_B/` — README, RESULTADOS_CAMINHO_B |
| crivagem-kummer-altas-dimensoes | aberta | `obsidian/labs/crivagem_kummer_altas_dimensoes/` — README, LOG_PESQUISA, 01_topologia_p_adica_kummer |
| crivo-tensorial-bridge | aberta | `obsidian/labs/crivo_tensorial_bridge/` — README, LOG_PESQUISA |
| curvas-elipticas-schoof | aberta | `obsidian/labs/curvas_elipticas_schoof/` — README, RESUMO, RESULTADOS, SINTESE_E_PROXIMOS_PASSOS, ROADMAP, R3_REVIEW |
| ecdlp-orbit-investigation | suspensa | `obsidian/labs_archive/ecdlp_orbit_investigation/` — README, status_2026_05_22, exp19_alternative_paths_report |
| generalizacao-espectral-algebrica | aberta | `obsidian/labs/generalizacao_espectral_algebrica/` — README, LOG_PESQUISA, 01_hipotese_espectral_aneis |
| generalizacao-ruido-central | aberta | `obsidian/labs/generalizacao_ruido_central/` — README, LOG_PESQUISA, 01_modelo_ruido_k_central |
| inevitabilidade-estrutural-primos-ramsey | aberta | `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/` — README, primos_ramsey_inevitabilidade_estrutural, compilado_literatura, LOG_HISTORICO |
| langlands-geometric-bridge | aberta | `obsidian/labs/langlands_geometric_bridge/` — README, LOG_PESQUISA, gaitsgory_conexao, impacto_gaitsgory_completo |
| mertens-oscilacao-segunda-ordem | aberta | `obsidian/labs/mertens_oscilacao_segunda_ordem/` — README, LOG_PESQUISA |
| p007-lei-parabolica-r3 | aberta | `obsidian/labs/p007_lei_parabolica_r3/` — README, LOG_PESQUISA |
| ramsey-isomorfismo-5v | suspensa | `obsidian/labs_archive/ramsey_isomorfismo_5v/` — README, validacao_e_proximos_passos |
| ramsey-paley-clique | suspensa | `obsidian/labs_archive/ramsey_paley_clique/` — RESUMO |
| relacao-primo-quadrado-avancado | suspensa | `obsidian/labs_archive/relacao_primo_quadrado_avancado/` — 00_Hub_Pesquisa, 05_Roadmap_Completo_Pesquisa, PROXIMOS_PASSOS |
| survey-3-faces-crt | aberta | `obsidian/labs/survey_3_faces_crt/` — README, RESUMO |
| unificacao-fine-structure-alpha | aberta | `obsidian/labs/unificacao_fine_structure_alpha/` — README |

### O que ficou de fora, e por que

O material de nivel 1 dos 16 labs legados soma **918.733 B**. Com a norma, os schemas, os 18
arquivos `lab.md` e o manifesto de propriedade, o bundle passaria do teto de 1.000.000 B e a
montagem falharia — `montador-contexto` §5 proibe truncar em silencio. Entao a selecao e
explicita: por lab entraram os documentos **declarativos** (README/RESUMO/Hub/status) e o
**log do que ja falhou**, que e o que o papel `diretor` §2.3 usa para nao repetir tentativa
morta.

Ficaram de fora: preprints, teoremas fechados, rotas individuais ja indexadas por um Hub, e
tres logs muito grandes. **A tabela de exclusoes deste manifesto lista cada arquivo excluido
com o motivo e o tamanho.** Se voce concluir que a formulacao de algum lab depende de arquivo
excluido, **nao pesquise no repositorio**: registre a lacuna em `resultado.md` nomeando o
arquivo. Devolver a tarefa por falta de contexto e falha da montagem, nao sua.

Use somente o bundle. Nao leia o repositorio fora dele, e nao escreva fora da `outbox/` e das
secoes de `lab.md` que a ferramenta do papel edita. Se faltar contexto, registre a lacuna sem
pesquisar por conta propria.
