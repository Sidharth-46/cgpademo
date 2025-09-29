// grade mapping table
const gradeMap = {
  "O": 10,
  "A+": 9,
  "A": 8,
  "B+": 7,
  "B": 6,
  "C": 5
};

// add a subject row (grade dropdown + credits)
function addSubject() {
  const container = document.getElementById("subjectsContainer");
  const div = document.createElement("div");
  div.innerHTML = `
    <select class="grade">
      <option value="">Grade</option>
      <option value="O">O</option>
      <option value="A+">A+</option>
      <option value="A">A</option>
      <option value="B+">B+</option>
      <option value="B">B</option>
      <option value="C">C</option>
    </select>
    <input type="number" step="0.1" placeholder="Credits" class="credits">
  `;
  container.appendChild(div);
}

// remove last subject row
function removeSubject() {
  const container = document.getElementById("subjectsContainer");
  if (container.lastChild) {
    container.removeChild(container.lastChild);
  }
}

// main calculation
function calculate() {
  const grades = Array.from(document.getElementsByClassName("grade"))
                      .map(el => el.value);
  const credits = Array.from(document.getElementsByClassName("credits"))
                       .map(el => parseFloat(el.value));

  let sumGP = 0, sumCred = 0;

  for (let i = 0; i < grades.length; i++) {
    if (!grades[i] || isNaN(credits[i])) {
      alert("Please select a grade and enter valid credits.");
      return;
    }
    const gradePoint = gradeMap[grades[i]];
    sumGP += gradePoint * credits[i];
    sumCred += credits[i];
  }

  if (sumCred === 0) {
    alert("Total credits cannot be zero.");
    return;
  }

  const semesterGPA = sumGP / sumCred;

  // update CGPA with previous if given
  let finalCgpa = semesterGPA;
  const prevCgpa = parseFloat(document.getElementById("prevCgpa").value);

  if (!isNaN(prevCgpa)) {
    finalCgpa = (prevCgpa + semesterGPA) / 2;
  }

  document.getElementById("result").innerHTML = `
    Semester GPA: ${semesterGPA.toFixed(2)} <br>
    Updated CGPA: ${finalCgpa.toFixed(2)}
  `;
}

// start with one subject row
addSubject();
