import json, numpy as np, cv2, torch, clip
from PIL import Image
from torch import nn
from skimage.metrics import structural_similarity as ssim

DARK = "out/remotion-scene1.mp4"
LIGHT = "out/remotion-scene1-light.mp4"
N = 12

def frames(path, n):
    cap = cv2.VideoCapture(path)
    total = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    out = []
    for i in range(n):
        cap.set(cv2.CAP_PROP_POS_FRAMES, int((i + 0.5) * total / n))
        ok, fr = cap.read()
        if ok: out.append(cv2.cvtColor(fr, cv2.COLOR_BGR2RGB))
    cap.release()
    return out

class MLP(nn.Module):
    def __init__(self):
        super().__init__()
        self.layers = nn.Sequential(
            nn.Linear(768, 1024), nn.Dropout(0.2),
            nn.Linear(1024, 128), nn.Dropout(0.2),
            nn.Linear(128, 64), nn.Dropout(0.1),
            nn.Linear(64, 16), nn.Linear(16, 1))
    def forward(self, x): return self.layers(x)

model, preprocess = clip.load("ViT-L/14", device="cpu", download_root="work/models/clip")
model.eval()
head = MLP(); head.load_state_dict(torch.load("work/models/aesthetic.pth", map_location="cpu")); head.eval()

dark = frames(DARK, N); light = frames(LIGHT, N)

def colorfulness(img):
    r, g, b = img[:, :, 0].astype(float), img[:, :, 1].astype(float), img[:, :, 2].astype(float)
    rg = np.abs(r - g); yb = np.abs(0.5 * (r + g) - b)
    return float(np.sqrt(rg.std() ** 2 + yb.std() ** 2) + 0.3 * np.sqrt(rg.mean() ** 2 + yb.mean() ** 2))

rows = []
with torch.no_grad():
    for i, (d, l) in enumerate(zip(dark, light)):
        x = preprocess(Image.fromarray(d)).unsqueeze(0)
        feat = model.encode_image(x).float(); feat = feat / feat.norm(dim=-1, keepdim=True)
        score = float(head(feat).squeeze())
        gray = cv2.cvtColor(d, cv2.COLOR_RGB2GRAY)
        s = ssim(cv2.cvtColor(d, cv2.COLOR_RGB2GRAY), cv2.cvtColor(l, cv2.COLOR_RGB2GRAY), data_range=255)
        rows.append({"i": i, "aesthetic": round(score, 2), "ssim_dark_vs_light": round(float(s), 3),
                     "sharpness": round(float(cv2.Laplacian(gray, cv2.CV_64F).var()), 1),
                     "contrast": round(float(gray.std()), 1), "brightness": round(float(gray.mean()), 1),
                     "colorfulness": round(colorfulness(d), 1)})

print(f"{'#':>2} {'aesth':>6} {'SSIM d/l':>8} {'sharp':>8} {'contr':>6} {'bright':>6} {'color':>6}")
for r in rows:
    print(f"{r['i']:>2} {r['aesthetic']:>6} {r['ssim_dark_vs_light']:>8} {r['sharpness']:>8} {r['contrast']:>6} {r['brightness']:>6} {r['colorfulness']:>6}")
aes = [r["aesthetic"] for r in rows]
print(f"\nAesthetic mean {np.mean(aes):.2f}  min {min(aes):.2f}  max {max(aes):.2f}  (1-10, >=5.5 fair, >=6.5 high)")
print(f"SSIM dark vs light mean {np.mean([r['ssim_dark_vs_light'] for r in rows]):.3f} (1 = identical style)")
json.dump(rows, open("work/visual_eval.json", "w"), indent=1)
