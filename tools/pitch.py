"""Measures how the voice rises and falls in the recordings behind the plain/puffed/tight comparisons and
writes js/pitch.js, which the comparison steps draw. Needs numpy and scipy, and the .wav files in audio/.
Usage: python tools/pitch.py"""
import json
import pathlib
import re

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, medfilt, resample_poly, sosfiltfilt

ROOT = pathlib.Path(__file__).resolve().parent.parent
RATE, STEP, WINDOW = 16000, 160, 640  # 10 ms steps, 40 ms windows


def recordings():
    found = {}
    for name in ('recordings.zh', 'recordings.ja', 'recordings.es', 'recordings.extra', 'recordings'):
        path = ROOT / 'js' / f'{name}.js'
        if path.exists():
            text = path.read_text('utf8')
            text = text[text.index('RECORDINGS = ') + 13:].strip().rstrip(';')
            found.update(json.loads(text))
    return found


def compared():
    """Words of every set in CONTRASTS.strength, read from the lesson files."""
    words = []
    for path in sorted((ROOT / 'js').glob('lessons.*.js')):
        block = re.search(r'strength: \[(.*?)\n  \],', path.read_text('utf8'), re.S)
        words += re.findall(r"'([가-힣]+)'", block.group(1))
    return list(dict.fromkeys(words))


def pitch(frame):
    """(Hz, how periodic from 0 to 1) by normalised autocorrelation."""
    frame = frame - frame.mean()
    n, win = len(frame), np.hanning(len(frame))
    corr = np.fft.irfft(abs(np.fft.rfft(frame * win, 4 * n)) ** 2)[:n]
    if corr[0] <= 0:
        return 0, 0
    base = np.fft.irfft(abs(np.fft.rfft(win, 4 * n)) ** 2)[:n]
    corr = corr / corr[0] / np.maximum(base / base[0], 1e-3)
    low, high = RATE // 400, RATE // 70
    k = low + int(np.argmax(corr[low:high]))
    for part in (2, 3):  # avoid falling an octave too low
        j = k // part
        if j > low + 3 and corr[j - 3:j + 4].max() > .9 * corr[k]:
            k = j - 3 + int(np.argmax(corr[j - 3:j + 4]))
            break
    return RATE / k, corr[k]


def contour(path):
    """[[ms from the first voiced moment, Hz], ...] over the voiced stretches of the word."""
    rate, x = wavfile.read(path)
    x = x.astype(float)
    if x.ndim > 1:
        x = x.mean(1)
    x = resample_poly(x, RATE, rate)
    x = sosfiltfilt(butter(4, 60, 'high', fs=RATE, output='sos'), x)
    x /= abs(x).max()
    frames = [x[t:t + WINDOW] for t in range(0, len(x) - WINDOW, STEP)]
    loud = np.array([np.sqrt((f ** 2).mean()) for f in frames])
    hz, clear = np.array([pitch(f) for f in frames]).T
    voiced = (clear > .75) & (loud > .08 * loud.max())
    runs, start = [], None
    for i, v in enumerate(list(voiced) + [False]):
        if v and start is None:
            start = i
        if not v and start is not None:
            if i - start >= 6:
                runs.append((start, i))
            start = None
    # A short vowel after a puff of air (튀다) can escape the measuring. Then the first stretch found is
    # the second syllable, which says nothing about how the word starts, so leave the word out.
    if not runs or runs[0][0] - int(np.argmax(loud > .3 * loud.max())) > 12:
        return []
    first = runs[0][0]
    return [[[(i - first) * 10, float(h)] for i, h in zip(range(a, b), medfilt(hz[a:b], 5))][1:-1] for a, b in runs]


def main():
    lists, out, all_hz = recordings(), {}, {}
    for word in compared():
        for take in lists.get(word, []):
            path = ROOT / take['url']
            if take['url'].endswith('.wav') and path.exists():
                runs = contour(path)
                if not runs:
                    print(word, take['by'], 'left out: the first syllable could not be measured')
                    continue
                out.setdefault(word, {})[take['by']] = runs
                all_hz.setdefault(take['by'], []).extend(h for r in runs for _, h in r)
    # Semitones around the speaker's middle pitch, one point every 20 ms: that is how pitch is heard.
    middle = {by: float(np.median(v)) for by, v in all_hz.items()}
    for word, takes in out.items():
        for by, runs in takes.items():
            takes[by] = [[[t, round(12 * np.log2(h / middle[by]), 1)] for t, h in r[::2]] for r in runs]
    body = ',\n'.join(f'  {w}: {json.dumps(t, ensure_ascii=False, separators=(",", ":"))}' for w, t in out.items())
    (ROOT / 'js' / 'pitch.js').write_text(
        '// Pitch measured from the recordings by tools/pitch.py: { word: { speaker: [voiced stretch: [ms, semitones]…] } }.\n'
        f'export const PITCH = {{\n{body},\n}};\n', 'utf8', newline='\n')
    return out


if __name__ == '__main__':
    for word, takes in main().items():
        for by, runs in takes.items():
            head = [s for t, s in runs[0][:8]]
            print(word, by, 'start', round(float(np.median(head)), 1), 'runs', [(r[0][0], r[-1][0], min(p[1] for p in r), max(p[1] for p in r)) for r in runs])
