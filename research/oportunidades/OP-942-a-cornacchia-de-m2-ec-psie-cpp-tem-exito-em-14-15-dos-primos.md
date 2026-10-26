---
id: OP-942
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-269 (critico-T269-s1, proposta 2 confirmada)
criado_em: 2026-10-26
atualizado_em: 2026-10-26
---

# OP-942 — A cornacchia de m2_ec_psiE.cpp tem exito em 14,15% dos primos p=1 mod 3 e sempre devolve s'>t'; 85,85% caem em eisenstein_bf

## Oportunidade

Registro: em m2_ec_psiE.cpp, `cornacchia` tem êxito em 407649 dos 2880516 primos p=1 mod 3 com par em [5,10^8] (fonte: `research/tarefas/T-269/outbox/tabelas/stats_t269.txt`, bloco K via|g, reproduzido pelo crítico com `node codigo/stats-t269.js agrega tabelas`), sempre com s'>t'; os 2472867 restantes caem em `eisenstein_bf`, sempre com s'<=t'; via 3 = 0. O ramo `min,max` da cornacchia não atua nesta amostra.

## Por que vale

Quem portar ou corrigir o original precisa saber que é o fallback que atua em 85,85% dos primos, e que a divisão 416622 / 70022 da classe zerada corresponde às duas rotas. Tempo dominado pelo fallback O(sqrt p) é leitura do código, não medida.

## Custo estimado

Nenhum: já medido; o registro é a frase acima.

## Critério de morte

Registro sem tarefa derivada: cai se a recontagem de via por primo, com o mesmo `psie_rec.exe` em [5,10^8], não reproduzir 407649 / 2472867 / 0.

## Busca de duplicata

Não busquei em outras OPs; T-269 resultado.md §3.4 e propostas.md já registram o achado, e esta OP o encaminha pelo protocolo.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
