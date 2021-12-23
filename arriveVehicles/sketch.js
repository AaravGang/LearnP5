var font;
var vehicles = [];
var inc;
var points = [];
var origin;

var ind = 0;

var images = [];

const maxError = 5;

const imgUrls = [
  "https://64.media.tumblr.com/1108b8a6855ca4f601453a799199741d/c14e3d09814d5dd9-79/s1280x1920/f4dd94a8dae92335151225e2319e63279c3e3e8f.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSn6t5K2VVYpZoO0JiOT2bnb6uv8U0r7LhlSVdkibzaefBzRRLLu-YpLWBh4-fNuoGuDrg&usqp=CAU",
  "https://lh4.googleusercontent.com/proxy/hT3p1wKUlv5vUJ9959vawYoni0PkeyTwcxiHVoXT1wMgAEMkd6qmRA3rGuf_YAG79_b8MR9Tvv66E-DDXbckYCEFOUlT7hS1FqA60YDRyOBKaq6e0wvFak5weg=w1200-h630-p-k-no-nu",
];
const quality = 150;

async function preload() {
  origin = createVector(0, 0);

  font = loadFont("Verdana-Bold.ttf");

  for (var imgUrl of imgUrls) {
    img = await loadImage(imgUrl);
    images.push(img);
  }
}

function timeLoop(first = false) {
  image(images[ind], 0, 0, width, height);

  textFont(font);
  var toWrite = "I LOVE ANIME";
  textSize((width + height) / toWrite.length);

  fill(35, 200, 25);
  noStroke();
  text(toWrite, 0, height / 2);

  if (!first) {
    for (var vehicle of vehicles) {
      vehicle.color = get(vehicle.pos.x, vehicle.pos.y);
    }
  }

  shuffleVehicles();
}

function setup() {
  createCanvas(800, 400);
  background(0);

  inc = Math.floor((width + height) / quality);

  timeLoop(true);

  for (var x = 0; x <= width; x += inc) {
    for (var y = 0; y <= height; y += inc) {
      points.push({ x: x, y: y, color: get(x, y) });
    }
  }

  for (var i = 0; i < points.length; i++) {
    var pt = points[i];
    var vehicle = new Vehicle(pt.x, pt.y, pt.color);
    vehicles.push(vehicle);
  }

  setInterval(() => {
    if (!allDone()) return;
    ind++;
    if (ind > images.length - 1) ind = 0;
    timeLoop(false);
  }, 5000);
}

function draw() {
  background(51, 25);
  for (var i = 0; i < vehicles.length; i++) {
    var v = vehicles[i];
    v.behaviors();
    v.update();
    v.show();
  }
}

function allDone() {
  for (var vehicle of vehicles) {
    if (!vehicle.isDone()) return false;
  }
  return true;
}

function shuffleVehicles() {
  for (var vehicle of vehicles) {
    // vehicle.pos.add(random(-10, 10), random(-10, 10));
    vehicle.vel.add(random(-20, 20), random(-20, 20));
    vehicle.acc.add(random(-10, 10), random(-10, 10));
  }
}
