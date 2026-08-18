/**
 * CAPSTONE: Curvatura Medida em Grafos Densos G(30, 80%)
 * Verifica empiricamente que (f1*f2)/f_intersecao ~= k(k-1)/((k-2)(k-3))
 */
#include <iostream>
#include <cmath>
#include <cstdint>
#include <vector>
#include <iomanip>
#include <random>
#include <functional>
using namespace std;

const int MAX_V = 128;
uint64_t adj_b[MAX_V][2];
void clear_g(int V){for(int i=0;i<V;i++)adj_b[i][0]=adj_b[i][1]=0;}
void set_e(int u,int v){adj_b[u][v/64]|=(1ULL<<(v%64));adj_b[v][u/64]|=(1ULL<<(u%64));}
bool has_e(int u,int v){return(adj_b[u][v/64]&(1ULL<<(v%64)))!=0;}

void build_er(int V,double d,mt19937&gen){
    clear_g(V);
    uniform_real_distribution<>dist(0,1);
    for(int i=0;i<V;i++)for(int j=i+1;j<V;j++)if(dist(gen)<d)set_e(i,j);
}

long long count_k_through(int V,int k,vector<int>&must){
    vector<int>cands;
    for(int w=0;w<V;w++){
        bool skip=false;
        for(int m:must)if(w==m){skip=true;break;}
        if(skip)continue;
        bool ok=true;
        for(int m:must)if(!has_e(w,m)){ok=false;break;}
        if(ok)cands.push_back(w);
    }
    int need=k-(int)must.size();
    if(need<0)return 0;
    if(need==0)return 1;
    long long count=0;
    vector<int>chosen;
    function<void(int)>bt=[&](int start){
        if((int)chosen.size()==need){count++;return;}
        int rem=need-(int)chosen.size();
        for(int i=start;i<=(int)cands.size()-rem;i++){
            int w=cands[i];bool ok=true;
            for(int c:chosen)if(!has_e(w,c)){ok=false;break;}
            if(ok){chosen.push_back(w);bt(i+1);chosen.pop_back();}
        }
    };
    bt(0);
    return count;
}

long long count_total_k(int V,int k){
    long long total=0;
    for(int i=0;i<V;i++)for(int j=i+1;j<V;j++){
        if(!has_e(i,j))continue;
        vector<int>m={i,j};
        total+=count_k_through(V,k,m);
    }
    return total/(k*(k-1)/2);
}

int main(){
    cout<<"================================================================"<<endl;
    cout<<" CAPSTONE: Curvatura Medida em G(30, 80%)"<<endl;
    cout<<" Hipotese: curv_med ~= k(k-1)/((k-2)(k-3))"<<endl;
    cout<<"================================================================"<<endl;
    
    mt19937 gen(42);
    int V=30;
    build_er(V,0.80,gen);
    
    cout<<fixed<<setprecision(4)<<endl;
    
    for(int k=4;k<=6;k++){
        long long total=count_total_k(V,k);
        if(total==0){cout<<"k="<<k<<": 0 cliques, pulando"<<endl;continue;}
        
        double ct=(double)(k*(k-1))/((k-2)*(k-3));
        double sum_curv=0;int n_valid=0;
        
        for(int u1=0;u1<V&&n_valid<20;u1++)
        for(int v1=u1+1;v1<V&&n_valid<20;v1++){
            if(!has_e(u1,v1))continue;
            for(int u2=v1+1;u2<V&&n_valid<20;u2++)
            for(int v2=u2+1;v2<V&&n_valid<20;v2++){
                if(!has_e(u2,v2))continue;
                // Verificar base: u1-u2, u1-v2, v1-u2, v1-v2
                if(!has_e(u1,u2)||!has_e(u1,v2)||!has_e(v1,u2)||!has_e(v1,v2))continue;
                
                vector<int>m1={u1,v1},m2={u2,v2},m12={u1,v1,u2,v2};
                long long c1=count_k_through(V,k,m1);
                long long c2=count_k_through(V,k,m2);
                long long cb=count_k_through(V,k,m12);
                if(c1>0&&c2>0&&cb>0){
                    double f1=(double)c1/total,f2=(double)c2/total,fi=(double)cb/total;
                    double curv=(f1*f2)/fi;
                    sum_curv+=curv;n_valid++;
                }
            }
        }
        
        if(n_valid>0){
            double avg=sum_curv/n_valid;
            double erro=100.0*fabs(avg-ct)/ct;
            cout<<"k="<<k<<" | Total="<<total<<" | amostras="<<n_valid
                <<" | curv_medida="<<avg<<" | curv_teoria="<<ct
                <<" | erro="<<setprecision(1)<<erro<<"%"<<setprecision(4)<<endl;
        }
    }
    
    cout<<endl<<"================================================================"<<endl;
    cout<<" SE erro < 30%, a hipotese de curvatura unica esta validada."<<endl;
    cout<<"================================================================"<<endl;
    return 0;
}
