import matplotlib.pyplot as plt
import numpy as np
import os

# Configurações de estilo para publicação acadêmica
plt.rcParams.update({
    "text.usetex": False,
    "font.family": "serif",
    "font.serif": ["Times New Roman", "Computer Modern Roman", "DejaVu Serif"],
    "font.size": 12,
    "axes.labelsize": 14,
    "axes.titlesize": 14,
    "legend.fontsize": 12,
    "xtick.labelsize": 12,
    "ytick.labelsize": 12,
    "figure.dpi": 300,
    "axes.grid": True,
    "grid.alpha": 0.3,
    "grid.linestyle": "--"
})

output_dir = r"c:\Users\guilh\projects\javascript\primos\nova_pesquisa\artigos\figuras"
os.makedirs(output_dir, exist_ok=True)

# ---------------------------------------------------------
# Figura 1: Evolução de C_k vs k (Crescimento k log k)
# ---------------------------------------------------------
def fig_ck_growth():
    k_vals = np.array([2, 3, 4, 5, 6, 7, 8, 9])
    ck_vals = np.array([1.00, 2.76, 5.50, 5.74, 7.44, 7.57, 7.83, 9.84])
    
    k_log_k = k_vals * np.log(k_vals)
    coeffs = np.polyfit(k_log_k, ck_vals, 1)
    fit_vals = coeffs[0] * k_log_k + coeffs[1]
    
    plt.figure(figsize=(7, 5))
    plt.plot(k_vals, ck_vals, 'o-', color='#1f77b4', markersize=8, linewidth=2, label='Observado $C_k$')
    plt.plot(k_vals, fit_vals, '--', color='#d62728', linewidth=2, label=r'Fit: $\sim k \log k$')
    
    plt.xlabel('Ordem Primorial $k$')
    plt.ylabel('Concentração Máxima $C_k$')
    plt.title('Evolução da Concentração de Energia de Dirichlet')
    plt.legend()
    plt.tight_layout()
    plt.savefig(os.path.join(output_dir, 'fig1_ck_growth.pdf'))
    plt.savefig(os.path.join(output_dir, 'fig1_ck_growth.png'))
    plt.close()
    print("Gerada: fig1_ck_growth")

# ---------------------------------------------------------
# Figura 2: Validação do Teorema (rho previsto vs medido)
# ---------------------------------------------------------
def fig_rho_theorem():
    U_vals = np.array([10, 14, 20, 36, 50, 100])
    rho_medido = np.array([-0.8015, -0.7781, -0.7631, -0.6967, -0.6457, -0.4984])
    rho_previsto = np.array([-0.8005, -0.7771, -0.7621, -0.6954, -0.6443, -0.4966])
    
    plt.figure(figsize=(7, 5))
    plt.plot(U_vals, rho_medido, 's', color='#1f77b4', markersize=8, label=r'Medido empiricamente')
    plt.plot(U_vals, rho_previsto, '-', color='#d62728', linewidth=2, label=r'Teorema: $-1/\sqrt{r}$')
    
    for idx, (x, y1, y2) in enumerate(zip(U_vals, rho_medido, rho_previsto)):
        error = abs(y1 - y2)
        if idx % 2 == 0:
            plt.annotate(f"$\\Delta={error:.4f}$", (x, y1), textcoords="offset points", xytext=(0, -15), ha='center', fontsize=10)
    
    plt.xlabel('Parâmetro de Vaughan $U$')
    plt.ylabel('Correlação Espectral $\\rho$')
    plt.title('Identidade Algébrica: $\\rho < 0$ Estrutural ($N=50.000$)')
    plt.legend()
    plt.tight_layout()
    plt.savefig(os.path.join(output_dir, 'fig2_rho_theorem.pdf'))
    plt.savefig(os.path.join(output_dir, 'fig2_rho_theorem.png'))
    plt.close()
    print("Gerada: fig2_rho_theorem")

# ---------------------------------------------------------
# Figura 3: Distribuição Angular de Interferência (k=7)
# ---------------------------------------------------------
def fig_angular_dist():
    labels = ['150°-180°\n(Destrutivo)', '120°-150°', '90°-120°', '30°-90°', '0°-30°\n(Construtivo)']
    percentages = [44.5, 23.2, 12.4, 14.5, 5.4]
    
    colors = ['#8b0000', '#cd5c5c', '#f08080', '#87ceeb', '#1f77b4']
    
    plt.figure(figsize=(8, 5))
    bars = plt.bar(labels, percentages, color=colors, edgecolor='black', alpha=0.8)
    
    for bar in bars:
        height = bar.get_height()
        plt.text(bar.get_x() + bar.get_width()/2., height + 0.5,
                 f'{height:.1f}%', ha='center', va='bottom', fontsize=11, fontweight='bold')
    
    plt.ylabel('Frequência (%) dos Caracteres')
    plt.title(r'Distribuição Angular da Interferência Espectral ($P_7\#$)')
    plt.ylim(0, 50)
    plt.tight_layout()
    plt.savefig(os.path.join(output_dir, 'fig3_angular_dist.pdf'))
    plt.savefig(os.path.join(output_dir, 'fig3_angular_dist.png'))
    plt.close()
    print("Gerada: fig3_angular_dist")

# ---------------------------------------------------------
# Figura 4: RMSE do Termômetro M2
# ---------------------------------------------------------
def fig_m2_thermometer():
    decades = ['[10$^6$, 10$^7$]', '[10$^7$, 10$^8$]', '[10$^8$, 10$^9$]', '[10$^9$, 10$^{10}$]', '[10$^{10}$, 10$^{11}$]']
    m2_040 = [0.71, 1.52, 2.12, 3.80, 4.19]
    m2_050 = [0.037, 0.048, 0.042, 0.047, 0.033]
    m2_060 = [0.002, 0.002, 0.001, 0.001, 0.0001]
    
    x = np.arange(len(decades))
    
    plt.figure(figsize=(8, 5))
    plt.plot(x, m2_050, 'o-', color='#2ca02c', linewidth=2.5, markersize=8, label=r'$\theta=0.50$ (RH)')
    plt.plot(x, m2_040, 's--', color='#d62728', linewidth=2, markersize=6, alpha=0.7, label=r'$\theta=0.40$ (Diverge)')
    plt.plot(x, m2_060, '^--', color='#1f77b4', linewidth=2, markersize=6, alpha=0.7, label=r'$\theta=0.60$ (Colapsa)')
    
    plt.yscale('log')
    plt.xticks(x, decades)
    plt.xlabel('Janela de Medição (Escala $X$)')
    plt.ylabel('Momento $M_2(\\theta)$ [Escala Log]')
    plt.title('Estabilidade do Termômetro Espectral ao Longo de 5 Décadas')
    plt.legend()
    plt.grid(True, which="both", ls="--", alpha=0.2)
    plt.tight_layout()
    plt.savefig(os.path.join(output_dir, 'fig4_m2_thermometer.pdf'))
    plt.savefig(os.path.join(output_dir, 'fig4_m2_thermometer.png'))
    plt.close()
    print("Gerada: fig4_m2_thermometer")

if __name__ == "__main__":
    print("Iniciando geração de figuras de alta fidelidade...")
    fig_ck_growth()
    fig_rho_theorem()
    fig_angular_dist()
    fig_m2_thermometer()
    print("Concluído! Figuras salvas em:", output_dir)
