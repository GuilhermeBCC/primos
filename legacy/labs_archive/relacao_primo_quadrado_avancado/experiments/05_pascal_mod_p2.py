import numpy as np
import matplotlib.pyplot as plt
import os

def generate_pascal_mod(lines, modulo):
    T = np.zeros((lines, lines), dtype=np.int8)
    T[0, 0] = 1
    for i in range(1, lines):
        T[i, 0] = 1
        for j in range(1, i + 1):
            T[i, j] = (T[i-1, j-1] + T[i-1, j]) % modulo
    return T

def main():
    print("=== EXPERIMENT 05: PASCAL MODULO P2 ===")
    lines = 1000
    p = 2
    p2 = 4
    
    print("Generating Pascal modulo 2...")
    T_p = generate_pascal_mod(lines, p)
    print("Generating Pascal modulo 4...")
    T_p2 = generate_pascal_mod(lines, p2)
    
    act_p = np.count_nonzero(T_p)
    act_p2 = np.count_nonzero(T_p2)
    total = (lines * (lines + 1)) // 2
    
    print(f"Total entries: {total}")
    print(f"Modulo 2 (Lucas): {act_p} active nodes (Density: {act_p/total:.4f})")
    print(f"Modulo 4 (Kummer): {act_p2} active nodes (Density: {act_p2/total:.4f})")
    
    os.makedirs("../outputs/plots", exist_ok=True)
    os.makedirs("../outputs/csv", exist_ok=True)
    
    # Save CSV with densities
    csv_path = "../outputs/csv/pascal_mod_p2.csv"
    with open(csv_path, "w") as f:
        f.write("Modulo,Active_Nodes,Total_Nodes,Density\n")
        f.write(f"2,{act_p},{total},{act_p/total:.6f}\n")
        f.write(f"4,{act_p2},{total},{act_p2/total:.6f}\n")
    print(f"Saved CSV results to: {csv_path}")
    
    # Plot side-by-side comparison
    plt.style.use('dark_background')
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 6))
    
    ax1.set_facecolor('black')
    ax1.imshow(T_p > 0, cmap='inferno', interpolation='nearest')
    ax1.set_title('Classic Sierpinski: Pascal Modulo 2\n(Lucas Theorem: No carry in binary)')
    ax1.axis('off')
    
    ax2.set_facecolor('black')
    ax2.imshow(T_p2 > 0, cmap='inferno', interpolation='nearest')
    ax2.set_title('Quadratic Sierpinski: Pascal Modulo 4\n(Kummer Theorem: Carry <= 1 in binary)')
    ax2.axis('off')
    
    plot_path = "../outputs/plots/sierpinski_quadratico.png"
    plt.tight_layout()
    plt.savefig(plot_path, dpi=300, facecolor='black')
    plt.close()
    print(f"Saved plot to: {plot_path}")

if __name__ == "__main__":
    main()
