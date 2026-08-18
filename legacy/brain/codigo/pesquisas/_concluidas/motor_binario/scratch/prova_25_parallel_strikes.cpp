// FASE 25: PARALLEL STRIKES — Quebrar cadeia serial de dependencias
// O primesieve usa base+offset (8 strikes paralelos). O Motor V1 usa
// idx serial (cada strike depende do anterior). Aqui usamos prefix sums
// dos gaps para permitir que a CPU pipeline todos os 8 acessos.

#include <iostream>
#include <vector>
#include <cmath>
#include <chrono>
#include <cstdio>
#include <cstdint>
#include <array>
#include <algorithm>
#include <omp.h>
using namespace std;
typedef uint64_t u64; typedef uint32_t u32; typedef uint8_t u8;

const u64 WHEEL_P = 210ULL;
const u64 EXPECTED_RESIDUES = 48ULL;

u64 gcd(u64 a, u64 b) { while(b){u64 t=a%b;a=b;b=t;} return a; }

struct Wheel { vector<u32> residues; vector<int32_t> residue_to_index; };
Wheel build_wheel() {
    Wheel w; w.residue_to_index.assign(WHEEL_P,-1);
    for(u64 r=0;r<WHEEL_P;++r) if(gcd(r,WHEEL_P)==1){w.residue_to_index[r]=w.residues.size();w.residues.push_back(r);}
    return w;
}
inline void clear_bit(vector<u64>& words, u64 bi) { words[bi>>6]&=~(1ULL<<(bi&63)); }
u64 get_compressed_index(u64 n, const Wheel& w) { return (n/WHEEL_P)*EXPECTED_RESIDUES+w.residue_to_index[n%WHEEL_P]; }

struct PrimeState { u64 bit_index; u32 pattern_pos; u32 max_8_gaps; array<u32,56> gaps; };
struct LargePrimeInit { u64 p; u64 bit_index; u32 pattern_pos; };
struct SieveHit { u32 p_q; u32 bit_index; u32 next; u8 class_id; u8 pattern_pos; };
struct MaskPrime { u32 num_words; u32 current_word_idx; vector<u64> pattern; };

u32 global_base_gaps[EXPECTED_RESIDUES][EXPECTED_RESIDUES+8];
u32 global_q_mult[EXPECTED_RESIDUES+8];

void precompute_global_luts(const Wheel& wheel) {
    for(u32 c=0;c<EXPECTED_RESIDUES;++c){
        u64 cv=wheel.residues[c];
        for(u32 i=0;i<EXPECTED_RESIDUES;++i){
            u64 cr=cv*wheel.residues[i], nr=cv*wheel.residues[(i+1)%EXPECTED_RESIDUES];
            if(i==EXPECTED_RESIDUES-1) nr+=cv*WHEEL_P;
            global_base_gaps[c][i]=get_compressed_index(nr,wheel)-get_compressed_index(cr,wheel);
        }
        for(u32 i=0;i<8;++i) global_base_gaps[c][EXPECTED_RESIDUES+i]=global_base_gaps[c][i];
    }
    for(u32 i=0;i<EXPECTED_RESIDUES;++i){
        u64 rg=wheel.residues[(i+1)%EXPECTED_RESIDUES]-wheel.residues[i];
        if(i==EXPECTED_RESIDUES-1) rg=WHEEL_P+wheel.residues[0]-wheel.residues[EXPECTED_RESIDUES-1];
        global_q_mult[i]=EXPECTED_RESIDUES*rg;
    }
    for(u32 i=0;i<8;++i) global_q_mult[EXPECTED_RESIDUES+i]=global_q_mult[i];
}

struct ProfileData { double mask_time,medium_time,bucket_time,wall_time; u64 count; };

ProfileData count_primes(u64 limit, int num_threads, u64 bitmask_threshold, u64 bucket_threshold_val, bool use_parallel) {
    if(limit<2) return {0,0,0,0,0};
    omp_set_num_threads(num_threads);
    auto t_start=chrono::high_resolution_clock::now();
    Wheel wheel=build_wheel();
    precompute_global_luts(wheel);
    
    u64 sqrt_limit=sqrt(limit);
    vector<bool> is_prime(sqrt_limit+1,true); is_prime[0]=is_prime[1]=false;
    vector<u64> base_primes;
    for(u64 p=2;p<=sqrt_limit;++p){if(is_prime[p]){base_primes.push_back(p);for(u64 m=p*p;m<=sqrt_limit;m+=p)is_prime[m]=false;}}
    
    u64 optimal_cycles=5460, segment_bits_capacity=optimal_cycles*EXPECTED_RESIDUES;
    u64 total_count=0; int chunks=24;
    double gmt=0,gmm=0,gmb=0;
    
    #pragma omp parallel for reduction(+:total_count) schedule(dynamic,1)
    for(int ci=0;ci<chunks;++ci){
        u64 raw_low=(ci*limit)/chunks, raw_high=((ci+1)*limit)/chunks;
        u64 limit_low=(raw_low/WHEEL_P)*WHEEL_P;
        if(ci==0) limit_low=0;
        u64 limit_high=(raw_high/WHEEL_P)*WHEEL_P-1;
        if(ci==chunks-1) limit_high=limit;
        if(limit_low>=limit_high) continue;
        
        u64 range_limit=limit_high-limit_low;
        u64 total_cycles=(range_limit/WHEEL_P)+1;
        u64 num_segments=(total_cycles+optimal_cycles-1)/optimal_cycles;
        
        vector<MaskPrime> mask_primes;
        vector<PrimeState> medium_states;
        vector<LargePrimeInit> large_inits;
        
        for(u64 p:base_primes){
            if(p<=7) continue; if(p*p>limit_high) break;
            u64 start=p*p;
            if(start<limit_low){u64 rem=limit_low%p;start=limit_low+(rem==0?0:p-rem);}
            while(gcd(start,WHEEL_P)!=1) start+=p;
            u64 rel=start-limit_low, bi=get_compressed_index(rel,wheel);
            u64 sr=(start/p)%WHEEL_P; u32 pp=wheel.residue_to_index[sr];
            
            if(p>bucket_threshold_val){
                large_inits.push_back({p,bi,pp});
            } else if(p<=bitmask_threshold){
                u32 nw=3*p; u64 nb=nw*64;
                vector<u64> pat(nw,~0ULL);
                u64 idx=bi%nb; u32 pos=pp;
                vector<u32> lg(48);
                for(u32 j=0;j<EXPECTED_RESIDUES;++j){
                    u64 cr=p*wheel.residues[j],nr=p*wheel.residues[(j+1)%EXPECTED_RESIDUES];
                    if(j==EXPECTED_RESIDUES-1) nr+=p*WHEEL_P;
                    lg[j]=get_compressed_index(nr,wheel)-get_compressed_index(cr,wheel);
                }
                for(int s=0;s<192;++s){pat[idx>>6]&=~(1ULL<<(idx&63));idx+=lg[pos++];if(pos>=EXPECTED_RESIDUES)pos=0;if(idx>=nb)idx-=nb;}
                mask_primes.push_back({nw,0,move(pat)});
            } else {
                PrimeState ps; ps.bit_index=bi; ps.pattern_pos=pp;
                for(u32 j=0;j<EXPECTED_RESIDUES;++j){
                    u64 cr=p*wheel.residues[j],nr=p*wheel.residues[(j+1)%EXPECTED_RESIDUES];
                    if(j==EXPECTED_RESIDUES-1) nr+=p*WHEEL_P;
                    ps.gaps[j]=get_compressed_index(nr,wheel)-get_compressed_index(cr,wheel);
                }
                for(int j=0;j<8;++j) ps.gaps[EXPECTED_RESIDUES+j]=ps.gaps[j];
                u32 m8=0;
                for(int j=0;j<(int)EXPECTED_RESIDUES;++j){u32 s=0;for(int k=0;k<8;++k)s+=ps.gaps[j+k];if(s>m8)m8=s;}
                ps.max_8_gaps=m8;
                medium_states.push_back(ps);
            }
        }
        
        u32 nl=large_inits.size();
        vector<SieveHit> pool(nl);
        vector<u32> bh(num_segments,0xFFFFFFFF);
        for(u32 j=0;j<nl;++j){
            u64 bi=large_inits[j].bit_index; u32 is=bi/segment_bits_capacity;
            pool[j].p_q=large_inits[j].p/WHEEL_P;
            pool[j].class_id=wheel.residue_to_index[large_inits[j].p%WHEEL_P];
            pool[j].bit_index=bi%segment_bits_capacity;
            pool[j].pattern_pos=large_inits[j].pattern_pos;
            pool[j].next=0xFFFFFFFF;
            if(is<num_segments){pool[j].next=bh[is];bh[is]=j;}
        }
        
        u64 count=0;
        if(limit_low==0){for(u64 p:{2ULL,3ULL,5ULL,7ULL})if(p<=limit_high)count++;count+=mask_primes.size();}
        
        vector<u64> words;
        double lmt=0,lmm=0,lmb=0;
        
        for(u64 seg=0;seg<num_segments;++seg){
            u64 cs=seg*optimal_cycles, cis=min(optimal_cycles,total_cycles-cs);
            u64 csb=cis*EXPECTED_RESIDUES, wc=(csb+63)/64;
            words.assign(wc,~0ULL);
            if(csb&63) words.back()&=(1ULL<<(csb&63))-1;
            if(limit_low==0&&cs==0) clear_bit(words,0);
            u64 shr=(cs+cis)*WHEEL_P-1;
            if(shr>range_limit){u64 lc=cis-1,bb=lc*EXPECTED_RESIDUES,lcb=(cs+lc)*WHEEL_P;
                for(u32 ri=0;ri<EXPECTED_RESIDUES;++ri) if(lcb+wheel.residues[ri]>range_limit) clear_bit(words,bb+ri);}
            
            auto t1=chrono::high_resolution_clock::now();
            for(auto& mp:mask_primes){
                u32 wi=mp.current_word_idx,nw=mp.num_words; const u64* pat=mp.pattern.data();
                u64 w=0;
                if(wi!=0){u32 te=nw-wi,st=min((u64)te,wc);for(u32 ii=0;ii<st;++ii)words[w++]&=pat[wi++];if(wi==nw)wi=0;}
                while(w+nw<=wc){for(u32 ii=0;ii<nw;++ii)words[w+ii]&=pat[ii];w+=nw;}
                while(w<wc) words[w++]&=pat[wi++];
                mp.current_word_idx=wi;
            }
            
            auto t2=chrono::high_resolution_clock::now();
            
            if(use_parallel) {
                // PARALLEL STRIKES: base+offset addressing
                for(auto& ps:medium_states){
                    u64 idx=ps.bit_index; u32 pos=ps.pattern_pos;
                    const u32* gaps=ps.gaps.data();
                    
                    while(idx+ps.max_8_gaps<=csb){
                        // Compute prefix sums for 8 offsets
                        u32 o0=0;
                        u32 o1=gaps[pos];
                        u32 o2=o1+gaps[pos+1];
                        u32 o3=o2+gaps[pos+2];
                        u32 o4=o3+gaps[pos+3];
                        u32 o5=o4+gaps[pos+4];
                        u32 o6=o5+gaps[pos+5];
                        u32 o7=o6+gaps[pos+6];
                        u32 stride=o7+gaps[pos+7];
                        
                        // 8 independent memory operations!
                        u64 b=idx;
                        words[(b+o0)>>6]&=~(1ULL<<((b+o0)&63));
                        words[(b+o1)>>6]&=~(1ULL<<((b+o1)&63));
                        words[(b+o2)>>6]&=~(1ULL<<((b+o2)&63));
                        words[(b+o3)>>6]&=~(1ULL<<((b+o3)&63));
                        words[(b+o4)>>6]&=~(1ULL<<((b+o4)&63));
                        words[(b+o5)>>6]&=~(1ULL<<((b+o5)&63));
                        words[(b+o6)>>6]&=~(1ULL<<((b+o6)&63));
                        words[(b+o7)>>6]&=~(1ULL<<((b+o7)&63));
                        
                        idx=b+stride;
                        pos+=8;
                        if(pos>=EXPECTED_RESIDUES) pos-=EXPECTED_RESIDUES;
                    }
                    while(idx<csb){words[idx>>6]&=~(1ULL<<(idx&63));idx+=gaps[pos++];if(pos>=EXPECTED_RESIDUES)pos-=EXPECTED_RESIDUES;}
                    ps.bit_index=idx-csb; ps.pattern_pos=pos;
                }
            } else {
                // SERIAL STRIKES: original approach
                for(auto& ps:medium_states){
                    u64 idx=ps.bit_index; u32 pos=ps.pattern_pos;
                    const u32* gaps=ps.gaps.data();
                    while(idx+ps.max_8_gaps<=csb){
                        #pragma GCC unroll 8
                        for(int k=0;k<8;++k){words[idx>>6]&=~(1ULL<<(idx&63));idx+=gaps[pos++];}
                        if(pos>=EXPECTED_RESIDUES)pos-=EXPECTED_RESIDUES;
                    }
                    while(idx<csb){words[idx>>6]&=~(1ULL<<(idx&63));idx+=gaps[pos++];if(pos>=EXPECTED_RESIDUES)pos-=EXPECTED_RESIDUES;}
                    ps.bit_index=idx-csb; ps.pattern_pos=pos;
                }
            }
            
            auto t3=chrono::high_resolution_clock::now();
            
            u32 curr=bh[seg];
            while(curr!=0xFFFFFFFF){
                u32 nxt=pool[curr].next;
                u64 idx=pool[curr].bit_index; u8 pos=pool[curr].pattern_pos;
                u32 pq=pool[curr].p_q; u8 cid=pool[curr].class_id;
                while(idx<csb){words[idx>>6]&=~(1ULL<<(idx&63));idx+=pq*global_q_mult[pos]+global_base_gaps[cid][pos];pos++;if(pos==EXPECTED_RESIDUES)pos=0;}
                u64 ani=idx-csb; u32 ss=ani/segment_bits_capacity; u32 ns=seg+1+ss;
                if(ns<num_segments){pool[curr].bit_index=ani%segment_bits_capacity;pool[curr].pattern_pos=pos;pool[curr].next=bh[ns];bh[ns]=curr;}
                curr=nxt;
            }
            
            auto t4=chrono::high_resolution_clock::now();
            for(u64 w:words) count+=__builtin_popcountll(w);
            lmt+=chrono::duration<double>(t2-t1).count();
            lmm+=chrono::duration<double>(t3-t2).count();
            lmb+=chrono::duration<double>(t4-t3).count();
        }
        total_count+=count;
        #pragma omp atomic
        gmt+=lmt;
        #pragma omp atomic
        gmm+=lmm;
        #pragma omp atomic
        gmb+=lmb;
    }
    auto t_end=chrono::high_resolution_clock::now();
    return {gmt/num_threads,gmm/num_threads,gmb/num_threads,chrono::duration<double>(t_end-t_start).count(),total_count};
}

int main(){
    printf("=== FASE 25: PARALLEL vs SERIAL STRIKES ===\n\n");
    u64 limit=100000000000ULL;
    int threads=12;
    u64 bucket_thresh=5460*48/16; // seg/16
    
    printf("[SERIAL (baseline)]:\n");
    auto s=count_primes(limit,threads,113,bucket_thresh,false);
    printf("  Wall: %.4f | Med: %.4f | Buck: %.4f | Count: %llu %s\n\n",
           s.wall_time,s.medium_time,s.bucket_time,s.count,s.count==4118054813ULL?"OK":"FAIL");
    
    printf("[PARALLEL STRIKES]:\n");
    auto p=count_primes(limit,threads,113,bucket_thresh,true);
    printf("  Wall: %.4f | Med: %.4f | Buck: %.4f | Count: %llu %s\n\n",
           p.wall_time,p.medium_time,p.bucket_time,p.count,p.count==4118054813ULL?"OK":"FAIL");
    
    printf("Speedup Medium: %.3fx\n", s.medium_time/p.medium_time);
    printf("Speedup Wall:   %.3fx\n", s.wall_time/p.wall_time);
    return 0;
}
