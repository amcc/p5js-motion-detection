let video;
let rows = 50;
let prevPixels = [];

function setup() {
  createCanvas(640, 480);
  video = createCapture(VIDEO, { flipped: true });
  let gridSize = width / rows;
  video.size(width / gridSize, height / gridSize);
}

function draw() {
  background(220);
  //image(video, 0, 0, width, height);
  video.loadPixels();
  noStroke();

  if (prevPixels.length > 0) {
    for (let y = 0; y < video.height; y++) {
      for (let x = 0; x < video.width; x++) {
        let index = (x + y * video.width) * 4;
        let r = video.pixels[index + 0];
        let g = video.pixels[index + 1];
        let b = video.pixels[index + 2];
        let pr = prevPixels[index + 0];
        let pg = prevPixels[index + 1];
        let pb = prevPixels[index + 2];

        let distance = dist(r, g, b, pr, pg, pb);
        
        if (distance > 50) {
          fill(255, 0, 0);
        } else {
          fill(r, g, b);
        }
        
        let squareSize = ceil(width / video.width);
        square(x * squareSize, y * squareSize, squareSize);
      }
    }
  }

  prevPixels = [...video.pixels];
}

function mousePressed() {
  saveCanvas("pixelPerson", "jpg");
}
