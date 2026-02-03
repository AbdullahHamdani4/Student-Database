let searchInputForm = document.getElementById("search-input-form");
let selectg = Array.from(document.getElementById("form-select").getElementsByTagName("option"));
let loader = document.querySelector(".loader");
let mainMenu = document.querySelector(".main-menu");
let studentRecord = document.querySelector(".student-record");
let allSemestersDiv = document.querySelector(".semesters-record");
let finalResult = document.querySelector(".final-result");
let studentNameSpan = document.getElementById("student-name");
let studentIdSpan = document.getElementById("student-id");
let dataBaseOfStudents = [];
function Constructer(name, id, mathematics, programming, computerBasics, english, it, programmingConcepts, discreteMath, digitalLogic, communication, pakistanStudies, dataStructures, databases, computerOrganization, statistics, technicalWriting, operatingSystems, softwareEngineering, networks, webDevelopment, linearAlgebra, artificialIntelligence, mobileDevelopment, cyberSecurity, userExperience, project) {
    this.name = name;
    this.id = id;
    this.semesters = [

        semister1 = {
            mathematics: mathematics,
            programming: programming,
            computerBasics: computerBasics,
            english: english,
            it: it
        },

        semister2 = {
            programmingConcepts: programmingConcepts,
            discreteMath: discreteMath,
            digitalLogic: digitalLogic,
            communication: communication,
            pakistanStudies: pakistanStudies
        },
        semister3 = {
            dataStructures: dataStructures,
            databases: databases,
            computerOrganization: computerOrganization,
            statistics: statistics,
            technicalWriting: technicalWriting
        },

        semister4 = {
            operatingSystems: operatingSystems,
            softwareEngineering: softwareEngineering,
            networks: networks,
            webDevelopment: webDevelopment,
            linearAlgebra: linearAlgebra
        },
        semister5 = {
            artificialIntelligence: artificialIntelligence,
            mobileDevelopment: mobileDevelopment,
            cyberSecurity: cyberSecurity,
            userExperience: userExperience,
            project: project
        }

    ]
};
dataBaseOfStudents.push(new Constructer(
    "Abdullah Hamdani",
    "45-A",
    78,
    85,
    72,
    69,
    80,
    74,
    67,
    71,
    76,
    82,
    88,
    79,
    70,
    65,
    73,
    84,
    81,
    77,
    90,
    68,
    86,
    83,
    75,
    78,
    92
));
dataBaseOfStudents.push(new Constructer(
    "Hassan Nawaz",
    "46-B",
    34,
    67,
    45,
    52,
    38,
    71,
    29,
    64,
    58,
    41,
    73,
    55,
    62,
    47,
    69,
    51,
    74,
    59,
    66,
    43,
    70,
    57,
    48,
    61,
    75

));
dataBaseOfStudents.push(new Constructer(
    "Umair Javed",
    "47-C",
    62,
    41,
    55,
    33,
    68,
    47,
    72,
    38,
    59,
    44,
    65,
    53,
    71,
    36,
    58,
    69,
    42,
    74,
    61,
    49,
    66,
    57,
    35,
    63,
    70

));
dataBaseOfStudents.push(new Constructer(
    "Daniyal Farhan",
    "48-D",
    45,
    58,
    32,
    66,
    41,
    37,
    70,
    29,
    54,
    63,
    48,
    35,
    61,
    44,
    57,
    68,
    39,
    72,
    50,
    31,
    65,
    46,
    34,
    59,
    71
));
dataBaseOfStudents.push(new Constructer(
    "Mehmood Aslam",
    "49-E",
    55,
    42,
    68,
    36,
    47,
    61,
    39,
    72,
    44,
    58,
    63,
    41,
    70,
    35,
    52,
    67,
    46,
    74,
    59,
    33,
    65,
    48,
    37,
    60,
    71

));
console.log(dataBaseOfStudents);
searchInputForm.addEventListener("submit", (e) => {
    let userRollNumber = "";
    let totalObtainedMarks = 0;
    let ifAnySemesterGotFailed = false;
    let finalGrade = "";
    let finalPercentage = "";
    e.preventDefault()

    //Getting user selected roll number
    if (select[0].selected) return;
    for (let i = 0; i < select.length; i++) {
        if (select[i].selected) {
            userRollNumber = select[i].textContent;
        }
    }

    let userSelectedRollNumber = dataBaseOfStudents.findIndex((each) => each.id == userRollNumber);//Finding which student matches the selected roll Number

    //Name and Id field getting updated
    studentNameSpan.innerText = dataBaseOfStudents[userSelectedRollNumber].name;
    studentIdSpan.innerText = dataBaseOfStudents[userSelectedRollNumber].id;

    let wholeArrayOfDataFromMap = dataBaseOfStudents[userSelectedRollNumber].semesters.map((semester, index) => {

        let subjectsOfEachSemester = Object.keys(semester); //Getting Subjects Names
        let finalHTMl = "";
        let semesterObtainedMarks = 0;
        let grade = ""
        subjectsOfEachSemester.forEach((each) => { //Getting each subject name converting it into sentence case and then pushing in finalHTML variable
            let eachInSentenceCase = ""
            let eachInArr = Array.from(each);
            let indexOfCapitalInEach = eachInArr.findIndex((letter) => letter == letter.toUpperCase())
            if (indexOfCapitalInEach > 0) eachInArr.splice(indexOfCapitalInEach, 0, " ")
            eachInArr[0] = eachInArr[0].toUpperCase();
            eachInSentenceCase = eachInArr.join("");
            semesterObtainedMarks += semester[each];
            finalHTMl +=
                `<tr>
                 <th>${eachInSentenceCase}</th>
                 <td>${semester[each]}</td>
              </tr>
       `
        })//For each Closure
        //It pushes the semester div into array which is coming from map method
        totalObtainedMarks += semesterObtainedMarks;
        semesterObtainedMarks >= 250 ? grade = "Pass" : (grade = "Fail", ifAnySemesterGotFailed = true);
        finalPercentage = (totalObtainedMarks / 2500) * 100;
        return `
     <div class="semester">
                        <div class="semester-no">Semester ${index + 1}</div>
                        <div class="subject-marks">
                            <table >
                                 ${finalHTMl}
                            </table>
                        </div>
                        <div class="calculation">
                                <table>
                                <tr>
                                    <th>Obtained Marks</th>
                                    <td>${semesterObtainedMarks}</td>
                                </tr>
                                <tr>
                                    <th>Total Marks</th>
                                    <td>500</td>

                                </tr>
                                <tr>
                                    <th>Grade</th>
                                    <td>${grade}</td>

                                </tr>
                               
                            </table>
                        </div>
                    </div>`
    })//Map closure
    //Data into semesters
    allSemestersDiv.innerHTML = wholeArrayOfDataFromMap.join("");
    console.log(ifAnySemesterGotFailed);
    totalObtainedMarks >= 1250 ? finalGrade = "Pass" : finalGrade = "Fail";
    ifAnySemesterGotFailed ? finalGrade = "Fail" : finalGrade = "Pass";
    finalResult.innerHTML += `  <table>
                        <tr>
                            <th>Total Obtained Marks</th>
                            <td>${totalObtainedMarks}</td>
                        </tr>
                        <tr>
                            <th>Total Marks</th>
                            <td>2500</td>
                        </tr>
                        <tr>
                            <th>Percentage</th>
                            <td>${finalPercentage}%</td>
                        </tr>
                        <tr>
                            <th>Grade</th>
                            <td>${finalGrade}</td>
                        </tr>
                    </table>`

    // Loader effect
    mainMenu.classList.toggle("hide")
    loader.classList.toggle("hide")
    setTimeout(() => {
        loader.classList.toggle("hide")
        studentRecord.classList.toggle("hide")
    }, 500);

});
