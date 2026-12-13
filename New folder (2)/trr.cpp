#include <bits/stdc++.h>

using namespace std;
int t, n, m, u, degn[105], deg[105], res[105][10005];

int main() 
{
    freopen("DT.INP", "r", stdin);
    freopen("DT.OUT", "w", stdout);
    cin >> t >> n;
    for (int i = 1; i <= n; i++)
    {
        for (int j = 1; j <= n; j++)
        {
            cin >> u;
            if (u == 1) 
            {
                deg[i]++;
                degn[j]++;
                m++;
                res[i][m] = 1;
                res[j][m] = -1;
            }
        }
    }
    if (t == 1)
    {
        for (int i = 1; i <= n; i++)
        {
            cout << degn[i] << " " << deg[i] << "\n";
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