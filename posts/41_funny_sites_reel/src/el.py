import sys,json,re,ssl,urllib.request
narr,out,vid=sys.argv[1],sys.argv[2],sys.argv[3]
ctx=ssl.create_default_context(cafile='/root/.ccr/ca-bundle.crt')
for line in open(narr,encoding='utf-8'):
  m=re.match(r'\((\d+)\)\s*(.*)',line.strip())
  if not m: continue
  i,t=m.groups()
  body=json.dumps({"text":t,"model_id":"eleven_multilingual_v2","voice_settings":{"stability":0.45,"similarity_boost":0.85,"style":0.35,"use_speaker_boost":True}}).encode()
  r=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{vid}?output_format=mp3_44100_128",data=body,headers={"xi-api-key":"proxy-injected","Content-Type":"application/json"})
  try:
    d=urllib.request.urlopen(r,context=ctx,timeout=120).read();open(f"{out}/n{i}.mp3","wb").write(d);print(i,len(d))
  except urllib.error.HTTPError as e: print(i,e.code,e.read()[:300]);break
