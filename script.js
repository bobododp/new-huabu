const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const drawBtn = document.getElementById('drawBtn');
const selectBtn = document.getElementById('selectBtn');
const deleteBtn = document.getElementById('deleteBtn');
const colorPicker = document.getElementById('colorPicker');
const sizeSlider = document.getElementById('sizeSlider');

let isDrawing = false;
let isDragging = false;
let currentTool = 'draw';
let currentColor = '#000000';
let currentSize = 5;
let offsetX = 0;
let offsetY = 0;
let lastX, lastY;
let paths = [];
let currentPath = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    redraw();
}

function redraw() {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.save();
    ctx.translate(offsetX, offsetY);
    
    paths.forEach(path => {
        ctx.strokeStyle = path.color;
        ctx.lineWidth = path.size;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        if (path.points.length > 0) {
            ctx.moveTo(path.points[0].x, path.points[0].y);
            for (let i = 1; i < path.points.length; i++) {
                ctx.lineTo(path.points[i].x, path.points[i].y);
            }
            ctx.stroke();
        }
    });
    
    ctx.restore();
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

canvas.addEventListener('mousedown', (e) => {
    if (currentTool === 'draw') {
        isDrawing = true;
        currentPath = {
            color: currentColor,
            size: currentSize,
            points: [{ x: e.clientX - offsetX, y: e.clientY - offsetY }]
        };
    } else if (currentTool === 'select') {
        isDragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
    }
});

canvas.addEventListener('mousemove', (e) => {
    if (isDrawing && currentTool === 'draw') {
        currentPath.points.push({ x: e.clientX - offsetX, y: e.clientY - offsetY });
        redraw();
        ctx.save();
        ctx.translate(offsetX, offsetY);
        ctx.strokeStyle = currentColor;
        ctx.lineWidth = currentSize;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        if (currentPath.points.length > 0) {
            ctx.moveTo(currentPath.points[0].x, currentPath.points[0].y);
            for (let i = 1; i < currentPath.points.length; i++) {
                ctx.lineTo(currentPath.points[i].x, currentPath.points[i].y);
            }
            ctx.stroke();
        }
        ctx.restore();
    } else if (isDragging && currentTool === 'select') {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        offsetX += dx;
        offsetY += dy;
        lastX = e.clientX;
        lastY = e.clientY;
        redraw();
    }
});

canvas.addEventListener('mouseup', () => {
    if (isDrawing && currentTool === 'draw') {
        isDrawing = false;
        paths.push(currentPath);
    }
    if (isDragging) {
        isDragging = false;
    }
});

canvas.addEventListener('mouseout', () => {
    if (isDrawing && currentTool === 'draw') {
        isDrawing = false;
        paths.push(currentPath);
    }
    if (isDragging) {
        isDragging = false;
    }
});

drawBtn.addEventListener('click', () => {
    currentTool = 'draw';
    canvas.style.cursor = 'crosshair';
});

selectBtn.addEventListener('click', () => {
    currentTool = 'select';
    canvas.style.cursor = 'grab';
});

deleteBtn.addEventListener('click', () => {
    paths = [];
    redraw();
});

colorPicker.addEventListener('change', (e) => {
    currentColor = e.target.value;
});

sizeSlider.addEventListener('input', (e) => {
    currentSize = e.target.value;
});
