const sareeBtn = document.getElementById('saree-btn');
sareeBtn.addEventListener('click', function(){
    'sare-page,html'
    window.location.href = 'sare-page.html';
})

const threePieceBtn = document.getElementById('three-piece-btn');
threePieceBtn.addEventListener('click', function(){
    'three-piece.html'
    window.location.href = 'three-piece.html';
})

const westernBtn = document.getElementById('western-btn');
westernBtn.addEventListener('click', function(){
    'western.html'
    window.location.href = 'western.html';
})

const jewellaryBtn = document.getElementById('jewellary-btn');
 jewellaryBtn.addEventListener('click', function(){
    'jewellary.html'
    window.location.href = 'jewellary.html';
})

const makeupBtn = document.getElementById('makeup-btn');
 makeupBtn.addEventListener('click', function(){
    'makeup.html'
    window.location.href = 'makeup.html';
})

const showBtn = document.getElementById('show-btn');
 showBtn.addEventListener('click', function(){
    'show.html'
    window.location.href = 'show.html';
})


// saree page
const orderButtons = document.querySelectorAll('.order-btn')
orderButtons.forEach( button => {
    button,addEventListener('click', function(){
        alert('Order Confirm! thank you for order')
    })
} )