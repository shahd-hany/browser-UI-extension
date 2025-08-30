let toggleImg=document.querySelector('.toggle-img');
let extensionData;
let extentionsList=document.querySelector('.extentions');
let logo=document.querySelector('.logo');
if(localStorage.getItem('extentions')){
    extensionData=JSON.parse(localStorage.getItem('extentions'));
    displayExtentions(extensionData)
}
else{
    getExtentions()
}
document.querySelector('.active-filter').addEventListener('click',()=>{
    activeFilter();

})
document.querySelector('.inactive-filter').addEventListener('click',()=>{
    inactiveFilter();

})
document.querySelector('.all').addEventListener('click',()=>{
    displayExtentions(extensionData)

})
document.getElementById('theme').addEventListener('click',()=>{
    document.documentElement.classList.toggle('dark')
    if(document.documentElement.classList.contains('dark')){
        toggleImg.setAttribute('src','./assets/images/icon-sun.svg');
        logo.setAttribute('src','./assets/images/logo-dark.svg')
    }
    else {
        toggleImg.setAttribute('src','./assets/images/icon-moon.svg')
        logo.setAttribute('src','./assets/images/logo.svg')

    }
})

function displayExtentions(data){
let box='';
data.map((ex,index)=>{
  
    box+=`
    <div class="extention bg-white border border-neutral-100 shadow p-4 rounded-2xl space-y-6  flex flex-col justify-between md:col-span-1 dark:bg-neutral-800 dark:border-neutral-600 " >
      <div class="caption flex gap-3">
        <div class="caption-img w-[8rem]">
          <img src=${ex.logo} alt=${ex.name}>
        </div>
        <div class="">
          <h2 class="font-noto font-bold text-lg text-neutral-900 dark:text-white ">${ex.name}</h2>
          <p class="font-noto text-neutral-600 dark:text-neutral-300 ">${ex.description}</p>
        </div>
      </div>
      <div class="extention-control flex justify-between">
          <button class="btn border-neutral-200 border bg-white  dark:border-neutral-600 hover:text-white dark:hover:text-neutral-900 dark:hover:bg-red-400 hover:font-medium hover:bg-red-700 dark:bg-neutral-800 dark:text-white  remove" data-id=${index}>Remove</button>

          <label class="inline-flex items-center me-5 cursor-pointer">
            <input type="checkbox" value="" class="sr-only peer active-switch" ${ex.isActive? "checked" : " "} data-id=${index}  >
            <div
              class="relative w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 dark:bg-neutral-600 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-red-700  dark:peer-checked:bg-red-400  peer-hover:bg-red-400 peer-hover:ring-red-400 dark:peer-hover:bg-red-600 ">
            </div>
          </label>

          
        </div>

    </div>
    `
})
 extentionsList.innerHTML=box;

document.querySelectorAll('.active-switch').forEach(el => {
    el.addEventListener('change', e => {
      let idx = e.target.dataset.id;
      extensionData[idx].isActive = e.target.checked;
      localStorage.setItem('extentions', JSON.stringify(extensionData));

    });

document.querySelectorAll('.btn').forEach((el)=>{
  el.addEventListener('click',(e)=>{
    document.querySelectorAll('.btn').forEach((el)=>{
      el.classList.remove('active-btn')
      el.classList.add('filter-btn')
    })
    e.target.classList.replace('filter-btn', 'active-btn');


  })
})
 })
document.querySelectorAll('.remove').forEach((el) => {
  el.addEventListener('click', (e) => {
    let exIndex = e.target.dataset.id; 
    extensionData.splice(exIndex, 1);  
    localStorage.setItem('extentions', JSON.stringify(extensionData));
    displayExtentions(extensionData);  
  });
});

}
async function getExtentions(){
    try {
        let response= await fetch('./data.json');
        extensionData=await response.json();
        localStorage.setItem('extentions',JSON.stringify(extensionData))
        displayExtentions(extensionData);
       
        
    } catch (error) {
        console.log("there is some error");
        
        
    }
}


function activeFilter(){
    let activeData=extensionData.filter((e)=>e.isActive)
    displayExtentions(activeData)
}
function inactiveFilter(){
    let inactiveData=extensionData.filter((e)=> !e.isActive)
    displayExtentions(inactiveData)

}
function removeExtention(){


}