import json, glob, os, re
d = os.path.dirname(os.path.abspath(__file__))
banks = {}
for f in sorted(glob.glob(os.path.join(d, 'data', 'de*.json'))):
    banks[re.search(r'de(\d+)', f).group(1)] = json.load(open(f, encoding='utf-8'))
open(os.path.join(d, 'data.js'), 'w', encoding='utf-8').write('const BANKS=' + json.dumps(banks, ensure_ascii=False) + ';')
print({k: len(v) for k, v in banks.items()})
