const images = [{
    image: "./image/img1.jpg",
    name: "neture",
},
{
    image: "./image/img2.jpg",
    name: "mountain View",
},
{
    image: "./image/img3.jpg",
    name: "River View",
},
{
    image: "./image/img4.avif",
    name: "Lack View",
},
{
    image: "./image/img5.jpg",
    name: "Forest View",
},
{
    image: "./image/img6.jpg",
    name: "garden View",
}
];
let index=0;
function showImage(){
    document.getElementById("sliderImage").src=images[index].image;
    document.getElementById("imageName").innerHTML=images[index].name;
}
function nextImage(){
    index++;
    if(index>=images.length){
        index=0;
    }
    showImage();
}
function previousImage(){
    index--;
    if(index<0){
        index=images.length-1;
    }
    showImage();
}