# Guia Prático — Participar do Puzzle 135 HOJE

## Passo 1: Baixar o Collider

```powershell
# Acesse: https://github.com/hevnsnt/collider/releases
# Baixe o executável Windows mais recente (collider.exe)
# Ou clone e compile:
git clone https://github.com/hevnsnt/collider.git
cd collider
# Compilar com CUDA (requer CUDA Toolkit 12+)
```

## Passo 2: Rodar no Pool

```powershell
# Substitua <SEU_ENDERECO_BTC> pelo seu endereço Bitcoin de recebimento
./collider.exe --pool pool.collisionprotocol.com:17403 --worker <SEU_ENDERECO_BTC>
```

Isso vai:
- Conectar ao pool Collision Protocol
- Começar a computar DPs (Distinguished Points) na sua RTX 3050
- Submeter DPs ao servidor central
- Acumular créditos proporcionais ao trabalho

## Passo 3: Monitorar

- Site: https://collisionprotocol.com — ver status do pool e seu ranking
- O pool deduz 5% de fee se/quando o Puzzle for resolvido
- Prêmio: ~13.5 BTC × 95% = 12.825 BTC, dividido proporcionalmente

## Passo 4: Comparar V58 vs Collider

Enquanto o collider roda, vamos medir o throughput:

```
Collider esperado:  ~50M j/s (RTX 3050)
V58 esperado:       ~89M j/s (RTX 3050)
```

Se V58 for significativamente mais rápido, vale adaptar o DP export
para o formato do pool, ou criar um pool próprio.

## Estimativa de Ganhos (1 GPU)

| Cenário | Sua contribuição | Parcela do prêmio |
|---------|:---------------:|:-----------------:|
| Pool com 500 GPUs | 1/500 | ~$3K |
| Pool com 1000 GPUs | 1/1000 | ~$1.5K |
| Pool com 100 GPUs | 1/100 | ~$15K |

## Próximos Passos

1. **Rodar collider** na RTX 3050 (custo: $0, ganha créditos)
2. **Medir throughput** e comparar com V58
3. **Se V58 > collider**: adaptar para exportar DPs compatíveis
4. **Escalar**: adicionar mais GPUs (cloud ou próprias)
5. **Publicar papers**: usar como credencial para parcerias maiores
