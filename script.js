const questions = [
    {
        question: "HTML ย่อมาจากอะไร?",
        options: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "Hyper Text Marketing Language", "Hyper Tool Multi Language"],
        answer: 1
    },
    {
        question: "HTML tag ใดใช้สร้างรายการแบบมีลำดับ?",
        options: ["&lt;ul&gt;", "&lt;ol&gt;", "&lt;li&gt;", "&lt;dl&gt;"],
        answer: 1
    },
    {
        question: "CSS ใช้สำหรับอะไร?",
        options: ["จัดการโครงสร้างเว็บ", "ตกแต่งและจัดรูปแบบเว็บ", "เขียนโปรแกรมฝั่งเซิร์ฟเวอร์", "สร้างฐานข้อมูล"],
        answer: 1
    },
    {
        question: "JavaScript คืออะไร?",
        options: ["ภาษาสำหรับตกแต่งเว็บ", "ภาษาสำหรับสร้างโครงสร้างเว็บ", "ภาษาสำหรับเพิ่มความโต้ตอบให้เว็บ", "ภาษาสำหรับจัดการฐานข้อมูล"],
        answer: 2
    },
    {
        question: "คำสั่งใดใช้แสดงข้อความใน JavaScript?",
        options: ["print()", "console.log()", "echo()", "message()"],
        answer: 1
    },
    {
        question: "CSS Selector ใดใช้เลือก element ตาม id?",
        options: [".idname", "#idname", "idname", "*idname"],
        answer: 1
    },
    {
        question: "HTML tag ใดใช้สร้างลิงก์?",
        options: ["&lt;a&gt;", "&lt;link&gt;", "&lt;href&gt;", "&lt;url&gt;"],
        answer: 0
    },
    {
        question: "JavaScript สามารถแทรกใน HTML ได้อย่างไร?",
        options: ["&lt;js&gt;", "&lt;javascript&gt;", "&lt;script&gt;", "&lt;code&gt;"],
        answer: 2
    },
    {
        question: "CSS property ใดใช้เปลี่ยนสีพื้นหลัง?",
        options: ["color", "background-color", "bgcolor", "background"],
        answer: 1
    },
    {
        question: "HTML tag ใดใช้สร้างหัวข้อใหญ่ที่สุด?",
        options: ["&lt;h1&gt;", "&lt;header&gt;", "&lt;head&gt;", "&lt;h6&gt;"],
        answer: 0
    }
];

let current = 0;
let score = 0;
let selected = null;

function showQuestion() {
    const q = questions[current];
    const quizBox = document.getElementById('quiz-box');
    let optionsHtml = '';
    for (let i = 0; i < q.options.length; i++) {
        let btnClass = '';
        if (selected !== null) {
            if (i === selected && selected === q.answer) btnClass = 'correct';
            else if (i === selected && selected !== q.answer) btnClass = 'incorrect';
            else if (i === q.answer) btnClass = 'correct';
        } else if (i === selected) {
            btnClass = 'selected';
        }
        optionsHtml += `<li><button onclick="selectOption(${i})" class="${btnClass}" ${selected !== null ? 'disabled' : ''}>${q.options[i]}</button></li>`;
    }
    quizBox.innerHTML = `
        <div class="question">${current + 1}. ${q.question}</div>
        <ul class="options">${optionsHtml}</ul>
    `;
    document.getElementById('next-btn').style.display = selected !== null ? 'block' : 'none';
}

window.selectOption = function(i) {
    selected = i;
    showQuestion();
    document.getElementById('next-btn').style.display = 'block';
}

document.getElementById('next-btn').onclick = function() {
    if (selected === questions[current].answer) score++;
    current++;
    selected = null;
    if (current < questions.length) {
        showQuestion();
        this.style.display = 'none';
    } else {
        showResult();
    }
};

function showResult() {
    document.getElementById('quiz-box').style.display = 'none';
    document.getElementById('next-btn').style.display = 'none';
    document.getElementById('result').style.display = 'block';
    document.getElementById('result').innerHTML = `คุณได้คะแนน ${score} จาก ${questions.length} ข้อ!`;
}

showQuestion();
