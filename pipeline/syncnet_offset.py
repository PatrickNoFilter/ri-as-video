import os, glob, math, numpy as np, cv2, torch, python_speech_features
from scipy.io import wavfile
from syncnet_python import SyncNetModel, SyncNetInstance

OUT = os.environ.get("OUT", "work/syncnet_crops")
FPS = 25
VSHIFT = 250  # ±10 s search

images = [cv2.imread(f) for f in sorted(glob.glob(os.path.join(OUT, "*.jpg")))]
im = np.stack(images, axis=3)
im = np.expand_dims(im, axis=0)
im = np.transpose(im, (0, 3, 4, 1, 2))
imtv = torch.autograd.Variable(torch.from_numpy(im.astype(float)).float())

sr, audio = wavfile.read(os.path.join(OUT, "audio.wav"))
mfcc = zip(*python_speech_features.mfcc(audio, sr))
mfcc = np.stack([np.array(i) for i in mfcc])
cct = torch.autograd.Variable(torch.from_numpy(np.expand_dims(np.expand_dims(mfcc, 0), 0).astype(float)).float())

net = SyncNetModel()
inst = SyncNetInstance(net=net, device="cpu", dropout=0, num_layers_in_fc_layers=1024)
inst.loadParameters("work/weights/syncnet_v2.model")
inst.eval()

lastframe = min(len(images), math.floor(len(audio) / 640)) - 5
im_feat, cc_feat = [], []
for i in range(0, lastframe, 20):
    im_batch = [imtv[:, :, v:v+5, :, :] for v in range(i, min(lastframe, i+20))]
    cc_batch = [cct[:, :, :, v*4:v*4+20] for v in range(i, min(lastframe, i+20))]
    with torch.no_grad():
        im_feat.append(net.forward_lip(torch.cat(im_batch, 0)))
        cc_feat.append(net.forward_aud(torch.cat(cc_batch, 0)))
im_feat = torch.cat(im_feat, 0)
cc_feat = torch.cat(cc_feat, 0)
print("features", im_feat.shape, cc_feat.shape, flush=True)

D = torch.cdist(im_feat, cc_feat)  # [video, audio]
N, M = D.shape
scores = {}
for L in range(-VSHIFT, VSHIFT + 1):
    # audio index = video index - L
    if L >= 0:
        d = torch.diagonal(D, offset=-L)  # rows i, cols i-L
    else:
        d = torch.diagonal(D, offset=-L)
    scores[L] = float(d.mean())
best = min(scores, key=scores.get)
vals = np.array([scores[L] for L in range(-VSHIFT, VSHIFT+1)])
med = float(np.median(vals))
print(f"BEST lag {best} frames = {best/FPS:+.3f}s  dist {scores[best]:.3f}  conf(median-min) {med-scores[best]:.3f}")
order = sorted(scores, key=scores.get)[:10]
for L in order:
    print(f"  {L:+4d} frames {L/FPS:+6.2f}s dist {scores[L]:.3f}")
