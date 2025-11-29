let rainDropsY = [];
const numRainDrops = 30;

let isLightOn = true;
let lastToggleTime = 0;
const flickerInterval = 1500;

function setup() {
  createCanvas(600, 400);
  for (let i = 0; i < numRainDrops; i++) {
    rainDropsY.push(i * -15); 
  }
}

function keyPressed() {
  if (key === 's') {
    saveGif('cat', 7);
  }
}

function draw() {
  background(2, 2, 120);
  noStroke();
  rectMode(CENTER);

  fill(50);
  rect(300, 400, 600, 250);

  fill(50, 50, 125.5);
  ellipse(50, 305, 200, 34);
  ellipse(550, 325, 200, 34);
  ellipse(450, 275, 100, 17);

  if (millis() - lastToggleTime > flickerInterval) {
    isLightOn = !isLightOn;
    lastToggleTime = millis();
  }

  if (isLightOn) {
    fill(255, 255, 100);
  } else {
    fill(0, 0, 0);
  }
  triangle(255, -200, 100, 480, 500, 480);

  if (isLightOn) {
    fill(120, 200, 0);
  } else {
    fill(0, 100, 255);
  }
  ellipse(292, 335, 300, 100);

  if (isLightOn) {
    fill(100);
  } else {
    fill(255);
  }
  arc(275, 120, 160, 200, radians(-30), radians(240));
  triangle(275, 120, 205, 320, 400, 320);

  fill(255, 255, 100);
  circle(240, 140, 35);
  circle(300, 150, 35);

  fill(100, 100, 200);
  circle(240, 140, 15);
  circle(300, 150, 15);
  triangle(260, 190, 265, 160, 275, 190);

  fill(100);
  triangle(260, 190, 265, 180, 275, 190);

  fill(100, 100, 255);
  let rainX_positions_pattern = [45, 70, 80, 99, 99, 79, 190, 137, 455, 525, 585, 520, 385, 444];
  const patternLength = rainX_positions_pattern.length;

  for (let i = 0; i < numRainDrops; i++) {
    let currentX = rainX_positions_pattern[i % patternLength]; 

    rect(currentX, rainDropsY[i], 2, 20);
    rainDropsY[i] += 5;

    if (rainDropsY[i] > height + 20) {
      rainDropsY[i] = -20;
    }
  }
}