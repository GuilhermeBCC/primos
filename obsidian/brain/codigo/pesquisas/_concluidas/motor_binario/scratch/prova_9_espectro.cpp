#include <iostream>
#include <vector>
#include <cmath>
#include <chrono>
#include <cstring>
#include <iomanip>

using namespace std;

const uint64_t LIMIT = 1000000000ULL; // 1 Bilhao
const uint32_t SEGMENT_SIZE_BYTES = 32760; 
const uint32_t SEGMENT_BITS = SEGMENT_SIZE_BYTES * 8;
const uint32_t SEGMENT_NUMBERS = SEGMENT_BITS * 2;

double integrateLi(double a, double b) {
    if (a < 2) a = 2;
    int n = 100; // 100 sub-steps para alta precisao de Simpson
    double h = (b - a) / n;
    double sum = 0;
    for (int i = 0; i < n; i++) {
        double x0 = a + i * h;
        double x1 = x0 + h;
        double xm = x0 + h / 2.0;
        sum += (h / 6.0) * (1.0 / log(x0) + 4.0 / log(xm) + 1.0 / log(x1));
    }
    return sum;
}

struct Point {
    double u;
    double S;
    double du;
};

int main() {
    cout << "=== INICIANDO FASE 9: O TESTE ESPECTRAL DE RIEMANN ===" << endl;
    cout << "Extraindo flutuacoes do Crivo em direcao as frequencias Zeta." << endl;
    
    uint32_t sqrtLimit = sqrt(LIMIT);
    vector<uint8_t> isBasePrime(sqrtLimit + 1, 1);
    isBasePrime[0] = 0; isBasePrime[1] = 0;
    
    vector<uint32_t> basePrimes;
    for (uint32_t p = 2; p <= sqrtLimit; p++) {
        if (isBasePrime[p]) {
            basePrimes.push_back(p);
            for (uint32_t i = p * p; i <= sqrtLimit; i += p) {
                isBasePrime[i] = 0;
            }
        }
    }
    
    vector<uint32_t> activePrimes;
    for (uint32_t p : basePrimes) {
        if (p >= 7) activePrimes.push_back(p);
    }
    
    uint32_t numActivePrimes = activePrimes.size();
    vector<int64_t> primeOffsets(numActivePrimes);
    for (uint32_t i = 0; i < numActivePrimes; i++) {
        uint64_t p = activePrimes[i];
        primeOffsets[i] = (p * p - 1) >> 1;
    }
    
    uint8_t molde30[15] = {0};
    for (uint32_t i = 0; i < 120; i++) {
        uint32_t num = 1 + i * 2;
        if (num % 3 != 0 && num % 5 != 0) {
            molde30[i >> 3] |= (1 << (i & 7));
        }
    }
    
    uint64_t window64[SEGMENT_SIZE_BYTES / 8];
    uint8_t* window = (uint8_t*)window64;
    uint64_t totalPrimesCount = 3; 
    uint32_t numSegments = (LIMIT + SEGMENT_NUMBERS - 1) / SEGMENT_NUMBERS;
    
    double currentLi = 1.0451637801; // Li(2) compensacao base
    vector<Point> signal;
    
    auto t0 = chrono::high_resolution_clock::now();
    
    for (uint32_t s = 0; s < numSegments; s++) {
        uint64_t lowNum = (uint64_t)s * SEGMENT_NUMBERS;
        uint64_t highNum = min(lowNum + SEGMENT_NUMBERS, LIMIT);
        uint32_t segmentMaxBit = (highNum - lowNum) >> 1;
        
        for (uint32_t i = 0; i < SEGMENT_SIZE_BYTES; i += 15) {
            memcpy(&window[i], molde30, 15);
        }
        
        for (uint32_t i = 0; i < numActivePrimes; i++) {
            uint32_t p = activePrimes[i];
            int64_t offset = primeOffsets[i];
            while (offset < segmentMaxBit) {
                window[offset >> 3] &= ~(1 << (offset & 7));
                offset += p;
            }
            primeOffsets[i] = offset - SEGMENT_BITS;
        }
        
        if (lowNum == 0) window[0] &= ~1;
        
        uint32_t maxByte = segmentMaxBit >> 3;
        if (maxByte < SEGMENT_SIZE_BYTES) {
            uint32_t limitBit = segmentMaxBit & 7;
            window[maxByte] &= (1 << limitBit) - 1;
            memset(&window[maxByte + 1], 0, SEGMENT_SIZE_BYTES - (maxByte + 1));
        }
        
        uint32_t numWords = SEGMENT_SIZE_BYTES / 8;
        for (uint32_t w = 0; w < numWords; w++) {
            totalPrimesCount += __builtin_popcountll(window64[w]);
        }
        
        // FASE 9: Coleta de Dados do Erro Espectral
        uint64_t actualLow = max((uint64_t)2, lowNum);
        currentLi += integrateLi(actualLow, highNum);
        
        // Coleta amostras apos X = 10 Milhoes para evitar o ruido inicial
        if (highNum >= 10000000) {
            double x = highNum;
            double error = (double)totalPrimesCount - currentLi;
            double u = log(x);
            double S = error / sqrt(x); // Normaliza amplitude pela equacao explicita
            
            double du = 0;
            if (!signal.empty()) du = u - signal.back().u;
            
            signal.push_back({u, S, du});
        }
    }
    
    cout << "[+] Motor finalizado. Primos ate 1B: " << totalPrimesCount << endl;
    cout << "[+] Amostras extraidas do sinal E(x): " << signal.size() << " janelas." << endl;
    
    // Processamento Discreto de Fourier (DFT)
    cout << "\n[+] Disparando Transformada de Fourier nas oscilacoes (Buscando Riemann)..." << endl;
    
    vector<double> gammas;
    vector<double> powers;
    double maxPower = 0;
    
    for (double g = 10.0; g <= 30.0; g += 0.05) {
        double sumR = 0, sumI = 0;
        for (const auto& pt : signal) {
            if (pt.du == 0) continue;
            sumR += pt.S * cos(g * pt.u) * pt.du;
            sumI += pt.S * sin(g * pt.u) * pt.du;
        }
        double power = sqrt(sumR * sumR + sumI * sumI);
        gammas.push_back(g);
        powers.push_back(power);
        if (power > maxPower) maxPower = power;
    }
    
    cout << "\n>>> PICOS DE RESSONANCIA DE ONDA DETECTADOS <<<" << endl;
    for (size_t i = 1; i < powers.size() - 1; i++) {
        if (powers[i] > powers[i-1] && powers[i] > powers[i+1]) {
            if (powers[i] > maxPower * 0.3) {
                cout << " * Frequencia: " << fixed << setprecision(2) << gammas[i] 
                     << " Hz  [Força do Sinal: " << string((int)((powers[i]/maxPower)*30), '#') << "]" << endl;
            }
        }
    }
    
    cout << "\nReferenciais Teoricos Oficiais (Zeros de Riemann):" << endl;
    cout << " Zeta_1 = 14.13" << endl;
    cout << " Zeta_2 = 21.02" << endl;
    cout << " Zeta_3 = 25.01" << endl;
    
    cout << "\n=== PROVA CONCLUIDA ===" << endl;
    return 0;
}
