function SB(F1,M8,Q9){let k=F1.mobile?104:150,C=new g7(260,260,k,k),L=new d9({transparent:!0,depthWrite:!1,defines:M8.waterTier===2?{WATER_MIN:1}:M8.waterTier===1?{WATER_SIMPLE:1}:{},uniforms:Q9,vertexShader:`
          uniform float uTime, uAmp;
          varying vec3 vWorld;
          varying float vCrest;
          float waveH(vec2 p, float t){
            return uAmp * (sin(p.x*0.55 + t*1.25)*0.11
                         + sin(p.y*0.72 - t*1.05)*0.085
                         + sin((p.x+p.y)*0.34 + t*0.7)*0.055);
          }
          void main(){
            vec4 wp = modelMatrix * vec4(position, 1.0);
            float h = waveH(wp.xz, uTime);
            wp.y += h;
            vCrest = h;
            vWorld = wp.xyz;
            gl_Position = projectionMatrix * viewMatrix * wp;
          }`,fragmentShader:`
          uniform float uTime, uRipple, uSunI, uFogNear, uFogFar, uDark, uPauseRT, uExposure;
          uniform vec3 uDeep, uShallow, uSky, uSunDir, uSunColor, uFogColor;
          uniform vec2 uRaft;
          varying vec3 vWorld;
          varying float vCrest;
          float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
          float noise(vec2 p){
            vec2 i = floor(p), f = fract(p);
            f = f*f*(3.0-2.0*f);
            return mix(mix(hash(i), hash(i+vec2(1,0)), f.x),
                       mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
          }
          vec3 srgbDecode(vec3 c){
            vec3 lo = c / 12.92;
            vec3 hi = pow((c + 0.055) / 1.055, vec3(2.4));
            return mix(lo, hi, step(0.04045, c));
          }
          vec3 acesInv(vec3 y){
            y = clamp(y, 0.0, 0.985);
            vec3 A = 2.43 * y - 2.51;
            vec3 B = 0.59 * y - 0.03;
            vec3 C = 0.14 * y;
            return (-B - sqrt(max(B * B - 4.0 * A * C, 0.0))) / (2.0 * A);
          }
          void main(){
            vec2 p = vWorld.xz;
            float t = uTime;
            #ifdef WATER_MIN
            // самый простой шейдер низкого качества: одна октава шума,
            // нормаль из неё и синусной ряби; блики и пена ниже — как везде
            float w1 = noise(p*1.9 + vec2(t*0.55, t*0.35) + uRipple*1.5);
            float rip = sin(p.x*6.7 + t*2.1 + w1*5.0) + sin(p.y*5.9 - t*1.7 + w1*4.0);
            vec3 N = normalize(vec3((w1-0.5)*0.65 + rip*0.055, 1.0, (w1-0.5)*0.5 - rip*0.05));
            #elif defined(WATER_SIMPLE)
            float w1 = noise(p*1.6 + vec2(t*0.55, t*0.35));
            float w2 = noise(p*4.3 - vec2(t*0.8, t*0.3) + w1*1.7 + uRipple*2.0);
            float rip = sin(p.x*6.7 + t*2.1 + w2*4.0) + sin(p.y*5.9 - t*1.7 + w1*4.0);
            vec3 N = normalize(vec3((w2-0.5)*0.6 + rip*0.05, 1.0, (w1-0.5)*0.6 - rip*0.045));
            #else
            float e = 0.35;
            float n0 = noise(p*1.4 + vec2(t*0.55, t*0.35)) + noise(p*3.4 - vec2(t*0.8, 0.0))*0.5
                     + noise(p*9.0 + vec2(0.0, t*1.6)) * (0.22 + uRipple*0.9);
            float nx = noise((p+vec2(e,0.0))*1.4 + vec2(t*0.55, t*0.35)) - n0;
            float nz = noise((p+vec2(0.0,e))*1.4 + vec2(t*0.55, t*0.35)) - n0;
            vec3 N = normalize(vec3(-nx*1.5, 1.0, -nz*1.5));
            #endif
            vec3 V = normalize(cameraPosition - vWorld);
            float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
            vec2 dxy = (p - vec2(${c8.x.toFixed(1)}, ${c8.z.toFixed(1)})) / vec2(${c8.rx.toFixed(1)}, ${c8.rz.toFixed(1)});
            float dIsl = length(dxy);
            float shallowF = smoothstep(1.25, 0.66, dIsl);
            float isletF = smoothstep(9.0, 3.0, distance(p, vec2(-19.0, -15.0)));
            shallowF = max(shallowF, isletF * 0.85);
            vec3 col = mix(uDeep, uShallow, shallowF * 0.9);
            col = mix(col, uSky, fres * 0.55);
            #ifdef WATER_MIN
            float ca = w1 * w1;
            #elif defined(WATER_SIMPLE)
            float ca = w1 * w2;
            #else
            float ca = noise(p*2.6 + vec2(t*0.9, -t*0.6)) * noise(p*3.1 - vec2(t*0.7, t*0.5));
            #endif
            col += vec3(0.75, 0.98, 0.95) * pow(ca, 3.0) * shallowF * 0.85 * uSunI;
            vec3 H = normalize(normalize(uSunDir) + V);
            float spec = pow(max(dot(N, H), 0.0), 240.0) * 1.5
                       + pow(max(dot(N, H), 0.0), 36.0) * 0.22;
            col += uSunColor * spec * uSunI;
            #ifdef WATER_MIN
            float foamN = w1;
            #else
            float foamN = noise(p*5.0 + vec2(t*0.7, t*0.4));
            #endif
            float shore = smoothstep(0.055, 0.0, abs(dIsl - 0.685) + (foamN-0.5)*0.05);
            shore *= 0.55 + 0.45 * sin(t*1.8 - dIsl*46.0 + foamN*5.0);
            float isletFoam = smoothstep(0.5, 0.0, abs(distance(p, vec2(-19.0,-15.0)) - 3.4) + (foamN-0.5)*0.6);
            float dRaft = length((p - uRaft) / vec2(2.5, 1.9));
            float raftFoam = smoothstep(0.16, 0.0, abs(dRaft - 1.0) + (foamN-0.5)*0.12)
                           * (0.6 + 0.4*sin(t*2.2 + foamN*6.0));
            float crest = smoothstep(0.16, 0.24, vCrest + (foamN-0.5)*0.1) * 0.35;
            float foam = clamp(shore + isletFoam*0.7 + raftFoam*0.85 + crest, 0.0, 1.0);
            col = mix(col, vec3(0.97, 1.0, 1.0), foam * 0.9);
            col *= uDark;
            float alpha = mix(0.9, 0.62, shallowF) + foam * 0.35;
            float fogF = smoothstep(uFogNear, uFogFar, distance(cameraPosition, vWorld));
            col = mix(col, uFogColor, fogF);
            // как небо: в target паузы линейный эквивалент обычного цвета
            if (uPauseRT > 0.5) {
              col = acesInv(srgbDecode(clamp(col, 0.0, 1.0))) / max(uExposure, 0.001);
            }
            gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.97));
          }`}),I=new V1(C,L);return I.rotation.x=-Math.PI/2,I.renderOrder=2,I}