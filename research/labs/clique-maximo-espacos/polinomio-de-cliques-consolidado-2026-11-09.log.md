---
id: research.historico.labs-clique-maximo-espacos-polinomio-de-cliques-consolidado-2026-11-09
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/polinomio-de-cliques-consolidado-2026-11-09.md
criado_em: 2026-11-09
atualizado_em: 2026-11-09
---

# Histórico — polinomio-de-cliques-consolidado-2026-11-09.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-09 | arquiteto | pedido do Guilherme em chat: consolide em um documento e siga para o mapeamento da volta | criacao | pedido do Guilherme: consolidar num documento só o estudo grafo↔polinômio de 2026-11-09 (fita, fatoração, dicionário, escada I1..I9, literatura) e abrir o mapeamento da volta (OP-972): mapa de propriedades recuperáveis por I1 e I7, fatorar = ser gêmeo de um join, raízes reais por ω | 6a2aef7182f1 |
| 2 | 2026-11-09 | arquiteto | parecer do subagente revisor em chat (não é revisor-critico formal) | correcao | achados leves do revisor adversarial (subagente): marca [LIDO — resumo de busca] em Chudnovsky-Seymour e Goldwurm-Santini; 'complemento conexo' passa de exemplo provado a aplicação condicional; 'padrão t grande' vira leitura não testada. Revisor confirmou todos os números do §6, as seis provas e o script | b3a9325b3816 |
| 3 | 2026-11-09 | arquiteto | pedido do Guilherme em chat: provar conexo pelo I7 | correcao | §6e: pedido do Guilherme de provar que I7 decide conexo; varredura exaustiva até n=10 (i7-conexo.c, controle dup) acha 1 par conexo×desconexo em n=9 e 1 em n=10, conferidos por força bruta (i7-conexo-confere.js); o par de n=9 também refuta cordal; §6b e §7 atualizados | 7937c318a9e6 |
| 4 | 2026-11-09 | arquiteto | pedido do Guilherme em chat: gêmeos de um join | extensao | §6f: pedido do Guilherme 'gêmeos de um join'; gemeos-join.js exaustivo até n=9 mostra que o fator (1+x) responde por 72-90% dos gêmeos e que quase todo H conexo com I(-1)=0 é gêmeo; lema da folha provado e conferido sem falha (explica ~40%); generalização ingênua refutada; §7 item 3 e §8 atualizados | 5438bb02bbc9 |
| 5 | 2026-11-09 | arquiteto | parecer do subagente revisor em chat (não é revisor-critico formal) | correcao | achados leves do revisor subagente no §6f: número da generalização ingênua passa a ter comando (modo 'geral' do gemeos-join.js); alcance da conferência G2 declarado (primeiro par por H) e teste independente do revisor anotado; quociente não-realizável marcado como dedução | cef154d194b8 |
| 6 | 2026-11-09 | arquiteto | gancho numeros-sem-fonte | correcao | marca o 9032 do teste aleatório do revisor como relato (script dele não está no repositório e não foi reproduzido) | 885ac9ab3e0e |
| 7 | 2026-11-09 | arquiteto | gancho numeros-sem-fonte | correcao | põe a marca [relato] na mesma linha do número do teste aleatório do revisor | b41d85e540d1 |
| 8 | 2026-11-09 | arquiteto | pedido do Guilherme em chat: lema da aresta (1+2x) | extensao | §6g: pedido do Guilherme 'lema da aresta (1+2x)'; lema do pendente (generaliza o da folha) e lema do caminho pendurado, provados e conferidos sem falha até n=9 (gemeos-pendente.js); cobertura do fator 1+2x só 8% em n=9; C6 como exemplo fora; §7 e §8 atualizados | 71e65a8096b0 |
| 9 | 2026-11-09 | arquiteto | parecer do subagente revisor em chat (não é revisor-critico formal) | correcao | achados do revisor subagente no §6g: 'nenhum lema explica parceiros de 3+ vértices' era falso (pendente geral explica 50/1483 P3 e 26/206 K3 em n=9; script passa a imprimir esses fatores); sobreposição dos dois lemas (1,3,15,103) declarada; tabela diz quais lemas junta | 739f78cb2b89 |
| 10 | 2026-11-09 | arquiteto | pedido do Guilherme em chat: família dos ciclos | extensao | §6h: pedido do Guilherme 'família dos ciclos'; raízes de I(P_n) e I(C_n) provadas e conferidas (C0); critérios de divisão por ângulos; teorema I(P_2m)=I(P_m-1)I(C_m+1) dá família infinita de gêmeos; C1 exaustivo até 9 e C2 até 30 (gemeos-ciclos.js); P7 identificado como o caso sem parceiro de n=7; §7 e §8 atualizados | dff1c2954ae9 |
| 11 | 2026-11-09 | arquiteto | parecer do subagente revisor em chat (não é revisor-critico formal) | correcao | achados leves do revisor subagente no §6h: derivação de I(C_n)=t+^n+t-^n escrita; grau = α justificado; volta do critério por ângulos escrita; 'fórmula clássica' marcada como juízo (§2.11); dedução do P7 nomeia gemeos-join.js | 37a45bcf07a1 |
| 12 | 2026-11-09 | arquiteto | pedido do Guilherme em chat: buscar na literatura | correcao | busca de precedência pedida pelo Guilherme: o teorema P_2n ~ P_n-1 ∪ C_n+1 do §6h é conhecido (Zhang 2012, Chism 2009, Beaton-Brown-Cameron Prop 2.3) e as classes de caminhos e ciclos estão resolvidas (Ng); quadro de precedência com marcadores de leitura; abertos do §6h e §7 corrigidos | 7d063ae26f23 |
| 13 | 2026-11-09 | arquiteto | parecer do subagente revisor em chat (não é revisor-critico formal) | correcao | achados do subagente revisor sobre o quadro de precedência: marcador de leitura rebaixado (resumo por ferramenta, não texto completo); revista, volume e anos não verificados retirados; igualdade Fato 1 = Teo. 3.10 justificada; conexidade de D_n citada pela Figura 1 de Ng | 9f6cb16acc07 |
| 14 | 2026-11-09 | arquiteto | pedido do Guilherme em chat: buscar lemas da folha | extensao | busca de precedência pedida pelo Guilherme: lema da folha tem parente mais fraco em Levit-Mandrescu 2009 Lema 2.1 (lido em texto bruto); Zhang 2012 não lido (403), registrado como vão; novidade dos lemas fica em aberto | d650ed9b741d |
| 15 | 2026-11-09 | arquiteto | parecer do subagente revisor em chat (não é revisor-critico formal) | correcao | achados do subagente revisor no quadro de precedência do §6f: ausência ampliada ao artigo inteiro de Levit-Mandrescu (lido pelo revisor); parte (a) do Lema 2.1 citada; fontes secundárias que atribuem a Zhang só os exemplos P_2n e C_n | 3f02c26705d0 |
| 16 | 2026-11-09 | arquiteto | pedido do Guilherme em chat: buscar lemas da folha (PDF entregue) | correcao | Zhang 2012 lido pelo corpo (PDF fornecido pelo Guilherme): comates (Def 3.1/Teo 3.2) é o princípio dos lemas da folha/pendente/caminho, que viram receitas dentro dele (novidade pequena); Lema 2.5 e 2.6 de Zhang são o critério P\|P e o teorema P_2m do §6h; vão fechado | 937148c38792 |
| 17 | 2026-11-09 | arquiteto | parecer do subagente revisor em chat (não é revisor-critico formal) | correcao | achados do subagente revisor sobre Zhang: K definido nos três casos (caminho pendurado é caso do princípio, não do pendente); incoerências internas sobre precedência removidas (§6h, §7); 'novidade pequena' marcada como juízo; Lema 2.1 sempre com autor; prova do Lema 2.6 de Zhang marcada como lida | b9bd2f6314df |
