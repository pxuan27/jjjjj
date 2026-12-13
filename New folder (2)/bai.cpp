#include <bits/stdc++.h>

using namespace std;
int n, a[105][105], kq;
bool ok;
string s ,res[105];
void Try(int i, int j)
{
    if (i == (n - 1) && j == (n - 1))
    {
        cout << s << " ";
        ok = 0;
        return;
    } 
    if (i < n - 1 && a[i+1][j] == 1)
    {
        s += "D";
        Try (i + 1, j);
        s.pop_back();
    }
    if (j < n - 1 && a[i][j + 1] == 1)
    {
        s += "R";
        Try ( i, j + 1);
        s.pop_back();
    }
}
int main() 
{
    int t;
    cin >> t;
    while (t--)
    {   
        kq = 0;
        ok = 1;
        cin >> n;
        for (int i = 0; i < n; i++)
        {
            for (int j = 0; j < n; j++)
            {
                cin >> a[i][j];
            }
            
        }
        if (a[0][0] == 1) Try(0, 0);
        if (ok) cout << "-1";
        cout << '\n';
    }
}