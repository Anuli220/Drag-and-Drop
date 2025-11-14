const boxes = document.querySelectorAll(".box");

const dropzone = document.getElementById("dropZone");

boxes.forEach(box => {
    box.addEventListener("dragstart",()=>{
        box.classList.add("dragging");
        event.dataTransfer.setData('text/plain',box.id);
    })
    box.addEventListener("dragend",()=>{
        box.classList.remove("dragging");
    })
});

dropzone.addEventListener("dragover",e=>{
    e.preventDefault();
    dropzone.classList.add("dragover");
})

dropzone.addEventListener("dragleave",()=>{
    dropzone.classList.remove("dragover");
});

dropzone.addEventListener("drop",e=>{
    e.preventDefault();
    const boxId = e.dataTransfer.getData('text/plain');
    const box = document.getElementById(boxId);
    dropzone.appendChild(box);
    dropzone.classList.remove("dragover");
})

let resetGame = document.getElementById("resetGame").addEventListener("click",()=>{
    const allBoxes = [...document.querySelectorAll(".box")];
    allBoxes.forEach(b=>source.appendChild(b));
})