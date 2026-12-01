const hour = new Date().getHours();

const img = document.getElementById('website-poster');

if (hour >= 0 && hour <= 2){
	img.src = './images/posters/00-02.jpg'	
}
else if (hour >= 3 && hour <= 5){
	img.src = './images/posters/03-05.jpg'
}
else if (hour >= 6 && hour <= 8){
	img.src = './images/posters/06-08.jpg'
}
else if (hour >= 9 && hour <= 10){
	img.src = './images/posters/09-10.png'
}
else if (hour >= 11 && hour <= 12){
	img.src = './images/posters/11-12.jpg'
}
else if (hour >= 13 && hour <= 15){
	img.src = './images/posters/13-15.jpg'
}
else if (hour >= 16 && hour <= 18){
	img.src = './images/posters/16-18.jpg'
}
else if (hour >= 19 && hour <= 20){
	img.src = './images/posters/19-20.jpg'
}
else{
	img.src = './images/posters/21-23.jpg'
}
img.alt = 'Website poster'
