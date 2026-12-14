#version 300 es
precision highp float;
uniform sampler2D photo;
uniform vec2 resolution, imageSize, pointer, anchor, grid;
uniform vec3 accent;
uniform float time, size, amount, seed;
uniform int form;
out vec3 color;
const float tau = 6.283185307;
mat2 turn(float a) {
  return mat2(cos(a), sin(a), -sin(a), cos(a));
}
float random(vec2 uv) {
  return fract(sin(dot(uv, vec2(19.298, 74.321))) * 4567.012);
}
void main() {
  float id = float(gl_VertexID);
  vec2 uv = (vec2(mod(id,grid.x),floor(id/grid.x)) + .5) / grid;
  vec2 crop = resolution / imageSize;
  crop /= max(crop.x,crop.y);
  vec3 light = texture(photo, (uv-anchor)*crop + anchor).rgb;
  float l = dot(light,vec3(.299,.587,.114));
  float rnd = random(uv);
  vec2 xy = (uv - .5)*vec2(2.,-2.);
  float aspect = resolution.x/resolution.y;
  vec2 delta = (xy - pointer)*vec2(aspect,1.);
  float d = length(delta);
  float power = .0;
  if(form == 0) {
    // Relief scan. A light sweep and the lens under the pointer reveal the depth layers.
    float sweep = exp(-abs(xy.y - sin(time*.81))*42.);
    float lens = exp(-d*d*9.);
    xy += (xy-pointer)*lens*(.14+l*.36);
    xy += pointer * (l-.2)*.058;
    xy.x += .004*sin(time*3.+uv.y*80.)*(1.-l);
    power = sqrt(l)*1.24 + sweep*.42 + lens*.1;
    color = mix(mix(accent,vec3(.82,.94,1.),smoothstep(.08,.55,l)),accent,sweep)*power;
    gl_PointSize = size*(.4+min(1.2,power)*.72);
  } else {
    float t = time*.19;
    float a = uv.x*tau, b = uv.y*tau;
    float k = 2.+mod(seed,6.);
    float twist = amount * (sin(k*a+2.*b+time*.6)+.6*sin(3.*b-2.*a+t)+.4*cos(9.*a+time));
    vec3 p;
    if(form == 1) {
      float r = .32 + twist*.115;
      p = vec3((.66+r*cos(b))*cos(a),(.66+r*cos(b))*sin(a),r*sin(b));
      p.xy *= turn(t);
      p.yz *= turn(.86 + .42*sin(t));
    } else if(form == 2) {
      float u = b*.5;
      p = vec3(sin(u)*cos(a),sin(u)*sin(a),cos(u))*(.7+.14*twist);
      p.xz *= turn(t);
    } else if(form == 3) {
      p = vec3(xy.x*1.32, .36*sin(4.*xy.x+xy.y*3.+time)+twist*.21, xy.y);
      p.yz *= turn(.39);
    } else {
      float r = .06 + uv.y*1.23;
      float spiral = a + r*5. - time*.49;
      p = vec3(r*cos(spiral), r*sin(spiral), .21*sin(a*k+t)+twist*.14);
      p.yz *= turn(.95);
    }
    p.xy *= turn(.3+seed*.71);
    p.xz *= turn(pointer.x*.9+t*.35);
    p.yz *= turn(pointer.y*.84);
    p += (rnd-.5)*amount*.11;
    xy = p.xy * (.96/(1.-p.z*.24)) / vec2(max(1.,aspect),max(1.,1./aspect));
    power = (.3 + rnd*.55 + l*.6)*(.8+p.z*.54);
    color = mix(accent,vec3(1.),clamp(l*.85+p.z*.28,.0,.92))*power;
    gl_PointSize = size*(.56+rnd*.45+p.z*.24);
  }
  gl_Position = vec4(xy,0.,1.);
}
