const studentForm = document.getElementById('studentForm');
const formMessage = document.getElementById('formMessage');
const cardResult = document.getElementById('cardResult');

studentForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const studentName = document.getElementById('studentName').value.trim();
    const schoolName = document.getElementById('schoolName').value.trim();
    const course = document.getElementById('course').value.trim();

    if (!studentName || !schoolName || !course) {
        cardResult.hidden = true;
        formMessage.textContent = 'Please fill in all fields before generating your card.';
        return;
    }

    document.getElementById('cardStudentName').textContent = studentName;
    document.getElementById('cardSchoolName').textContent = schoolName;
    document.getElementById('cardCourse').textContent = course;
    formMessage.textContent = '';
    cardResult.hidden = false;
});
