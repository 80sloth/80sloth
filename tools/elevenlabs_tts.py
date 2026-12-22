"""ElevenLabs TTS with my cloned voice.
usage: python3 elevenlabs_tts.py narr.txt outdir [voice_id]
narr.txt lines: "(0) 대사"  -> outdir/n0.mp3
Key: env ELEVENLABS_API_KEY (laptop) or cloud proxy injection (no env needed).
"""
import sys,json,re,os,ssl,urllib.request
narr,out=sys.argv[1],sys.argv[2]
vid=sys.argv[3] if len(sys.argv)>3 else "9zUZQviRQecTUuHPEmVT"
key=os.environ.get("ELEVENLABS_API_KEY","proxy-injected")
ca="/root/.ccr/ca-bundle.crt"
ctx=ssl.create_default_context(cafile=ca) if os.path.exists(ca) else ssl.create_default_context()
os.makedirs(out,exist_ok=True)
for line in open(narr,encoding="utf-8"):
  m=re.match(r"\((\d+)\)\s*(.*)",line.strip())
  if not m: continue
  i,t=m.groups()
  body=json.dumps({"text":t,"model_id":"eleven_multilingual_v2","voice_settings":{"stability":0.45,"similarity_boost":0.85,"style":0.35,"use_speaker_boost":True}}).encode()
  r=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{vid}?output_format=mp3_44100_128",data=body,headers={"xi-api-key":key,"Content-Type":"application/json"})
  try:
    d=urllib.request.urlopen(r,context=ctx,timeout=120).read();open(os.path.join(out,f"n{i}.mp3"),"wb").write(d);print(i,len(d))
  except urllib.error.HTTPError as e: print(i,e.code,e.read()[:300]);break
