---
id: SHD-diagnostico-cascata
tipo_documento: avaliacao.revisao_critica
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/shared/algoritmos/em_validacao_2/diagnostico_cascata.md`
> - **digest da origem:** `c80e583ccd28e63d…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Diagnóstico de Otimização: A Fronteira da Cascata vs Silício

Análise de por que a `Cascata_CRT` V3b, com sua classe teórica muito superior ($\Theta(N/\ln\ln N)$), operou mais devagar (2.84s) do que o SpokeBit V8 ($\approx 0.06s$) para $10^9$, e como destravar o seu potencial absoluto.

## 1. O Problema na Otimização (O Paradoxo Escalar)

### A. A Armadilha da Contagem
A nossa implementação atual itera o domínio candidato por candidato:
```c
while (S <= LIMIT) {
    if (T1[r] == 0) {
        if (B_k[bit] == 0) count_primes++;
    }
    S += diff[i];
}
```
Nesta abordagem (Escalar), processamos **exatamente 1 candidato por ciclo de loop**.
Para $10^9$ (Base 30030), o algoritmo executa $\approx 191$ milhões de iterações.

### B. A Malandragem do Eratóstenes (SpokeBit V8)
O SpokeBit V8 **não analisa candidatos**. Ele analisa *Múltiplos* e usa blocos de 64 bits:
1. **Fase de Crivo:** Ele marca os múltiplos iterando `k += p`. A quantidade de múltiplos é regida por $\sum 1/p$. Para a roda 510510 e limite $10^9$, a soma dos inversos é minúscula ($\approx 0.09 N$). Ou seja, o SpokeBit faz muito menos iterações de escrita do que o total de candidatos.
2. **Fase de Contagem:** Ao invés de checar os sobreviventes 1 por 1, ele roda um `__builtin_popcountll` que processa **64 candidatos de uma única vez** (em 1 ciclo de clock de CPU).

**Conclusão Parcial:** O problema **não está na Teoria**. A Teoria da Cascata reduz enormemente as colisões e a complexidade matemática. O problema é que a implementação atual perde a vantagem da vetorização (processar 64 candidatos em 1 ciclo) por causa do loop escalar do Oráculo `T1[r]`.

## 2. A Solução: Vetorização do Oráculo CRT (Zero Misalignment)

Para destravar a classe assintótica da Cascata, precisamos aplicar a filtragem CRT não em variáveis escalares (`r = S % M`), mas em blocos brutos de memória (`uint64_t`), unindo a classe superior da matemática com o throughput de 64-bits da CPU.

### O Triunfo do Alinhamento Global
No catálogo de técnicas, a **H15 (Tile Pre-Sieve)** falhou no SpokeBit V8 porque o período de um intruso (ex: $19 \times 23 = 437$) não é múltiplo de 64, gerando cópias de bits desalinhadas.

Porém, na Nova Arquitetura, o Domínio Inteiro forma um bloco!
- Para a Roda 30030: O domínio tem $\phi(30030) = 5760$ bits.
- $5760 \div 64 = 90$ words (Exatos!).
- Todo domínio $k$ começa sempre no **bit 0 de um uint64_t**.

Se computarmos o Oráculo CRT (ex: primos 17, 19, 23, 29) como um **Bitmap de Padrão Global**, o período desse bitmap será $M_{CRT} \times \phi$.
- $M_{CRT} = 7429$ (para 17, 19, 23).
- Tamanho do Padrão: $7429 \times 90$ words $= 668.610$ words $\approx 5.3$ MB.

### O Novo Fluxo (V4)
Para qualquer domínio $k$:
1. `offset_crt = (k % 7429) * 90;`
2. Copiamos 90 words (720 bytes) usando `memcpy(&B_k, &CRT_PATTERN[offset_crt], 720)`. (Isto custa $\sim 10$ ns).
3. Adicionamos as "Dúvidas Invisíveis" crivando apenas primos $>23$ na faixa deslizante.
4. Contamos os primos do domínio processando 64 bits de vez com `popcount`.

Esta abordagem:
1. Elimina o loop iterativo escalar (1 bilhão de branches).
2. Transforma o Filtro CRT numa carga vetorial contínua na L3 Cache.
3. Permite competir ciclo a ciclo com o SpokeBit V8.
