let fluid;

function setup() {
  createCanvas(800,600);
  frameRate(-1);
  fluid = new Fluid(0.2, 0, 0);
}

function mouseDragged() {
  fluid.addDensity(int(mouseX / SCALE), int(mouseY / SCALE), random(50, 150));

  let cx = int(mouseX / SCALE);
  let cy = int(mouseY / SCALE);
  let velx = (mouseX - pmouseX) * 0.01;
  let vely = (mouseY - pmouseY) * 0.01;

  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) {
      fluid.addDensity(cx + i, cy + j, random(50, 150));
      fluid.addVelocity(cx + i, cy + j, velx, vely);
    }
  }
}

function draw() {
  background(255);
  stroke(51);
  strokeWeight(2);

  // let cx = int((0.5 * width) / SCALE);
  // let cy = int((0.5 * height) / SCALE);
  // for (let i = -1; i <= 1; i++) {
  //   for (let j = -1; j <= 1; j++) {
  //     fluid.addDensity(cx + i, cy + j, random(50, 150));
  //   }
  // }

  // for (let i = 0; i < 2; i++) {
  //   let angle = noise(t) * TWO_PI * 2;
  //   let v = p5.Vector.fromAngle(angle);
  //   v.mult(0.2);
  //   console.log(v);
  //   t += 0.01;
  //   fluid.addVelocity(cx, cy, v.x, v.y);
  // }

  fluid.step();
  fluid.renderD();
  // fluid.renderV();
  fluid.fadeD();
}
