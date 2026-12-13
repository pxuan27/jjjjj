#include <bits/stdc++.h>

using namespace std;
int res[105][105], deg[100];
int t, n, m, u, v; 
int main() {
    freopen("DT.INP", "r", stdin);
    freopen("DT.OUT", "w", stdout);
    cin >> t >> n >> m;
    for (int i = 1; i <= m; i++)
    {
            
            cin >> u >> v;
            deg[u]++;
            deg[v]++;
            res[u][i] = 1;
            res[v][i] = 1;
    }
    
    if (t == 1)
    {
        for (int i = 1; i <= n; i++)
        {
            cout << deg[i] << " ";
        }
    }
    if (t == 2)
    {
        cout << n << " " << m << "\n";
        for (int i = 1; i <= n; i++)
        {
            for (int j = 1; j <= m; j++)
            {
                
                cout << res[i][j] << " ";
            }
            cout << "\n";
        }    
        
    }

    return 0;
}