---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-21T13:52:20.856Z
atualizado_em: 2026-08-21T13:52:20.856Z
id: 5b53f261-2fca-4e85-98e9-1d5f8683f42a
evento_id: 5b53f261-2fca-4e85-98e9-1d5f8683f42a
tarefa_id: T-090
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-21T13:52:20.856Z
hash_anterior: b042ddbe3e48ffa2ac317087b1e79bd9b2d4e2f03b36b3658d61b45031b97ff8
hash: 0febc84ff32ac83434a6649166ae18fe13dbf7570307cadd9876b3622ed3a87f
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: defeito formal de consistencia (papel revisor-integrador §1 item 5): tres afirmacoes de outbox/resultado.md sao contraditas pelos artefatos congelados na propria entrega, reconferidas por mim antes de devolver. (1) linha 76 declara "grep -nE 'thread|omp|pragma|async' nos dois fontes — zero acertos"; rodado sobre os fontes do bundle da 8 acertos (5 em m2_ec_fast.cpp, 3 em m2_ec_logdetrend.cpp, todos substring de compute_/computation) — texto certo: usar o padrao 'std::thread|#pragma|<thread>|async|omp_' e reportar zero, ou manter o padrao e escrever '8 acertos, todos substring de compute_'. (2) linha 133 declara 'Nao ha nenhum digito impresso em que as duas corridas discordem'; tabelas/saida_ambas.txt imprime Tempo 2755.0s (:216) contra Tempo a_p 2754.1s (:434) e tabelas diferentes ('M2 tabela — LOGFIT detrend' :234 contra 'M₂ RAW' :440 e 'M₂ DETRENDED' :450) — texto certo (RC-T-090 Achado 2): 'toda quantidade que os dois programas imprimem em comum concorda digito a digito; os dois diferem em tempo de parede, em rotulo de progresso e nas tabelas que so um deles imprime'. (3) linha 227 declara que a troca A move o theta LINEAR a 10⁶ em 'exatamente zero'; pelo metodo exato de rede da propria §5.2 o efeito e -5.71e-5 (0.2+2859/3999=0.9149287 contra 0.3+0.8*2305/2999=0.9148716), recalculado por mim em node — texto certo (RC-T-090 Achado 4): 'a troca A move o theta LINEAR em -5.7e-5, terceiro sinal medido e abaixo de meio passo das duas redes; o valor impresso nao muda'. Os consertos sao de uma frase cada e nao pedem nenhuma recorrida (uma corrida a 10⁹ custa ~2755 s). Merito nao reaberto: RC-T-090 (agente-1, severidade menor) julgou a favor e a atribuicao troca B responde pela separacao / troca A nao contribui fica de pe; conferi antes provenencia (sha256 dos dois fontes bate com resultado.md :55-56 e prova-contexto), allowlist da outbox (bate exatamente com bundle/outbox/MANIFESTO.md), ground truth (78498 e 50847534 em 10/10 corridas), §4.1 e §4.2 digito a digito contra tabelas/, e a aritmetica das duas redes de §5.2 (deslocamentos da troca B = 2.0000 e 1.0000 passos exatos). Reproduz OP-110 e OP-096 (conserto de uma frase pedido pelo critico nao aplicado antes do fechamento); nao abro duplicata. Preflight PASSOU (3188 documentos).
ator: agente-3
outbox_sha256: 80d8ffa1b00f082dd0c558662fcf405640328ed77155241f54ae1a63cd767a90
---

# Evento 000010 — tarefa.transicao

## Motivo

defeito formal de consistencia (papel revisor-integrador §1 item 5): tres afirmacoes de outbox/resultado.md sao contraditas pelos artefatos congelados na propria entrega, reconferidas por mim antes de devolver. (1) linha 76 declara "grep -nE 'thread|omp|pragma|async' nos dois fontes — zero acertos"; rodado sobre os fontes do bundle da 8 acertos (5 em m2_ec_fast.cpp, 3 em m2_ec_logdetrend.cpp, todos substring de compute_/computation) — texto certo: usar o padrao 'std::thread|#pragma|<thread>|async|omp_' e reportar zero, ou manter o padrao e escrever '8 acertos, todos substring de compute_'. (2) linha 133 declara 'Nao ha nenhum digito impresso em que as duas corridas discordem'; tabelas/saida_ambas.txt imprime Tempo 2755.0s (:216) contra Tempo a_p 2754.1s (:434) e tabelas diferentes ('M2 tabela — LOGFIT detrend' :234 contra 'M₂ RAW' :440 e 'M₂ DETRENDED' :450) — texto certo (RC-T-090 Achado 2): 'toda quantidade que os dois programas imprimem em comum concorda digito a digito; os dois diferem em tempo de parede, em rotulo de progresso e nas tabelas que so um deles imprime'. (3) linha 227 declara que a troca A move o theta LINEAR a 10⁶ em 'exatamente zero'; pelo metodo exato de rede da propria §5.2 o efeito e -5.71e-5 (0.2+2859/3999=0.9149287 contra 0.3+0.8*2305/2999=0.9148716), recalculado por mim em node — texto certo (RC-T-090 Achado 4): 'a troca A move o theta LINEAR em -5.7e-5, terceiro sinal medido e abaixo de meio passo das duas redes; o valor impresso nao muda'. Os consertos sao de uma frase cada e nao pedem nenhuma recorrida (uma corrida a 10⁹ custa ~2755 s). Merito nao reaberto: RC-T-090 (agente-1, severidade menor) julgou a favor e a atribuicao troca B responde pela separacao / troca A nao contribui fica de pe; conferi antes provenencia (sha256 dos dois fontes bate com resultado.md :55-56 e prova-contexto), allowlist da outbox (bate exatamente com bundle/outbox/MANIFESTO.md), ground truth (78498 e 50847534 em 10/10 corridas), §4.1 e §4.2 digito a digito contra tabelas/, e a aritmetica das duas redes de §5.2 (deslocamentos da troca B = 2.0000 e 1.0000 passos exatos). Reproduz OP-110 e OP-096 (conserto de uma frase pedido pelo critico nao aplicado antes do fechamento); nao abro duplicata. Preflight PASSOU (3188 documentos).
