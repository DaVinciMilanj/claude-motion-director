// GLSL fragment shaders (u_t, u_res are provided by <Shader>).
const NOISE = `
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 6; i++){ s += a*n2(p); p = p*2.03 + 17.1; a *= .5; } return s; }
`;

// Grey smoke with a dark heart (the "connected" transition).
export const SMOKE = NOISE + `
uniform float u_open;
void main(){
  vec2 uv = gl_FragCoord.xy / u_res; vec2 c = uv - .5; c.y *= u_res.y / u_res.x;
  float r = length(c);
  float sm = fbm(vec2(atan(c.y, c.x) * 1.4, r * 3. - u_t * .35) * 1.6 + u_t * .05);
  float g = mix(.18, .93, smoothstep(.05, .55, r + sm * .22));
  g = mix(g, 1., u_open);
  gl_FragColor = vec4(vec3(g * .97, g * .98, g), 1.);
}`;

// Calm winter lake under a soft sky, with snowy hills; u_dissolve does the reference's pixel dissolve.
export const LAKE = NOISE + `
uniform float u_dissolve; uniform float u_zoom;
vec3 sky(vec2 uv){
  vec3 top = vec3(.46, .70, .93), hor = vec3(.86, .93, .98);
  vec3 c = mix(hor, top, smoothstep(.52, 1., uv.y));
  float cl = fbm(vec2(uv.x * 3. + u_t * .02, uv.y * 7.));
  c = mix(c, vec3(1.), smoothstep(.5, .8, cl) * .55 * smoothstep(.55, .75, uv.y));
  return c;
}
void main(){
  vec2 uv = gl_FragCoord.xy / u_res;
  uv = (uv - vec2(.5, .48)) / u_zoom + vec2(.5, .48);
  float hz = .47;
  vec3 col;
  float hills = hz + .05 + .05 * fbm(vec2(uv.x * 2.2, 1.3)) - .03 * sin(uv.x * 3.);
  float far = hz + .025 + .03 * fbm(vec2(uv.x * 4.5 + 3., 2.));
  if (uv.y > hz) {
    col = sky(uv);
    if (uv.y < hills) { float sn = smoothstep(hills - .012, hills - .002, uv.y); col = mix(vec3(.55, .62, .72), vec3(.97, .98, 1.), sn * .85); col = mix(col, sky(uv), .35); }
    if (uv.y < far) col = mix(vec3(.62, .69, .78), sky(uv), .45);
  } else {
    float d = hz - uv.y;
    vec2 ruv = vec2(uv.x + .004 * sin(uv.y * 160. + u_t * 1.6) * (1. + d * 6.), hz + d);
    vec3 refl = sky(ruv);
    float rh = hz + d; if (rh < hills) refl = mix(vec3(.6, .67, .76), refl, .5);
    col = mix(refl * vec3(.86, .93, .97), vec3(.32, .55, .74), smoothstep(0., .45, d));
    float spark = pow(n2(vec2(uv.x * 220., uv.y * 60. + u_t * 2.)), 18.) * 1.4;
    col += spark * (1. - smoothstep(0., .3, d));
  }
  col = mix(col, vec3(1.), .08);
  // pixel dissolve from white
  vec2 cell = floor(gl_FragCoord.xy / 18.);
  float th = h(cell) * .85 + (1. - gl_FragCoord.y / u_res.y) * .15;
  float vis = step(th, u_dissolve);
  gl_FragColor = vec4(mix(vec3(.985, .99, 1.), col, vis), 1.);
}`;

// Misty pine forest; u_red floods the frame red like the reference's error beat.
export const FOREST = NOISE + `
uniform float u_red; uniform float u_zoom;
float pines(vec2 uv, float base, float scale, float seed){
  float x = uv.x * scale + seed; float i = floor(x), f = fract(x);
  float ht = base + (.08 + .1 * h(vec2(i, seed))) ;
  float w = (.5 - abs(f - .5)) * 2.;
  float tri = ht - (1. - w) * (ht - base) * 1.05;
  float teeth = .006 * sin(uv.y * 900. * (1. + seed * .1));
  return step(uv.y, tri + teeth) ;
}
void main(){
  vec2 uv = gl_FragCoord.xy / u_res;
  uv = (uv - .5) / u_zoom + .5;
  vec3 col = mix(vec3(.80, .84, .84), vec3(.93, .95, .95), uv.y);
  float fogT = u_t * .03;
  for (int k = 0; k < 4; k++){
    float fk = float(k);
    float base = .62 - fk * .13;
    float m = pines(uv, base, 7. + fk * 3., fk * 13.7);
    vec3 tc = mix(vec3(.30, .38, .36), vec3(.06, .12, .10), fk / 3.);
    float fog = fbm(vec2(uv.x * 3. + fogT * (1. + fk), uv.y * 5. - fk)) * (.75 - fk * .17);
    col = mix(col, mix(tc, vec3(.88, .91, .91), fog), m);
  }
  float mist = fbm(vec2(uv.x * 2. - u_t * .05, uv.y * 3. + u_t * .02));
  col = mix(col, vec3(.92, .94, .94), smoothstep(.45, .8, mist) * .45);
  vec3 red = vec3(.85, .02, .05) * (.55 + .45 * col.r);
  col = mix(col, red, u_red * (.55 + .45 * smoothstep(.3, 1., uv.y)));
  gl_FragColor = vec4(col, 1.);
}`;

// Warm paper with drifting yellow light leaks.
export const PAPER = NOISE + `
uniform float u_leak;
void main(){
  vec2 uv = gl_FragCoord.xy / u_res;
  vec3 col = vec3(.955, .935, .895);
  col -= (h(floor(gl_FragCoord.xy)) - .5) * .035;
  col -= fbm(uv * vec2(6., 10.)) * .035;
  vec2 c1 = vec2(.2 + .1 * sin(u_t * .4), .75 + .05 * cos(u_t * .3));
  vec2 c2 = vec2(.85 + .06 * cos(u_t * .5), .35 + .08 * sin(u_t * .35));
  float l = exp(-dot(uv - c1, uv - c1) * 9.) + exp(-dot(uv - c2, uv - c2) * 7.) * .8;
  col = mix(col, vec3(1., .94, .55), l * .55 * u_leak);
  gl_FragColor = vec4(col, 1.);
}`;

// Spring sky with soft drifting clouds.
export const SKY = NOISE + `
void main(){
  vec2 uv = gl_FragCoord.xy / u_res;
  vec3 col = mix(vec3(.62, .78, .93), vec3(.30, .55, .86), smoothstep(.2, 1., uv.y));
  float cl = fbm(vec2(uv.x * 2.4 + u_t * .018, uv.y * 4.6 - u_t * .004));
  float cl2 = fbm(vec2(uv.x * 5. - u_t * .01, uv.y * 9.) + 4.);
  float m = smoothstep(.52, .78, cl * .75 + cl2 * .35) * smoothstep(.15, .5, uv.y);
  col = mix(col, vec3(.97, .98, 1.), m * .8);
  gl_FragColor = vec4(col, 1.);
}`;
