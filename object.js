let obj =[
    {
        img:"image.png",
        title:"Drink",
        Description:"juice is very healthy",
        price:1200,
    },
    {
        img:"image.png",
        title:" Soft Drink",
        Description:"juice is very healthy",
        price:1000,
    },
    {
        img:"image.png",
        title:"Cold Drink",
        Description:"juice is very healthy",
        price:1300,
    },
    {
        img:"image.png",
        title:" strawberry Drink",
        Description:"juice is very healthy",
        price:1800
    }
]

 var $cards = $("#cards");
 
 $.each(obj,function (index ,item) {
 $cards.append(
 ` <div class="col-lg-3 col-md-6 col-sm-12">
            <div class="card" style="width: 18rem;">
                <img src="${item.img}" class="card-img-top" alt="">
                <div class="card-body">
                    <h5 class="card-title">${item.title}</h5>
                    <p class="card-text">${item.Description}</p>
                    <p class="card-text">${item.price}</p>
                </div>
            </div>
          </div>`


 );
 
  
 });

