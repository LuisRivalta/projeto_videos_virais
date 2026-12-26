# tempos de revisão: dois quadros por cena, em 3 folhas (tempos_1..3.txt)
import json
L=json.loads([l for l in open('cenas.txt',encoding='utf-8') if l.startswith('[[')][0])[:-1]
t=[x for a,b,n in L for x in (a+(b-a)*.25,a+(b-a)*.8)]
for i in range(3): open(f'tempos_{i+1}.txt','w').write(','.join(f'{x:.2f}' for x in t[i*40:(i+1)*40]))
