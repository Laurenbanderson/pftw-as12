function setup() {
    createCanvas(600, 800);
  }

  let buttons = [
    {x: 230, y: 75, r: 20}, // index 0 power
    {x: 290, y: 115, w: 20, h: 45}, // index 1 direction up
    {x: 290, y: 165, w: 20, h: 45}, // index 2 direction down
    {x: 245, y: 150, w: 40, h: 20}, // index 3 direction left
    {x: 315, y: 150, w: 40, h: 20}, // index 4 direction right
    {x: 300, y: 250, r: 50}, // index 5 A button
    {x: 300, y: 300, r: 20}, // index 6 home
    {x: 270, y: 300, r: 20}, // index 7 minus
    {x: 330, y: 300, r: 20}, // index 8 plus
    {x: 300, y: 460, r: 40}, // index 9 one
    {x: 300, y: 520, r: 40}, // index 10 two
  ];
  
  let sound = [];

  function preload() {
    sound[0] = loadSound('assets/0.mp3');
    sound[1] = loadSound('assets/1.mp3');
    sound[2] = loadSound('assets/2.mp3');
    sound[3] = loadSound('assets/3.mp3');
    sound[4] = loadSound('assets/4.mp3');
    sound[5] = loadSound('assets/5.mp3');
    sound[6] = loadSound('assets/6.mp3');
    sound[7] = loadSound('assets/7.mp3');
    sound[8] = loadSound('assets/8.mp3');
    sound[9] = loadSound('assets/9.mp3');
    sound[10] = loadSound('assets/10.mp3');
  }

  function mousePressed() {

    let pressedButton = -1;

    for (let press = 0; press < buttons.length; press++){
        let button = buttons[press];
        if (button.r !== undefined){
            let d = dist(mouseX, mouseY, button.x, button.y);

        if (d < button.r){
            pressedButton = press;
            console.log("button " + press + " clicked");
        break;
        }
        }
        else if (button.w !== undefined && button.h !== undefined){
            if (
            mouseX > button.x &&
            mouseX < button.x + button.w &&
            mouseY > button.y &&
            mouseY < button.y + button.h
            ){
        pressedButton = press;
        console.log("button " + press + " clicked");
        break;
            }
    }
  }
  if (pressedButton !== -1) {

    for (let press = 0; press < sound.length; press++) {
        sound[press].stop();
}
sound[pressedButton].play();
}
}

  function draw() {
    background(222, 222, 222);
    
    stroke('black');
    strokeWeight(1);
    fill('none');
    rect(200, 50, 200, 600, 20);
    
    //power button
    ellipse(230, 75, 20);
    textSize(8);
    fill('black');
    text('POWER', 215, 98);
    
    //directional pad
      //up
    fill('none');
    rect(290, 115, 20, 45);
      //down
    rect(290, 165, 20, 45);
      //left
    rect(245, 150, 40, 20);
      //right
    rect(315, 150, 40, 20);
    
    //A button
    ellipse(300, 250, 50);
    textSize(16);
    fill('black');
    text('A', 295, 255);
    
    //home button & row
    fill('none');
    ellipse(300, 300, 20);
    textSize(8);
    fill('black');
    text('HOME', 288, 320);
    //minus button
    fill('none');
    ellipse(270, 300, 20);
    line(265, 300, 275, 300);
    //plus button
    ellipse(330, 300, 20);
    line(325, 300, 335, 300);
    line(330, 295, 330, 305);
    
    //detail dots
    strokeWeight(3)
    point(300, 350);
    point(285, 350);
    point(315, 350);
    strokeWeight(4)
    point(300, 360);
    point(285, 360);
    point(315, 360);
    strokeWeight(5)
    point(300, 370);
    point(285, 370);
    point(315, 370);
    strokeWeight(5)
    point(300, 380);
    point(285, 380);
    point(315, 380);
    strokeWeight(4)
    point(300, 390);
    point(285, 390);
    point(315, 390);
    strokeWeight(3)
    point(300, 400);
    point(285, 400);
    point(315, 400);
    
    //1 button
    strokeWeight(1);
    ellipse(300, 460, 40);
    textSize(16);
    fill('black');
    text('1', 296, 465);
    //2 button
    fill('none')
    ellipse(300, 520, 40);
    textSize(16);
    fill('black');
    text('2', 296, 525);
    
    //player indicator
    fill('blue');
    square(242, 560, 10);
    fill('none');
    square(277, 560, 10);
    square(312, 560, 10);
    square(347, 560, 10);
  
    //branding text
    textSize(26);
    fill('black');
    text('Wii', 283, 620);
    
    //directional lines
    strokeWeight(2);
    line(300, 120, 300, 140);
    line(300, 180, 300, 200);
    line(250, 160, 270, 160);
    line(330, 160, 350, 160);
  
  }