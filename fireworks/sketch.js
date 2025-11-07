let basePalette = ["#FF6F91","#FF9671","#FFC75F","#845EC2","#00C9A7"];
let num = 150; // more sparks per bomb to make it bigger
let loc = [];
let vel = [];
let rad = [];
let col = [];
let song;

function preload() {
  song = loadSound('Jane Doe.mp3');        // background music
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  frameRate(60);

    userStartAudio().then(() => {
    if (!song.isPlaying()) song.loop();
  });
}

function draw() {
  background(0);
  noStroke();

  for (let i = loc.length - 1; i >= 0 ; i--) {
    loc[i].add(vel[i]);
    col[i].setAlpha(random(100, 180));
    fill(col[i]);
    circle(loc[i].x, loc[i].y, rad[i]);
    
    if(loc[i].y > windowHeight && vel[i].y > 0){
      vel[i].y *= -0.2;
      rad[i] *= random(0.6, 0.8);
    }
    
    if(rad[i] <= 1){
      loc.splice(i,1);
      vel.splice(i,1);
      col.splice(i,1);
      rad.splice(i,1);
    } else {
      vel[i].y += 0.05;
      rad[i] *= random(0.97, 1.0);
    }
  }
}

function bomb(bx, by){
  let bombColor = color(random(basePalette));

  for (let i = 0; i < num; i++) {
    loc.push(createVector(bx, by));
    vel.push(p5.Vector.fromAngle(radians(random(0,360))).mult(random(1,6))); // faster for bigger spread
    col.push(bombColor);
    rad.push(random(1,6)); // slightly bigger sparks
  }
}

function mouseClicked(){
  bomb(mouseX, mouseY);
}
