

class Vehicle {
  constructor(x, y, color) {
    this.pos = createVector(random(width), random(height));
    this.target = createVector(x, y);
    this.vel = p5.Vector.random2D();
    this.acc = createVector();
    this.r = inc;
    this.maxspeed = 10;
    this.maxforce = 2;
    this.color = color;
  }

  behaviors() {
    var arrive = this.arrive(this.target);
    var mouse = createVector(mouseX, mouseY);
    var flee = this.flee(mouse);

    arrive.mult(1);
    flee.mult(10);

    this.applyForce(arrive);
    this.applyForce(flee);
  }
  applyForce(f) {
    this.acc.add(f);
  }
  update() {
    this.pos.add(this.vel);
    this.vel.add(this.acc);
    this.acc.mult(0);
  }
  show() {
    // stroke(...this.color);

    // strokeWeight(2);

    //point(this.pos.x,this.pos.y)

    fill(...this.color);

    // square(this.pos.x, this.pos.y,this.r,1);

    // heart(this.pos.x, this.pos.y, this.r);

    if (!this.isDone()) {
      push();
      translate(this.pos.x, this.pos.y);
      rotate(this.vel.heading() - radians(90));

      triangle(0, 0, this.r, 0, this.r / 2, this.r);
      pop();
      return;
    } else {
      push();
      translate(this.pos.x, this.pos.y);
      triangle(
        0 - this.r / 2,
        0 - this.r / 2,
        0 + this.r / 2,
        0 - this.r / 2,
        0 + this.r / 2,
        0 + this.r / 2
      );
      pop();
    }
  }
  arrive(target) {
    var desired = p5.Vector.sub(target, this.pos);
    var d = desired.mag();
    var speed = this.maxspeed;
    if (d < 100) {
      speed = map(d, 0, 100, 0, this.maxspeed);
    }
    desired.setMag(speed);
    var steer = p5.Vector.sub(desired, this.vel);
    steer.limit(this.maxforce);
    return steer;
  }
  flee(target) {
    var desired = p5.Vector.sub(target, this.pos);
    var d = desired.mag();
    if (d < 50) {
      desired.setMag(this.maxspeed);
      desired.mult(-1);
      var steer = p5.Vector.sub(desired, this.vel);
      steer.limit(this.maxforce);
      return steer;
    } else {
      return origin;
    }
  }

  isDone() {
    if (
      Math.abs(this.pos.x - this.target.x) > maxError ||
      Math.abs(this.pos.y - this.target.y) > maxError
    )
      return false;

    return true;
  }
}

function heart(x, y, size) {
  beginShape();
  vertex(x, y);
  bezierVertex(x - size / 2, y - size / 2, x - size, y + size / 3, x, y + size);
  bezierVertex(x + size, y + size / 3, x + size / 2, y - size / 2, x, y);
  endShape(CLOSE);
}
