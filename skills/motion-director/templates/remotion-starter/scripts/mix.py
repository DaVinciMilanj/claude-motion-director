"""Sound pass: voice + one SFX per picture event, ducked under speech, written as mix_raw.wav.

usage:  python scripts/mix.py cues.json voice.mp3 <duration_s> <sfx_dir>
        ffmpeg -i mix_raw.wav -af loudnorm=I=-15:TP=-1.5:LRA=11 -ar 48000 mix.wav
        ffmpeg -i out/silent.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart final.mp4

cues.json: [[time_s, "relative/file.ogg", gain_db, optional_max_seconds], ...]
Each effect's onset (first sample above 12% of its peak) lands one frame after `time_s`.
"""
import json, os, subprocess, sys
import numpy as np

SR = 48000

def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).reshape(-1, 2).astype(np.float32) / 32768

def onset(x):
    env = np.abs(x).max(axis=1)
    return int(np.argmax(env > env.max() * 0.12))

def main(cues_path, voice_path, dur, sfx_dir, fps=30):
    cues = json.load(open(cues_path, encoding='utf-8'))
    mix = np.zeros((int(SR * float(dur)), 2), np.float32)

    def place(x, start, gain_db):
        i0 = int(round(start * SR))
        if i0 < 0: x, i0 = x[-i0:], 0
        n = min(len(x), len(mix) - i0)
        if n > 0: mix[i0:i0 + n] += x[:n] * 10 ** (gain_db / 20)

    for c in cues:
        t, f, g = c[:3]
        x = load(os.path.join(sfx_dir, f))
        if len(c) > 3:
            x = x[:int(c[3] * SR)].copy(); fl = min(len(x), int(0.06 * SR)); x[-fl:] *= np.linspace(1, 0, fl)[:, None]
        place(x, t + 1 / fps - onset(x) / SR, g)

    voice = load(voice_path)
    venv = np.convolve(np.abs(voice).max(axis=1), np.ones(4800) / 4800, mode='same')
    duck = np.interp(np.clip(venv / 0.05, 0, 1), [0, 1], [1.0, 0.7]).astype(np.float32)
    n = min(len(duck), len(mix)); mix[:n] *= duck[:n, None]
    mix[:min(len(voice), len(mix))] += voice[:len(mix)]
    mix = np.clip(mix, -1, 1)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', '-', 'mix_raw.wav'], input=(mix * 32767).astype(np.int16).tobytes(), check=True)
    print('peak', float(np.abs(mix).max()))

if __name__ == '__main__':
    main(*sys.argv[1:5])
