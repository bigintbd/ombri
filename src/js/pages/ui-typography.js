/**
 * Typography: the font tester. Each slider sets one axis of Roboto Flex on the sample text through a custom
 * property, and the CSS line under it follows, ready to copy.
 */
const { dom } = window.Ombri;
const { $ } = dom;

const sample = $('#tyTry');
const css = $('#tyCss');
const axes = [
  ['#tyWght', '--ty-wght', ''],
  ['#tyWdth', '--ty-wdth', ''],
  ['#tySize', '--ty-size', 'px'],
];

function apply() {
  const v = axes.map(([sel, prop, unit]) => {
    const value = $(sel).value;
    sample.style.setProperty(prop, value + unit);
    return value;
  });
  css.textContent = `font-weight: ${v[0]}; font-variation-settings: "wdth" ${v[1]}; font-size: ${v[2]}px;`;
}

if (sample && css) {
  axes.forEach(([sel]) => $(sel).addEventListener('input', apply));
  apply();
}
