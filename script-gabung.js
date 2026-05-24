document.getElementById('formPendaftaran').addEventListener('submit', function(e) {
    e.preventDefault(); 

    const nama = document.getElementById('nama').value;
    const btn = this.querySelector('button');
    const notif = document.getElementById('notif');
});


const btnTabMember = document.getElementById('btn-tab-member');
const btnTabEvent = document.getElementById('btn-tab-event');


const wrapperMember = document.getElementById('wrapper-daftar-member');
const wrapperEvent = document.getElementById('wrapper-daftar-event');

function aktifkanTabMember() {
    
    wrapperMember.style.display = 'block';
    wrapperEvent.style.display = 'none';
    
   
    btnTabMember.classList.add('active');
    btnTabEvent.classList.remove('active');
}


function aktifkanTabEvent() {
   
    wrapperEvent.style.display = 'block';
    wrapperMember.style.display = 'none';
    
    
    btnTabEvent.classList.add('active');
    btnTabMember.classList.remove('active');
}


btnTabMember.addEventListener('click', aktifkanTabMember);
btnTabEvent.addEventListener('click', aktifkanTabEvent);