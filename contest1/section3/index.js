//Q1: User Email Extractor (without Sync code)
const fs = require('fs');

fs.readFile('users.json', 'utf8',(err,data) => {
    if(err){
        console.log("File not found");
        return
    }
    let usersArray =JSON.parse(data)
    let emails = usersArray.map(user => user.email).join('\n');

    fs.writeFile('emails.txt', emails,(err) =>{
        console.log('Emails saved to emails.txt')
    })  
});

//Student marks report generator
fs.readFile('marks.json','utf8', (err,data) => {
    if(err){
        console.log("File not found");
        return
    }
    let marksArray=JSON.parse(data)
    const marks = marksArray.map(student => student.marks);
    
    let highestMarks = Math.max(...marks);
    let lowestMarks = Math.min(...marks);
    let averageMarks = Math.round(marks.reduce((sum, mark) => sum + mark, 0) / marks.length);
    
    const report = `Highest Marks: ${highestMarks}\nLowest Marks: ${lowestMarks}\nAverage Marks: ${averageMarks}`;
    
    fs.writeFile('report.txt', report, (err,data)=>{
       console.log('Report saved to report.txt');
    });
});

//Q3: Notification service simulator (without sync)
fs.readFile('events.txt','utf8',(err,data) => {
    if(err){
        console.log("File not found")
        return
    }

    const events = data.split('\n').map(e => e.trim()).filter(Boolean);    
    const counts = {};
    events.forEach(event => {
        counts[event] = (counts[event] || 0) + 1;
    });

    let analytics = "";
    for (const key in counts) {
        analytics += `${key}: ${counts[key]}\n`;
    }

    fs.writeFile('analytics.txt',analytics.trim(),(err) => {
        if (err) {
            console.log("Error writing file");
            return;
        }
        console.log("Analytics report saved to analytics.txt");
    });
});

//Q4: Sequential file processor
fs.readFile('message.txt','utf8',(err,data) => {
    if(err){
        console.log("File not found")
        return
    }

    const upper = data.trim().toUpperCase();

    fs.writeFile('uppercase.txt', upper, (err) => {
        if (err) {
            console.log("Error writing uppercase.txt");
            return;
        }
        fs.readFile('uppercase.txt', 'utf8', (err, upperData) => {
            if (err) {
                console.log("Error reading uppercase.txt");
                return;
            }

            const wordsArray = upperData.split(' ').filter(Boolean);
            const totalWords = wordsArray.length;
            const summaryText = "Total words: " + totalWords;
            fs.writeFile('summary.txt', summaryText, (err) => {
                if (err) {
                    console.log("Error writing summary.txt");
                    return;
                }
                
                console.log("Process complete.");
            });
        }); 
    });
});

//Q5: User report generator
fs.readFile('students.json', 'utf8', (err, studData) => {
    if (err) {
        console.log("Error reading students.json");
        return;
    }

    fs.readFile('marks2.json', 'utf8', (err, marksData) => {
        if (err) {
            console.log("Error reading marks.json");
            return;
        }

        const students = JSON.parse(studData);
        const marks = JSON.parse(marksData);

        let reportText = "";

        for (let i = 0; i < students.length; i++) {
            for (let j = 0; j < marks.length; j++) {
                if (students[i].id === marks[j].id) {
                    reportText += students[i].name + " - " + marks[j].marks + "\n";
                }
            }
        }

        fs.writeFile('report2.txt', reportText.trim(), (err) => {
            if (err) {
                console.log("Error writing report2.txt");
                return;
            }

            console.log("Report 2 successfully saved to report2.txt");
        });
    });
});



