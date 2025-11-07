"use client";

import Image from 'next/image';
import { useMemo, useState } from 'react';

const BASE_PROMPT = [
  'Ultra-realistic, cinematic devotional image of Male Mahadeshwara Swamy,',
  'a divine saint seated calmly on a majestic tiger in the misty forest of the MM Hills at sunrise,',
  'short neatly-trimmed beard, head fully covered with orange cloth (no hair visible),',
  'bright orange sacred robes head to toe, forehead with vibhuti (holy ash) lines,',
  'calm compassionate divine expression, right hand holding a golden Trishula (trident) glowing in morning light,',
  'soft white halo behind head, golden sunrise rays filtering through misty green trees, birds flying softly,',
  'divine light surrounding saint and tiger, tiger sits proud and peaceful symbolizing strength and devotion,',
  'subtle golden light rays and divine aura particles around them,',
  'ultra-realistic, cinematic Indian devotional art, high detail, 8k, warm golden hour, volumetric light, filmic tone mapping'
].join(' ');

function buildPollinationsUrl(prompt: string, seed: number, w = 1536, h = 864): string {
  const params = new URLSearchParams();
  params.set('nologo', 'true');
  params.set('width', String(w));
  params.set('height', String(h));
  params.set('seed', String(seed));
  params.set('model', 'flux');
  // Pollinations uses path param for prompt
  const encodedPrompt = encodeURIComponent(prompt);
  return `https://image.pollinations.ai/prompt/${encodedPrompt}?${params.toString()}`;
}

export default function Page() {
  const [seed, setSeed] = useState<number>(() => Math.floor(Math.random() * 10_000_000));
  const [size, setSize] = useState<'4k' | 'uhd' | 'hd'>(() => 'uhd');

  const { width, height } = useMemo(() => {
    switch (size) {
      case '4k':
        return { width: 3840, height: 2160 };
      case 'uhd':
        return { width: 1920, height: 1080 };
      case 'hd':
      default:
        return { width: 1280, height: 720 };
    }
  }, [size]);

  const src = useMemo(() => buildPollinationsUrl(BASE_PROMPT, seed, width, height), [seed, width, height]);

  return (
    <div className="container">
      <header className="header">
        <div className="brand">Male Mahadeshwara Swamy ? Devotional Art</div>
        <div className="small">Cinematic ? Warm ? Sunrise</div>
      </header>

      <main style={{ padding: '0 16px 24px' }}>
        <div className="card">
          <div className="controls">
            <button className="button" onClick={() => setSeed(Math.floor(Math.random() * 10_000_000))}>
              Regenerate Image
            </button>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span className="small">Resolution:</span>
              <button
                className="button"
                style={{ opacity: size === 'hd' ? 1 : 0.8 }}
                onClick={() => setSize('hd')}
              >HD</button>
              <button
                className="button"
                style={{ opacity: size === 'uhd' ? 1 : 0.8 }}
                onClick={() => setSize('uhd')}
              >UHD</button>
              <button
                className="button"
                style={{ opacity: size === '4k' ? 1 : 0.8 }}
                onClick={() => setSize('4k')}
              >4K</button>
            </div>
          </div>

          <div className="imageWrap">
            <Image
              key={src}
              src={src}
              alt="Ultra-realistic cinematic devotional portrayal of Male Mahadeshwara Swamy on a tiger at sunrise in the MM Hills, with warm golden light, halo, trishula, and aura particles"
              width={width}
              height={height}
              priority
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
          <div className="hint">If the image takes time, try Regenerate Image.</div>
        </div>
      </main>

      <footer className="footer">
        Crafted for devotional viewing ? Warm golden hour aesthetic
      </footer>
    </div>
  );
}
