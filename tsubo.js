function solvetatami(){
    const sideone = document.getElementById('tate').value;
    const sidetwo = document.getElementById('yoko').value;
    const tatamiarea = (sideone*sidetwo)/3.306;
    const meter = sideone*sidetwo;
    document.getElementById('result').value = tatamiarea;
    document.getElementById('sqmeter').value = meter;

}
function solveroot(){
   const jparea = document.getElementById('tsuboarea').value;
   const sqmarea = jparea*3.306;
   document.getElementById('meterarea').value = sqmarea;
   const radicand = document.getElementById('meterarea').value;
   const side = radicand**0.5;
   document.getElementById('sqside').value = side;
}