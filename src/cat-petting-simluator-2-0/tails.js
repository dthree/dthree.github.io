// Include after the tail's "coat" sampler. Keep the source texture's fine
// flyaways and the bend lighting, but remove the ginger bands on solid coats.
export const tailColor = `
vec3 tintTail(vec3 rgb, vec2 uv, float coatId) {
  if (coatId < .5) return rgb;
  vec3 weights = vec3(.48, .39, .13);
  vec3 sampleRGB = textureLod(coat, uv, 1.17).rgb;
  vec3 localRGB = textureLod(coat, uv, 4.6).rgb;
  float strand = dot(sampleRGB - localRGB, weights);
  float light = dot(rgb, weights) - .30 * smoothstep(.78, .98, uv.x);
  float gloss = .125 * light + .30 * light * light + .48 * strand;
  vec3 ink = vec3(.017, .013, .012) + gloss * vec3(.95, .92, 1.);
  ink += vec3(.16, .088, .035) * smoothstep(.49, .84, light + strand);
  ink = max(ink, vec3(.009));
  if (coatId < 1.5) return ink;
  if (coatId < 2.5) {
    vec3 seal = vec3(.059, .027, .019) + gloss * vec3(1.51, 1.02, .79);
    return max(seal, vec3(.012)) * mix(1.33, .85, smoothstep(.18, .8, uv.x));
  }

  // Boundaries follow the hairs as the whole ribbon swishes and coils.
  float v = uv.y;
  float u = uv.x + .027 * sin(13. * v) + .012 * sin(24. * v + uv.x * 17.) + strand * .24;
  float calicoSpot = smoothstep(.27, .33, u) * (1. - smoothstep(.55, .62, u));
  vec3 calico = mix(ink, rgb, calicoSpot);
  vec3 cream = vec3(1., .955, .91) * (.43 + .51 * dot(rgb, weights) + .42 * strand);
  return mix(calico, cream, smoothstep(.826, .872, u));
}
`
