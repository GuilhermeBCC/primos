import math
import sys

def get_mobius_sieve(N):
    mu = [1] * (N + 1)
    primes = []
    is_prime = [True] * (N + 1)
    is_prime[0] = is_prime[1] = False

    for i in range(2, N + 1):
        if is_prime[i]:
            primes.append(i)
            for j in range(i, N + 1, i):
                mu[j] *= -1
            for j in range(i * i, N + 1, i * i):
                mu[j] = 0
        for j in range(i * 2, N + 1, i):
            is_prime[j] = False
            
    return mu

M = 60 # Grid de 60x60 = 3600
N = M * M
mu = get_mobius_sieve(N)

# Visualização de Arte ASCII
# Representação do fundo Squarefree vs Ruído Quadrático
# Ruído (múltiplos de p^2): '  ' (vazio)
# Squarefree com paridade par (+1): '██'
# Squarefree com paridade ímpar (-1): '░░'

art = ""
for row in range(M):
    line = ""
    for col in range(M):
        idx = row * M + col + 1
        if mu[idx] == 0:
            line += "  "  # O "Buraco" do crivo quadrático
        elif mu[idx] == 1:
            line += "██"
        else:
            line += "░░"
    art += line + "\n"

with open("fractal_squarefree.txt", "w", encoding="utf-8") as f:
    f.write("=== MAPA DA TOPOLOGIA SQUAREFREE ===\n")
    f.write("Mapeamento dos buracos quadráticos (vazio) e sobreviventes (blocos)\n\n")
    f.write(art)

# Contar estatísticas do bloco
total = N
zeros = sum(1 for x in mu[1:] if x == 0)
ones = sum(1 for x in mu[1:] if x == 1)
minus_ones = sum(1 for x in mu[1:] if x == -1)

print("Matriz Fractal Topológica gerada com sucesso e salva em fractal_squarefree.txt")
print(f"Estatísticas Visuais para os primeiros {N} inteiros:")
print(f" - Sobreviventes Squarefree (██ e ░░): {ones + minus_ones} ({((ones+minus_ones)/total)*100:.2f}%)")
print(f" - Buracos Quadráticos (  )        : {zeros} ({(zeros/total)*100:.2f}%)")
print(f" - Equilíbrio de Möbius (██ vs ░░) : {ones} pares vs {minus_ones} ímpares")
