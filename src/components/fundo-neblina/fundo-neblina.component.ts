import { Component } from '@angular/core';

/**
 * Fundo animado com uma silhueta borrada à esquerda.
 * Usa a composição da referência apenas como direção visual.
 */
@Component({
  selector: 'app-fundo-neblina',
  template: `
    <div class="fixed inset-0 overflow-hidden bg-void fundo-dinamico">
      <div
        class="absolute inset-0"
        style="background: linear-gradient(180deg, #0b132b 0%, #1a0b3b 35%, #3b1366 62%, #8a1a86 85%, #d800a6 100%)"
      ></div>

      <div class="referencia-borrada" aria-hidden="true">
        <video
          #video
          class="video-referencia"
          src="/videos/neva.mp4"
          poster="/imagens/joi-fundo.png"
          autoplay
          muted
          [muted]="true"
          [volume]="0"
          loop
          playsinline
          preload="auto"
          (loadedmetadata)="prepararVideo(video)"
        ></video>
        <div class="camada-magenta"></div>
        <div class="camada-ciano"></div>
        <div class="varredura"></div>
        <div class="glitch glitch-um"></div>
        <div class="glitch glitch-dois"></div>
      </div>

      <div
        class="absolute -top-40 -left-32 h-[32rem] w-[32rem] rounded-full bg-neon/20 blur-3xl"
      ></div>
      <div
        class="absolute -bottom-48 -right-24 h-[36rem] w-[36rem] rounded-full bg-pink-500/25 blur-3xl"
      ></div>
      <div
        class="absolute inset-0"
        style="background: radial-gradient(ellipse at center, transparent 42%, rgba(5,2,15,0.58) 100%)"
      ></div>
    </div>
  `,
  styles: `
    .fundo-dinamico {
      z-index: 0;
      pointer-events: none;
      animation: respirar-fundo 12s ease-in-out infinite alternate;
    }

    .referencia-borrada {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      mask-image: linear-gradient(90deg, #000 0 62%, rgba(0, 0, 0, 0.72) 78%, transparent 100%);
      -webkit-mask-image: linear-gradient(
        90deg,
        #000 0 62%,
        rgba(0, 0, 0, 0.72) 78%,
        transparent 100%
      );
    }

    .video-referencia {
      position: absolute;
      left: 0;
      bottom: -6%;
      width: 520px;
      height: 106%;
      object-fit: cover;
      object-position: 50% 48%;
      filter: blur(5px) saturate(128%) contrast(115%) brightness(0.88)
        drop-shadow(18px 0 28px rgba(232, 74, 156, 0.48));
      mix-blend-mode: normal;
      opacity: 0.68;
      transform-origin: 50% 100%;
      animation: flutuar-referencia 11s ease-in-out infinite alternate;
      mask-image: linear-gradient(90deg, #000 0 72%, transparent 100%);
      -webkit-mask-image: linear-gradient(90deg, #000 0 72%, transparent 100%);
    }

    .camada-magenta,
    .camada-ciano {
      position: absolute;
      pointer-events: none;
      mix-blend-mode: screen;
    }

    .camada-magenta {
      left: -12%;
      bottom: -20%;
      width: 52%;
      height: 88%;
      border-radius: 52%;
      background: radial-gradient(ellipse, rgba(232, 74, 156, 0.36), transparent 68%);
      animation: mover-magenta 15s ease-in-out infinite alternate;
    }

    .camada-ciano {
      left: -18%;
      top: -20%;
      width: 44%;
      height: 70%;
      border-radius: 50%;
      background: radial-gradient(ellipse, rgba(33, 182, 232, 0.24), transparent 68%);
      animation: mover-ciano 18s ease-in-out infinite alternate;
    }

    .varredura {
      position: absolute;
      inset: 0;
      background: repeating-linear-gradient(
        180deg,
        transparent 0,
        transparent 3px,
        rgba(33, 182, 232, 0.12) 4px,
        transparent 5px
      );
      mask-image: linear-gradient(90deg, #000 0 48%, transparent 82%);
      -webkit-mask-image: linear-gradient(90deg, #000 0 48%, transparent 82%);
      opacity: 0.75;
      animation: varrer 7s linear infinite;
    }

    .glitch {
      position: absolute;
      left: 4%;
      width: 29%;
      height: 2px;
      background: linear-gradient(90deg, transparent, #21d9ff, #f472b6, transparent);
      filter: blur(2px);
      opacity: 0;
      animation: ruído 7s steps(1) infinite;
    }

    .glitch-um {
      top: 31%;
    }

    .glitch-dois {
      top: 57%;
      animation-delay: 2.8s;
    }

    @keyframes respirar-fundo {
      from {
        filter: hue-rotate(-3deg) brightness(0.96);
      }
      to {
        filter: hue-rotate(4deg) brightness(1.04);
      }
    }

    @keyframes flutuar-referencia {
      from {
        transform: translateY(10px) scale(1);
      }
      to {
        transform: translateY(-10px) scale(1.018);
      }
    }

    @keyframes mover-magenta {
      from {
        transform: translate(-3%, 2%) scale(0.96);
      }
      to {
        transform: translate(12%, -4%) scale(1.08);
      }
    }

    @keyframes mover-ciano {
      from {
        transform: translate(-8%, 2%) scale(0.92);
      }
      to {
        transform: translate(18%, -5%) scale(1.1);
      }
    }

    @keyframes varrer {
      from {
        transform: translateY(-18px);
      }
      to {
        transform: translateY(18px);
      }
    }

    @keyframes ruído {
      0%,
      89%,
      100% {
        opacity: 0;
        transform: translateX(0);
      }
      91% {
        opacity: 0.8;
        transform: translateX(-8px);
      }
      94% {
        opacity: 0.45;
        transform: translateX(12px);
      }
      96% {
        opacity: 0;
        transform: translateX(0);
      }
    }

    @media (max-width: 900px) {
      .referencia-borrada {
        mask-image: linear-gradient(90deg, #000 0 62%, transparent 100%);
        -webkit-mask-image: linear-gradient(90deg, #000 0 62%, transparent 100%);
      }
      .video-referencia {
        left: -80px;
        width: 520px;
        opacity: 0.48;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .fundo-dinamico,
      .video-referencia,
      .camada-magenta,
      .camada-ciano,
      .varredura,
      .glitch {
        animation: none;
      }
    }
  `,
})
export class FundoNeblinaComponent {
  prepararVideo(video: HTMLVideoElement) {
    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;
    video.play().catch((error: unknown) => {
      console.error('Não foi possível iniciar o vídeo de fundo.', error);
    });
  }
}
