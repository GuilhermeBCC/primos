// FASE 25b: MOD 30 BYTE-ADDRESSABLE SIEVE
// Replica a tecnica exata do primesieve: sieve[i] &= CONST_MASK
#include <iostream>
#include <vector>
#include <cmath>
#include <chrono>
#include <cstdio>
#include <cstdint>
#include <algorithm>
#include <cstring>
#include <omp.h>
using namespace std;
typedef uint64_t u64; typedef uint32_t u32; typedef uint8_t u8;

// Mod 30 wheel: 8 residues per byte
const u8 BIT0=0xFE,BIT1=0xFD,BIT2=0xFB,BIT3=0xF7,BIT4=0xEF,BIT5=0xDF,BIT6=0xBF,BIT7=0x7F;
const int RESIDUES[8]={1,7,11,13,17,19,23,29};
int res_to_bit[30]; // residue -> bit index (0-7), -1 if not coprime

void init_mod30(){
    memset(res_to_bit,-1,sizeof(res_to_bit));
    for(int i=0;i<8;i++) res_to_bit[RESIDUES[i]]=i;
}

// Per-class wheel data from primesieve source (EratSmall.cpp)
// wheel_data[class_index][step] = {mask, multiplier, correction}
// step distance = sievingPrime * mult + corr
struct WheelEntry { u8 unsetBit; u8 mult; u8 corr; };
WheelEntry wheel_data[8][8];

void init_wheel_data(){
    // class 0: p%30==1 (RESIDUES[0]=1, ci=0)
    // From primesieve crossOff_31 (case 56-63)
    wheel_data[0][0]={BIT7,6,1}; wheel_data[0][1]={BIT0,4,0};
    wheel_data[0][2]={BIT1,2,0}; wheel_data[0][3]={BIT2,4,0};
    wheel_data[0][4]={BIT3,2,0}; wheel_data[0][5]={BIT4,4,0};
    wheel_data[0][6]={BIT5,6,0}; wheel_data[0][7]={BIT6,2,0};
    
    // class 1: p%30==7 (RESIDUES[1]=7, ci=1)
    // From primesieve crossOff_7 (case 0-7)
    wheel_data[1][0]={BIT0,6,1}; wheel_data[1][1]={BIT4,4,1};
    wheel_data[1][2]={BIT3,2,0}; wheel_data[1][3]={BIT7,4,1};
    wheel_data[1][4]={BIT6,2,1}; wheel_data[1][5]={BIT2,4,1};
    wheel_data[1][6]={BIT1,6,1}; wheel_data[1][7]={BIT5,2,1};
    
    // class 2: p%30==11 (RESIDUES[2]=11, ci=2)
    // From primesieve crossOff_11 (case 8-15)
    wheel_data[2][0]={BIT1,6,2}; wheel_data[2][1]={BIT3,4,1};
    wheel_data[2][2]={BIT7,2,1}; wheel_data[2][3]={BIT5,4,2};
    wheel_data[2][4]={BIT0,2,0}; wheel_data[2][5]={BIT6,4,2};
    wheel_data[2][6]={BIT2,6,2}; wheel_data[2][7]={BIT4,2,1};
    
    // class 3: p%30==13 (RESIDUES[3]=13, ci=3)
    // From primesieve crossOff_13 (case 16-23)
    wheel_data[3][0]={BIT2,6,2}; wheel_data[3][1]={BIT7,4,2};
    wheel_data[3][2]={BIT5,2,1}; wheel_data[3][3]={BIT4,4,2};
    wheel_data[3][4]={BIT1,2,1}; wheel_data[3][5]={BIT0,4,1};
    wheel_data[3][6]={BIT6,6,3}; wheel_data[3][7]={BIT3,2,1};
    
    // class 4: p%30==17 (RESIDUES[4]=17, ci=4)
    // From primesieve crossOff_17 (case 24-31)
    wheel_data[4][0]={BIT3,6,3}; wheel_data[4][1]={BIT6,4,3};
    wheel_data[4][2]={BIT0,2,1}; wheel_data[4][3]={BIT1,4,2};
    wheel_data[4][4]={BIT4,2,1}; wheel_data[4][5]={BIT5,4,2};
    wheel_data[4][6]={BIT7,6,4}; wheel_data[4][7]={BIT2,2,1};
    
    // class 5: p%30==19 (RESIDUES[5]=19, ci=5)
    // From primesieve crossOff_19 (case 32-39)
    wheel_data[5][0]={BIT4,6,4}; wheel_data[5][1]={BIT2,4,2};
    wheel_data[5][2]={BIT6,2,2}; wheel_data[5][3]={BIT0,4,2};
    wheel_data[5][4]={BIT5,2,1}; wheel_data[5][5]={BIT7,4,3};
    wheel_data[5][6]={BIT3,6,4}; wheel_data[5][7]={BIT1,2,1};
    
    // class 6: p%30==23 (RESIDUES[6]=23, ci=6)
    // From primesieve crossOff_23 (case 40-47)
    wheel_data[6][0]={BIT5,6,5}; wheel_data[6][1]={BIT1,4,3};
    wheel_data[6][2]={BIT2,2,1}; wheel_data[6][3]={BIT6,4,3};
    wheel_data[6][4]={BIT7,2,2}; wheel_data[6][5]={BIT3,4,3};
    wheel_data[6][6]={BIT4,6,5}; wheel_data[6][7]={BIT0,2,1};
    
    // class 7: p%30==29 (RESIDUES[7]=29, ci=7)
    // From primesieve crossOff_29 (case 48-55)
    wheel_data[7][0]={BIT6,6,6}; wheel_data[7][1]={BIT5,4,4};
    wheel_data[7][2]={BIT4,2,2}; wheel_data[7][3]={BIT3,4,4};
    wheel_data[7][4]={BIT2,2,2}; wheel_data[7][5]={BIT1,4,4};
    wheel_data[7][6]={BIT0,6,5}; wheel_data[7][7]={BIT7,2,2};
}

struct SievePrime {
    u32 sievingPrime; // p / 30
    u32 multipleIndex; // byte offset into sieve
    u8 wheelIndex; // 0-7: which step in the pattern
    u8 classIndex; // 0-7: which class (p%30)
};

const u32 SIEVE_SIZE = 32768; // 32KB = L1 cache
const u64 NUMBERS_PER_SEG = (u64)SIEVE_SIZE * 30;

u64 count_primes_mod30(u64 limit, int num_threads) {
    if(limit < 2) return 0;
    
    omp_set_num_threads(num_threads);
    auto t_start = chrono::high_resolution_clock::now();
    
    // Generate base primes up to sqrt(limit)
    u64 sqrt_limit = (u64)sqrt((double)limit);
    vector<bool> is_prime(sqrt_limit+1, true);
    is_prime[0]=is_prime[1]=false;
    vector<u64> base_primes;
    for(u64 p=2; p<=sqrt_limit; p++){
        if(is_prime[p]){
            base_primes.push_back(p);
            for(u64 m=p*p; m<=sqrt_limit; m+=p) is_prime[m]=false;
        }
    }
    
    u64 total_count = 0;
    int chunks = 24;
    
    #pragma omp parallel for reduction(+:total_count) schedule(dynamic,1)
    for(int ch=0; ch<chunks; ch++){
        u64 chunk_low = ((u64)ch * limit) / chunks;
        u64 chunk_high = ((u64)(ch+1) * limit) / chunks;
        
        // Align to 30-boundaries
        u64 seg_low_num = (chunk_low / 30) * 30;
        if(ch==0) seg_low_num = 0;
        u64 seg_high_num = chunk_high;
        if(ch==chunks-1) seg_high_num = limit;
        
        u64 range = seg_high_num - seg_low_num;
        u64 total_bytes = range / 30 + 1;
        u64 num_segments = (total_bytes + SIEVE_SIZE - 1) / SIEVE_SIZE;
        
        // Prepare sieving primes for this chunk
        vector<SievePrime> primes_by_class[8];
        
        for(u64 p : base_primes){
            if(p < 30) continue; // p=7..29 have sp=0, need bitmask treatment
            if(p*p > seg_high_num) break;
            
            int c = p % 30;
            int ci = res_to_bit[c];
            if(ci < 0) continue; // p divides 30, already handled
            
            u32 sp = p / 30;
            
            // Find first multiple of p >= seg_low_num that is coprime to 30
            u64 start = p * p;
            if(start < seg_low_num){
                u64 rem = seg_low_num % p;
                start = seg_low_num + (rem == 0 ? 0 : p - rem);
            }
            // Advance to next multiple coprime to 30
            while(start % 2 == 0 || start % 3 == 0 || start % 5 == 0) start += p;
            
            // Byte index relative to seg_low_num
            u64 relative = start - seg_low_num;
            u32 mi = (u32)(relative / 30);
            // Bit: which residue mod 30 does 'start' land on?
            int start_res = start % 30;
            int start_bit = res_to_bit[start_res];
            if(start_bit < 0) { /* should not happen */ continue; }
            
            // The wheel index for this class tells us WHERE in the 8-step cycle we are.
            // The orbit for class ci visits: c*1, c*7, c*11, c*13, c*17, c*19, c*23, c*29 mod 30
            // The cofactor of 'start' is start/p. cofactor % 30 tells us which RESIDUES[] entry it is.
            u64 cofactor = start / p;
            int cof_res = cofactor % 30;
            int cof_bit = res_to_bit[cof_res]; // position 0-7 in RESIDUES[]
            
            // The wheel index maps the cofactor to its position in the primesieve orbit.
            // We need to find: which wi gives wheel_data[ci][wi].unsetBit matching the 
            // bit that product p*cofactor lands on.
            // Product = p * cofactor. product % 30 = (c * cof_res) % 30.
            int product_res = (int)((u64)RESIDUES[ci] * cof_res % 30);
            int product_bit = res_to_bit[product_res];
            u8 expected_mask = ~(1u << product_bit) & 0xFF;
            
            // Find wi such that wheel_data[ci][wi].unsetBit == expected_mask
            int wi = -1;
            for(int j=0;j<8;j++){
                if(wheel_data[ci][j].unsetBit == expected_mask){
                    wi = j;
                    break;
                }
            }
            if(wi < 0) continue; // should not happen
            
            primes_by_class[ci].push_back({sp, mi, (u8)wi, (u8)ci});
        }
        
        u64 count = 0;
        
        // Count small primes in first chunk
        if(ch == 0){
            // 2, 3, 5 are excluded from the mod 30 wheel
            if(limit >= 2) count++;
            if(limit >= 3) count++;
            if(limit >= 5) count++;
        }
        
        u8 sieve[SIEVE_SIZE];
        
        for(u64 seg=0; seg<num_segments; seg++){
            u64 seg_start_byte = seg * SIEVE_SIZE;
            u64 seg_bytes = min((u64)SIEVE_SIZE, total_bytes - seg_start_byte);
            
            // Initialize sieve to all 1s
            memset(sieve, 0xFF, seg_bytes);
            if(seg_bytes < SIEVE_SIZE) memset(sieve+seg_bytes, 0, SIEVE_SIZE-seg_bytes);
            
            // Handle boundary: clear bits beyond limit
            u64 seg_start_num = seg_low_num + seg_start_byte * 30;
            u64 seg_end_num = seg_start_num + seg_bytes * 30 - 1;
            if(seg_end_num > seg_high_num){
                // Clear bits for numbers > seg_high_num
                for(u64 byte_idx = (seg_high_num - seg_start_num)/30; byte_idx < seg_bytes; byte_idx++){
                    u64 base_num = seg_start_num + byte_idx * 30;
                    for(int b=0; b<8; b++){
                        if(base_num + RESIDUES[b] > seg_high_num){
                            sieve[byte_idx] &= ~(1u << b);
                        }
                    }
                }
            }
            
            // Clear bit for 1 (not prime)
            if(seg_start_num == 0 && seg == 0){
                sieve[0] &= BIT0; // clear residue 1
            }
            
            // Pre-sieve small primes (7,11,13,17,19,23,29) directly
            u64 small_ps[] = {7,11,13,17,19,23,29};
            for(u64 sp : small_ps){
                if(sp > seg_high_num) continue;
                u64 start = sp * sp;
                if(start < seg_start_num){
                    u64 rem = seg_start_num % sp;
                    start = seg_start_num + (rem == 0 ? 0 : sp - rem);
                }
                for(u64 m = start; m <= seg_end_num && m < seg_start_num + seg_bytes*30; m += sp){
                    int r = m % 30;
                    int bit = res_to_bit[r];
                    if(bit >= 0){
                        u64 byte_idx = (m - seg_start_num) / 30;
                        if(byte_idx < seg_bytes){
                            sieve[byte_idx] &= ~(1u << bit);
                        }
                    }
                }
            }
            
            // Cross off multiples for each class
            for(int ci=0; ci<8; ci++){
                const WheelEntry* wh = wheel_data[ci];
                
                for(auto& sp_data : primes_by_class[ci]){
                    u32 sp = sp_data.sievingPrime;
                    u64 i = sp_data.multipleIndex;
                    int wi = sp_data.wheelIndex;
                    
                    // Main sieving loop with Duff's device
                    while(i < seg_bytes){
                        sieve[i] &= wh[wi].unsetBit;
                        i += (u64)sp * wh[wi].mult + wh[wi].corr;
                        wi = (wi + 1) & 7;
                    }
                    
                    // Save state for next segment
                    sp_data.multipleIndex = (u32)(i - seg_bytes);
                    sp_data.wheelIndex = wi;
                }
            }
            
            // Debug: print sieve for small limits
            if(limit <= 1000 && seg == 0){
                printf("  seg_bytes=%llu sieve:", (unsigned long long)seg_bytes);
                for(u64 b=0; b<min(seg_bytes,(u64)10); b++) printf(" %02X", sieve[b]);
                printf("\n");
            }
            
            // Popcount
            const u64* words = (const u64*)sieve;
            u64 nw = seg_bytes / 8;
            for(u64 w=0; w<nw; w++) count += __builtin_popcountll(words[w]);
            // Remaining bytes
            for(u64 b=nw*8; b<seg_bytes; b++) count += __builtin_popcount(sieve[b]);
        }
        
        total_count += count;
    }
    
    auto t_end = chrono::high_resolution_clock::now();
    double wall = chrono::duration<double>(t_end-t_start).count();
    
    printf("Count: "); cout << total_count; printf(" (expected 4118054813)\n");
    printf("Valid: %s\n", total_count==4118054813ULL ? "OK" : (total_count==78498?"OK-1M":(total_count==25?"OK-100":"FAIL")));
    printf("Wall:  %.4f s\n", wall);
    printf("Ratio vs primesieve (2.98s): %.2fx\n", wall/2.98);
    
    return total_count;
}

int main(){
    printf("=== FASE 25b: MOD 30 BYTE-ADDRESSABLE SIEVE ===\n\n");
    init_mod30();
    init_wheel_data();
    
    // Validate wheel data
    printf("Wheel data for class 7 (ci=1):\n");
    for(int j=0;j<8;j++){
        printf("  step %d: mask=0x%02X, mult=%d, corr=%d\n",
               j, wheel_data[1][j].unsetBit, wheel_data[1][j].mult, wheel_data[1][j].corr);
    }
    printf("\n");
    
    printf("[Single-threaded 100]\n");
    count_primes_mod30(100ULL, 1);
    printf("(expected: 25)\n\n");
    
    printf("[Single-threaded 1000]\n");
    count_primes_mod30(1000ULL, 1);
    printf("(expected: 168)\n\n");
    
    printf("[Single-threaded 10^6]\n");
    count_primes_mod30(1000000ULL, 1);
    printf("(expected: 78498)\n\n");
    
    return 0;
}
