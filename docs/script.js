const file = document.getElementById("file");
const audio = document.getElementById("audio");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

file.onchange = () => {
  if (!file.files.length) return;
  audio.src = URL.createObjectURL(file.files[0]);
};

let audioCtx;
let analyzer;
let data;

audio.onplay = () => {
  if (!audioCtx) {
    audioCtx = new AudioContext();

    const source = audioCtx.createMediaElementSource(audio);
    analyzer = audioCtx.createAnalyser();
    source.connect(analyzer);
    analyzer.connect(audioCtx.destination);

    analyzer.fftSize = 64;
    analyzer.smoothingTimeConstant = 0.5;

    data = new Uint8Array(analyzer.frequencyBinCount);
  }
  draw();
};

function draw() {
  analyzer.getByteFrequencyData(data);
  const canvasHalf = canvas.height == canvas.width ? canvas.height / 2 : 100;

  let lastEnd = 0;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < data.length; i++) {
    ctx.fillStyle = `hsl(${(i / data.length) * 360 + 5}, 80%, 60%)`;
    const end = ((i + 1) / data.length) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(canvasHalf, canvasHalf);
    ctx.arc(canvasHalf, canvasHalf, (data[i] / 255) * canvasHalf, lastEnd, end);
    ctx.closePath();
    ctx.fill();
    lastEnd = end;
  }
  requestAnimationFrame(draw);
}
