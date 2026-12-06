# Builds the soundtrack: voiceover + one sound effect per on-screen action.
# Each effect is placed so its onset lands one frame after the picture event.
import subprocess, os, numpy as np

SR = 48000
DUR = 53.6
SFX = os.path.expanduser('~/.claude/skills/sound-effects/sfx')

def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).reshape(-1, 2).astype(np.float32) / 32768

def onset(x):
    env = np.abs(x).max(axis=1)
    thr = env.max() * 0.12
    return int(np.argmax(env > thr))

CUES = [  # (time of picture event, file, gain dB[, max seconds])
    (0.05, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -22),
    (2.32, 'whoosh/fs-683101-quick-woosh.ogg', -18),
    (2.62, 'ui-blip/kenney-digital-pepsound1.ogg', -26),
    (3.62, 'tick/fs384187.ogg', -25), (3.84, 'tick/fs528561.ogg', -25), (4.06, 'tick/fs721514.ogg', -25), (4.28, 'tick/fs384187.ogg', -26), (4.50, 'tick/fs528561.ogg', -26),
    (5.57, 'whoosh/fs-169867-swoosh.ogg', -19),
    (7.02, 'pop/kenney-interface-pluck-001.ogg', -18),
    (7.55, 'transition/fs-786514-swoosh-v2.ogg', -22),
    (8.25, 'glitch/kenney-interface-glitch-002.ogg', -18),
    (9.60, 'impact/fs-222517-dramatic-hit.ogg', -13),
    (16.95, 'impact/kenney-impact-impactsoft-heavy-000.ogg', -15),
    (18.15, 'pop/kenney-interface-drop-001.ogg', -21), (18.45, 'pop/kenney-interface-drop-002.ogg', -22), (18.75, 'pop/kenney-interface-drop-003.ogg', -23),
    (19.07, 'transition/fs-683096-woosh.ogg', -17),
    (19.35, 'riser/fs-174363-rewind.ogg', -21),
    (20.12, 'whoosh/fs-264777-swoosh.ogg', -18),
    (20.97, 'typing/fs-416777-digital-typing-wav.ogg', -24, 0.45),
    (21.60, 'click/kenney-interface-select-001.ogg', -17),
    (21.66, 'transition/fs-850347-swipe-various.ogg', -19),
    (22.09, 'pop/fs-824189-pop-in-sfx.ogg', -20),
    (23.55, 'transition/fs-702773-swipe-wav.ogg', -19),
    (23.60, 'pop/kenney-interface-pluck-002.ogg', -24), (24.50, 'pop/kenney-interface-pluck-002.ogg', -24), (25.05, 'pop/kenney-interface-pluck-002.ogg', -24),
    (26.45, 'click/kenney-interface-select-001.ogg', -21), (26.55, 'click/kenney-interface-select-002.ogg', -21), (26.65, 'click/kenney-interface-select-003.ogg', -21),
    (27.30, 'transition/fs-702773-swipe-wav.ogg', -19),
    (28.18, 'pop/fs-447910-plop.ogg', -16), (28.48, 'pop/fs-447910-plop.ogg', -18), (28.78, 'pop/fs-447910-plop.ogg', -19),
    (29.22, 'ding/kenney-interface-glass-001.ogg', -23),
    (29.95, 'impact/kenney-impact-impactsoft-heavy-000.ogg', -18),
    (30.22, 'whoosh/fs-683101-quick-woosh.ogg', -19),
    (31.40, 'glitch/kenney-interface-glitch-002.ogg', -16),
    (32.30, 'click/kenney-interface-toggle-001.ogg', -18),
    (32.95, 'click/kenney-interface-select-001.ogg', -21), (33.95, 'click/kenney-interface-select-002.ogg', -21), (34.35, 'click/kenney-interface-select-003.ogg', -21),
    (34.42, 'pop/kenney-interface-drop-002.ogg', -22),
    (35.35, 'transition/fs-683096-woosh.ogg', -18),
    (36.72, 'ding/fs-349504-triangle-open-04.ogg', -21),
    (36.80, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -19),
    (38.40, 'whoosh/fs-169867-swoosh.ogg', -24),
    (38.62, 'ding/kenney-interface-glass-002.ogg', -25),
    (42.60, 'transition/fs-786514-swoosh-v2.ogg', -20),
    (43.95, 'pop/kenney-interface-pluck-002.ogg', -24),
    (47.55, 'ding/kenney-interface-glass-002.ogg', -25),
    (48.90, 'whoosh/fs-264777-swoosh.ogg', -23),
    (49.85, 'impact/fs-177242-cinematic-impact.ogg', -15),
    (51.40, 'pop/kenney-interface-drop-001.ogg', -23),
]
RISER = ('riser/fs-685256-riser-sound-effect-short-wav.ogg', 49.85, -19)

mix = np.zeros((int(SR * DUR), 2), np.float32)
def place(x, start, gain_db):
    g = 10 ** (gain_db / 20)
    i0 = int(round(start * SR))
    if i0 < 0: x, i0 = x[-i0:], 0
    n = min(len(x), len(mix) - i0)
    mix[i0:i0 + n] += x[:n] * g

for c in CUES:
    t, f, g = c[:3]
    x = load(os.path.join(SFX, f))
    if len(c) > 3:
        n_ = int(c[3] * SR); x = x[:n_].copy(); fl = min(len(x), int(0.06 * SR)); x[-fl:] *= np.linspace(1, 0, fl)[:, None]
    place(x, t + 1 / 30 - onset(x) / SR, g)
r = load(os.path.join(SFX, RISER[0]))
env = np.abs(r).max(axis=1); peak = int(np.argmax(env))
place(r, RISER[1] - peak / SR, RISER[2])

# duck effects slightly under speech
voice = load('public/voice.mp3')
venv = np.convolve(np.abs(voice).max(axis=1), np.ones(4800) / 4800, mode='same')
duck = np.interp(np.clip(venv / 0.05, 0, 1), [0, 1], [1.0, 0.7]).astype(np.float32)
n = min(len(duck), len(mix)); mix[:n] *= duck[:n, None]
mix[:len(voice)] += voice[:len(mix)]

mix = np.clip(mix, -1, 1)
pcm = (mix * 32767).astype(np.int16).tobytes()
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', '-', 'mix_raw.wav'], input=pcm, check=True)
print('peak', float(np.abs(mix).max()))
