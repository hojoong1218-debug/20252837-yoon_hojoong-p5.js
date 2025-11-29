function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(2,2,120);
  noStroke();
  rectMode(CENTER);
  
  fill(50);
  rect(300, 400, 600, 250);
  
  fill(50, 50, 125.5);
  ellipse(50, 305, 200, 34);
  ellipse(550, 325, 200, 34);
  ellipse(450, 275, 100, 17);
  
  fill(255, 255, 100);
  triangle (255, -200, 100, 480, 500, 480);
  
  fill(120, 200, 0);
  ellipse(292, 335, 300, 100);
  
  fill(100);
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
  rect(45,80,2,20);
  rect(70,123,2,20);
  rect(80,213,2,20);
  rect(99,283,2,20);
  rect(99,283,2,20);
  rect(79,334,2,20);
  rect(190,25,2,20);
  rect(137,90,2,20);
  rect(455,320,2,20);
  rect(525,30,2,20);
  rect(585,220,2,20);
  rect(520,189,2,20);
  rect(385,60,2,20);
  rect(444,80,2,20);
}