import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sobre-nos',
  imports: [RouterLink],
  template: `
    <main class="relative z-10 min-h-screen px-6 py-8 text-white sm:px-10 sm:py-12">
      <div class="mx-auto max-w-6xl">
        <header class="flex items-center justify-between gap-4">
          <a
            routerLink="/"
            class="font-display text-2xl font-semibold tracking-[.2em] text-white"
            aria-label="Voltar ao início da JOI"
          >
            JOI
          </a>
          <a
            routerLink="/"
            class="inline-flex min-h-11 items-center border border-neon/40 px-4 text-sm text-violet-100 transition hover:border-neon hover:bg-neon/10"
          >
            Voltar ao início
          </a>
        </header>

        <section class="pt-16 sm:pt-24" aria-labelledby="sobre-nos-titulo">
          <p class="font-mono text-xs uppercase tracking-[.25em] text-cyan-300">
            Conheça o projeto
          </p>
          <h1 id="sobre-nos-titulo" class="mt-3 font-display text-4xl font-semibold sm:text-6xl">
            Sobre nós
          </h1>
          <p class="mt-5 max-w-3xl text-base leading-relaxed text-violet-100/80 sm:text-lg">
            A JOI é uma assistente de voz embarcada que combina um dispositivo baseado em ESP32 com
            um backend. O hardware captura solicitações, apresenta respostas e pode controlar
            aparelhos compatíveis por infravermelho.
          </p>
        </section>

        <section class="mt-16 sm:mt-20" aria-labelledby="componentes-titulo">
          <p class="font-mono text-xs uppercase tracking-[.25em] text-cyan-300">
            Construção do dispositivo
          </p>
          <h2 id="componentes-titulo" class="mt-2 font-display text-3xl font-semibold sm:text-4xl">
            Componentes e módulos
          </h2>
          <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <article class="border border-neon/25 bg-void/65 p-6">
              <h3 class="font-display text-xl font-semibold text-cyan-200">ESP32 DevKit V1</h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-300">
                Unidade central do dispositivo: executa o firmware e conecta os módulos à rede
                Wi-Fi.
              </p>
            </article>
            <article class="border border-neon/25 bg-void/65 p-6">
              <h3 class="font-display text-xl font-semibold text-cyan-200">Microfone INMP441</h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-300">
                Microfone digital que capta a voz e envia o sinal de áudio ao ESP32 por I²S.
              </p>
            </article>
            <article class="border border-neon/25 bg-void/65 p-6">
              <h3 class="font-display text-xl font-semibold text-cyan-200">Display ST7789</h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-300">
                Tela que exibe informações e respostas, conectada ao microcontrolador por SPI.
              </p>
            </article>
            <article class="border border-neon/25 bg-void/65 p-6">
              <h3 class="font-display text-xl font-semibold text-cyan-200">
                MAX98357A e alto-falante
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-300">
                O MAX98357A amplifica o áudio digital para reprodução no alto-falante de 5 W e 4 Ω.
              </p>
            </article>
            <article class="border border-neon/25 bg-void/65 p-6">
              <h3 class="font-display text-xl font-semibold text-cyan-200">
                Emissor e receptor IR
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-300">
                Permitem a comunicação por infravermelho com aparelhos compatíveis, como
                equipamentos de ar-condicionado.
              </p>
            </article>
            <article class="border border-neon/25 bg-void/65 p-6">
              <h3 class="font-display text-xl font-semibold text-cyan-200">
                Alimentação e montagem
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-300">
                O carregador USB-C TP4056 é usado com uma bateria 18650. A placa de fenolite serve
                de base para a montagem do circuito.
              </p>
            </article>
          </div>
        </section>

        <section class="mt-16 sm:mt-20" aria-labelledby="funcoes-titulo">
          <p class="font-mono text-xs uppercase tracking-[.25em] text-cyan-300">
            Organização do firmware
          </p>
          <h2 id="funcoes-titulo" class="mt-2 font-display text-3xl font-semibold sm:text-4xl">
            Cinco tarefas trabalhando juntas
          </h2>
          <p class="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            O firmware usa o FreeRTOS para dividir áudio, rede, infravermelho e interface em tarefas
            independentes, distribuídas pelos dois núcleos do ESP32.
          </p>

          <div class="mt-8 grid gap-5 lg:grid-cols-2">
            <article class="border border-neon/30 bg-void/65 p-6">
              <p class="font-mono text-xs uppercase tracking-[.2em] text-cyan-300">Core 1</p>
              <h3 class="mt-2 font-display text-2xl font-semibold">Áudio e interface</h3>
              <ul class="mt-5 space-y-4">
                <li class="border-l-2 border-cyan-300/70 pl-4">
                  <h4 class="font-semibold text-cyan-100">
                    AudioTask <span class="font-mono text-xs text-slate-400">prioridade 3</span>
                  </h4>
                  <p class="mt-1 text-sm leading-relaxed text-slate-300">
                    Reproduz a fala recebida por I²S e usa um pré-buffer de 4 KB para alimentar o
                    áudio de forma contínua.
                  </p>
                </li>
                <li class="border-l-2 border-cyan-300/70 pl-4">
                  <h4 class="font-semibold text-cyan-100">
                    CaptureTask <span class="font-mono text-xs text-slate-400">prioridade 2</span>
                  </h4>
                  <p class="mt-1 text-sm leading-relaxed text-slate-300">
                    Lê o microfone em quadros de 20 ms e envia o áudio ao backend pela rede usando
                    UDP.
                  </p>
                </li>
                <li class="border-l-2 border-cyan-300/70 pl-4">
                  <h4 class="font-semibold text-cyan-100">
                    DisplayTask <span class="font-mono text-xs text-slate-400">prioridade 1</span>
                  </h4>
                  <p class="mt-1 text-sm leading-relaxed text-slate-300">
                    Atualiza a tela e executa a interface, os jogos e o pet virtual; cede a tela
                    enquanto há reprodução de voz ou operação IR.
                  </p>
                </li>
              </ul>
            </article>

            <article class="border border-neon/30 bg-void/65 p-6">
              <p class="font-mono text-xs uppercase tracking-[.2em] text-cyan-300">Core 0</p>
              <h3 class="mt-2 font-display text-2xl font-semibold">Comunicação e controle</h3>
              <ul class="mt-5 space-y-4">
                <li class="border-l-2 border-violet-300/70 pl-4">
                  <h4 class="font-semibold text-violet-100">
                    MQTTTask <span class="font-mono text-xs text-slate-400">prioridade 2</span>
                  </h4>
                  <p class="mt-1 text-sm leading-relaxed text-slate-300">
                    Gerencia as mensagens MQTT e é a única tarefa que acessa o cliente PubSubClient,
                    mantendo a comunicação de rede centralizada.
                  </p>
                </li>
                <li class="border-l-2 border-violet-300/70 pl-4">
                  <h4 class="font-semibold text-violet-100">
                    IRTask <span class="font-mono text-xs text-slate-400">prioridade 1</span>
                  </h4>
                  <p class="mt-1 text-sm leading-relaxed text-slate-300">
                    Cuida da captura, do aprendizado e da transmissão de comandos infravermelhos.
                    Durante a transmissão, sua prioridade sobe para 4.
                  </p>
                </li>
              </ul>
            </article>
          </div>

          <div class="mt-6 grid gap-5 md:grid-cols-2">
            <article class="border border-neon/20 bg-void/45 p-6">
              <h3 class="font-display text-xl font-semibold text-cyan-100">
                Como as tarefas se coordenam
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-300">
                Elas não chamam umas às outras diretamente: trocam dados por buffers e filas. O
                firmware combina uma StreamBuffer, três filas, dois mutexes, um spinlock portMUX e
                flags volatile para sincronizar o trabalho compartilhado.
              </p>
            </article>
            <article class="border border-neon/20 bg-void/45 p-6">
              <h3 class="font-display text-xl font-semibold text-cyan-100">
                Voz, resposta e comandos
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-300">
                A captura de voz segue ao backend por UDP; a fala de resposta volta para reprodução
                em I²S. O MQTT é tratado pela MQTTTask para as mensagens de controle e integração do
                dispositivo.
              </p>
            </article>
          </div>
        </section>

        <section class="mt-16 sm:mt-20" aria-labelledby="funcoes-sistema-titulo">
          <p class="font-mono text-xs uppercase tracking-[.25em] text-cyan-300">
            Da solicitação à resposta
          </p>
          <h2
            id="funcoes-sistema-titulo"
            class="mt-2 font-display text-3xl font-semibold sm:text-4xl"
          >
            O que a JOI faz
          </h2>
          <div class="mt-8 grid gap-6 lg:grid-cols-2">
            <article class="border-l-2 border-cyan-300/70 pl-5">
              <h3 class="font-display text-xl font-semibold">Interação por voz</h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-300">
                O microfone capta a solicitação e o ESP32 envia o áudio ao backend. Serviços como
                Groq e Azure Speech participam do processamento e da geração da resposta.
              </p>
            </article>
            <article class="border-l-2 border-cyan-300/70 pl-5">
              <h3 class="font-display text-xl font-semibold">Resposta em áudio e texto</h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-300">
                A resposta pode ser exibida no ST7789 e reproduzida pelo alto-falante através do
                amplificador I²S.
              </p>
            </article>
            <article class="border-l-2 border-cyan-300/70 pl-5">
              <h3 class="font-display text-xl font-semibold">Controle por infravermelho</h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-300">
                A JOI captura, aprende e transmite comandos IR para aparelhos compatíveis, como
                equipamentos de ar-condicionado.
              </p>
            </article>
            <article class="border-l-2 border-cyan-300/70 pl-5">
              <h3 class="font-display text-xl font-semibold">Tecnologias do projeto</h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-300">
                O firmware usa C++, Arduino Framework, PlatformIO e FreeRTOS. O backend usa Java e
                Spring Boot, com Eclipse Mosquitto como broker MQTT.
              </p>
            </article>
          </div>
        </section>

        <footer class="mt-16 border-t border-neon/20 py-8">
          <a routerLink="/" class="text-sm font-medium text-cyan-200 transition hover:text-white">
            ← Voltar para a configuração da JOI
          </a>
        </footer>
      </div>
    </main>
  `,
})
export class SobreNosComponent {}
