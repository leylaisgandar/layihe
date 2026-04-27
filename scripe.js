const inputArea = document.querySelector('.input-area');
const input = document.querySelector('#inpt');
const plusBtn = document.querySelector('.increase');
const addBtn = document.querySelector('.add');
const listPart = document.querySelector('.list');
const sortBtn = document.querySelector('#btn-srt');
const sortImg = sortBtn.querySelector('img');
const clearInputBtn = document.querySelector('.delete-img');

let arr = []; 
let increasing= true; 

plusBtn.addEventListener('click', () => {
    inputArea.classList.remove('hidden'); 
    input.select(); 
});

clearInputBtn.addEventListener('click', () => input.value = '');

clearInputBtn.addEventListener('mouseover', () => clearInputBtn.src = "./photo/purple-x.png");
clearInputBtn.addEventListener('mouseout', () => clearInputBtn.src = "./photo/delete-grey.png");

function showTasks() {
    listPart.innerHTML = '';
    arr.forEach((item, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${index + 1}. ${item}</span>
            <div class="btn-group">
                <button onclick="editArr(${index})" class="edit-btn">
                    <img src="./photo/edit.png" class="edit-icon-img">
                </button>
                <button onclick="deleteArr(${index})" class="delete-btn">
                    <img src="./photo/delete-grey.png" class="delete-icon-img">
                </button>
            </div>
        `;
        listPart.appendChild(li);

        const deleteImg = li.querySelector('.delete-icon-img');
        const editImg = li.querySelector('.edit-icon-img');

        deleteImg.addEventListener('mouseover', () => deleteImg.src = "./photo/purple-x.png");
        deleteImg.addEventListener('mouseout', () => deleteImg.src = "./photo/delete-grey.png");

        editImg.addEventListener('mouseover', () => editImg.src = "./photo/edit-purple.png");
        editImg.addEventListener('mouseout', () => editImg.src = "./photo/edit.png");
    });
}

addBtn.addEventListener('click', () => {
    if (input.value.trim() !== "") {
        arr.push(input.value);
        input.value = '';
        inputArea.classList.add('hidden');
        showTasks();
    }
});

function deleteArr(index){
    arr.splice(index, 1);
    showTasks();
};

function editArr(index){
    const li = listPart.children[index];
    li.innerHTML = `
        <input type="text" value="${arr[index]}" class="inline-edit">
        <button class="save-btn"><img src="./photo/add.png"></button>
    `;
    
    const saveBtn = li.querySelector('.save-btn');
    const inlineInp = li.querySelector('.inline-edit');

    const save = () => {
        arr[index] = inlineInp.value;
        showTasks();
    };

    saveBtn.addEventListener('click', save);
    inlineInp.addEventListener('keydown', (e) => {
         if(e.key === 'Enter') save();
         });

    

    inlineInp.select();
    const len = inlineInp.value.length;
    inlineInp.setSelectionRange(len, len); 
};

sortBtn.addEventListener('click', () => {
    if (increasing) {
        arr.sort((a, b) => a.localeCompare(b, 'az'));
        sortImg.src = "./photo/mark-up.png"; 
    } else {
        arr.sort((a, b) => b.localeCompare(a, 'az'));
        sortImg.src = "./photo/mark-down.png"; 
    }
    increasing = !increasing;
    showTasks();
});

sortBtn.addEventListener('mouseover', () => {
    sortImg.src = increasing ? "./photo/mark-black.png" : "./photo/mark-up-black.png";
});

sortBtn.addEventListener('mouseout', () => {
    sortImg.src = increasing ? "./photo/mark-down.png" : "./photo/mark-up.png";
});