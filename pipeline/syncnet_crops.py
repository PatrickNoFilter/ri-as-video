import os, subprocess, numpy as np, cv2
import mediapipe as mp
from mediapipe.tasks import python as mp_python
from mediapipe.tasks.python import vision
from scipy import signal
from syncnet_python import SyncNetModel, SyncNetInstance

START = float(os.environ.get("START", "0"))
DUR = float(os.environ.get("DUR", "45"))
FPS = 25
W, H = 960, 540
OUT = os.environ.get("OUT", "work/syncnet_crops")
os.makedirs(OUT, exist_ok=True)
for f in os.listdir(OUT):
    os.remove(os.path.join(OUT, f))

def frames(start, dur):
    cmd = ["ffmpeg", "-v", "error", "-ss", f"{start}", "-t", f"{dur}", "-i", "assets/webcam.mkv",
           "-vf", f"fps={FPS},scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE, bufsize=10**8)
    while True:
        buf = p.stdout.read(W * H * 3)
        if len(buf) < W * H * 3:
            break
        yield np.frombuffer(buf, np.uint8).reshape(H, W, 3)
    p.wait()

opts = vision.FaceLandmarkerOptions(
    base_options=mp_python.BaseOptions(model_asset_path="work/models/face_landmarker.task"),
    running_mode=vision.RunningMode.VIDEO, num_faces=1,
    min_face_detection_confidence=0.4, min_face_presence_confidence=0.4, min_tracking_confidence=0.4)
lmk = vision.FaceLandmarker.create_from_options(opts)

boxes = []
i = 0
for fr in frames(START, DUR):
    res = lmk.detect_for_video(mp.Image(image_format=mp.ImageFormat.SRGB, data=fr), int(i * 1000 / FPS))
    if res.face_landmarks:
        lm = res.face_landmarks[0]
        xs = [p.x * W for p in lm]; ys = [p.y * H for p in lm]
        boxes.append([min(xs), min(ys), max(xs), max(ys)])
    else:
        boxes.append(boxes[-1] if boxes else [W*0.25, H*0.15, W*0.75, H*0.85])
    i += 1
lmk.close()
print("landmarks", i, flush=True)

b = np.array(boxes, np.float32)
s = np.maximum(b[:, 2] - b[:, 0], b[:, 3] - b[:, 1]) / 2
x = (b[:, 0] + b[:, 2]) / 2
y = (b[:, 1] + b[:, 3]) / 2
s, x, y = (signal.medfilt(v, 13) for v in (s, x, y))

i = 0
for fr in frames(START, DUR):
    if i >= len(s): break
    bs = s[i]; pad = int(bs * 1.8)
    img = cv2.copyMakeBorder(fr, pad, pad, pad, pad, cv2.BORDER_CONSTANT, value=(110, 110, 110))
    my, mx = y[i] + pad, x[i] + pad
    y1, y2 = int(my - bs), int(my + bs * 1.8)
    x1, x2 = int(mx - bs * 1.4), int(mx + bs * 1.4)
    crop = cv2.resize(img[y1:y2, x1:x2], (224, 224))
    cv2.imwrite(os.path.join(OUT, f"{i+1:06d}.jpg"), crop, [cv2.IMWRITE_JPEG_QUALITY, 92])
    i += 1
print("crops", i, flush=True)

subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", f"{START}", "-t", f"{DUR}", "-i", "assets/narration.wav",
                "-ac", "1", "-ar", "16000", "-acodec", "pcm_s16le", os.path.join(OUT, "audio.wav")], check=True)

if os.environ.get("RUN_EVAL") != "1":
    raise SystemExit(0)
net = SyncNetModel()
inst = SyncNetInstance(net=net, device="cpu", dropout=0, num_layers_in_fc_layers=1024)
inst.loadParameters("work/weights/syncnet_v2.model")
class Opt:
    tmp_dir = OUT
    batch_size = 20
    vshift = 10
off, conf, dist = inst.evaluate(opt=Opt())
print(f"OFFSET_FRAMES {off}  OFFSET_SEC {off/FPS:+.3f}  CONF {conf:.3f}  DIST {dist:.3f}")
