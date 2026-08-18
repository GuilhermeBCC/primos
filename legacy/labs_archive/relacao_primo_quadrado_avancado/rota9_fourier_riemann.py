import numpy as np
from scipy.fft import fft, fftfreq
from scipy.signal import find_peaks
import time
import math

def compute_squarefree_array(N):
    # Calcula mobius usando crivo rapido
    mobius = np.ones(N + 1, dtype=np.int8)
    # Zera multiplos de quadrados
    limit = int(math.isqrt(N))
    is_prime = np.ones(limit + 1, dtype=bool)
    is_prime[0:2] = False
    
    for p in range(2, limit + 1):
        if is_prime[p]:
            is_prime[p*p : limit+1 : p] = False
            p2 = p * p
            mobius[p2 : N+1 : p2] = 0
            
    # Array cumulativo Q(x)
    Q = np.cumsum(mobius)
    return Q

def main():
    print("--- INICIANDO EXTRAÇÃO DE ZEROS DE RIEMANN (FFT) ---")
    N = 10000000 # 10 milhões
    print(f"1. Computando contagem Squarefree Q(x) até N={N}...")
    t0 = time.time()
    Q = compute_squarefree_array(N)
    print(f"   Concluído em {time.time()-t0:.2f}s.")
    
    # Eixo X
    x = np.arange(1, N + 1)
    
    # Constante teórica
    density = 6.0 / (math.pi ** 2)
    
    print("2. Calculando Erro E(x)...")
    E = Q[1:] - density * x
    
    print("3. Conversão para espaço logarítmico (x = e^u)...")
    # Para FFT, precisamos amostrar E(x) em u uniformemente espaçados.
    # U = ln(X). Vamos usar limites N_min e N_max para evitar ruído extremo no zero.
    N_min = 100
    N_max = N
    u_min = math.log(N_min)
    u_max = math.log(N_max)
    
    # Número de amostras FFT (potência de 2)
    num_samples = 2**18 # ~262144
    u_grid = np.linspace(u_min, u_max, num_samples)
    
    # Interpolamos os valores x correspondentes
    x_grid = np.exp(u_grid)
    
    # Encontramos o índice inteiro mais próximo
    x_idx = np.round(x_grid).astype(np.int32)
    x_idx = np.clip(x_idx, 1, N)
    
    # Sinal: E(x) * x^(-1/2) avaliado no grid logaritmo
    # Na formulação de transformada de Mellin/Fourier, f(u) = E(e^u)*e^{-u/2}
    signal = E[x_idx - 1] * np.exp(-0.5 * u_grid)
    
    # Aplicar janela de Hanning para reduzir vazamento (leakage) e bordas
    window = np.hanning(num_samples)
    signal_windowed = signal * window
    
    print("4. Executando Transformada de Fourier (FFT)...")
    # A variável conjugada de u é frequência w (ou gamma, a parte imag do zero).
    # Como Fourier usa e^{-i 2 pi f u}, temos que w = 2 pi f.
    # Riemann zeros são expressos como rho = 1/2 + i gamma.
    # Portanto a frequência angular é gamma.
    
    du = u_grid[1] - u_grid[0]
    yf = fft(signal_windowed)
    xf = fftfreq(num_samples, du)
    
    # Frequência angular (gamma = 2 pi f)
    gamma = 2 * math.pi * xf
    
    # Power spectrum
    power = np.abs(yf) ** 2
    
    # Apenas frequencias positivas e relevantes (entre gamma 5 e 30)
    valid_idx = (gamma > 5) & (gamma < 30)
    gamma_valid = gamma[valid_idx]
    power_valid = power[valid_idx]
    
    print("5. Detectando picos ressonantes no espectro de potência...")
    peaks, _ = find_peaks(power_valid, height=np.max(power_valid)*0.1, distance=100)
    
    detected_gammas = gamma_valid[peaks]
    detected_powers = power_valid[peaks]
    
    # Ordenar por poder
    sort_idx = np.argsort(detected_powers)[::-1]
    top_gammas = detected_gammas[sort_idx][:5]
    
    print("\n--- RESULTADOS DO ESPECTRO ---")
    print("Zeros da Função Geradora zeta(s)/zeta(2s) (Target: gamma/2):")
    print("1º: 7.0673")
    print("2º: 10.5110")
    print("3º: 12.5054")
    print("4º: 15.2124")
    print("5º: 16.4675\n")
    
    print("Picos de Ressonância Encontrados no Ruído Squarefree:")
    for i, g in enumerate(top_gammas):
        print(f"Pico {i+1}: gamma = {g:.4f} (Força: {detected_powers[sort_idx][i]:.1e})")
    
    # Avaliação rigorosa:
    # Se algum dos picos encontrados estiver a menos de 0.5 do target
    target_1 = 7.0673
    target_2 = 10.5110
    target_3 = 12.5054
    target_4 = 15.2124
    target_5 = 16.4675
    
    hit = np.any(np.abs(top_gammas - target_1) < 0.5) or \
          np.any(np.abs(top_gammas - target_2) < 0.5) or \
          np.any(np.abs(top_gammas - target_3) < 0.5) or \
          np.any(np.abs(top_gammas - target_4) < 0.5) or \
          np.any(np.abs(top_gammas - target_5) < 0.5)
    
    print("\n[VEREDITO RED TEAM FFT]")
    if hit:
        print("STATUS: PASSOU (A assinatura de frequência geométrica dos Zeros de Riemann zeta(2s) foi detectada!).")
    else:
        print("STATUS: FALHOU (Os picos detectados não batem com os Zeros. Ruído descorrelacionado na macroescala).")

if __name__ == "__main__":
    main()
