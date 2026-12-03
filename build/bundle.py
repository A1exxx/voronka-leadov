# src/ -> dist/funnel.js; demo/ + dist -> index.html (показ: чат с ботом и воронка внутри Telegram)
import json
B='D:/funnel-mockup/'
rd=lambda p:open(B+p,encoding='utf-8').read()
js=rd('src/funnel.js');assert js.count("/*CSS*/''")==1
out=js.replace("/*CSS*/''",json.dumps(rd('src/funnel.css'),ensure_ascii=False))
open(B+'dist/funnel.js','w',encoding='utf-8').write(out)
sc=lambda t:'<script>\n'+t.replace('</script','<\\/script')+'\n</script>\n'
page='<meta charset="utf-8">\n<title>Воронка лидов</title>\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700&display=swap">\n<style>\n'+rd('demo/demo.css')+'</style>\n'+rd('demo/demo.html')+sc(rd('demo/pre.js'))+sc(out)+sc(rd('demo/demo.js'))
open(B+'index.html','w',encoding='utf-8').write(page)
open(B+'preview.html','w',encoding='utf-8').write('<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"></head><body>'+page+'</body></html>')
print(len(out)//1024,'KB')
