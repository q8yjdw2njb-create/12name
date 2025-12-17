const DURATION = 60;

const bar = document.getElementById("bar");
const remainText = document.getElementById("remainText");

let start = null;

function tick(ts){
  if (!start) start = ts;

  const elapsed = (ts - start) / 1000;
  const remain = Math.max(0, DURATION - elapsed);
  const progress = remain / DURATION;

  bar.style.transform = `scaleX(${progress})`;
  remainText.textContent = `${Math.ceil(remain)}초`;

  if (remain > 0){
    requestAnimationFrame(tick);
  } else {
    bar.style.transform = "scaleX(0)";
    remainText.textContent = "0초";
  }
}

requestAnimationFrame(tick);
