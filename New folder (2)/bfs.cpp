#include <bits/stdc++.h>

using namespace std;
int t, n, u, v, visited[105], parent[105], c;
vector<vector<int>> ke(105);
void bfs(int u)
{
    queue<int> q;
    q.push(u);
    visited[u] = 1;
    while(!q.empty())
    {
        int v = q.front();
        q.pop();
        for ( int x : ke[v])
        {
            if (!visited[x])
            {
                visited[x] = 1;
                parent[x] = v;
                q.push(x);
            }
        }
    }
}
int main() 
{
    freopen("TK.INP", "r", stdin);
    freopen("TK.OUT", "w", stdout);
    cin >> t >> n >> u >> v;
    for (int i = 1; i <= n; i++)
    {
        for (int j = 1; j <= n; j++)
        {
            cin >> c;
            if (c) 
            {
                ke[i].push_back(j);
            }
        }
    }
    if (t == 1)
    {
        int dem = 0;
        for (int k : ke[u]) for (int x : ke[k]) if (x == v) dem++;
        cout << dem;
    }
    if (t == 2)
    {
        bfs(u);
        if (!visited[v]) cout << 0;
        else
        {
        vector<int> path;
        int cur = v;
        while (cur != u)
        {
            path.push_back(cur);
            cur = parent[cur];
        }
        path.push_back(u);
        reverse(path.begin(), path.end());
        for (int i : path)
        cout << i << " ";
        }
        
    }
} 