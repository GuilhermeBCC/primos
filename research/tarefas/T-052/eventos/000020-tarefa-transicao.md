---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-21T13:02:12.981Z
atualizado_em: 2026-08-21T13:02:12.981Z
id: 85fe295d-d4c5-4f57-bd4b-5326015d1d35
evento_id: 85fe295d-d4c5-4f57-bd4b-5326015d1d35
tarefa_id: T-052
sequencia: 20
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-21T13:02:12.981Z
hash_anterior: 11fc98a9f91fbef2a58f2552a98785a3ce8f094982bd58bc0ef393e01fd48197
hash: c736aa42e9ef07f31311b3ebc02d50fc0bebecdac3a312f6a4fa10ad960818e9
estado_anterior: em_revisao
estado_destino: bloqueada
motivo: Parecer de merito da rodada 2 emitido (RC-T-052 novo, bloqueante, em research/revisoes/RC-T-052-o-texto-proposto-para-a-celula-de-c-081-declara-a-amostra-de.md; avaliacao completa em outbox/avaliacao.revisao_critica.md). O parecer da rodada 1 foi RESOLVIDO no mesmo turno: seu unico bloqueante, o achado 1, foi sanado pela saida 1 do dono e eu medi o conserto — a linha R-NN nao contem Graham-Ringrose, O(log p) nem 'falso por citacao' como coisa retratada, e a ressalva esta DENTRO do texto proposto para o REGISTRY. Reproduzi tudo do zero antes de julgar (gcc 15.2.0, 2,446s, 116 primos): os 9 numeros da secao 2.2 batem digito a digito, cross-check 21/21, ancoras 5/5, as 20 linhas da faixa fresca batem, e os tres criterios de morte foram remedidos sem nenhum disparar. Construi a rival que faltava — 'e se omega0 da celula nao for omega?' — e ela morre: pattern_search.js calcula omega0 por maxClique exato (linha 89) e os cinco valores de P7 sao identicos aos do exato.csv. O ACHADO NOVO, que a rodada 1 nao tinha: o campo Claim proposto na secao 6 declara a amostra de 116 primos (p<=1493) e reporta sobre ela 1,4123 -> 1,6872, que sao as metades da amostra de 95 (13<=p<=1201, n=47/48). Sobre os 116 declarados os mesmos cortes dao 1,4088 -> 1,7178, e a particao ao meio da 1,4555 -> 1,7243; nenhuma leitura da amostra declarada regenera os valores do texto. A secao 4.4 repete a mistura. E o defeito que a propria retratacao declara como causa unica — migracao de escopo — reproduzido dentro do conserto e destinado a superficie canonica, e e regressao contra a nota hoje publicada na linha 130, que escopa os mesmos dois numeros corretamente. Menor conserto: nomear a amostra ao lado dos numeros, edicao de rotulo sem medicao nova. Bloqueio citando OP-334, que carrega a medicao para fora da pasta. Tambem confirmei a proposta unica da outbox e a encaminhei como OP-333 (papel_alvo revisor-integrador).
ator: agente-3
oportunidade: OP-334
---

# Evento 000020 — tarefa.transicao

## Motivo

Parecer de merito da rodada 2 emitido (RC-T-052 novo, bloqueante, em research/revisoes/RC-T-052-o-texto-proposto-para-a-celula-de-c-081-declara-a-amostra-de.md; avaliacao completa em outbox/avaliacao.revisao_critica.md). O parecer da rodada 1 foi RESOLVIDO no mesmo turno: seu unico bloqueante, o achado 1, foi sanado pela saida 1 do dono e eu medi o conserto — a linha R-NN nao contem Graham-Ringrose, O(log p) nem 'falso por citacao' como coisa retratada, e a ressalva esta DENTRO do texto proposto para o REGISTRY. Reproduzi tudo do zero antes de julgar (gcc 15.2.0, 2,446s, 116 primos): os 9 numeros da secao 2.2 batem digito a digito, cross-check 21/21, ancoras 5/5, as 20 linhas da faixa fresca batem, e os tres criterios de morte foram remedidos sem nenhum disparar. Construi a rival que faltava — 'e se omega0 da celula nao for omega?' — e ela morre: pattern_search.js calcula omega0 por maxClique exato (linha 89) e os cinco valores de P7 sao identicos aos do exato.csv. O ACHADO NOVO, que a rodada 1 nao tinha: o campo Claim proposto na secao 6 declara a amostra de 116 primos (p<=1493) e reporta sobre ela 1,4123 -> 1,6872, que sao as metades da amostra de 95 (13<=p<=1201, n=47/48). Sobre os 116 declarados os mesmos cortes dao 1,4088 -> 1,7178, e a particao ao meio da 1,4555 -> 1,7243; nenhuma leitura da amostra declarada regenera os valores do texto. A secao 4.4 repete a mistura. E o defeito que a propria retratacao declara como causa unica — migracao de escopo — reproduzido dentro do conserto e destinado a superficie canonica, e e regressao contra a nota hoje publicada na linha 130, que escopa os mesmos dois numeros corretamente. Menor conserto: nomear a amostra ao lado dos numeros, edicao de rotulo sem medicao nova. Bloqueio citando OP-334, que carrega a medicao para fora da pasta. Tambem confirmei a proposta unica da outbox e a encaminhei como OP-333 (papel_alvo revisor-integrador).
