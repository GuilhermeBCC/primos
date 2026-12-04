---
id: OP-1051
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: pedido do dono em chat, 2026-12-02: 'temos que pegar o estado da arte e buscar um progresso'
papel_alvo: planejador
criado_em: 2026-12-02
atualizado_em: 2026-12-02
---

# OP-1051 — Estado da arte primeiro: nenhuma linha de pesquisa exige a fronteira publicada antes do experimento, e progresso não tem definição contra o estado da arte

## Oportunidade

O dono, verbatim (chat, 2026-12-02): *"Não tem motivos para esse projeto, depois de tanto tempo, não ter uma progresso sequer.. o progresso é só pegar algo que nunca foi feito e tentar (temos um resultado novo)... o que estamos fazendo nesse projeto está errado temos que ter diretrizes melhores, alinhamentos que não deixe redescobrir a roda, temos que pegar o estado da arte e buscar um progresso"*.

**O defeito, falseável:** a norma não exige ler o estado da arte publicado **antes** do primeiro experimento de uma linha, e não define progresso contra ele. Por isso o projeto descobre a precedência depois do trabalho feito.

**Medido em 2026-12-02** (comandos na sessão do orquestrador):

- Originalidade dos dossiês: `grep -h -E "^originalidade:" research/evidencias/brain/*/evidencia.md | sort | uniq -c` dá 69 `nao_avaliada`, 8 `conhecida` e nenhum outro valor, em 77 dossiês.
- Lab de clique, aberto em 2026-10-29 (`git log --diff-filter=A` de `relatorio-2026-10-29.md`):
  - a própria `lab.md` tem a seção "Precedência interna (conferida em 2026-10-29, depois dos experimentos)";
  - Hoede-Li 1994 entrou no lab 11 dias depois (`git log -S Hoede`);
  - Krpan-Povh (arXiv:2607.11726), que já tem o método do lab, entrou 26 dias depois (`literatura-krpan-povh-2026-11-24.md`);
  - são 70 notas no lab (`find ... ! -name "*.log.md" ! -name "*.meta.md" | wc -l`).
- Família espectral: C-100, C-101 e C-105 são o Teorema 1 de Zagier 2017, achado só em 2026-12-02 ([[research/avaliacoes/precedencia-candidatos-2026-12-02/nota.md]], OP-1048).
- **Onde a norma falha (leitura de `research/governanca/papeis/`):**
  - o portão `agente-cientifico.md` §0.2 busca precedência **dentro do repositório** (`portao-precedencia.js --em CAMINHO`) e só "antes de montar tarefa que afirme novidade";
  - `diretor.md` §2 manda ler só a `lab.md`;
  - a exploração em chat nos labs não passa por tarefa, então não passa por portão algum.

**A proposta, para a tarefa derivada escrever e o crítico atacar:**

1. **Progresso tem definição** (`AGENTS.md`, seção nova, nível 3). Conta como progresso só o que muda o estado da arte publicado:
   - (a) resolver ou refutar enunciado que fonte publicada declara aberto;
   - (b) melhorar número publicado — cota, constante, valor exato, recorde, tempo em benchmark reconhecido — contra o melhor valor publicado;
   - (c) prova nova ou contraexemplo para afirmação publicada.

   Reproduzir, reformular ou medir objeto que só o lab define é **instrumento**, e se registra como instrumento, não como avanço.
2. **Fronteira antes do experimento.** Nenhuma linha de pesquisa começa sem arquivo de fronteira — lab, tarefa ou exploração em chat, ideia do dono incluída. O arquivo traz:
   - o melhor resultado publicado, com marcador de leitura da §2.11;
   - o problema aberto como a fonte o enuncia;
   - o **delta alvo**: que número ou enunciado do estado da arte muda se a linha der certo.

   Sem delta nomeado, a linha não abre. A ideia do dono não é recusada: ela é **posicionada** na fronteira antes de ser testada.
3. **Busca externa antes, não depois.** Precedente achado depois do trabalho é defeito de processo, registrado como oportunidade `defeito`.
4. **Prazo de delta.** Linha que passa um prazo declarado na fronteira sem mover nenhum número da fronteira fecha ou troca de alvo, com registro.
5. **Onde morde:**
   - `FLUXO.md`: ciclo da tarefa e oportunidade;
   - `diretor.md` §2: ler a fronteira antes da `lab.md`;
   - `planejador.md`: pergunta "qual é o delta sobre o estado da arte?";
   - `agente-cientifico.md` §0.2: busca externa;
   - `DECISOES.md`: a decisão com as palavras do dono.

   Cobrança em código (diretriz 3) fica para oportunidade própria, se a tarefa não fizer.

## Por que vale

É o pedido do dono e a diretriz 1 (pesquisa de ponta). Sem isso o fluxo continua produzindo trabalho correto e já conhecido: em 34 dias o lab de clique não produziu nenhum delta contra o estado da arte que a própria `estado-do-lab-2026-11-30.md` reconheça. O que se perde ao não fazer: mais semanas de redescoberta, e candidatos de originalidade que caem quando alguém finalmente lê a literatura.

## Custo estimado

Uma tarefa de norma, nível 3 por tocar `AGENTS.md`: três linhagens (executor, crítico, integrador). Texto em quatro ou cinco arquivos. O caro é escrever a regra de modo que não vire mais rito sem morder; por isso a regra pede o que já é medível (fonte, marcador de leitura e delta).

## Critério de morte

Morre se o crítico mostrar que a regra escrita deixaria passar, sem arquivo de fronteira, a abertura do lab de clique como ela aconteceu em 2026-10-29, ou o trabalho da família espectral sem citar Zagier 2017. Morre também se a regra afrouxar a §2.5 ou a §2.12, ou se exigir decisão humana para abrir linha (diretriz 3).

## Busca de duplicata

Busca: `grep -r -l -i -E "estado da arte|fronteira publicada|state of the art" research/oportunidades` (GNU grep 3.0, .md sem .log.md). Achou OP-106, OP-333, OP-876 e OP-953. Cada uma trata de um precedente pontual (Graham-Ringrose, release openai/math, FGKMT), nenhuma da regra de processo. Controle positivo: `Zagier` reencontrado em OP-1048 pelo mesmo grep. Lendo `papeis/` e `FLUXO.md`, a regra mais próxima é o §0.2 do `agente-cientifico`, que é interna ao repositório.

## Decisão

**Aceita pelo planejador em 2026-12-02 por `sub-plan-a`.** Encaminhada para `T-319`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
