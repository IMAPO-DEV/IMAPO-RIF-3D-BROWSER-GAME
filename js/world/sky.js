function buildSky(X8,g0,T,V1,K6,d9,v9,t8,K8,ZZ,KZ,HQ,ZX,UX,M8){let S8={topColor:{value:new g0(4037609)},horizonColor:{value:new g0(13627122)},sunDir:{value:new T(0,1,0)},sunColor:{value:new g0(16773848)},sunI:{value:1},uPauseRT:{value:0},uExposure:{value:1.08}},N9=new V1(new K6(220,32,16),new d9({side:v9,depthWrite:!1,fog:!1,uniforms:S8,vertexShader:`varying vec3 vDir; void main(){ vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
          varying vec3 vDir;
          uniform vec3 topColor, horizonColor, sunColor, sunDir;
          uniform float sunI, uPauseRT, uExposure;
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
            float h = clamp(vDir.y, -0.08, 1.0);
            vec3 col = mix(horizonColor, topColor, pow(max(h,0.0), 0.55));
            float s = max(dot(normalize(vDir), normalize(sunDir)), 0.0);
            col += sunColor * (pow(s, 350.0) * 1.6 + pow(s, 18.0) * 0.28) * sunI;
            // в target паузы — обратные ACES+sRGB: проход помех применит их
            // обратно и при силе 0 небо не прыгнет по яркости
            if (uPauseRT > 0.5) {
              col = acesInv(srgbDecode(clamp(col, 0.0, 1.0))) / max(uExposure, 0.001);
            }
            gl_FragColor = vec4(col, 1.0);
          }`}));X8.add(N9);let Y9=new t8;{let k=[];for(let C=0;C<900;C++){let L=Math.random()*Math.PI*2,I=Math.acos(Math.random()*0.95),x=200;k.push(200*Math.sin(I)*Math.cos(L),200*Math.cos(I)+4,200*Math.sin(I)*Math.sin(L))}Y9.setAttribute("position",new K8(k,3))}let c6=new ZZ({color:14674687,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),i6=new KZ(Y9,c6);X8.add(i6);let b$=new V1(new K6(4.5,24,24),new HQ({color:15265527,fog:!1,transparent:!0,opacity:0}));X8.add(b$);let C7=new ZX(12576511,4029034,0.85);X8.add(C7);let h8=new UX(16773848,2.6);h8.castShadow=!0,h8.shadow.mapSize.set(M8.shadowMapSize,M8.shadowMapSize),h8.shadow.camera.left=-M8.shadowRadius,h8.shadow.camera.right=M8.shadowRadius,h8.shadow.camera.top=M8.shadowRadius,h8.shadow.camera.bottom=-M8.shadowRadius,h8.shadow.camera.near=1,h8.shadow.camera.far=140,h8.shadow.bias=-0.0004,h8.shadow.normalBias=0.03,h8.target.position.set(6,0,0),X8.add(h8,h8.target);return{skyUniforms:S8,sky:N9,starGeo:Y9,starMat:c6,stars:i6,moon:b$,hemi:C7,sun:h8}}
