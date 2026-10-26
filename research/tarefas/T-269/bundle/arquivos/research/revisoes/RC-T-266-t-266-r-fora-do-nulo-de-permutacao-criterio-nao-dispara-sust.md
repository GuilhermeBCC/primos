---
id: RC-T-266
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-266
ator: critico-T266-s1
severidade: menor
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-10-14T14:38:16-03:00
atualizado_em: 2026-10-14T19:27:33-03:00
---

# RC-T-266 — T-266 R fora do nulo de permutacao, criterio nao dispara, sustentado; quebra em x=0.5 e exploratoria e ja tem leitura algebrica pelo guarda de compute_ap_fast

## Contrato e execução

Prometido (tarefa e pré-registro): R = Σ_{a>0}|a| / Σ_{a<0}|a| do psiE ORIGINAL a 10^8 contra o nulo de permutação de rótulos de sinal (K=1440485 fixo, M=5000); leitura abandonada se R cair dentro de [p2,5;p97,5]. Medido: R=1.660196 contra [1.508267;1.513572], 0 de 5000 réplicas acima. Conferi eu mesmo, com comando (motor: node, sem recompilar nem reexecutar o C++; o bruto `tabelas/out_perm.txt` é aceito como entregue):

- Congelamento: `tr -d '\r' < arquivo | sha256sum` de `tabelas/preregistro.txt` = 27bb1d66..., `codigo/roda-t266.sh` = 6f4a43ce... e `codigo/perm-t266.cpp` = 22f3a44e... Os três batem com `congelamento.txt` (o do .cpp com o sha da ERRATA, não com o primeiro c8529e63...). Ordem pelos mtimes: preregistro 14:30:38 < gera-copias.log 14:30:45 < .cpp corrigido 14:31:28 < errata 14:31:35 < `out_perm.txt` 14:33:26. O erro de compilação foi, portanto, corrigido antes da corrida. A versão c8529e63 não está preservada: o diff "só as linhas 148-149" é palavra do executor, não reconferível (achado 4).
- R a partir das saídas: `node -p` com soma|a|=19183053973 e S1=4760770089 dá S+=11971912031, S-=7211141942 (iguais a `DESC`), R=1.6601964. Nulo SRS analítico com E=m·μ=7639871421 e Var=1.697282e13 (de `C2`): z=-104.065 (entregue -104.07) e [p2,5;p97,5] de R ≈ [1.50826;1.51357] contra o empírico [1.508267;1.513572]. O nulo de 5000 réplicas coincide com a fórmula fechada; a conclusão "fora" não depende do gerador de números aleatórios. r·√n = 0.067260·√2393872 = 104.066, igual ao |z|, como a equivalência algébrica manda.
- Pergunta 1: o nulo (permutação de rótulos com marginais fixas) é o apropriado para "associação rótulo-módulo dado K"; as estatísticas equivalentes (R, soma_neg, S1 final, m+/m-, r) estão declaradas como UM teste no pré-registro e em §2/§7 do resultado. Os esquemas C, K, CK são sensibilidade, fora do critério, e dizem isso.
- Anomalia (pergunta 3): a tabela de fração de + por 10 faixas de x já constava dos "Descritivos" do pré-registro, mas a leitura da quebra em x=0.5 não; §6 marca "exploratória, não pré-registrada" e a ligação com o defeito como "[hipótese, não medida]". Está certo.

## Achados

1. [menor] §6.1 escreve "Esperado: uma associação suave" como se fosse expectativa registrada; não está no pré-registro (a predição lá era só sobre R, z e estratos). Menor conserto: trocar por "esperava-se, sem registro prévio,".
2. [menor] §6.1 "quebra nítida em x=0.5": as faixas têm largura 0.1 e a fronteira coincide com a borda da faixa 4/5; isso mostra ausência de viés em x<0.5 e presença em x>=0.5 na resolução 0.1, não que a quebra seja em 0.5 exato (as faixas 7 e 9 dão 0.8996 e 0.5462, então a fração não é um degrau único). A proposta 1 (faixas de 0.01) é quem localizaria. Menor conserto: "entre as faixas 4 e 5 (resolução 0.1)".
3. [menor] §6.2 diz que "o excesso de módulo mora em x>=0.5". Isto é em boa parte aritmético: x>=0.5 já seleciona módulo grande, e com positivos concentrados lá R>K/(n-K) sai por construção. O próprio texto admite "não testei o módulo médio dentro da mesma faixa". Como está, "P_w>P_cnt e a assimetria de módulo parecem a mesma coisa" é juízo e está marcado como tal; só não pode ser lido como decomposição medida. Menor conserto: dizer explicitamente que a relação módulo-sinal condicional em x não foi medida.
4. [menor] `congelamento.txt` é arquivo que mudou depois do congelamento (a errata foi anexada a ele); o sha original do .cpp (c8529e63) existe só como texto. Não há como reconferir que o primeiro .cpp diferia do segundo só por uma quebra de linha. Não altera a conclusão (o código corrigido está hasheado e R, z e intervalo analítico batem com ele); a errata é relato, não artefato.

Pergunta 4 (v2 não comparada): enfraquece o que NÃO foi afirmado (mecanismo, atribuição ao defeito) e não enfraquece o que foi: a pergunta de T-263 é sobre o original, e o R do original é fato dos dados, independentemente de o sinal estar certo. O resultado diz isso (§0, §7). Se a causa é o defeito, um v2 com sinais corretos deveria mostrar a assimetria sumindo; essa previsão fica para tarefa própria. Não bloqueia.

## Juízo sobre a quebra em x=0.5 (leitura do código e álgebra, não demonstração de que o defeito a produz)

Leitura de `m2_ec_psiE.cpp` (linhas 108-133) mais um script que rodei. Com p=s²+st+t² e 4p=(2s+t)²+3t², os seis candidatos são ±(2s+t), ±(s+2t), ±(t-s). Álgebra: para s,t>=0, (2s+t)²>=p e (s+2t)²>=p (x>=1/2) e (t-s)²<p (x<1/2). Conferi por script node (scratch em tmpdir) em todos os 39231 primos p≡1 mod 3 de 7 a 10^6: 0 violações. Logo x=1/2 é a fronteira entre os dois traços "grandes" e o "pequeno" da forma de Eisenstein (x=1/2 equivale a |a|=|b| em 4p=a²+3b²), e a quebra é prevista pela estrutura CM, não surpresa. O código devolve c[0]=2s+t (grande, positivo) e os demais; o guarda `i>0 && (c[i]==c[0] || c[i]==-c[0])` pula -c[0] (grande, negativo), que nunca é testado. Previsão por contagem, supondo a classe verdadeira uniforme nas 6: (i) em x<1/2 só ±(t-s), sem viés, f+=1/2: observado 0.49981 com n=960528 (z=-0.37 contra Binomial(n,1/2), `node -p`), e 960528/2880517=0.3335 (2880517 = 2393872 não nulos + 486645 zeros com p≡1 mod 3); (ii) em x>=1/2 restam +c0, ±(s+2t), dois positivos e um negativo, f+=2/3: observado 0.67004; (iii) a classe -c[0] (1/6, cerca de 480086) vira zero: observado 486645, diferença de 6559 que esta leitura não explica. Tudo isso é leitura e álgebra; NÃO rodei `compute_ap_fast` nem comparei com v2. Os números são consistentes com o defeito, não o demonstram.

## Explicação rival

A rival mais barata para "R fora do nulo": a rejeição é quase garantida por qualquer dependência entre rótulo e módulo, inclusive uma que seja só consequência de o conjunto de valores possíveis ter estrutura (dois traços de módulo grande e um pequeno por classe de p), que é a leitura acima. Ela faz de T-266 uma medição da estrutura do defeito, não de propriedade genuína de a_p. O resultado não afirma o contrário (§0 "não afirma mecanismo"), então nenhuma conclusão é excedida. A rival não foi excluída pela tarefa, só deixada como hipótese; excluí-la exige v2.

## O que não caiu

- Critério de morte aplicado como escrito, sem reinterpretação: R=1.660196 fora de [1.508267;1.513572]; reproduzido por fórmula fechada independente.
- Hashes do congelamento; ordem errata-antes-da-corrida pelos mtimes; G1, C2 e C3 coerentes com o resultado (soma_a, z, razão de variâncias).
- Estratificação (C, K, CK): o efeito sobrevive, como pré-registrado.
- Linguagem: "incompatível com o nulo", "não refutada não é confirmada", z como aproximação, p empírico no piso 2/(M+1); sem palavra-vazio. R2 declarado e adequado (um objeto, uma escala). Gate de tautologia (§3 do papel): não há fórmula fechada nova, é teste de nulo.
- Perguntas 9 e 10: as ausências afirmadas são sobre o próprio experimento ("v2 não comparada", "10^9 não medido"); `prova-contexto.md` exclui v2 e T-249/T-257 com motivo, e a tarefa não alega mecanismo.
Nenhum achado invalida a conclusão; os quatro são de escopo e redação.

## Oportunidades

A proposta 1 (f+(x) em faixas de 0.01) NÃO foi confirmada: o critério de morte é formulado sobre números já vistos (f+ em x<0.5 dentro da Binomial, f+ em x>=0.5 fora do nulo), então a tarefa não pode morrer. A oportunidade que nasce do resultado e tem predição escrita (juízo acima): comparar f+(x) do original com o de v2 em faixas finas, prevendo 1/2 em x<1/2 e 2/3 em x>=1/2 no original, ~1/2 em tudo e sem zeros extras com p≡1 mod 3 em v2. Registrada como oportunidade (pesquisa) para quem decide.
