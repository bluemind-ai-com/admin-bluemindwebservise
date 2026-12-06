const prefix = '/assets/motion/';
export const variants = {
  mobile: 'BlueMind_Blue_Motion_mobile_1080x1920',
  tabletLandscape: 'BlueMind_Blue_Motion_tablet_landscape_2048x1536',
  desktop: 'BlueMind_Blue_Motion_desktop_1920x1080',
  desktop4k: 'BlueMind_Blue_Motion_desktop_4k_3840x2160',
  ultrawide: 'BlueMind_Blue_Motion_ultrawide_3440x1440'
};

export function chooseVariant(width, height, dpr = 1) {
  const aspect = width / height;
  if (aspect >= 2.15 && width >= 1000) return 'ultrawide';
  // The supplied tablet-portrait file is missing; use the original portrait mobile asset.
  if (aspect < 0.9) return 'mobile';
  if (aspect <= 1.5 && width >= 600 && height >= 500) return 'tabletLandscape';
  if (width >= 1600 && height >= 900 && width * Math.min(dpr, 2) >= 3000 && height * Math.min(dpr, 2) >= 1600) return 'desktop4k';
  return 'desktop';
}

export function installMotionBackground() {
  class MotionBackground extends HTMLElement {
    connectedCallback() {
      this.motion = matchMedia('(prefers-reduced-motion: reduce)');
      this.poster = document.createElement('img');
      this.poster.alt = '';
      this.poster.decoding = 'async';
      this.poster.className = 'motion-poster';
      this.append(this.poster);
      this.width = innerWidth;
      this.refresh = () => this.update();
      this.resize = () => {
        clearTimeout(this.timer);
        this.timer = setTimeout(() => {
          const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
          if (typing && innerWidth === this.width) return;
          this.width = innerWidth;
          this.update();
        }, 280);
      };
      this.visibility = () => {
        if (document.hidden) this.video?.pause();
        else if (!this.motion.matches && this.video) this.video.play().catch(() => this.fallback());
      };
      this.motion.addEventListener('change', this.refresh);
      addEventListener('resize', this.resize);
      document.addEventListener('visibilitychange', this.visibility);
      this.update();
    }
    fallback() { if (this.video) this.video.style.opacity = '0'; }
    update() {
      const variant = chooseVariant(innerWidth, innerHeight, devicePixelRatio);
      const signature = `${variant}:${this.motion.matches}`;
      if (signature === this.signature) return;
      this.signature = signature;
      const previousTime = this.video?.currentTime || 0;
      if (this.video) {
        this.video.pause();
        this.video.removeAttribute('src');
        this.video.load();
        this.video.remove();
        this.video = null;
      }
      const base = `${prefix}${variants[variant]}`;
      this.dataset.variant = variant;
      this.poster.src = `${base}.jpg`;
      if (this.motion.matches) return;
      const video = document.createElement('video');
      video.autoplay = true;
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.setAttribute('muted', '');
      video.setAttribute('playsinline', '');
      video.setAttribute('disablepictureinpicture', '');
      video.tabIndex = -1;
      video.poster = `${base}.jpg`;
      video.style.opacity = '0';
      video.addEventListener('loadedmetadata', () => {
        if (previousTime && video.duration) video.currentTime = previousTime % video.duration;
      }, { once: true });
      video.addEventListener('playing', () => { video.style.opacity = '1'; });
      video.addEventListener('error', () => this.fallback());
      this.video = video;
      this.append(video);
      video.src = `${base}.mp4`;
      video.play().catch(() => this.fallback());
    }
    disconnectedCallback() {
      clearTimeout(this.timer);
      this.video?.pause();
      this.motion.removeEventListener('change', this.refresh);
      removeEventListener('resize', this.resize);
      document.removeEventListener('visibilitychange', this.visibility);
    }
  }
  if (!customElements.get('motion-background')) customElements.define('motion-background', MotionBackground);
}
