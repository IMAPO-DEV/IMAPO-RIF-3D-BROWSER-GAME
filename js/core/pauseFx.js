function buildPauseFx(S){with(S){let W1=new l7(2,2,{type:_J,samples:F1.mobile?0:4}),u1={tDiffuse:{value:W1.texture},uAmt:{value:0},uTime:{value:0},uExposure:{value:1.08}},g1=new WU,A1=new GZ(-1,1,1,-1,0,1);g1.add(new V1(new g7(2,2),new d9({depthTest:!1,depthWrite:!1,uniforms:u1,vertexShader:`varying vec2 vUv;
          void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
          varying vec2 vUv;
          uniform sampler2D tDiffuse;
          uniform float uAmt, uTime, uExposure;
          float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          vec3 aces(vec3 x){
            return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
          }
          // настоящий sRGB, как вывод рендерера на канвас: при силе 0 проход
          // обязан совпасть с прямым рендером, иначе скачок яркости на стыке
          vec3 srgbEncode(vec3 c){
            c = max(c, vec3(0.0));
            vec3 lo = c * 12.92;
            vec3 hi = 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055;
            return mix(lo, hi, step(0.0031308, c));
          }
          void main(){
            vec2 uv = vUv;
            float a = uAmt;
            // рябь: картинка плывёт горизонтальными волнами
            uv.x += sin(uv.y * 42.0 + uTime * 2.6) * 0.0035 * a
                  + sin(uv.y * 9.0 - uTime * 1.4) * 0.004 * a;
            uv.y += sin(uv.x * 26.0 + uTime * 1.9) * 0.0016 * a;
            // полосы помех: несколько горизонтальных полос уезжают вбок;
            // случайность полосы перетекает между шагами времени, а не
            // щёлкает дважды в секунду — сдвиг непрерывен и на фейде
            float band = floor(uv.y * 28.0);
            float bandStep = floor(uTime * 2.0);
            float bandF = smoothstep(0.0, 1.0, fract(uTime * 2.0));
            float rnd0 = hash(vec2(band, bandStep));
            float rnd1 = hash(vec2(band, bandStep + 1.0));
            float bandOff = mix(
              (rnd0 - 0.5) * smoothstep(0.82, 0.98, rnd0),
              (rnd1 - 0.5) * smoothstep(0.82, 0.98, rnd1),
              bandF);
            uv.x += bandOff * 0.035 * a
                  * (0.6 + 0.4 * sin(uTime * 3.1 + band));
            // расхождение каналов растёт к краям кадра
            vec2 fromC = uv - 0.5;
            vec2 split = fromC * dot(fromC, fromC) * 0.055 * a;
            vec3 col;
            col.r = texture2D(tDiffuse, uv + split).r;
            col.g = texture2D(tDiffuse, uv).g;
            col.b = texture2D(tDiffuse, uv - split).b;
            // сцена в target линейная (tone mapping только на канвас) — свой ACES
            col = aces(col * uExposure);
            col = srgbEncode(col);
            // обесцвечивание и лёгкий холодный оттенок
            float lum = dot(col, vec3(0.299, 0.587, 0.114));
            col = mix(col, vec3(lum) * vec3(0.92, 1.0, 1.06), 0.55 * a);
            // зерно и едва заметные строки развёртки, без вспышек
            col += (hash(vUv * vec2(1920.0, 1080.0) + fract(uTime) * 17.0) - 0.5) * 0.055 * a;
            col *= 1.0 - 0.05 * a * (0.5 + 0.5 * sin(vUv.y * 900.0));
            // виньетка
            col *= 1.0 - dot(fromC, fromC) * 0.55 * a;
            gl_FragColor = vec4(col, 1.0);
          }`})));return{W1:W1,u1:u1,g1:g1,A1:A1}}}
