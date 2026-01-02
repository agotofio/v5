
function openDish(title,desc){
  document.getElementById('dish-title').innerText=title;
  document.getElementById('dish-desc').innerText=desc;
  document.getElementById('modal').style.display='block';
}
function closeDish(){
  document.getElementById('modal').style.display='none';
}
