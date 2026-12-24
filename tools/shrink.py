"""Turns the uncompressed recordings in audio/ into MP3, a seventh of the size, and points the lists at them.
Run it after npm run fetch-audio, then npm run offline. Needs soundfile 0.13 or later. Usage: python tools/shrink.py

The quality was chosen by comparing 92 recordings with their originals: the pitch at the start of a word stays the
same and nothing smears ahead of a burst of air (ㅍ, ㅃ). At a third less size that smearing begins."""
import pathlib
import re

import soundfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
QUALITY = {'format': 'MP3', 'subtype': 'MPEG_LAYER_III', 'bitrate_mode': 'VARIABLE', 'compression_level': .2}


def main():
    before = after = count = 0
    for path in sorted((ROOT / 'js').glob('recordings*.js')):
        for name in re.findall(r'"url": "(audio/[^"]+)\.wav"', path.read_text('utf8')):
            wav, mp3 = ROOT / f'{name}.wav', ROOT / f'{name}.mp3'
            if not mp3.exists():
                sound, rate = soundfile.read(wav)
                soundfile.write(mp3, sound, rate, **QUALITY)
            if abs(soundfile.info(mp3).duration - soundfile.info(wav).duration) > .05:
                raise SystemExit(f'{mp3} is not as long as the original')
            text = path.read_text('utf8')  # read again: a download may be adding to the list
            path.write_text(text.replace(f'"{name}.wav"', f'"{name}.mp3"'), 'utf8', newline='\n')
            before, after, count = before + wav.stat().st_size, after + mp3.stat().st_size, count + 1
    print(f'{count} recordings, {before / 1e6:.1f} MB -> {after / 1e6:.1f} MB')


if __name__ == '__main__':
    main()
