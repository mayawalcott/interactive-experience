let currRoom = 1;
let audioStarted = false;
let flower;
let scaling;
let bgMusic;
let completionSound;
let soundsFound = 0;
let soundsFound2 = 0;
let soundsFound3 = 0;
let bgJPEG;
let canvas;
let secondArtwork;
let thirdArtwork;
let imageHeight;
let imageWidth;
let meowSound;
let bellSound;
let pettingSound;
let shuffleSound;
let flowerSound;
let waterSound;
let ceramicSound;
let wavesSound;
let chatterSound;

let opacity;
let x;
let menuX;
let buttonX;
let buttonY;
let backX;
let backY;
let hovering;
let soundButtons = [];
let soundButtons2 = [];
let soundButtons3 = [];

async function setup() {
  canvas = createCanvas(900, 600);
  canvas.position((windowWidth - width)/2,
    (windowHeight - height)/2);

  flower = await loadImage("flowerkeptalivebyputtinginwater.webp");
  bgJPEG = await loadImage("bgJPEG.jpg");

  secondArtwork = await loadImage("1888 artwork.jpg");
  thirdArtwork = await loadImage("utagawaToyohiro.jpg");

  shuffleSound = await loadSound("updatedShuffle.m4a");
  waterSound = await loadSound("waterdroplet.wav");
  flowerSound = await loadSound("flowerstem.wav");

  pettingSound = await loadSound("pettingcatupdated.m4a");
  meowSound = await loadSound("catmeow.wav");
  bellSound = await loadSound("catbell.wav");

  ceramicSound = await loadSound("ceramic.wav");
  wavesSound = await loadSound("waterLapping.m4a");
  chatterSound = await loadSound("indistinctChatter.m4a");

  completionSound = await loadSound("completion.m4a");
  completionSound.amp(0.3);

  bgMusic = await loadSound("bgMusic.mp3");
  bgMusic.amp(0.2);
  bgMusic.loop(true);
  
  //button creation. includes boolean datatype, int, and string
   soundButtons = [
    { x: 0, y: 0, label: "shuffling", sound: shuffleSound, found: false, rippleSize: 0},
    { x: 0, y: 0, label: "water", sound: waterSound, found: false, rippleSize: 0},
    { x: 0, y: 0, label: "flower", sound: flowerSound, found: false, rippleSize: 0}
  ];

  soundButtons2 = [
    { x: width * 0.67, y: height * 0.675, label: "bell", sound: bellSound, found: false, rippleSize: 0},
    { x: width * 0.78, y: height * 0.54, label: "petting", sound: pettingSound, found: false, rippleSize: 0},
    { x: width * 0.55, y: height * 0.75, label: "meow", sound: meowSound, found: false, rippleSize: 0}
  ];

  soundButtons3 = [
    { x: width * 0.60, y: height * 0.72, label: "ceramics", sound: ceramicSound, found: false, rippleSize: 0},
    { x: width * 0.60, y: height * 0.50, label: "chatter", sound: chatterSound, found: false, rippleSize: 0},
    { x: width * 0.80, y: height * 0.78, label: "waves", sound: wavesSound, found: false, rippleSize: 0}
  ];
}

function draw() {
  background(0, 0, 82);

  if (bgMusic && audioStarted){
    if (currRoom == 1 || currRoom == 3){
      if (!bgMusic.isPlaying()){
        bgMusic.play();
      }
    } else {
      if (bgMusic.isPlaying()){
        bgMusic.stop();
      }
    }
  }

  if (bgJPEG){
    scaling = max(width/bgJPEG.width,
                 height/bgJPEG.height,);
  }

  imageHeight = bgJPEG.height * scaling;
  imageWidth = bgJPEG.width * scaling;

  image(bgJPEG, (width - imageWidth) / 2,
       (height - imageHeight) / 2,
       imageWidth, imageHeight);
  
  textAlign(CENTER, CENTER);
  textFont("Georgia");

  if (currRoom == 1) {
  push();

  // darkness for aesthetics
  noStroke();
  //see through rectangle to cast shadow over my background
  fill(8, 12, 18, 75);
  rect(0, 0, width, height);

  // darker on the left, fading toward the right
  for (x = 0; x < width * 0.7; x += 2) {

    /*as x goes from left to right lower opacity meaning
    make my background more visible
    */
    opacity = map(x, 0, width * 0.7, 210, 0);

    fill(8, 12, 18, opacity);
    rect(x, 0, 2, height);
  }

  // left align all my objects
  menuX = width * 0.1;

  //title
  textFont("Georgia");
  textAlign(LEFT, CENTER);
  textSize(64);
  fill(255, 239, 195);
  textStyle(BOLD);

  // title & title positioning 
  text("TinyTune", menuX, height * 0.26);

  let buttons = [
  { x: menuX, y: height * 0.49, w: 250, h: 50, label: "Begin Exploring"},
  { x: menuX, y: height * 0.49 + 70, w: 250, h: 50, label: "How to Play"}
];

  // example of array buttons
  for (let button of buttons) {
    let hovering =
      mouseX > button.x &&
      mouseX < button.x + button.w &&
      mouseY > button.y &&
      mouseY < button.y + button.h;

    if (hovering) {
      strokeWeight(3);
      stroke(255, 205, 120); // light yellow color
      fill(130, 85, 45, 200); //orange bg if touched
      
    } else {
      strokeWeight(1);
      stroke(170, 135, 85); // darker yellow
      fill(25, 20, 18, 180); //dark bg if not touched
    }

  //draws the actual buttons
  rect(button.x, button.y, button.w, button.h, 8);

  noStroke();
  fill(255, 239, 210);
  textAlign(CENTER, CENTER);
  textSize(24);

  //arranges the label inside the middle
  text(
    button.label,
    button.x + button.w / 2,
    button.y + button.h / 2,
  );

  }

  // instructions
  textAlign(LEFT, CENTER);
  textFont("Georgia");
  textSize(16);
  fill(225, 216, 195);

  text(
    "Explore paintings through discovering their sounds",
    menuX,
    height * 0.88
  );

    textSize(14);
    text("Click anywhere to enable music", menuX, height * 0.93);

  pop();
} //end of room1

  //room with flower
  if (currRoom == 2){
    push();

    if (flower){
      scaling = min(width/flower.width,
                 height/flower.height);

      imageHeight = flower.height * scaling;
      imageWidth = flower.width * scaling;

      image(flower, (width - imageWidth) / 2,
       (height - imageHeight) / 2,
       imageWidth, imageHeight);
    }

    noStroke();
    fill(55, 32, 20, 230);
    rect(0, 0, width, 90);
    textFont("Georgia");
    textAlign(CENTER, CENTER);
    textStyle(NORMAL);
    textSize(24);
    fill(255, 239, 195);

    text(
      "Click on the interactive to heard their sounds.", width/2, 45);

    // starting pos for the buttons
soundButtons[0].x = width * 0.25;
soundButtons[0].y = height * 0.85;

soundButtons[1].x = width * 0.50;
soundButtons[1].y = height * 0.65;

soundButtons[2].x = width * 0.38;
soundButtons[2].y = height * 0.75;

// draw each button
for (let button of soundButtons) {
  createRippleEffect(button);
  customButton(button);
}

  //counter
  noStroke();
  fill(55, 32, 20, 230);
  rect(width - 180, height - 80, 160, 60, 8);

  fill(255, 239, 210);
  textAlign(CENTER, CENTER);
  textStyle(NORMAL);
  textSize(20);

if (soundsFound == 3){
  text("3/3 complete!", width - 100, height - 50);

  //flashing the go next message
  if (millis() % 2000 < 1000){
    noStroke();
    fill(255, 239, 195);
    textSize(22);
    textAlign(CENTER, CENTER);

    text("Press [SPACE] to continue", width / 2, 135);
  }
} else {
  text(soundsFound + "/3", width - 100, height - 50);
}
    pop();
  } 

  //HowToPlay Room
  if (currRoom == 3){
    push();

    noStroke();
    //see through rectangle to cast shadow over my background
    fill(8, 12, 18, 150);
    rect(0, 0, width, height);

    textFont("Georgia");
    textAlign(CENTER, CENTER);
    textStyle(NORMAL);
    fill(255, 239, 195);

    //header
    textSize(48);
    text("How to Play", width / 2, height * 0.25);

    textSize(24);
    text("Click on the interactive elements in the painting\nto hear their sounds.\n Listen to each element before moving on to the next painting.\n The counter in the corner tracks your progress.\n For example, 2/3 means you have listened to two of the three sound elements.\nOnce you have listened to them all you can explore other artworks!", width / 2, height * 0.60);

    //back button to main menu
    backX = width / 2 - 90;
    backY = height * 0.85;

    hovering =
    mouseX > backX &&
    mouseX < backX + 180 &&
    mouseY > backY &&
    mouseY < backY + 50;

    if (hovering) {
    strokeWeight(3);
    stroke(255, 205, 120);
    fill(130, 85, 45, 200);
      
  } else {
    strokeWeight(1);
    stroke(170, 135, 85);
    fill(25, 20, 18, 180);
}

    rect(backX, backY, 180, 50, 8);
    // button label
    noStroke();
    fill(255, 239, 210);
    textAlign(CENTER, CENTER);
    textStyle(NORMAL);
    textSize(20);
    text("Back to Menu", backX + 90, backY + 25);
    
    pop();
  } //end of room3

  //room 4
  if (currRoom == 4){
  push();

  background(0);
  if (secondArtwork){
    image(secondArtwork, 0, 0, width, height);
  }

  for (let button of soundButtons2){
    createRippleEffect(button);
    customButton(button);
  }

  //counter
  noStroke();
  fill(55, 32, 20, 230);
  rect(width - 180, height - 80, 160, 60, 8);

  fill(255, 239, 210);
  textAlign(CENTER, CENTER);
  textStyle(NORMAL);
  textSize(20);

  if (soundsFound2 == 3){
    text("3/3 complete!", width - 100, height - 50);

    //flashing the go next message
    if (millis() % 2000 < 1000){
      noStroke();
      fill(145, 25, 65);
      textSize(22);
      textAlign(CENTER, CENTER);

      text("Press [SPACE] to continue", width / 2, height - 40);
    }

  } else {
    text(soundsFound2 + "/3", width - 100, height - 50);
  }

    pop();
  }

  //third artwork
  if (currRoom == 5){
    push();

    background(0);

    if (thirdArtwork){
      //put artwork in canvas without stretching
      scaling = min(width / thirdArtwork.width, 
                         height / thirdArtwork.height);

      imageHeight = thirdArtwork.height * scaling;
      imageWidth = thirdArtwork.width * scaling;

      image(thirdArtwork, (width - imageWidth) / 2,
       (height - imageHeight) / 2,
       imageWidth, imageHeight);
    }

    //drawing buttons
    for (let button of soundButtons3){
      createRippleEffect(button);
      customButton(button);
    }

    noStroke();
    fill(25, 55, 75, 230);
    rect(width - 180, height - 80, 160, 60, 8);

    fill(225, 240, 245);
    textAlign(CENTER, CENTER);
    textStyle(NORMAL);
    textSize(20);

    if (soundsFound3 == 3){
      text("3/3 complete!", width - 100, height - 50);

      if (millis() % 2000 < 1000){
        noStroke();
        fill (225, 240, 245);
        textSize(22);
        textAlign(CENTER, CENTER);

        text("Press [SPACE] to restart the experience",
            width / 2, height - 110);
      }
    } else {
      text(soundsFound3 + "/3", width - 100, height - 50);
    }

     pop();
  }
}

function keyPressed(){
  if (key === " "){

    /*if space is pressed go from 1st artwork
    to second artwork*/
    if (currRoom == 2 && soundsFound == 3){
      for (let button of soundButtons){
        /*when switching to the next room if it is
        still playing stop playing audio*/
        button.sound.stop();
      }

      currRoom = 4;

    } else if (currRoom == 4 && soundsFound2 == 3){
      for (let button of soundButtons2){
        /*when switching to the next room if it is
        still playing stop playing audio*/
        button.sound.stop();
      }

      currRoom = 5;

    } else if (currRoom == 5 && soundsFound3 == 3){

      //stop audio + reset sound buttons
      for (let buttons of [
        soundButtons,
        soundButtons2,
        soundButtons3
      ]){
        for (let button of buttons){
          button.sound.stop();
          button.found = false;
          button.rippleSize = 0;
        }
      }

      completionSound.stop();

      //resetting my counters
      soundsFound = 0;
      soundsFound2 = 0;
      soundsFound3 = 0;

      //return to the main menu
      currRoom = 1;
    }

    return false;
  }
}

function mousePressed(){

  userStartAudio();
  audioStarted = true;
  
  if (currRoom == 1){

    //loc fo the how to play button
    buttonX = width * 0.1;
    buttonY = height * 0.49;

    //is the click in the box? this is the check
    if (
      mouseX > buttonX &&
      mouseX < buttonX + 250 &&
      mouseY > buttonY &&
      mouseY < buttonY + 50
    ){
      currRoom = 2;
    }

    buttonY = height * 0.49 + 70;

    if (
      mouseX > buttonX &&
      mouseX < buttonX + 250 &&
      mouseY > buttonY &&
      mouseY < buttonY + 50
    ){
      currRoom = 3;
    }

  } else if (currRoom == 2){

    //check if a sound circle is clicked
    for (let button of soundButtons){
      let touching =
        dist(mouseX, mouseY, button.x, button.y) < 18;

      if (touching){
        button.rippleSize = 36;
        //play if the sound is not already playing
        if (!button.sound.isPlaying()){
          button.sound.play();

          //count this button the first time
          if (button.found == false){
            button.found = true;
            soundsFound++;

            if (soundsFound == 3){
              completionSound.play();
            }
          }
        }
      }
    }

  } else if (currRoom == 4){

   // check if it is clicked
    for (let button of soundButtons2){
      let touching = dist(mouseX, mouseY, button.x, button.y) < 18;

      if (touching){
        button.rippleSize = 36;

        //play sound if not playing
        if (!button.sound.isPlaying()){
          button.sound.play();

          if (button.found == false){
          button.found = true;
          soundsFound2++;

            if (soundsFound2 == 3){
              completionSound.play();
            }
        }
      }
    }
   }
  } else if (currRoom == 5){

  for (let button of soundButtons3){
    let touching =
      dist(mouseX, mouseY, button.x, button.y) < 18;

    if (touching){
      button.rippleSize = 36;

      //play sound if not playing
      if (!button.sound.isPlaying()){
        button.sound.play();

        /*count this button the first time, meaning we count each sound only once*/
        if (button.found == false){
          button.found = true;
          soundsFound3++;

          //play the completion sound once when all three are found
          if (soundsFound3 == 3){
            completionSound.play();
          }
        }
      }
    }
  }
    
  } else if (currRoom == 3){
    backX = width / 2 - 90;
    backY = height * 0.85;

    if (
      mouseX > backX &&
      mouseX < backX + 180 &&
      mouseY > backY &&
      mouseY < backY + 50
    ){
      currRoom = 1;
    }

  } //end of else if
} //end of if

function customButton(button){

  //check if the mouse is touching the button
  let touching = dist(mouseX, mouseY, button.x, button.y) < 18;

  if (currRoom == 5){
    if (touching){
      fill(100, 165, 195, 170);
      
    } else {
      fill(35, 80, 110, 120);
      
    }
    stroke(125, 185, 210, 220);

  } else if (currRoom == 4){
    if (touching){
      fill(255, 80, 130, 150); //orange bg if touched
      
    } else {
      fill(150, 35, 80, 100);
      
    }
    stroke(240, 125, 165, 210);

  } else {
    if (touching){
      fill(130, 85, 45, 150);
      
    } else {
      fill(55, 32, 20, 100);
      
    }
    stroke(170, 135, 85, 210);
  }

  strokeWeight(2);
  circle(button.x, button.y, 36);

  //draw label underneath
  noStroke();

  if (currRoom == 5){
    fill(225, 240, 245);
  } else if (currRoom == 4){
    fill(145, 25, 65);
  } else {
    fill(255, 239, 210);
  }

  textAlign(CENTER, CENTER);
  textSize(16);
  text(button.label, button.x, button.y + 38);

}

function createRippleEffect(button){

  //if its unpressed no effect plays
  if (button.rippleSize > 0){
    push();
    noFill();

    if (currRoom == 5){
      //blue ripple
      //outline fades as ripple grows
      stroke(125, 185, 210, 255 - button.rippleSize * 3);
    } else if (currRoom == 4){
      //outline fades as ripple grows
      stroke(240, 100, 155, 255 - button.rippleSize * 3);
    } else {
       //outline fades as ripple grows
    stroke(255, 205, 120, 255 - button.rippleSize * 3);   
    }

    strokeWeight(2);
    circle(button.x, button.y, button.rippleSize);
    pop();

    //increase ripple effect
    button.rippleSize += 1;

    //stop threshold and startover
    if (button.rippleSize >= 80){
      button.rippleSize = 0;
    }
    
  }
  
}

function windowResized(){
 canvas.position((windowWidth - width)/2,
    (windowHeight - height)/2); 
}